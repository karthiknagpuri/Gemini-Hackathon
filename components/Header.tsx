import React from 'react';

interface HeaderProps {
  language: 'ko' | 'en';
  setLanguage: (lang: 'ko' | 'en') => void;
  onShowHelp: () => void;
  appName: string;
  appDescription: string;
  helpText: string;
  theme: 'dark' | 'light';
  onThemeToggle: () => void;
  isLanguageToggleDisabled: boolean;
}

const SunIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 14.95a1 1 0 010-1.414l.707-.707a1 1 0 011.414 1.414l-.707.707a1 1 0 01-1.414 0zM2 11a1 1 0 100-2H1a1 1 0 100 2h1zM4.95 5.05a1 1 0 011.414 0l.707.707a1 1 0 01-1.414 1.414l-.707-.707a1 1 0 010-1.414z" clipRule="evenodd" />
    </svg>
);

const MoonIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
    </svg>
);


const Header: React.FC<HeaderProps> = ({ language, setLanguage, onShowHelp, appName, appDescription, helpText, theme, onThemeToggle, isLanguageToggleDisabled }) => {
  return (
    <header className="relative text-center mb-6 py-4">
      <div className="absolute top-0 right-0 flex items-center space-x-2 sm:space-x-4 h-full">
        {/* Theme Toggle */}
        <button
          onClick={onThemeToggle}
          className="p-2 rounded-full transition bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700/80 dark:text-yellow-300 dark:hover:bg-gray-600/80"
        >
          {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
        </button>
        {/* Language Toggle */}
        <div className="flex items-center space-x-1 bg-gray-200 dark:bg-black/30 p-1 rounded-full border border-gray-300 dark:border-cyan-500/20">
          <button
            onClick={() => setLanguage('ko')}
            disabled={isLanguageToggleDisabled}
            className={`px-3 py-1 text-sm rounded-full transition ${language === 'ko' ? 'bg-cyan-600 text-white' : 'text-gray-500 dark:text-gray-400 hover:bg-gray-300 dark:hover:bg-gray-700'} disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            KOR
          </button>
          <button
            onClick={() => setLanguage('en')}
            disabled={isLanguageToggleDisabled}
            className={`px-3 py-1 text-sm rounded-full transition ${language === 'en' ? 'bg-cyan-600 text-white' : 'text-gray-500 dark:text-gray-400 hover:bg-gray-300 dark:hover:bg-gray-700'} disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            ENG
          </button>
        </div>
        {/* Help Button */}
        <button
          onClick={onShowHelp}
          className="bg-gray-200 hover:bg-gray-300 text-gray-800 dark:bg-gray-700/80 dark:hover:bg-gray-600/80 dark:text-white font-bold py-2 px-4 rounded-lg transition border border-gray-300 dark:border-gray-600"
        >
          {helpText}
        </button>
      </div>

      <p className="text-gray-500 dark:text-gray-400 mb-2 font-mono text-sm">{appDescription}</p>
      <h1 className="text-4xl md:text-5xl font-bold text-cyan-600 dark:text-cyan-400 dark:text-glow font-mono tracking-tighter">
        {appName}
      </h1>
    </header>
  );
};

export default Header;