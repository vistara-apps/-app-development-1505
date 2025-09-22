import React, { useState } from 'react';
import { NavHeader } from './components/NavHeader';
import { AudioPlayer } from './components/AudioPlayer';
import { RemixTools } from './components/RemixTools';
import { SocialFeed } from './components/SocialFeed';
import { UploadModal } from './components/UploadModal';
import { useRemixStore } from './store/remixStore';

function App() {
  const [showUpload, setShowUpload] = useState(false);
  const [activeTab, setActiveTab] = useState('remix');
  const { currentTrack } = useRemixStore();

  return (
    <div className="min-h-screen bg-bg text-text">
      <NavHeader onUpload={() => setShowUpload(true)} />
      
      <div className="px-4 py-6 max-w-md mx-auto space-y-6">
        {/* Current Track Display */}
        {currentTrack && (
          <div className="bg-surface rounded-lg p-4 shadow-card">
            <AudioPlayer track={currentTrack} />
          </div>
        )}

        {/* Tab Navigation */}
        <div className="flex bg-surface rounded-lg p-1">
          <button
            onClick={() => setActiveTab('remix')}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all duration-200 ${
              activeTab === 'remix'
                ? 'bg-primary text-white shadow-glow'
                : 'text-muted hover:text-text'
            }`}
          >
            Remix Tools
          </button>
          <button
            onClick={() => setActiveTab('social')}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all duration-200 ${
              activeTab === 'social'
                ? 'bg-primary text-white shadow-glow'
                : 'text-muted hover:text-text'
            }`}
          >
            Social Feed
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 'remix' && <RemixTools />}
        {activeTab === 'social' && <SocialFeed />}
      </div>

      {/* Upload Modal */}
      {showUpload && (
        <UploadModal onClose={() => setShowUpload(false)} />
      )}
    </div>
  );
}

export default App;