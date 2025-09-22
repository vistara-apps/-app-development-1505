import React, { useState } from 'react';
import { Sliders, Zap, Music2, Volume, Layers, Shuffle } from 'lucide-react';
import { useRemixStore } from '../store/remixStore';

export function RemixTools() {
  const { effects, updateEffect, generateAIRemix } = useRemixStore();
  const [isGenerating, setIsGenerating] = useState(false);

  const handleAIGenerate = async () => {
    setIsGenerating(true);
    try {
      await generateAIRemix();
    } finally {
      setIsGenerating(false);
    }
  };

  const effectControls = [
    {
      id: 'tempo',
      name: 'Tempo',
      icon: Music2,
      min: 0.5,
      max: 2,
      step: 0.1,
      unit: 'x'
    },
    {
      id: 'pitch',
      name: 'Pitch',
      icon: Volume,
      min: -12,
      max: 12,
      step: 1,
      unit: 'st'
    },
    {
      id: 'reverb',
      name: 'Reverb',
      icon: Layers,
      min: 0,
      max: 100,
      step: 1,
      unit: '%'
    },
    {
      id: 'distortion',
      name: 'Distortion',
      icon: Zap,
      min: 0,
      max: 100,
      step: 1,
      unit: '%'
    }
  ];

  return (
    <div className="space-y-6">
      {/* AI Generation */}
      <div className="bg-surface rounded-lg p-4 space-y-3">
        <h3 className="font-semibold flex items-center gap-2">
          <Zap className="w-5 h-5 text-accent" />
          AI Remix Generator
        </h3>
        <button
          onClick={handleAIGenerate}
          disabled={isGenerating}
          className="w-full py-3 bg-gradient-to-r from-accent to-primary rounded-lg font-medium hover:shadow-glow transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isGenerating ? (
            <div className="flex items-center justify-center gap-2">
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Generating Remix...
            </div>
          ) : (
            'Generate AI Remix'
          )}
        </button>
        <p className="text-xs text-muted">
          AI will analyze your track and suggest unique remix variations
        </p>
      </div>

      {/* Manual Controls */}
      <div className="bg-surface rounded-lg p-4 space-y-4">
        <h3 className="font-semibold flex items-center gap-2">
          <Sliders className="w-5 h-5 text-accent" />
          Manual Controls
        </h3>
        
        {effectControls.map((control) => {
          const Icon = control.icon;
          const value = effects[control.id] || (control.id === 'tempo' ? 1 : 0);
          
          return (
            <div key={control.id} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Icon className="w-4 h-4 text-muted" />
                  <span className="text-sm font-medium">{control.name}</span>
                </div>
                <span className="text-sm text-muted">
                  {value}{control.unit}
                </span>
              </div>
              
              <input
                type="range"
                min={control.min}
                max={control.max}
                step={control.step}
                value={value}
                onChange={(e) => updateEffect(control.id, parseFloat(e.target.value))}
                className="w-full h-2 bg-surface-light rounded-lg appearance-none cursor-pointer slider"
              />
              
              <div className="flex justify-between text-xs text-muted">
                <span>{control.min}{control.unit}</span>
                <span>{control.max}{control.unit}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Presets */}
      <div className="bg-surface rounded-lg p-4 space-y-3">
        <h3 className="font-semibold flex items-center gap-2">
          <Shuffle className="w-5 h-5 text-accent" />
          Quick Presets
        </h3>
        
        <div className="grid grid-cols-2 gap-2">
          {[
            { name: 'Chill', effects: { tempo: 0.8, reverb: 30, pitch: -2 } },
            { name: 'Energy', effects: { tempo: 1.3, distortion: 20, pitch: 2 } },
            { name: 'Deep', effects: { pitch: -5, reverb: 60, tempo: 0.9 } },
            { name: 'Bright', effects: { pitch: 5, distortion: 10, tempo: 1.1 } }
          ].map((preset) => (
            <button
              key={preset.name}
              onClick={() => {
                Object.entries(preset.effects).forEach(([key, value]) => {
                  updateEffect(key, value);
                });
              }}
              className="py-2 px-3 bg-surface-light rounded-lg text-sm hover:bg-primary/20 transition-colors"
            >
              {preset.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}