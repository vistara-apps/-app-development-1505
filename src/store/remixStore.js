import { useState, useCallback } from 'react';

// Mock data
const mockTracks = [
  {
    id: 1,
    title: "Midnight Vibes",
    artist: "AI Producer",
    audioUrl: "#",
    duration: 180,
    tags: ["chill", "electronic", "ambient"]
  }
];

const mockSocialFeed = [
  {
    id: 1,
    title: "Sunset Remix",
    description: "Added some tropical vibes to this classic track",
    user: {
      displayName: "MusicMaker",
      profilePicUrl: ""
    },
    timeAgo: "2h ago",
    likes: 23,
    comments: 5,
    isLiked: false,
    tags: ["tropical", "remix", "chill"]
  },
  {
    id: 2,
    title: "Bass Drop Evolution",
    description: "Took this ambient piece and gave it some serious energy",
    user: {
      displayName: "BeatDropper",
      profilePicUrl: ""
    },
    timeAgo: "4h ago",
    likes: 89,
    comments: 12,
    isLiked: true,
    tags: ["bass", "electronic", "energy"]
  }
];

// Global state hook
export function useRemixStore() {
  const [currentTrack, setCurrentTrack] = useState(mockTracks[0]);
  const [effects, setEffects] = useState({
    tempo: 1,
    pitch: 0,
    reverb: 0,
    distortion: 0
  });
  const [socialFeed, setSocialFeed] = useState(mockSocialFeed);
  const [userSamples, setUserSamples] = useState([]);

  const updateEffect = useCallback((effectId, value) => {
    setEffects(prev => ({
      ...prev,
      [effectId]: value
    }));
  }, []);

  const generateAIRemix = useCallback(async () => {
    // Simulate AI generation
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Update current track with new "AI-generated" version
    setCurrentTrack(prev => ({
      ...prev,
      title: prev.title + " (AI Remix)",
      artist: "AI x " + prev.artist
    }));
  }, []);

  const toggleLike = useCallback((remixId) => {
    setSocialFeed(prev => prev.map(remix => 
      remix.id === remixId 
        ? { 
            ...remix, 
            isLiked: !remix.isLiked,
            likes: remix.isLiked ? remix.likes - 1 : remix.likes + 1
          }
        : remix
    ));
  }, []);

  const addComment = useCallback((remixId, comment) => {
    setSocialFeed(prev => prev.map(remix => 
      remix.id === remixId 
        ? { ...remix, comments: remix.comments + 1 }
        : remix
    ));
  }, []);

  const addUserSample = useCallback((sample) => {
    setUserSamples(prev => [...prev, sample]);
  }, []);

  return {
    currentTrack,
    setCurrentTrack,
    effects,
    updateEffect,
    generateAIRemix,
    socialFeed,
    toggleLike,
    addComment,
    userSamples,
    addUserSample
  };
}