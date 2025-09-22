import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Upload, Music, Zap } from 'lucide-react';

export function NavHeader({ onUpload }) {
  return (
    <header className="bg-surface border-b border-surface-light px-4 py-3">
      <div className="max-w-md mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center">
            <Music className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-semibold">RemixFlow</h1>
            <p className="text-xs text-muted">AI Music Remixing</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={onUpload}
            className="p-2 rounded-lg bg-accent hover:bg-accent/80 transition-colors"
            title="Upload Audio"
          >
            <Upload className="w-4 h-4" />
          </button>
          <ConnectButton />
        </div>
      </div>
    </header>
  );
}