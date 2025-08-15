'use client';

import React from 'react';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  color?: string;
  className?: string;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ 
  size = 'md', 
  color = '#ff6b9d',
  className = ''
}) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12'
  };

  return (
    <div
      className={`inline-block animate-spin rounded-full border-2 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite] ${sizeClasses[size]} ${className}`}
      style={{ color }}
      role="status"
      aria-label="Loading"
    >
      <span className="sr-only">Loading...</span>
    </div>
  );
};

interface LoadingPageProps {
  message?: string;
  className?: string;
}

const LoadingPage: React.FC<LoadingPageProps> = ({ 
  message = 'Loading...', 
  className = '' 
}) => {
  return (
    <div className={`min-h-screen bg-gradient-to-br from-[#1c1829] via-[#1b1828] to-[#111117] flex items-center justify-center ${className}`}>
      <div className="text-center">
        <LoadingSpinner size="lg" className="mx-auto mb-4" />
        <p 
          className="text-xl font-light tracking-wide"
          style={{
            backgroundImage: `linear-gradient(135deg, #ffb0c4 0%, #ff6b9d 50%, #9d2f6a 100%)`,
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          {message}
        </p>
      </div>
    </div>
  );
};

export default LoadingPage;
export { LoadingSpinner };
