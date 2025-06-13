import React from 'react';
import { View, Text, Image, StyleSheet, Pressable } from 'react-native';
import { BlurView } from 'expo-blur';
import { Play, Pause, SkipForward } from 'lucide-react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { useAudio } from '@/contexts/AudioContext';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

export function MiniPlayer() {
  const { colors, isDark } = useTheme();
  const { currentTrack, isPlaying, pauseTrack, resumeTrack, nextTrack } = useAudio();
  const translateY = useSharedValue(0);

  const handlePlayPause = async () => {
    translateY.value = withTiming(-2, { duration: 100 }, () => {
      translateY.value = withTiming(0, { duration: 100 });
    });

    if (isPlaying) {
      await pauseTrack();
    } else {
      await resumeTrack();
    }
  };

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: translateY.value }],
    };
  });

  if (!currentTrack) return null;

  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      <BlurView intensity={isDark ? 30 : 90} style={styles.player}>
        <View style={styles.content}>
          <Image
            source={{ 
              uri: currentTrack.albumArt || 'https://images.pexels.com/photos/167092/pexels-photo-167092.jpeg?auto=compress&cs=tinysrgb&w=100'
            }}
            style={styles.albumArt}
          />
          
          <View style={styles.trackInfo}>
            <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>
              {currentTrack.title}
            </Text>
            <Text style={[styles.artist, { color: colors.textSecondary }]} numberOfLines={1}>
              {currentTrack.artist}
            </Text>
          </View>

          <View style={styles.controls}>
            <Pressable style={styles.controlButton} onPress={handlePlayPause}>
              {isPlaying ? (
                <Pause size={20} color={colors.text} />
              ) : (
                <Play size={20} color={colors.text} />
              )}
            </Pressable>
            
            <Pressable style={styles.controlButton} onPress={nextTrack}>
              <SkipForward size={20} color={colors.text} />
            </Pressable>
          </View>
        </View>
      </BlurView>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 100,
    left: 20,
    right: 20,
  },
  player: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },
  albumArt: {
    width: 48,
    height: 48,
    borderRadius: 8,
    marginRight: 12,
  },
  trackInfo: {
    flex: 1,
    marginRight: 12,
  },
  title: {
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
    marginBottom: 2,
  },
  artist: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  controlButton: {
    padding: 8,
    marginLeft: 4,
  },
});