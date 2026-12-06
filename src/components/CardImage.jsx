import { useState } from "react";

// Shows the image. If it fails to load (no internet / wrong path),
// it falls back to a colored block with an emoji.
export default function CardImage({ src, alt, emoji, color, children }) {
  // Remember WHICH image failed, so a different image gets a fresh try
  const [failedSrc, setFailedSrc] = useState(null);
  const showFallback = !src || failedSrc === src;

  return (
    <div
      className="card-media"
      style={showFallback ? { background: color } : undefined}
      role={showFallback ? "img" : undefined}
      aria-label={showFallback ? alt : undefined}
    >
      {showFallback ? (
        <span className="card-emoji" aria-hidden="true">{emoji}</span>
      ) : (
        <img
          src={src}
          alt={alt}
          width="600"
          height="400"
          loading="lazy"
          decoding="async"
          onError={() => setFailedSrc(src)}
        />
      )}
      {children}
    </div>
  );
}