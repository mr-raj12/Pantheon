import React, { FC, CSSProperties } from "react";
import "./GlitchText.css";

interface GlitchTextProps {
  children: string;
  speed?: number;
  enableShadows?: boolean;
  enableOnHover?: boolean;
  className?: string;
}

interface CustomCSSProperties extends CSSProperties {
  "--after-duration": string;
  "--before-duration": string;
  "--after-shadow": string;
  "--before-shadow": string;
}

const GlitchText: FC<GlitchTextProps> = ({
  children,
  speed = 0.5,
  enableShadows = true,
  enableOnHover = false,
  className = "",
}) => {
  const inlineStyles: CustomCSSProperties = {
    "--after-duration": `${speed * 3}s`,
    "--before-duration": `${speed * 2}s`,
    "--after-shadow": enableShadows ? "-5px 0 red" : "none",
    "--before-shadow": enableShadows ? "5px 0 cyan" : "none",
  };

  const hoverClass = enableOnHover ? "enable-on-hover" : "";

  return (
    <div
      className={`glitch ${hoverClass} ${className}`}
      style={inlineStyles}
      data-text={children}
    >
      {children}
    </div>
  );
};

export { GlitchText };

// Placeholders for other animations
interface DummyAnimationProps {
  children: React.ReactNode;
  [key: string]: unknown;
}

const DummyAnimation: FC<DummyAnimationProps> = ({ children, ...props }) => <span {...props}>{children}</span>;

export const TypingAnimation = DummyAnimation;
export const FadeInText = DummyAnimation;
export const SlideInText = DummyAnimation;
export const WaveText = DummyAnimation;
export const MatrixText = DummyAnimation;
export const GradientText = DummyAnimation;
export const ScrambleText = DummyAnimation;

// Add default export for backward compatibility
export default GlitchText;
