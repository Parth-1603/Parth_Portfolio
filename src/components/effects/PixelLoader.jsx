import React, { useEffect, useState } from 'react';

export function PixelLoader({ onDone }) {
  const cols = 12;
  const rows = 8;
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setHidden(true);
      onDone?.();
      return undefined;
    }

    const t = setTimeout(() => {
      setHidden(true);
      onDone?.();
    }, 620);
    return () => clearTimeout(t);
  }, [onDone]);

  if (hidden) return null;

  return (
    <div className="pixel-loader" role="status" aria-label="loading">
      <div
        className="pixel-loader-grid"
        style={{
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
          gridTemplateRows: `repeat(${rows}, 1fr)`,
        }}
      >
        {Array.from({ length: cols * rows }).map((_, i) => {
          const delay = ((i * 37) % 19) * 18;
          return (
            <div
              key={i}
              className="pixel-loader-cell"
              style={{ animationDelay: `${delay}ms` }}
            />
          );
        })}
      </div>
    </div>
  );
}
