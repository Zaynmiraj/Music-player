import React, { createContext, useContext, useState, useEffect } from 'react';
import { Audio } from 'expo-av';
import * as MediaLibrary from 'expo-media-library';

export interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: number;
  uri: string;
  albumArt?: string;
  genre?: string;
  year?: number;
}

interface AudioContextType {
  currentTrack: Track | null;
  isPlaying: boolean;
  position: number;
  duration: number;
  playbackRate: number;
  volume: number;
  tracks: Track[];
  currentPlaylist: Track[];
  currentIndex: number;
  isLoading: boolean;
  playTrack: (track: Track, playlist?: Track[]) => Promise<void>;
  pauseTrack: () => Promise<void>;
  resumeTrack: () => Promise<void>;
  stopTrack: () => Promise<void>;
  nextTrack: () => Promise<void>;
  previousTrack: () => Promise<void>;
  seekTo: (position: number) => Promise<void>;
  setVolume: (volume: number) => Promise<void>;
  loadTracks: () => Promise<void>;
  shuffle: boolean;
  repeat: 'off' | 'one' | 'all';
  toggleShuffle: () => void;
  toggleRepeat: () => void;
  // Sleep timer functionality
  sleepTimer: number | null;
  setSleepTimer: (minutes: number | null) => void;
  sleepTimerRemaining: number;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1.0);
  const [volume, setVolumeState] = useState(1.0);
  const [tracks, setTracks] = useState<Track[]>([]);
  const [currentPlaylist, setCurrentPlaylist] = useState<Track[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState<'off' | 'one' | 'all'>('off');
  
  // Sleep timer state
  const [sleepTimer, setSleepTimerState] = useState<number | null>(null);
  const [sleepTimerRemaining, setSleepTimerRemaining] = useState(0);
  const [sleepTimerInterval, setSleepTimerInterval] = useState<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return sound
      ? () => {
          sound.unloadAsync();
        }
      : undefined;
  }, [sound]);

  // Sleep timer effect
  useEffect(() => {
    if (sleepTimer && sleepTimer > 0) {
      setSleepTimerRemaining(sleepTimer * 60); // Convert minutes to seconds
      
      const interval = setInterval(() => {
        setSleepTimerRemaining((prev) => {
          if (prev <= 1) {
            // Timer finished, pause the music
            pauseTrack();
            setSleepTimerState(null);
            clearInterval(interval);
            setSleepTimerInterval(null);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      setSleepTimerInterval(interval);
    } else if (sleepTimerInterval) {
      clearInterval(sleepTimerInterval);
      setSleepTimerInterval(null);
      setSleepTimerRemaining(0);
    }

    return () => {
      if (sleepTimerInterval) {
        clearInterval(sleepTimerInterval);
      }
    };
  }, [sleepTimer]);

  const setSleepTimer = (minutes: number | null) => {
    if (sleepTimerInterval) {
      clearInterval(sleepTimerInterval);
      setSleepTimerInterval(null);
    }
    setSleepTimerState(minutes);
  };

  const loadTracks = async () => {
    try {
      setIsLoading(true);
      const { status } = await MediaLibrary.requestPermissionsAsync();
      
      if (status !== 'granted') {
        console.log('Media library permission denied');
        // Create mock tracks for demo purposes
        const mockTracks: Track[] = [
          {
            id: '1',
            title: 'Ambient Dreams',
            artist: 'Sleep Sounds',
            album: 'Peaceful Nights',
            duration: 180000, // 3 minutes
            uri: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav',
            albumArt: 'https://images.pexels.com/photos/167092/pexels-photo-167092.jpeg?auto=compress&cs=tinysrgb&w=400',
          },
          {
            id: '2',
            title: 'Ocean Waves',
            artist: 'Nature Sounds',
            album: 'Relaxation Collection',
            duration: 240000, // 4 minutes
            uri: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav',
            albumArt: 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=400',
          },
          {
            id: '3',
            title: 'Forest Rain',
            artist: 'Ambient Collective',
            album: 'Natural Harmony',
            duration: 300000, // 5 minutes
            uri: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav',
            albumArt: 'https://images.pexels.com/photos/1464375/pexels-photo-1464375.jpeg?auto=compress&cs=tinysrgb&w=400',
          },
        ];
        setTracks(mockTracks);
        return;
      }

      const media = await MediaLibrary.getAssetsAsync({
        mediaType: 'audio',
        first: 1000,
      });

      const loadedTracks: Track[] = media.assets.map((asset) => ({
        id: asset.id,
        title: asset.filename.replace(/\.[^/.]+$/, ""),
        artist: 'Unknown Artist',
        album: 'Unknown Album',
        duration: asset.duration,
        uri: asset.uri,
      }));

      setTracks(loadedTracks);
    } catch (error) {
      console.error('Error loading tracks:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const playTrack = async (track: Track, playlist?: Track[]) => {
    try {
      if (sound) {
        await sound.unloadAsync();
      }

      const { sound: newSound } = await Audio.Sound.createAsync(
        { uri: track.uri },
        { shouldPlay: true, volume: volume }
      );

      setSound(newSound);
      setCurrentTrack(track);
      setIsPlaying(true);

      if (playlist) {
        setCurrentPlaylist(playlist);
        setCurrentIndex(playlist.findIndex(t => t.id === track.id));
      }

      newSound.setOnPlaybackStatusUpdate((status) => {
        if (status.isLoaded) {
          setPosition(status.positionMillis || 0);
          setDuration(status.durationMillis || 0);
          setIsPlaying(status.isPlaying);

          if (status.didJustFinish) {
            handleTrackEnd();
          }
        }
      });
    } catch (error) {
      console.error('Error playing track:', error);
    }
  };

  const handleTrackEnd = async () => {
    if (repeat === 'one') {
      if (sound) {
        await sound.replayAsync();
      }
    } else if (repeat === 'all' || currentIndex < currentPlaylist.length - 1) {
      await nextTrack();
    } else {
      setIsPlaying(false);
    }
  };

  const pauseTrack = async () => {
    if (sound) {
      await sound.pauseAsync();
      setIsPlaying(false);
    }
  };

  const resumeTrack = async () => {
    if (sound) {
      await sound.playAsync();
      setIsPlaying(true);
    }
  };

  const stopTrack = async () => {
    if (sound) {
      await sound.stopAsync();
      setIsPlaying(false);
      setPosition(0);
    }
  };

  const nextTrack = async () => {
    if (currentPlaylist.length === 0) return;

    let nextIndex;
    if (shuffle) {
      nextIndex = Math.floor(Math.random() * currentPlaylist.length);
    } else {
      nextIndex = (currentIndex + 1) % currentPlaylist.length;
    }

    setCurrentIndex(nextIndex);
    await playTrack(currentPlaylist[nextIndex], currentPlaylist);
  };

  const previousTrack = async () => {
    if (currentPlaylist.length === 0) return;

    let prevIndex;
    if (shuffle) {
      prevIndex = Math.floor(Math.random() * currentPlaylist.length);
    } else {
      prevIndex = currentIndex === 0 ? currentPlaylist.length - 1 : currentIndex - 1;
    }

    setCurrentIndex(prevIndex);
    await playTrack(currentPlaylist[prevIndex], currentPlaylist);
  };

  const seekTo = async (positionMs: number) => {
    if (sound) {
      await sound.setPositionAsync(positionMs);
      setPosition(positionMs);
    }
  };

  const setVolume = async (newVolume: number) => {
    if (sound) {
      await sound.setVolumeAsync(newVolume);
      setVolumeState(newVolume);
    }
  };

  const toggleShuffle = () => {
    setShuffle(!shuffle);
  };

  const toggleRepeat = () => {
    const modes: Array<'off' | 'one' | 'all'> = ['off', 'one', 'all'];
    const currentModeIndex = modes.indexOf(repeat);
    const nextMode = modes[(currentModeIndex + 1) % modes.length];
    setRepeat(nextMode);
  };

  return (
    <AudioContext.Provider value={{
      currentTrack,
      isPlaying,
      position,
      duration,
      playbackRate,
      volume,
      tracks,
      currentPlaylist,
      currentIndex,
      isLoading,
      playTrack,
      pauseTrack,
      resumeTrack,
      stopTrack,
      nextTrack,
      previousTrack,
      seekTo,
      setVolume,
      loadTracks,
      shuffle,
      repeat,
      toggleShuffle,
      toggleRepeat,
      sleepTimer,
      setSleepTimer,
      sleepTimerRemaining,
    }}>
      {children}
    </AudioContext.Provider>
  );
}

export function useAudio() {
  const context = useContext(AudioContext);
  if (context === undefined) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
}