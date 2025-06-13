import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { useAudio } from '@/contexts/AudioContext';

export function ProgressBar() {
  const { colors } = useTheme();
  const { position, duration, seekTo } = useAudio();

  const formatTime = (timeMs: number) => {
    const totalSeconds = Math.floor(timeMs / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const handleSeek = (event: any) => {
    const { locationX } = event.nativeEvent;
    const { width } = event.target.getBoundingClientRect?.() || { width: 300 };
    const newPosition = (locationX / width) * duration;
    seekTo(newPosition);
  };

  const progress = duration > 0 ? position / duration : 0;

  return (
    <View style={styles.container}>
      <Pressable style={styles.progressContainer} onPress={handleSeek}>
        <View style={[styles.progressTrack, { backgroundColor: colors.border }]}>
          <View 
            style={[
              styles.progressFill, 
              { 
                backgroundColor: colors.primary,
                width: `${progress * 100}%`
              }
            ]} 
          />
          <View 
            style={[
              styles.progressThumb, 
              { 
                backgroundColor: colors.primary,
                left: `${progress * 100}%`
              }
            ]} 
          />
        </View>
      </Pressable>
      
      <View style={styles.timeContainer}>
        <Text style={[styles.timeText, { color: colors.textSecondary }]}>
          {formatTime(position)}
        </Text>
        <Text style={[styles.timeText, { color: colors.textSecondary }]}>
          {formatTime(duration)}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 16,
  },
  progressContainer: {
    paddingVertical: 12,
  },
  progressTrack: {
    height: 4,
    borderRadius: 2,
    position: 'relative',
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
  progressThumb: {
    position: 'absolute',
    top: -4,
    width: 12,
    height: 12,
    borderRadius: 6,
    marginLeft: -6,
  },
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  timeText: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
  },
});