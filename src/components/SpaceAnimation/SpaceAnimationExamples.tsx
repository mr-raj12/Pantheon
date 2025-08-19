'use client';

import React from 'react';
import SpaceAnimation from './SpaceAnimation';

// Example 1: Full page space animation
export const FullPageSpaceAnimation: React.FC = () => {
  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative' }}>
      <SpaceAnimation />
      
      {/* Optional overlay content */}
      <div 
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 20,
          textAlign: 'center',
          color: 'white',
          fontFamily: 'Martian Mono, monospace'
        }}
      >
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem', textShadow: '0 0 20px rgba(169, 0, 255, 0.8)' }}>
          HACKQUEST 2025
        </h1>
        <p style={{ fontSize: '1.2rem', opacity: 0.8 }}>
          Dive into the digital abyss
        </p>
      </div>
    </div>
  );
};

// Example 2: Section with space animation background
export const SpaceAnimationSection: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  return (
    <section style={{ position: 'relative', height: '100vh' }}>
      <SpaceAnimation />
      
      {/* Content overlay */}
      <div 
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 20,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '2rem'
        }}
      >
        {children}
      </div>
    </section>
  );
};

// Example 3: Card with space animation background
export const SpaceAnimationCard: React.FC<{ 
  title?: string;
  description?: string;
  width?: string;
  height?: string;
}> = ({ 
  title = "Space Card", 
  description = "A card with space animation background",
  width = "400px",
  height = "300px"
}) => {
  return (
    <div 
      style={{
        width,
        height,
        position: 'relative',
        borderRadius: '12px',
        overflow: 'hidden',
        border: '2px solid rgba(169, 0, 255, 0.3)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.5)'
      }}
    >
      <SpaceAnimation />
      
      {/* Card content */}
      <div 
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 20,
          background: 'linear-gradient(transparent, rgba(0, 0, 0, 0.8))',
          padding: '1.5rem',
          color: 'white'
        }}
      >
        <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.5rem' }}>{title}</h3>
        <p style={{ margin: 0, opacity: 0.8 }}>{description}</p>
      </div>
    </div>
  );
};

export default SpaceAnimation;
