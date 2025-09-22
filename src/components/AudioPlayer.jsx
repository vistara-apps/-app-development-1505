import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { AudioWaveform } from './AudioWaveform';

export function AudioPlayer({ track }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
    };
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleSeek = (e) => {
    const audio = audioRef.current;
    const rect = e.currentTarget.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    audio.currentTime = percent * duration;
  };

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-4">
      <audio ref={audioRef} src={track.audioUrl} />
      
      {/* Track Info */}
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center">
          <div className="text-lg">🎵</div>
        </div>
        <div className="flex-1">
          <h3 className="font-semibold">{track.title}</h3>
          <p className="text-sm text-muted">by {track.artist}</p>
        </div>
      </div>

      {/* Waveform */}
      <AudioWaveform isPlaying={isPlaying} />

      {/* Progress Bar */}
      <div 
        className="w-full h-2 bg-surface-light rounded-full cursor-pointer"
        onClick={handleSeek}
      >
        <div 
          className="h-full bg-gradient-to-r from-accent to-primary rounded-full transition-all duration-150"
          style={{ width: `${(currentTime / duration) * 100 || 0}%` }}
        />
      </div>

      {/* Time Display */}
      <div className="flex justify-between text-sm text-muted">
        <span>{formatTime(currentTime)}</span>
        <span>{formatTime(duration)}</span>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-4">
        <button className="p-2 rounded-full hover:bg-surface-light transition-colors">
          <SkipBack className="w-5 h-5" />
        </button>
        
        <button
          onClick={togglePlay}
          className="p-3 rounded-full bg-gradient-to-r from-accent to-primary hover:shadow-glow transition-all duration-200"
        >
          {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
        </button>
        
        <button className="p-2 rounded-full hover:bg-surface-light transition-colors">
          <SkipForward className="w-5 h-5" />
        </button>
      </div>

      {/* Volume Control */}
      <div className="flex items-center gap-2">
        <Volume2 className="w-4 h-4 text-muted" />
        <input
          type="range"
          min="0"
          max="1"
          step="0.1"
          value={volume}
          onChange={(e) => {
            setVolume(e.target.value);
            if (audioRef.current) {
              audioRef.current.volume = e.target.value;
            }
          }}
          className="flex-1 h-1 bg-surface-light rounded-lg appearance-none cursor-pointer"
        />
      </div>
    </div>
  );
}