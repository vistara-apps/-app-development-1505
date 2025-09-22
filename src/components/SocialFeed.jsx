import React, { useState } from 'react';
import { Heart, MessageCircle, Share, Users, DollarSign } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { useRemixStore } from '../store/remixStore';

export function SocialFeed() {
  const [showTipModal, setShowTipModal] = useState(null);
  const { createSession } = usePaymentContext();
  const { socialFeed, addComment, toggleLike } = useRemixStore();

  const handleTip = async (remixId) => {
    try {
      await createSession();
      setShowTipModal(null);
      // Show success message
    } catch (error) {
      console.error('Tipping failed:', error);
    }
  };

  return (
    <div className="space-y-4">
      {socialFeed.map((remix) => (
        <div key={remix.id} className="bg-surface rounded-lg p-4 space-y-3">
          {/* User Info */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center">
              <span className="text-sm font-semibold">
                {remix.user.displayName.charAt(0)}
              </span>
            </div>
            <div className="flex-1">
              <h4 className="font-medium">{remix.user.displayName}</h4>
              <p className="text-xs text-muted">{remix.timeAgo}</p>
            </div>
            <button
              onClick={() => setShowTipModal(remix.id)}
              className="p-2 rounded-lg bg-surface-light hover:bg-accent/20 transition-colors"
              title="Tip Creator"
            >
              <DollarSign className="w-4 h-4" />
            </button>
          </div>

          {/* Remix Info */}
          <div>
            <h3 className="font-semibold">{remix.title}</h3>
            <p className="text-sm text-muted">{remix.description}</p>
            <div className="flex flex-wrap gap-1 mt-2">
              {remix.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs bg-surface-light px-2 py-1 rounded-full"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Waveform Preview */}
          <div className="flex items-center justify-center gap-1 h-12 bg-surface-light rounded-lg">
            {Array.from({ length: 20 }).map((_, i) => (
              <div
                key={i}
                className="w-1 bg-accent rounded-full"
                style={{ height: `${Math.random() * 80 + 20}%` }}
              />
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between pt-2 border-t border-surface-light">
            <div className="flex items-center gap-4">
              <button
                onClick={() => toggleLike(remix.id)}
                className={`flex items-center gap-1 text-sm transition-colors ${
                  remix.isLiked ? 'text-danger' : 'text-muted hover:text-text'
                }`}
              >
                <Heart className={`w-4 h-4 ${remix.isLiked ? 'fill-current' : ''}`} />
                {remix.likes}
              </button>
              
              <button className="flex items-center gap-1 text-sm text-muted hover:text-text transition-colors">
                <MessageCircle className="w-4 h-4" />
                {remix.comments}
              </button>
              
              <button className="flex items-center gap-1 text-sm text-muted hover:text-text transition-colors">
                <Share className="w-4 h-4" />
                Share
              </button>
            </div>
            
            <button className="flex items-center gap-1 text-sm bg-primary/20 text-primary px-3 py-1 rounded-full hover:bg-primary/30 transition-colors">
              <Users className="w-4 h-4" />
              Collaborate
            </button>
          </div>
        </div>
      ))}

      {/* Tip Modal */}
      {showTipModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface rounded-lg p-6 w-full max-w-sm space-y-4">
            <h3 className="text-lg font-semibold">Tip Creator</h3>
            <p className="text-muted">Support this creator with crypto tips</p>
            
            <div className="grid grid-cols-3 gap-2">
              {['$0.50', '$1.00', '$2.00'].map((amount) => (
                <button
                  key={amount}
                  onClick={() => handleTip(showTipModal)}
                  className="py-2 px-3 bg-surface-light rounded-lg hover:bg-primary/20 transition-colors"
                >
                  {amount}
                </button>
              ))}
            </div>
            
            <div className="flex gap-2">
              <button
                onClick={() => setShowTipModal(null)}
                className="flex-1 py-2 px-4 bg-surface-light rounded-lg hover:bg-surface transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => handleTip(showTipModal)}
                className="flex-1 py-2 px-4 bg-gradient-to-r from-accent to-primary rounded-lg hover:shadow-glow transition-all duration-200"
              >
                Custom Tip
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}