import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, Pressable, Dimensions } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { Play, Pause, SkipForward, SkipBack, Heart, MoreVertical } from 'lucide-react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { useAudio } from '@/contexts/AudioContext';
import { AudioVisualizer } from './AudioVisualizer';
import { ProgressBar } from './ProgressBar';
import Animated, { useSharedValue, useAnimatedStyle, withTiming } from 'react-native-reanimated';

const { width } = Dimensions.get('window');

export function NowPlayingCard() {
  const { colors, isDark } = useTheme();
  const { 
    currentTrack, 
    isPlaying, 
    playTrack, 
    pauseTrack, 
    resumeTrack, 
    nextTrack, 
    previousTrack 
  } = useAudio();
  
  const [isLiked, setIsLiked] = useState(false);
  const scale = useSharedValue(1);

  const handlePlayPause = async () => {
    scale.value = withTiming(0.9, { duration: 100 }, () => {
      scale.value = withTiming(1, { duration: 100 });
    });

    if (isPlaying) {
      await pauseTrack();
    } else {
      await resumeTrack();
    }
  };

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  if (!currentTrack) return null;

  return (
    <View style={styles.container}>
      <BlurView intensity={isDark ? 20 : 80} style={styles.card}>
        <LinearGradient
          colors={[colors.primary + '20', colors.secondary + '15', 'transparent']}
          style={styles.cardGradient}
        >
          <View style={styles.albumArtContainer}>
            <Image
              source={{ 
                uri: currentTrack.albumArt || 'https://images.pexels.com/photos/167092/pexels-photo-167092.jpeg?auto=compress&cs=tinysrgb&w=400'
              }}
              style={styles.albumArt}
            />
            <AudioVisualizer isPlaying={isPlaying} />
          </View>

          <View style={styles.trackInfo}>
            <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>
              {currentTrack.title}
            </Text>
            <Text style={[styles.artist, { color: colors.textSecondary }]} numberOfLines={1}>
              {currentTrack.artist}
            </Text>
          </View>

          <ProgressBar />

          <View style={styles.controls}>
            <Pressable 
              style={styles.controlButton}
              onPress={() => setIsLiked(!isLiked)}
            >
              <Heart 
                size={24} 
                color={isLiked ? colors.error : colors.textSecondary}
                fill={isLiked ? colors.error : 'transparent'}
              />
            </Pressable>

            <Pressable style={styles.controlButton} onPress={previousTrack}>
              <SkipBack size={28} color={colors.text} />
            </Pressable>

            <Animated.View style={animatedStyle}>
              <Pressable 
                style={[styles.playButton, { backgroundColor: colors.primary }]}
                onPress={handlePlayPause}
              >
                {isPlaying ? (
                  <Pause size={32} color={colors.background} />
                ) : (
                  <Play size={32} color={colors.background} />
                )}
              </Pressable>
            </Animated.View>

            <Pressable style={styles.controlButton} onPress={nextTrack}>
              <SkipForward size={28} color={colors.text} />
            </Pressable>

            <Pressable style={styles.controlButton}>
              <MoreVertical size={24} color={colors.textSecondary} />
            </Pressable>
          </View>
        </LinearGradient>
      </BlurView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  card: {
    borderRadius: 24,
    overflow: 'hidden',
  },
  cardGradient: {
    padding: 24,
  },
  albumArtContainer: {
    alignItems: 'center',
    marginBottom: 24,
    position: 'relative',
  },
  albumArt: {
    width: width * 0.6,
    height: width * 0.6,
    borderRadius: 20,
    marginBottom: 16,
  },
  trackInfo: {
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontFamily: 'Inter-Bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  artist: {
    fontSize: 16,
    fontFamily: 'Inter-Medium',
    textAlign: 'center',
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 24,
  },
  controlButton: {
    padding: 12,
  },
  playButton: {
    width: 68,
    height: 68,
    borderRadius: 34,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
});