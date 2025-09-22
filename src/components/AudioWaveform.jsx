import React from 'react';

export function AudioWaveform({ isPlaying }) {
  const bars = Array.from({ length: 40 }, (_, i) => {
    const height = Math.random() * 60 + 20;
    return height;
  });

  return (
    <div className="flex items-end justify-center gap-1 h-20 px-4">
      {bars.map((height, index) => (
        <div
          key={index}
          className={`w-1 bg-gradient-to-t from-accent to-primary rounded-full transition-all duration-200 ${
            isPlaying ? 'waveform-bar' : ''
          }`}
          style={{
            height: `${height}%`,
            animationDelay: `${index * 0.05}s`
          }}
        />
      ))}
    </div>
  );
}