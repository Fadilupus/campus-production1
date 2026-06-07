import React, { useMemo } from 'react';

export default function WaveformDivider({ className = "" }) {
  const path = useMemo(() => {
    const points = [];
    const segments = 80;
    for (let i = 0; i <= segments; i++) {
      const x = (i / segments) * 1200;
      const y = 20 + Math.sin(i * 0.3) * 8 + Math.sin(i * 0.7) * 4 + Math.sin(i * 1.5) * 2;
      points.push(`${i === 0 ? 'M' : 'L'}${x},${y}`);
    }
    return points.join(' ');
  }, []);

  return (
    <div className={`w-full overflow-hidden ${className}`}>
      <svg
        viewBox="0 0 1200 40"
        className="w-full h-8"
        preserveAspectRatio="none"
      >
        <path
          d={path}
          fill="none"
          stroke="hsl(var(--border))"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}