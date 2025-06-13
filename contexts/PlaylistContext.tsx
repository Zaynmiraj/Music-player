import React, { createContext, useContext, useState } from 'react';
import { Track } from './AudioContext';

export interface Playlist {
  id: string;
  name: string;
  tracks: Track[];
  coverArt?: string;
  createdAt: Date;
  isSmartPlaylist?: boolean;
}

interface PlaylistContextType {
  playlists: Playlist[];
  createPlaylist: (name: string, tracks?: Track[]) => void;
  deletePlaylist: (id: string) => void;
  addTrackToPlaylist: (playlistId: string, track: Track) => void;
  removeTrackFromPlaylist: (playlistId: string, trackId: string) => void;
  updatePlaylist: (id: string, updates: Partial<Playlist>) => void;
}

const PlaylistContext = createContext<PlaylistContextType | undefined>(undefined);

export function PlaylistProvider({ children }: { children: React.ReactNode }) {
  const [playlists, setPlaylists] = useState<Playlist[]>([
    {
      id: 'favorites',
      name: 'Favorites',
      tracks: [],
      coverArt: 'https://images.pexels.com/photos/1464375/pexels-photo-1464375.jpeg?auto=compress&cs=tinysrgb&w=400',
      createdAt: new Date(),
      isSmartPlaylist: true,
    },
    {
      id: 'recently-played',
      name: 'Recently Played',
      tracks: [],
      coverArt: 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=400',
      createdAt: new Date(),
      isSmartPlaylist: true,
    },
  ]);

  const createPlaylist = (name: string, tracks: Track[] = []) => {
    const newPlaylist: Playlist = {
      id: Date.now().toString(),
      name,
      tracks,
      createdAt: new Date(),
      coverArt: tracks[0]?.albumArt || 'https://images.pexels.com/photos/167092/pexels-photo-167092.jpeg?auto=compress&cs=tinysrgb&w=400',
    };

    setPlaylists(prev => [...prev, newPlaylist]);
  };

  const deletePlaylist = (id: string) => {
    setPlaylists(prev => prev.filter(playlist => playlist.id !== id && !playlist.isSmartPlaylist));
  };

  const addTrackToPlaylist = (playlistId: string, track: Track) => {
    setPlaylists(prev => prev.map(playlist => {
      if (playlist.id === playlistId) {
        const trackExists = playlist.tracks.some(t => t.id === track.id);
        if (!trackExists) {
          return {
            ...playlist,
            tracks: [...playlist.tracks, track],
          };
        }
      }
      return playlist;
    }));
  };

  const removeTrackFromPlaylist = (playlistId: string, trackId: string) => {
    setPlaylists(prev => prev.map(playlist => {
      if (playlist.id === playlistId) {
        return {
          ...playlist,
          tracks: playlist.tracks.filter(track => track.id !== trackId),
        };
      }
      return playlist;
    }));
  };

  const updatePlaylist = (id: string, updates: Partial<Playlist>) => {
    setPlaylists(prev => prev.map(playlist => 
      playlist.id === id ? { ...playlist, ...updates } : playlist
    ));
  };

  return (
    <PlaylistContext.Provider value={{
      playlists,
      createPlaylist,
      deletePlaylist,
      addTrackToPlaylist,
      removeTrackFromPlaylist,
      updatePlaylist,
    }}>
      {children}
    </PlaylistContext.Provider>
  );
}

export function usePlaylist() {
  const context = useContext(PlaylistContext);
  if (context === undefined) {
    throw new Error('usePlaylist must be used within a PlaylistProvider');
  }
  return context;
}