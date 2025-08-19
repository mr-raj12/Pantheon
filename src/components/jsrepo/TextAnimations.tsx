'use client';

import React, { useState, useEffect } from 'react';

// Typing Animation Component
export const TypingAnimation = ({ 
  text, 
  speed = 100, 
  className = '',
  style = {} 
}: {
  text: string;
  speed?: number;
  className?: string;
  style?: React.CSSProperties;
}) => {
  const [displayedText, setDisplayedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(prev => prev + text[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, speed);

      return () => clearTimeout(timeout);
    }
  }, [currentIndex, text, speed]);

  return (
    <span className={className} style={style}>
      {displayedText}
      <span className="animate-pulse">|</span>
    </span>
  );
};

// Fade In Animation Component
export const FadeInText = ({ 
  text, 
  delay = 0, 
  duration = 1000,
  className = '',
  style = {} 
}: {
  text: string;
  delay?: number;
  duration?: number;
  className?: string;
  style?: React.CSSProperties;
}) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setIsVisible(true);
    }, delay);

    return () => clearTimeout(timeout);
  }, [delay]);

  return (
    <span 
      className={`transition-opacity ${isVisible ? 'opacity-100' : 'opacity-0'} ${className}`}
      style={{ 
        transitionDuration: `${duration}ms`,
        ...style 
      }}
    >
      {text}
    </span>
  );
};

// Slide In Animation Component
export const SlideInText = ({ 
  text, 
  direction = 'left',
  delay = 0,
  duration = 800,
  className = '',
  style = {} 
}: {
  text: string;
  direction?: 'left' | 'right' | 'up' | 'down';
  delay?: number;
  duration?: number;
  className?: string;
  style?: React.CSSProperties;
}) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setIsVisible(true);
    }, delay);

    return () => clearTimeout(timeout);
  }, [delay]);

  const getTransform = () => {
    if (!isVisible) {
      switch (direction) {
        case 'left': return 'translateX(-100px)';
        case 'right': return 'translateX(100px)';
        case 'up': return 'translateY(-100px)';
        case 'down': return 'translateY(100px)';
        default: return 'translateX(-100px)';
      }
    }
    return 'translate(0)';
  };

  return (
    <span 
      className={`transition-all ${className}`}
      style={{ 
        transform: getTransform(),
        transitionDuration: `${duration}ms`,
        transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
        ...style 
      }}
    >
      {text}
    </span>
  );
};

// Advanced Glitch Animation Component
export const GlitchText = ({ 
  children,
  speed = 0.5,
  enableShadows = true,
  enableOnHover = false,
  className = ""
}: {
  children: string;
  speed?: number;
  enableShadows?: boolean;
  enableOnHover?: boolean;
  className?: string;
}) => {
  const inlineStyles = {
    "--after-duration": `${speed * 3}s`,
    "--before-duration": `${speed * 2}s`,
    "--after-shadow": enableShadows ? "-5px 0 red" : "none",
    "--before-shadow": enableShadows ? "5px 0 cyan" : "none",
  } as React.CSSProperties & {
    "--after-duration": string;
    "--before-duration": string;
    "--after-shadow": string;
    "--before-shadow": string;
  };

  const baseClasses =
    "text-white text-[clamp(2rem,10vw,8rem)] font-black relative mx-auto select-none cursor-pointer";

  const pseudoClasses = !enableOnHover
    ? "after:content-[attr(data-text)] after:absolute after:top-0 after:left-[10px] after:text-white after:bg-[#060010] after:overflow-hidden after:[clip-path:inset(0_0_0_0)] after:[text-shadow:var(--after-shadow)] after:animate-glitch-after " +
      "before:content-[attr(data-text)] before:absolute before:top-0 before:left-[-10px] before:text-white before:bg-[#060010] before:overflow-hidden before:[clip-path:inset(0_0_0_0)] before:[text-shadow:var(--before-shadow)] before:animate-glitch-before"
    : "after:content-[''] after:absolute after:top-0 after:left-[10px] after:text-white after:bg-[#060010] after:overflow-hidden after:[clip-path:inset(0_0_0_0)] after:opacity-0 " +
      "before:content-[''] before:absolute before:top-0 before:left-[-10px] before:text-white before:bg-[#060010] before:overflow-hidden before:[clip-path:inset(0_0_0_0)] before:opacity-0 " +
      "hover:after:content-[attr(data-text)] hover:after:opacity-100 hover:after:[text-shadow:var(--after-shadow)] hover:after:animate-glitch-after " +
      "hover:before:content-[attr(data-text)] hover:before:opacity-100 hover:before:[text-shadow:var(--before-shadow)] hover:before:animate-glitch-before";

  const combinedClasses = `${baseClasses} ${pseudoClasses} ${className}`;

  return (
    <div style={inlineStyles} data-text={children} className={combinedClasses}>
      {children}
    </div>
  );
};

// Wave Animation Component
export const WaveText = ({ 
  text, 
  speed = 500,
  className = '',
  style = {} 
}: {
  text: string;
  speed?: number;
  className?: string;
  style?: React.CSSProperties;
}) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex(prev => (prev + 1) % text.length);
    }, speed);

    return () => clearInterval(interval);
  }, [text.length, speed]);

  return (
    <span className={className} style={style}>
      {text.split('').map((char, index) => (
        <span
          key={index}
          className={`inline-block transition-transform duration-300 ${
            index === activeIndex ? 'animate-bounce' : ''
          }`}
          style={{
            transform: index === activeIndex ? 'translateY(-10px)' : 'translateY(0)',
          }}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </span>
  );
};

// Matrix Style Animation Component
export const MatrixText = ({ 
  text, 
  className = '',
  style = {} 
}: {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}) => {
  const [displayText, setDisplayText] = useState(text);
  const characters = '!@#$%^&*()_+-=[]{}|;:,.<>?';

  useEffect(() => {
    let iteration = 0;
    const interval = setInterval(() => {
      setDisplayText(text.split('').map((char, index) => {
        if (index < iteration) {
          return char;
        }
        return characters[Math.floor(Math.random() * characters.length)];
      }).join(''));

      if (iteration >= text.length) {
        clearInterval(interval);
      }

      iteration += 1 / 3;
    }, 30);

    return () => clearInterval(interval);
  }, [text]);

  return (
    <span 
      className={`font-mono ${className}`}
      style={{
        fontFamily: '"Martian Mono", monospace',
        color: '#00f8f1',
        textShadow: '0 0 10px #00f8f1',
        ...style
      }}
    >
      {displayText}
    </span>
  );
};

// Gradient Text Animation Component
export const GradientText = ({ 
  text, 
  gradients = ['#ff0000', '#00ff00', '#0000ff'],
  duration = 2000,
  className = '',
  style = {} 
}: {
  text: string;
  gradients?: string[];
  duration?: number;
  className?: string;
  style?: React.CSSProperties;
}) => {
  const [currentGradient, setCurrentGradient] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentGradient(prev => (prev + 1) % gradients.length);
    }, duration);

    return () => clearInterval(interval);
  }, [gradients.length, duration]);

  const createGradient = () => {
    const current = gradients[currentGradient];
    const next = gradients[(currentGradient + 1) % gradients.length];
    return `linear-gradient(45deg, ${current}, ${next})`;
  };

  return (
    <span 
      className={`bg-clip-text text-transparent transition-all duration-1000 ${className}`}
      style={{
        backgroundImage: createGradient(),
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        ...style
      }}
    >
      {text}
    </span>
  );
};

// Text Scramble Animation Component
export const ScrambleText = ({ 
  text, 
  speed = 50,
  className = '',
  style = {} 
}: {
  text: string;
  speed?: number;
  className?: string;
  style?: React.CSSProperties;
}) => {
  const [displayText, setDisplayText] = useState('');
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*';

  useEffect(() => {
    let frame = 0;
    const scramble = () => {
      setDisplayText(text.split('').map((char, index) => {
        if (frame > index * 3) return char;
        return chars[Math.floor(Math.random() * chars.length)];
      }).join(''));

      if (frame < text.length * 3) {
        frame++;
        setTimeout(scramble, speed);
      }
    };

    scramble();
  }, [text, speed]);

  return (
    <span className={className} style={style}>
      {displayText}
    </span>
  );
};

// Export all components
export const TextAnimations = {
  TypingAnimation,
  FadeInText,
  SlideInText,
  GlitchText,
  WaveText,
  MatrixText,
  GradientText,
  ScrambleText
};

export default TextAnimations;
