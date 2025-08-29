'use client';

import React from 'react';

const Timeline: React.FC = () => {
  return (
    <div className="w-full min-h-screen relative">
      <iframe
        src="/timeline-aeroplane/index.html"
        className="w-full h-screen border-0"
        title="Pantheon Timeline - Aeroplane Animation"
        loading="lazy"
        style={{
          minHeight: '100vh',
          border: 'none',
          overflow: 'hidden'
        }}
        sandbox="allow-scripts allow-same-origin"
      />
    </div>
  );
};

export default Timeline;
