'use client';

import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children?: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        this.props.fallback || (
          <div className="min-h-screen bg-gradient-to-br from-[#1c1829] via-[#1b1828] to-[#111117] flex items-center justify-center px-6">
            <div className="text-center max-w-2xl">
              <h2 
                className="text-4xl md:text-6xl font-bold mb-6 tracking-wider uppercase"
                style={{
                  backgroundImage: `linear-gradient(135deg, #ffb0c4 0%, #ff6b9d 50%, #9d2f6a 100%)`,
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Oops!
              </h2>
              <p className="text-[#ffb0c4] text-xl mb-8 leading-relaxed">
                Something went wrong. Please refresh the page or try again later.
              </p>
              <button
                onClick={() => window.location.reload()}
                className="bg-gradient-to-r from-[#ff6b9d] to-[#9d2f6a] text-white px-8 py-3 rounded-full font-semibold tracking-wide hover:shadow-lg hover:shadow-[#ff6b9d]/25 transition-all duration-300"
              >
                Refresh Page
              </button>
            </div>
          </div>
        )
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
