import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, Pressable, Dimensions } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { 
  Play, 
  Pause, 
  SkipForward, 
  SkipBack, 
  Heart, 
  MoreVertical,
  Shuffle,
  Repeat,
  Volume2,
  List
} from 'lucide-react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { useAudio } from '@/contexts/AudioContext';
import { AudioVisualizer } from './AudioVisualizer';
import { ProgressBar } from './ProgressBar';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming,
  withSpring,
  interpolate
} from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');

export function AdvancedPlayer() {
  const { colors, isDark } = useTheme();
  const { 
    currentTrack, 
    isPlaying, 
    pauseTrack, 
    resumeTrack, 
    nextTrack, 
    previousTrack,
    shuffle,
    repeat,
    toggleShuffle,
    toggleRepeat
  } = useAudio();
  
  const [isLiked, setIsLiked] = useState(false);
  const [showQueue, setShowQueue] = useState(false);
  
  const scale = useSharedValue(1);
  const rotation = useSharedValue(0);
  const heartScale = useSharedValue(1);

  const handlePlayPause = async () => {
    scale.value = withSpring(0.9, {}, () => {
      scale.value = withSpring(1);
    });

    if (isPlaying) {
      await pauseTrack();
    } else {
      await resumeTrack();
    }
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
    heartScale.value = withSpring(1.3, {}, () => {
      heartScale.value = withSpring(1);
    });
  };

  const handleShuffle = () => {
    toggleShuffle();
    rotation.value = withTiming(rotation.value + 360, { duration: 500 });
  };

  const animatedPlayButtonStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  const animatedHeartStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: heartScale.value }],
    };
  });

  const animatedShuffleStyle = useAnimatedStyle(() => {
    const rotateZ = interpolate(rotation.value, [0, 360], [0, 360]);
    return {
      transform: [{ rotate: `${rotateZ}deg` }],
    };
  });

  if (!currentTrack) return null;

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[colors.primary + '30', colors.secondary + '20', colors.background]}
        style={styles.gradient}
      >
        <BlurView intensity={isDark ? 30 : 90} style={styles.playerContainer}>
          {/* Album Art Section */}
          <View style={styles.albumSection}>
            <View style={styles.albumArtContainer}>
              <Image
                source={{ 
                  uri: currentTrack.albumArt || 'https://images.pexels.com/photos/167092/pexels-photo-167092.jpeg?auto=compress&cs=tinysrgb&w=600'
                }}
                style={styles.albumArt}
              />
              <View style={styles.visualizerOverlay}>
                <AudioVisualizer isPlaying={isPlaying} />
              </View>
            </View>
          </View>

          {/* Track Info */}
          <View style={styles.trackInfo}>
            <Text style={[styles.trackTitle, { color: colors.text }]} numberOfLines={2}>
              {currentTrack.title}
            </Text>
            <Text style={[styles.trackArtist, { color: colors.textSecondary }]} numberOfLines={1}>
              {currentTrack.artist}
            </Text>
            <Text style={[styles.trackAlbum, { color: colors.textSecondary }]} numberOfLines={1}>
              {currentTrack.album}
            </Text>
          </View>

          {/* Progress Bar */}
          <View style={styles.progressSection}>
            <ProgressBar />
          </View>

          {/* Secondary Controls */}
          <View style={styles.secondaryControls}>
            <Animated.View style={animatedShuffleStyle}>
              <Pressable 
                style={[
                  styles.secondaryButton,
                  { backgroundColor: shuffle ? colors.primary + '20' : 'transparent' }
                ]}
                onPress={handleShuffle}
              >
                <Shuffle 
                  size={20} 
                  color={shuffle ? colors.primary : colors.textSecondary} 
                />
              </Pressable>
            </Animated.View>

            <Animated.View style={animatedHeartStyle}>
              <Pressable style={styles.secondaryButton} onPress={handleLike}>
                <Heart 
                  size={20} 
                  color={isLiked ? colors.error : colors.textSecondary}
                  fill={isLiked ? colors.error : 'transparent'}
                />
              </Pressable>
            </Animated.View>

            <Pressable style={styles.secondaryButton}>
              <Volume2 size={20} color={colors.textSecondary} />
            </Pressable>

            <Pressable 
              style={[
                styles.secondaryButton,
                { backgroundColor: repeat !== 'off' ? colors.primary + '20' : 'transparent' }
              ]}
              onPress={toggleRepeat}
            >
              <Repeat 
                size={20} 
                color={repeat !== 'off' ? colors.primary : colors.textSecondary} 
              />
              {repeat === 'one' && (
                <View style={[styles.repeatIndicator, { backgroundColor: colors.primary }]}>
                  <Text style={[styles.repeatText, { color: colors.background }]}>1</Text>
                </View>
              )}
            </Pressable>

            <Pressable style={styles.secondaryButton} onPress={() => setShowQueue(!showQueue)}>
              <List size={20} color={colors.textSecondary} />
            </Pressable>
          </View>

          {/* Main Controls */}
          <View style={styles.mainControls}>
            <Pressable style={styles.controlButton} onPress={previousTrack}>
              <SkipBack size={32} color={colors.text} />
            </Pressable>

            <Animated.View style={animatedPlayButtonStyle}>
              <Pressable 
                style={[styles.playButton, { backgroundColor: colors.primary }]}
                onPress={handlePlayPause}
              >
                {isPlaying ? (
                  <Pause size={36} color={colors.background} />
                ) : (
                  <Play size={36} color={colors.background} />
                )}
              </Pressable>
            </Animated.View>

            <Pressable style={styles.controlButton} onPress={nextTrack}>
              <SkipForward size={32} color={colors.text} />
            </Pressable>
          </View>

          {/* Additional Actions */}
          <View style={styles.additionalActions}>
            <Pressable style={styles.actionButton}>
              <MoreVertical size={24} color={colors.textSecondary} />
            </Pressable>
          </View>
        </BlurView>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  playerContainer: {
    flex: 1,
    padding: 24,
    justifyContent: 'space-between',
  },
  albumSection: {
    alignItems: 'center',
    marginTop: 40,
  },
  albumArtContainer: {
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 16,
  },
  albumArt: {
    width: width * 0.75,
    height: width * 0.75,
    borderRadius: 24,
  },
  visualizerOverlay: {
    position: 'absolute',
    bottom: -20,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  trackInfo: {
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 20,
  },
  trackTitle: {
    fontSize: 28,
    fontFamily: 'Inter-Bold',
    textAlign: 'center',
    marginBottom: 8,
    lineHeight: 34,
  },
  trackArtist: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    textAlign: 'center',
    marginBottom: 4,
  },
  trackAlbum: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    textAlign: 'center',
  },
  progressSection: {
    marginVertical: 20,
  },
  secondaryControls: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginBottom: 20,
  },
  secondaryButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  repeatIndicator: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 16,
    height: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  repeatText: {
    fontSize: 10,
    fontFamily: 'Inter-Bold',
  },
  mainControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 40,
    marginBottom: 20,
  },
  controlButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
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
  additionalActions: {
    alignItems: 'center',
  },
  actionButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
});