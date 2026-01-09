
import React, { useState, useEffect, useCallback } from 'react';
import type { GameState, GameData } from './types';
import MainMenu from './components/MainMenu';
import GameScreen from './components/GameScreen';
import LoadingOverlay from './components/LoadingOverlay';
import Header from './components/Header';
import { saveGameData, loadGameData } from './services/storageService';
import { startNewGame, advanceStoryStream, getProfilingTip, generateCaseContent, generateSceneImage } from './services/geminiService';
import { translations } from './translations';

const Modal: React.FC<{ title: string; content: string; isLoading: boolean; onClose: () => void; language: 'ko' | 'en' }> = ({ title, content, isLoading, onClose, language }) => (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4" onClick={onClose}>
        <div className="bg-white dark:bg-[#161B22] border border-gray-300 dark:border-cyan-500/30 rounded-lg shadow-2xl w-full max-w-2xl max-h-[80vh] flex flex-col" onClick={e => e.stopPropagation()}>
            <header className="p-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
                <h2 className="text-xl font-bold text-cyan-600 dark:text-cyan-400 font-mono">{title}</h2>
                <button onClick={onClose} className="text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white text-2xl leading-none">&times;</button>
            </header>
            <div className="p-6 overflow-y-auto flex-grow">
                {isLoading ? (
                    <div className="flex items-center justify-center h-full">
                         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-500 dark:border-cyan-400"></div>
                    </div>
                ) : (
                    <div className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap leading-relaxed" dangerouslySetInnerHTML={{ __html: content.replace(/\n/g, '<br />') }}></div>
                )}
            </div>
            <footer className="p-3 border-t border-gray-200 dark:border-gray-700 text-right">
                <button onClick={onClose} className="bg-cyan-600 hover:bg-cyan-700 dark:bg-cyan-700/80 dark:hover:bg-cyan-600/90 text-white font-bold py-2 px-5 rounded-md transition">{translations[language].close}</button>
            </footer>
        </div>
    </div>
);

const YouTubeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
);

const getInitialTheme = (): 'dark' | 'light' => {
  const savedTheme = localStorage.getItem('crime-scene-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    return savedTheme;
  }
  return 'dark';
};


const App: React.FC = () => {
  const [gameData, setGameData] = useState<GameData>({ currentGame: null, unsolvedCases: [], solvedCases: [] });
  const [activeGameState, setActiveGameState] = useState<GameState | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [loadingMessage, setLoadingMessage] = useState<string>('Loading...');
  const [isStreaming, setIsStreaming] = useState<boolean>(false);
  const [modalInfo, setModalInfo] = useState<{ title: string; content: string } | null>(null);
  const [isModalLoading, setIsModalLoading] = useState<boolean>(false);
  const [generateImages, setGenerateImages] = useState<boolean>(false);
  const [language, setLanguage] = useState<'ko' | 'en'>('ko');
  const [theme, setTheme] = useState<'dark' | 'light'>(getInitialTheme);

  useEffect(() => {
    const loadedData = loadGameData();
    if (loadedData) {
      setGameData({
        ...loadedData,
        unsolvedCases: loadedData.unsolvedCases || [],
        solvedCases: loadedData.solvedCases || [],
      });
    }
    setIsLoading(false);
  }, []);
  
  useEffect(() => {
    document.documentElement.lang = language;
    document.title = translations[language].appName;
  }, [language]);

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
        root.classList.add('dark');
    } else {
        root.classList.remove('dark');
    }
    localStorage.setItem('crime-scene-theme', theme);
  }, [theme]);


  const handleExportData = useCallback(() => {
    try {
      const dataString = JSON.stringify(gameData);
       if (!gameData.currentGame && gameData.unsolvedCases.length === 0 && gameData.solvedCases.length === 0) {
        alert(translations[language].noDataToExport);
        return;
      }
      const blob = new Blob([dataString], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `EurekaLabs_SaveFile_${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Export failed:", error);
      alert(translations[language].exportError);
    }
  }, [gameData, language]);

  const handleImportData = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const text = e.target?.result;
        if (typeof text !== 'string') throw new Error("File could not be read.");
        const importedData = JSON.parse(text) as GameData;

        if ('currentGame' in importedData && 'unsolvedCases' in importedData && 'solvedCases' in importedData) {
          saveGameData(importedData);
          setGameData(importedData);
          alert(translations[language].importSuccess);
          setActiveGameState(null);
        } else {
          throw new Error(translations[language].invalidSaveFile);
        }
      } catch (error) {
        const err = error as Error;
        console.error("Import failed:", err);
        alert(translations[language].importError.replace('{message}', err.message));
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  }, [language]);
  
  const handleShowHelp = useCallback(() => {
    const t = translations[language];
    setModalInfo({ title: t.helpTitle, content: t.helpContent });
  }, [language]);
  
  const handleLanguageChange = (newLang: 'ko' | 'en') => {
    if (newLang !== language) {
        setLanguage(newLang);
    }
  };

  const handleNewGame = useCallback(async () => {
    setIsLoading(true);
    setLoadingMessage(translations[language].creatingCase);
    try {
        const currentData = { ...gameData };
        if (currentData.currentGame) {
            currentData.unsolvedCases.push(currentData.currentGame);
        }

        const newGame = await startNewGame(language);

        const initialGameState: GameState = {
            ...newGame,
            currentScene: {
                ...newGame.currentScene,
                imageUrl: null,
                isImageLoading: generateImages,
            }
        };

        currentData.currentGame = initialGameState;
        setGameData(currentData);
        setActiveGameState(initialGameState);
        saveGameData(currentData);

        if (generateImages) {
            try {
                const imageUrl = await generateSceneImage(initialGameState.currentScene.description);
                
                setActiveGameState(currentActiveState => {
                    if (!currentActiveState || currentActiveState.caseFile.title !== initialGameState.caseFile.title) {
                        return currentActiveState;
                    }

                    const finalGameState = {
                        ...currentActiveState,
                        currentScene: {
                            ...currentActiveState.currentScene,
                            imageUrl: imageUrl,
                            isImageLoading: false
                        }
                    };

                    const finalData: GameData = { ...currentData, currentGame: finalGameState };
                    setGameData(finalData);
                    saveGameData(finalData);
                    return finalGameState;
                });
            } catch (err) {
                console.error("Image generation failed on new game:", err);
                
                let errorTitle = translations[language].error;
                let errorMessage = translations[language].firstImageGenFailed;
                const errorDetails = err as any;

                if (errorDetails?.error?.code === 429 || (typeof errorDetails.message === 'string' && errorDetails.message.includes('429'))) {
                    errorTitle = "API Quota Exceeded";
                    errorMessage = translations[language].imageGenQuotaExceeded;
                    setGenerateImages(false);
                }

                setModalInfo({ title: errorTitle, content: errorMessage });
                
                setActiveGameState(currentActiveState => {
                    if (!currentActiveState || currentActiveState.caseFile.title !== initialGameState.caseFile.title) {
                        return currentActiveState;
                    }
                    const stateAfterFailure = {
                        ...currentActiveState,
                        currentScene: {
                            ...currentActiveState.currentScene,
                            isImageLoading: false
                        }
                    };

                    const dataAfterFailure = { ...currentData, currentGame: stateAfterFailure };
                    setGameData(dataAfterFailure);
                    saveGameData(dataAfterFailure);
                    return stateAfterFailure;
                });
            }
        }
    } catch (error) {
        console.error("New game failed:", error);
        alert(translations[language].newGameFailed);
    } finally {
        setIsLoading(false);
    }
}, [gameData, generateImages, language]);

  const handleContinueCurrentGame = useCallback(() => {
    if (gameData.currentGame) {
      setActiveGameState(gameData.currentGame);
    }
  }, [gameData]);

  const handleResumeUnsolvedCase = useCallback((caseToResume: GameState) => {
    const currentData = { ...gameData };
    if (currentData.currentGame) {
      currentData.unsolvedCases.push(currentData.currentGame);
    }
    currentData.currentGame = caseToResume;
    currentData.unsolvedCases = currentData.unsolvedCases.filter(
      c => c.caseFile.title !== caseToResume.caseFile.title
    );
    setGameData(currentData);
    setActiveGameState(caseToResume);
    saveGameData(currentData);
  }, [gameData]);
  
  const handleReturnToMenu = useCallback(() => {
    setActiveGameState(null);
  }, []);

  const handlePlayerChoice = useCallback(async (choiceText: string) => {
    if (!activeGameState || isStreaming) return;

    if (activeGameState.turnCount >= 30) {
        const finalState: GameState = {
            ...activeGameState,
            isGameOver: true,
            isGameWon: false,
            // Updated hardcoded result text for educational context
            gameResult: language === 'ko' 
                ? "학습 기한이 만료되었습니다. 아직 과정을 수료할 준비가 되지 않았습니다. 다시 도전하여 AI 마스터가 되어보세요."
                : "The learning period has expired. You are not yet ready to graduate from this module. Please try again to master the AI concepts."
        };
        setActiveGameState(finalState);
        const finalData: GameData = { ...gameData, currentGame: null };
        setGameData(finalData);
        saveGameData(finalData);
        return;
    }

    setIsStreaming(true);
    setLoadingMessage(translations[language].generatingResponse);

    const previousGameState = { ...activeGameState };

    const currentState: GameState = {
        ...activeGameState,
        storyHistory: [...activeGameState.storyHistory, activeGameState.currentScene.description, `> ${choiceText}`],
        currentScene: { ...activeGameState.currentScene, description: '', choices: [] },
        turnCount: activeGameState.turnCount + 1,
    };
    
    setActiveGameState(currentState);
    
    let fullResponseText = '';

    try {
        const stream = await advanceStoryStream(currentState, choiceText, language);
        
        for await (const chunk of stream) {
            fullResponseText += chunk.text;
            setActiveGameState(gs => {
                if (!gs) return null;
                return {
                    ...gs,
                    currentScene: { ...gs.currentScene, description: fullResponseText }
                };
            });
        }

        const nextStateData = JSON.parse(fullResponseText);
        
        const updatedCharacters = [...currentState.characters];
        if (nextStateData.updatedCharacters) {
            nextStateData.updatedCharacters.forEach(update => {
                const charIndex = updatedCharacters.findIndex(c => c.name === update.name);
                if (charIndex !== -1) {
                    updatedCharacters[charIndex] = { ...updatedCharacters[charIndex], disposition: update.disposition };
                }
            });
        }

        const newGameState: GameState = {
            ...currentState,
            currentScene: {
                ...nextStateData.currentScene,
                imageUrl: null,
                isImageLoading: generateImages && !nextStateData.isGameOver,
            },
            clues: [...currentState.clues, ...(nextStateData.newClues || [])],
            characters: updatedCharacters,
            isGameOver: nextStateData.isGameOver,
            isGameWon: nextStateData.isGameWon,
            gameResult: nextStateData.gameResult,
        };

        setActiveGameState(newGameState);

        if (newGameState.isGameOver) {
            const finalData = { ...gameData };
            if (newGameState.isGameWon) {
                 finalData.solvedCases = [...(finalData.solvedCases || []), newGameState];
            }
            finalData.currentGame = null;
            setGameData(finalData);
            saveGameData(finalData);
        } else {
            const updatedData: GameData = { ...gameData, currentGame: newGameState };
            setGameData(updatedData);
            saveGameData(updatedData);

            if (generateImages) {
                generateSceneImage(newGameState.currentScene.description)
                .then(url => {
                    setActiveGameState(currentActiveState => {
                        if (!currentActiveState || currentActiveState.caseFile.title !== newGameState.caseFile.title) {
                            return currentActiveState;
                        }

                        const finalGameState = {
                            ...currentActiveState,
                            currentScene: {
                                ...currentActiveState.currentScene,
                                imageUrl: url,
                                isImageLoading: false
                            }
                        };

                        const finalData: GameData = { ...gameData, currentGame: finalGameState };
                        setGameData(finalData);
                        saveGameData(finalData);
                        return finalGameState;
                    });
                })
                .catch(err => {
                    console.error("Image generation failed:", err);

                    let errorTitle = translations[language].error;
                    let errorMessage = translations[language].imageGenFailed;
                    const errorDetails = err as any;
                    
                    if (errorDetails?.error?.code === 429 || (typeof errorDetails.message === 'string' && errorDetails.message.includes('429'))) {
                        errorTitle = "API Quota Exceeded";
                        errorMessage = translations[language].imageGenQuotaExceeded;
                        setGenerateImages(false);
                    }
                    
                    setModalInfo({ title: errorTitle, content: errorMessage });
                    
                    setActiveGameState(currentActiveState => {
                        if (!currentActiveState || currentActiveState.caseFile.title !== newGameState.caseFile.title) {
                             return currentActiveState;
                        }
                        return {
                            ...currentActiveState,
                            currentScene: {
                                ...currentActiveState.currentScene,
                                isImageLoading: false
                            }
                        };
                    });
                });
            }
        }
    } catch (error) {
        console.error("Story advance failed:", error);
        alert(translations[language].storyAdvanceFailed);
        setActiveGameState(previousGameState);
    } finally {
        setIsStreaming(false);
    }
  }, [activeGameState, gameData, isStreaming, generateImages, language]);

  const handleGetProfilingTip = useCallback(async () => {
    if (!activeGameState) return;
    setIsModalLoading(true);
    setModalInfo({ title: translations[language].profilingTip, content: "" });
    try {
        const tip = await getProfilingTip(activeGameState, language);
        setModalInfo({ title: translations[language].profilingTip, content: tip });
    } catch (error) {
        console.error("Failed to get profiling tip:", error);
        setModalInfo({ title: translations[language].error, content: translations[language].tipFailed });
    } finally {
        setIsModalLoading(false);
    }
  }, [activeGameState, language]);

  const handleGenerateContent = useCallback(async (caseState: GameState, type: 'summary' | 'novel') => {
    setIsModalLoading(true);
    const title = type === 'summary' ? translations[language].caseSummary : translations[language].webNovel;
    setModalInfo({ title, content: "" });

    let fullText = '';
    try {
        const stream = await generateCaseContent(caseState, type, language);
        for await (const chunk of stream) {
            fullText += chunk.text;
            setModalInfo({ title, content: fullText });
        }
    } catch (error) {
        console.error("Content generation failed:", error);
        setModalInfo({ title: translations[language].error, content: translations[language].contentGenFailed });
    } finally {
        setIsModalLoading(false);
    }
  }, [language]);

  const closeModal = () => setModalInfo(null);
  
  const isLanguageToggleDisabled = !!activeGameState;

  if (isLoading && !isStreaming && !activeGameState) {
    return <LoadingOverlay message={loadingMessage} />;
  }

  return (
    <div className="min-h-screen font-sans p-4 flex flex-col items-center justify-between transition-colors duration-300">
      <div className="w-full max-w-7xl mx-auto">
        <Header 
            language={language}
            setLanguage={handleLanguageChange}
            onShowHelp={handleShowHelp}
            appName={translations[language].appName}
            appDescription={translations[language].appDescription}
            helpText={translations[language].help}
            theme={theme}
            onThemeToggle={() => setTheme(t => t === 'dark' ? 'light' : 'dark')}
            isLanguageToggleDisabled={isLanguageToggleDisabled}
        />

        {(isLoading || isStreaming) && <LoadingOverlay message={loadingMessage} />}

        <main className="w-full">
          {!activeGameState ? (
            <MainMenu 
              gameData={gameData}
              onNewGame={handleNewGame} 
              onContinueCurrentGame={handleContinueCurrentGame} 
              onResumeUnsolvedCase={handleResumeUnsolvedCase}
              onGenerateContent={handleGenerateContent}
              onExportData={handleExportData}
              onImportData={handleImportData}
              generateImages={generateImages}
              onToggleGenerateImages={() => setGenerateImages(p => !p)}
              language={language}
            />
          ) : (
            <GameScreen 
              gameState={activeGameState} 
              onChoiceSelect={handlePlayerChoice} 
              onReturnToMenu={handleReturnToMenu}
              onGetProfilingTip={handleGetProfilingTip}
              isStreaming={isStreaming}
              generateImages={generateImages}
              onToggleGenerateImages={() => setGenerateImages(p => !p)}
              language={language}
            />
          )}
        </main>
      </div>

      <footer className="w-full max-w-7xl mx-auto mt-8 py-4 text-center text-gray-600 dark:text-gray-500 text-sm">
        <div className="flex justify-center items-center space-x-4">
            <span className="font-mono">{translations[language].developer}: Eureka Labs</span>
            <a
                href="https://www.youtube.com/@AIFACT-GPTPARK"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition duration-300 shadow-lg"
            >
                <YouTubeIcon />
                {translations[language].developerChannel}
            </a>
        </div>
      </footer>

      {modalInfo && (
        <Modal 
            title={modalInfo.title} 
            content={modalInfo.content} 
            isLoading={isModalLoading}
            onClose={closeModal} 
            language={language}
        />
      )}
    </div>
  );
};

export default App;
