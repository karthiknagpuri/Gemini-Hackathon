
import React, { useRef } from 'react';
import type { GameData, GameState } from '../types';
import { translations } from '../translations';

interface MainMenuProps {
  gameData: GameData;
  onNewGame: () => void;
  onContinueCurrentGame: () => void;
  onResumeUnsolvedCase: (gameState: GameState) => void;
  onGenerateContent: (gameState: GameState, contentType: 'summary' | 'novel') => void;
  onExportData: () => void;
  onImportData: (event: React.ChangeEvent<HTMLInputElement>) => void;
  generateImages: boolean;
  onToggleGenerateImages: () => void;
  language: 'ko' | 'en';
}

const MainMenu: React.FC<MainMenuProps> = ({ 
    gameData, 
    onNewGame, 
    onContinueCurrentGame, 
    onResumeUnsolvedCase, 
    onGenerateContent, 
    onExportData, 
    onImportData, 
    generateImages, 
    onToggleGenerateImages,
    language
}) => {
  const t = translations[language];
  const importInputRef = useRef<HTMLInputElement>(null);

  const handleImportClick = () => {
    importInputRef.current?.click();
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-gray-100/80 dark:bg-black/30 rounded-lg shadow-2xl backdrop-blur-sm border border-gray-300 dark:border-cyan-500/20 max-w-2xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
         <button
          onClick={onContinueCurrentGame}
          disabled={!gameData.currentGame}
          className="w-full text-lg font-bold py-4 px-6 rounded-lg transition duration-300 ease-in-out transform hover:scale-105 shadow-lg bg-gray-500 hover:bg-gray-600 text-white border border-gray-600 disabled:bg-gray-300 dark:disabled:bg-gray-700/50 dark:text-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed disabled:transform-none disabled:border-gray-400 dark:disabled:border-gray-600 dark:bg-gray-600/80 dark:hover:bg-gray-500/80 dark:text-white dark:border-gray-500"
        >
          {t.continueGame}
        </button>
        <button
          onClick={onNewGame}
          className="w-full text-lg font-bold py-4 px-6 rounded-lg transition duration-300 ease-in-out transform hover:scale-105 shadow-lg bg-cyan-600 hover:bg-cyan-700 text-white border border-cyan-500 dark:bg-cyan-600/80 dark:hover:bg-cyan-500/80 dark:border-cyan-400"
        >
          {t.newGame}
        </button>
      </div>

      <div className="w-full mt-6 flex justify-center">
        <label htmlFor="main-menu-image-toggle" className="flex items-center space-x-3 p-3 bg-gray-200/50 dark:bg-gray-900/50 rounded-lg cursor-pointer select-none group">
            <div className="relative w-5 h-5">
                <input
                    id="main-menu-image-toggle"
                    type="checkbox"
                    checked={generateImages}
                    onChange={onToggleGenerateImages}
                    className="appearance-none peer w-full h-full bg-gray-100 dark:bg-gray-800 border-2 border-gray-400 dark:border-gray-600 rounded-sm transition duration-200 checked:bg-cyan-500 dark:checked:bg-cyan-600 checked:border-cyan-500 dark:checked:border-cyan-400"
                />
                <span className="absolute inset-0 flex items-center justify-center text-white text-sm opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none">
                    ✔
                </span>
            </div>
            <span className="font-mono text-gray-700 dark:text-gray-300">{t.generateSceneImage}</span>
        </label>
      </div>

      {gameData.unsolvedCases.length > 0 && (
        <div className="w-full mt-8 pt-6 border-t border-gray-300 dark:border-cyan-500/20">
          <h3 className="text-lg font-bold text-gray-700 dark:text-gray-300 text-center mb-4 font-mono">{t.unsolvedCases}</h3>
          <div className="space-y-4 max-h-48 overflow-y-auto pr-2">
            {gameData.unsolvedCases.map((unsolvedCase, index) => (
              <button
                key={`${unsolvedCase.caseFile.title}-${index}`}
                onClick={() => onResumeUnsolvedCase(unsolvedCase)}
                className="w-full text-left text-md font-semibold py-3 px-4 rounded-lg transition duration-300 ease-in-out bg-gray-200/60 hover:bg-gray-300/80 text-gray-800 border border-gray-300 dark:bg-gray-700/60 dark:hover:bg-gray-600/80 dark:text-gray-200 dark:border-gray-600"
              >
                {unsolvedCase.caseFile.title}
              </button>
            ))}
          </div>
        </div>
      )}
      
      {gameData.solvedCases && gameData.solvedCases.length > 0 && (
        <div className="w-full mt-8 pt-6 border-t border-gray-300 dark:border-cyan-500/20">
          <h3 className="text-lg font-bold text-gray-700 dark:text-gray-300 text-center mb-4 font-mono">{t.solvedCases}</h3>
          <div className="space-y-4 max-h-48 overflow-y-auto pr-2">
            {gameData.solvedCases.map((solvedCase, index) => (
              <div key={`${solvedCase.caseFile.title}-${index}`} className="w-full text-left text-md font-semibold p-3 rounded-lg bg-gray-200/60 text-gray-800 border border-gray-300 dark:bg-gray-700/60 dark:text-gray-200 dark:border-gray-600">
                <p>{solvedCase.caseFile.title} - <span className="font-bold text-green-600 dark:text-green-400">{t.solved}</span></p>
                <div className="flex gap-2 mt-2">
                    <button onClick={() => onGenerateContent(solvedCase, 'summary')} className="text-xs bg-cyan-700 hover:bg-cyan-800 dark:bg-cyan-800 dark:hover:bg-cyan-700 text-white font-semibold py-1 px-3 rounded-md transition">{t.generateSummary}</button>
                    <button onClick={() => onGenerateContent(solvedCase, 'novel')} className="text-xs bg-purple-700 hover:bg-purple-800 dark:bg-purple-800 dark:hover:bg-purple-700 text-white font-semibold py-1 px-3 rounded-md transition">{t.generateNovel}</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

       <div className="w-full mt-8 pt-6 border-t border-gray-300 dark:border-cyan-500/20">
         <h3 className="text-lg font-bold text-gray-700 dark:text-gray-300 text-center mb-4 font-mono">{t.dataManagement}</h3>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <button onClick={onExportData} className="w-full text-md font-bold py-3 px-5 rounded-lg transition duration-300 ease-in-out bg-gray-300 hover:bg-gray-400 text-gray-800 border border-gray-400 dark:bg-gray-700/80 dark:hover:bg-gray-600/80 dark:text-white dark:border-gray-600">
                {t.exportSave}
             </button>
             <button onClick={handleImportClick} className="w-full text-md font-bold py-3 px-5 rounded-lg transition duration-300 ease-in-out bg-gray-300 hover:bg-gray-400 text-gray-800 border border-gray-400 dark:bg-gray-700/80 dark:hover:bg-gray-600/80 dark:text-white dark:border-gray-600">
                {t.importSave}
             </button>
             <input type="file" ref={importInputRef} onChange={onImportData} accept=".json" className="hidden" />
         </div>
      </div>


       <p className="mt-8 text-gray-500 dark:text-gray-400 text-center text-sm font-mono whitespace-pre-wrap">
        {t.gameDescription}
      </p>
    </div>
  );
};

export default MainMenu;
