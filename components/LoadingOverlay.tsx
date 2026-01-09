import React from 'react';

interface LoadingOverlayProps {
    message: string;
}

const LoadingSpinner: React.FC = () => (
  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-600 dark:border-cyan-400"></div>
);

const LoadingOverlay: React.FC<LoadingOverlayProps> = ({ message }) => {
  return (
    <div className="fixed inset-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm flex flex-col items-center justify-center z-50">
      <LoadingSpinner />
      <p className="mt-4 text-lg text-gray-800 dark:text-gray-200">{message}</p>
    </div>
  );
};

export default LoadingOverlay;