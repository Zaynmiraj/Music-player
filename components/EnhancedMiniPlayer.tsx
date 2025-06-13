import React from 'react';
import { View, Text, Image, StyleSheet, Pressable } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { Play, Pause, SkipForward, Heart } from 'lucide-react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { useAudio } from '@/contexts/AudioContext';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring,
  withTiming,
  interpolate
} from 'react-native-reanimated';

export function EnhancedMiniPlayer() {
  const { colors, isDark } = useTheme();
  const { currentTrack, isPlaying, pauseTrack, resumeTrack, nextTrack } = useAudio();
  
  const translateY = useSharedValue(0);
  const scale = useSharedValue(1);
  const progressAnimation = useSharedValue(0);

  React.useEffect(() => {
    if (isPlaying) {
      progressAnimation.value = withTiming(1, { duration: 2000 });
    } else {
      progressAnimation.value = withTiming(0, { duration: 300 });
    }
  }, [isPlaying]);

  const handlePlayPause = async () => {
    translateY.value = withSpring(-2, {}, () => {
      translateY.value = withSpring(0);
    });
    
    scale.value = withSpring(0.95, {}, () => {
      scale.value = withSpring(1);
    });

    if (isPlaying) {
      await pauseTrack();
    } else {
      await resumeTrack();
    }
  };

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateY: translateY.value },
        { scale: scale.value }
      ],
    };
  });

  const progressStyle = useAnimatedStyle(() => {
    const width = interpolate(progressAnimation.value, [0, 1], [0, 100]);
    return {
      width: `${width}%`,
    };
  });

  if (!currentTrack) return null;

  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      <BlurView intensity={isDark ? 40 : 95} style={styles.player}>
        <LinearGradient
          colors={[colors.primary + '10', colors.secondary + '05', 'transparent']}
          style={styles.gradient}
        >
          {/* Progress Bar */}
          <View style={[styles.progressBar, { backgroundColor: colors.border }]}>
            <Animated.View 
              style={[
                styles.progressFill, 
                { backgroundColor: colors.primary },
                progressStyle
              ]} 
            />
          </View>

          <View style={styles.content}>
            {/* Album Art with Glow Effect */}
            <View style={styles.albumArtContainer}>
              <View style={[styles.albumArtGlow, { backgroundColor: colors.primary + '20' }]} />
              <Image
                source={{ 
                  uri: currentTrack.albumArt || 'https://images.pexels.com/photos/167092/pexels-photo-167092.jpeg?auto=compress&cs=tinysrgb&w=200'
                }}
                style={styles.albumArt}
              />
            </View>
            
            {/* Track Info */}
            <View style={styles.trackInfo}>
              <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>
                {currentTrack.title}
              </Text>
              <Text style={[styles.artist, { color: colors.textSecondary }]} numberOfLines={1}>
                {currentTrack.artist}
              </Text>
            </View>

            {/* Controls */}
            <View style={styles.controls}>
              <Pressable style={styles.controlButton}>
                <Heart size={18} color={colors.textSecondary} />
              </Pressable>
              
              <Pressable 
                style={[styles.playButton, { backgroundColor: colors.primary + '20' }]} 
                onPress={handlePlayPause}
              >
                {isPlaying ? (
                  <Pause size={20} color={colors.primary} />
                ) : (
                  <Play size={20} color={colors.primary} />
                )}
              </Pressable>
              
              <Pressable style={styles.controlButton} onPress={nextTrack}>
                <SkipForward size={18} color={colors.textSecondary} />
              </Pressable>
            </View>
          </View>
        </LinearGradient>
      </BlurView>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 100,
    left: 16,
    right: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  player: {
    borderRadius: 20,
    overflow: 'hidden',
  },
  gradient: {
    position: 'relative',
  },
  progressBar: {
    height: 2,
    width: '100%',
  },
  progressFill: {
    height: '100%',
    borderRadius: 1,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  albumArtContainer: {
    position: 'relative',
    marginRight: 16,
  },
  albumArtGlow: {
    position: 'absolute',
    width: 56,
    height: 56,
    borderRadius: 12,
    opacity: 0.3,
    transform: [{ scale: 1.1 }],
  },
  albumArt: {
    width: 52,
    height: 52,
    borderRadius: 10,
  },
  trackInfo: {
    flex: 1,
    marginRight: 16,
  },
  title: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    marginBottom: 2,
  },
  artist: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  controlButton: {
    padding: 8,
  },
  playButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
});