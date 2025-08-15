"use client";
import React from "react";
import Image from "next/image";
import styles from "./ShinyLoader.module.css";

interface ShinyLoaderProps {
  src: string;
  alt?: string;
  size?: number; // optional, default 200
}

const ShinyLoader: React.FC<ShinyLoaderProps> = ({ src, alt = "Loader", size = 200 }) => {
  return (
    <div className={styles.loader} style={{ width: size, height: size }}>
      <Image
        src={src}
        alt={alt}
        width={size}
        height={size}
        className={styles.image}
      />
    </div>
  );
};

export default ShinyLoader;
