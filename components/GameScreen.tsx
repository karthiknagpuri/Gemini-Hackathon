
import React, { useState, useEffect, useRef } from 'react';
import type { GameState, Choice } from '../types';
import { translations } from '../translations';

// SVG Icons defined as components - Updated for Eureka Labs Theme
const CaseIcon = () => (
    // Book/Course Icon
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
        <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
    </svg>
);
const ClueIcon = () => (
    // Lightbulb/Insight Icon
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
        <path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1h4v1a2 2 0 11-4 0zM12 14c.015-.34.208-.646.477-.859a4 4 0 10-4.954 0c.27.213.462.519.476.859h4.002z" />
    </svg>
);
const SuspectIcon = () => (
    // Academic Cap / Mentor Icon
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
        <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
    </svg>
);
const LogIcon = () => (
    // Clipboard List Icon
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
        <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
        <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
    </svg>
);


interface GameScreenProps {
  gameState: GameState;
  onChoiceSelect: (choiceText: string) => void;
  onReturnToMenu: () => void;
  onGetProfilingTip: () => void;
  isStreaming: boolean;
  generateImages: boolean;
  onToggleGenerateImages: () => void;
  language: 'ko' | 'en';
}

type Tab = 'CASE' | 'CLUES' | 'SUSPECTS' | 'LOG';

const GameScreen: React.FC<GameScreenProps> = ({ gameState, onChoiceSelect, onReturnToMenu, onGetProfilingTip, isStreaming, generateImages, onToggleGenerateImages, language }) => {
  const t = translations[language];
  const [activeTab, setActiveTab] = useState<Tab>('CASE');
  const [customInput, setCustomInput] = useState('');
  const storyContainerRef = useRef<HTMLDivElement>(null);
  const logContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (storyContainerRef.current) {
        storyContainerRef.current.scrollTop = storyContainerRef.current.scrollHeight;
    }
  }, [gameState.currentScene.description]);

  useEffect(() => {
    if (activeTab === 'LOG' && logContainerRef.current) {
        logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [gameState.storyHistory, activeTab]);

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (customInput.trim() && !isStreaming) {
        onChoiceSelect(customInput.trim());
        setCustomInput('');
    }
  };
  
  const getDispositionColor = (disposition: string): string => {
    // Updated logic for educational context dispositions
    const lower = disposition.toLowerCase();
    if (['encouraging', 'supportive', 'helpful', '격려', '지지'].some(d => lower.includes(d))) {
      return 'text-green-500';
    }
    if (['strict', 'demanding', 'complex', 'challenging', '엄격', '어려운'].some(d => lower.includes(d))) {
      return 'text-red-500';
    }
    if (['analytical', 'insightful', 'neutral', '분석', '통찰'].some(d => lower.includes(d))) {
      return 'text-blue-500';
    }
    return 'text-cyan-500';
  };


  const renderTabContent = () => {
    switch (activeTab) {
      case 'CASE':
        return (
          <div className="p-4 space-y-2">
            <h3 className="text-xl font-bold text-cyan-600 dark:text-cyan-300 font-mono">{gameState.caseFile.title}</h3>
            <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">{gameState.caseFile.summary}</p>
          </div>
        );
      case 'CLUES':
        return (
          <div className="p-4 space-y-4">
            {gameState.clues.length === 0 ? (
              <p className="text-gray-500 dark:text-gray-400">{t.noClues}</p>
            ) : (
              <ul className="space-y-3">
                {gameState.clues.map(clue => (
                  <li key={clue.id} className="p-3 bg-gray-100 dark:bg-black/30 rounded-md border border-gray-300 dark:border-gray-700">
                    <p className="font-semibold text-cyan-700 dark:text-cyan-400">{clue.name}</p>
                    <p className="text-sm text-gray-700 dark:text-gray-300">{clue.description}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">{t.foundLocation}: {clue.foundLocation}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        );
      case 'SUSPECTS':
        return (
          <div className="p-4 space-y-4">
            {gameState.characters.map(char => (
              <div key={char.name} className="p-3 bg-gray-100 dark:bg-black/30 rounded-md border border-gray-300 dark:border-gray-700">
                <p className="font-semibold text-cyan-700 dark:text-cyan-400">{char.name} <span className="text-sm font-normal text-gray-500 dark:text-gray-400">- {char.relationship}</span></p>
                <p className="text-sm text-gray-700 dark:text-gray-300">{char.description}</p>
                <p className={`text-xs mt-1 font-bold ${getDispositionColor(char.disposition)}`}>
                  {t.currentDisposition}: {char.disposition}
                </p>
              </div>
            ))}
          </div>
        );
      case 'LOG':
        return (
            <div className="p-4 space-y-4">
              {gameState.storyHistory.length === 0 ? (
                <p className="text-gray-500 dark:text-gray-400">{t.noLog}</p>
              ) : (
                <ul className="space-y-3">
                  {gameState.storyHistory.map((entry, index) => (
                    <li key={index} className="p-3 bg-gray-100 dark:bg-black/30 rounded-md border border-gray-300 dark:border-gray-700 text-sm">
                      {entry.startsWith('> ') ? (
                        <p><span className="font-bold text-cyan-600 dark:text-cyan-400">{t.myChoice}</span> {entry.substring(2)}</p>
                      ) : (
                        <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">{entry}</p>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
      default:
        return null;
    }
  };

  if (gameState.isGameOver) {
      return (
          <div className="bg-white/80 dark:bg-black/50 border border-gray-300 dark:border-cyan-500/30 rounded-lg shadow-xl p-8 text-center backdrop-blur-sm max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold text-cyan-600 dark:text-cyan-400 mb-4 font-mono">{t.caseClosed}</h2>
              <p className="text-xl text-gray-800 dark:text-gray-200 mb-6 whitespace-pre-wrap">{gameState.gameResult}</p>
              <button
                  onClick={onReturnToMenu}
                  className="bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-3 px-6 rounded-lg transition duration-300 border border-cyan-500 dark:bg-cyan-600/80 dark:hover:bg-cyan-500/80 dark:border-cyan-400"
              >
                  {t.returnToMenu}
              </button>
          </div>
      );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[78vh]">
      {/* Main Story Panel */}
      <div className="lg:col-span-2 bg-white/70 dark:bg-black/50 border border-gray-300 dark:border-cyan-500/30 rounded-lg shadow-xl flex flex-col p-6 backdrop-blur-sm">
        <div className="flex justify-between items-center mb-4 flex-wrap gap-4">
            <div className="font-mono text-cyan-600 dark:text-cyan-400 text-lg">
                {t.turn}: {gameState.turnCount} / 30
            </div>
            <div className="flex items-center gap-4">
                <label htmlFor="image-toggle" className="flex items-center space-x-2 cursor-pointer select-none group">
                    <div className="relative w-5 h-5">
                        <input
                            id="image-toggle"
                            type="checkbox"
                            checked={generateImages}
                            onChange={onToggleGenerateImages}
                            className="appearance-none peer w-full h-full bg-gray-200 dark:bg-gray-900 border-2 border-gray-400 dark:border-gray-600 rounded-sm transition duration-200 checked:bg-cyan-500 dark:checked:bg-cyan-600 checked:border-cyan-500 dark:checked:border-cyan-400"
                        />
                        <span className="absolute inset-0 flex items-center justify-center text-white text-sm opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none">
                            ✔
                        </span>
                    </div>
                    <span className="text-sm font-mono text-gray-700 dark:text-gray-300">{t.generateSceneImage}</span>
                </label>
                <button
                    onClick={onGetProfilingTip}
                    className="bg-yellow-400 hover:bg-yellow-500 dark:bg-yellow-500/80 dark:hover:bg-yellow-400/80 text-black font-bold py-2 px-4 rounded-lg transition duration-300 border border-yellow-500 dark:border-yellow-400 text-sm shadow-md hover:shadow-lg"
                >
                    {t.profilingManual}
                </button>
            </div>
        </div>
        
        {(gameState.currentScene.isImageLoading || gameState.currentScene.imageUrl) && (
          <div className="aspect-video bg-gray-200 dark:bg-black/50 rounded-lg mb-4 flex items-center justify-center border border-gray-300 dark:border-cyan-500/30 overflow-hidden relative">
              {gameState.currentScene.isImageLoading && (
                  <div className="w-full h-full bg-gray-200 dark:bg-gray-800 flex flex-col items-center justify-center animate-pulse">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-cyan-600 dark:text-cyan-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                      <p className="mt-2 text-cyan-600 dark:text-cyan-400 font-mono">{t.generatingImage}</p>
                  </div>
              )}
              {gameState.currentScene.imageUrl && (
                  <img src={gameState.currentScene.imageUrl} alt="AI generated scene" className="w-full h-full object-cover" />
              )}
          </div>
        )}

        <div ref={storyContainerRef} className="flex-grow overflow-y-auto pr-2 mb-4">
          <p className="text-lg leading-relaxed whitespace-pre-wrap">
            {gameState.currentScene.description}
            {isStreaming && <span className="inline-block w-2 h-5 bg-cyan-500 dark:bg-cyan-400 animate-pulse ml-1" />}
          </p>
        </div>
        <div className="mt-auto space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {gameState.currentScene.choices.map((choice: Choice) => (
              <button
                key={choice.id}
                onClick={() => onChoiceSelect(choice.text)}
                disabled={isStreaming}
                className="text-left p-4 bg-gray-200/60 hover:bg-cyan-100 dark:bg-gray-800/60 dark:hover:bg-cyan-800/80 border border-gray-300 hover:border-cyan-400 dark:border-gray-700 dark:hover:border-cyan-600 rounded-md transition duration-200 disabled:opacity-50 disabled:cursor-wait"
              >
                {choice.text}
              </button>
            ))}
          </div>
          <form onSubmit={handleCustomSubmit} className="flex gap-3">
              <input
                type="text"
                value={customInput}
                onChange={(e) => setCustomInput(e.target.value)}
                placeholder={t.enterAction}
                disabled={isStreaming}
                className="flex-grow bg-gray-100 dark:bg-gray-900/80 border border-gray-400 dark:border-gray-600 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={isStreaming || !customInput.trim()}
                className="bg-cyan-600 text-white font-bold px-6 rounded-md hover:bg-cyan-700 border border-cyan-500 transition disabled:bg-gray-400 dark:disabled:bg-gray-700/70 dark:disabled:text-gray-400 dark:disabled:border-gray-600 disabled:cursor-not-allowed dark:bg-cyan-700/80 dark:hover:bg-cyan-600/90"
              >
                {t.submit}
              </button>
          </form>
        </div>
      </div>

      {/* Side Information Panel */}
      <div className="bg-white/70 dark:bg-black/50 border border-gray-300 dark:border-cyan-500/30 rounded-lg shadow-xl flex flex-col overflow-hidden backdrop-blur-sm">
        <div className="flex border-b border-gray-200 dark:border-gray-700">
          <button onClick={() => setActiveTab('CASE')} className={`flex-1 p-3 text-sm font-semibold flex items-center justify-center transition ${activeTab === 'CASE' ? 'bg-cyan-600 text-white dark:bg-cyan-800/80' : 'bg-gray-100 hover:bg-gray-200 dark:bg-gray-900/70 dark:hover:bg-gray-800/90'}`}><CaseIcon/> {t.tabCaseFile}</button>
          <button onClick={() => setActiveTab('CLUES')} className={`flex-1 p-3 text-sm font-semibold flex items-center justify-center transition ${activeTab === 'CLUES' ? 'bg-cyan-600 text-white dark:bg-cyan-800/80' : 'bg-gray-100 hover:bg-gray-200 dark:bg-gray-900/70 dark:hover:bg-gray-800/90'}`}><ClueIcon/> {t.tabClues}</button>
          <button onClick={() => setActiveTab('SUSPECTS')} className={`flex-1 p-3 text-sm font-semibold flex items-center justify-center transition ${activeTab === 'SUSPECTS' ? 'bg-cyan-600 text-white dark:bg-cyan-800/80' : 'bg-gray-100 hover:bg-gray-200 dark:bg-gray-900/70 dark:hover:bg-gray-800/90'}`}><SuspectIcon/> {t.tabSuspects}</button>
          <button onClick={() => setActiveTab('LOG')} className={`flex-1 p-3 text-sm font-semibold flex items-center justify-center transition ${activeTab === 'LOG' ? 'bg-cyan-600 text-white dark:bg-cyan-800/80' : 'bg-gray-100 hover:bg-gray-200 dark:bg-gray-900/70 dark:hover:bg-gray-800/90'}`}><LogIcon/> {t.tabLog}</button>
        </div>
        <div ref={logContainerRef} className="flex-grow overflow-y-auto">
          {renderTabContent()}
        </div>
         <button onClick={onReturnToMenu} className="w-full p-3 text-sm font-semibold bg-red-600/80 hover:bg-red-700/90 text-white dark:bg-red-800/50 dark:hover:bg-red-700/60 transition border-t border-red-500/20 dark:border-gray-700">
            {t.returnToMenu}
          </button>
      </div>
    </div>
  );
};

export default GameScreen;
