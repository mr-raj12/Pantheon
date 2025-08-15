"use client";
import React from "react";
import styles from "./ShinyLoader.module.css";

interface ShinyLoaderProps {
  src: string;
  alt?: string;
  size?: number; // optional, default 200
}

const ShinyLoader: React.FC<ShinyLoaderProps> = ({ src, alt = "Loader", size = 200 }) => {
  return (
    <div
      className={styles.loader}
      style={{
        width: size,
        height: size,
        WebkitMaskImage: `url(${src})`,
        WebkitMaskRepeat: "no-repeat",
        WebkitMaskSize: "contain",
        WebkitMaskPosition: "center",
        maskImage: `url(${src})`,
        maskRepeat: "no-repeat",
        maskSize: "contain",
        maskPosition: "center",
      }}
      aria-label={alt}
    >
      <div className={styles.shine} />
    </div>
  );
};

export default ShinyLoader;
