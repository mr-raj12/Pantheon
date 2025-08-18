'use client';

import { useState, ReactNode } from 'react';
import Navigation from '../Navigation/Navigation';

interface RouteLayoutProps {
  children: ReactNode;
  className?: string;
}

export default function RouteLayout({ children, className = '' }: RouteLayoutProps) {
  const [isNavOpen, setIsNavOpen] = useState<boolean>(false);

  const toggleNavigation = () => {
    setIsNavOpen(prev => !prev);
  };

  return (
    <div className={`min-h-screen ${className}`}>
      <Navigation setIsOpen={setIsNavOpen} isOpen={isNavOpen} onToggle={toggleNavigation} />
      {children}
    </div>
  );
}
