import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Modal, Pressable, ScrollView } from 'react-native';
import { BlurView } from 'expo-blur';
import { X, Clock, Moon, Pause } from 'lucide-react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { useAudio } from '@/contexts/AudioContext';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming,
  withRepeat,
  interpolate
} from 'react-native-reanimated';

interface SleepTimerModalProps {
  visible: boolean;
  onClose: () => void;
}

const timerPresets = [
  { label: '5 minutes', minutes: 5 },
  { label: '10 minutes', minutes: 10 },
  { label: '15 minutes', minutes: 15 },
  { label: '30 minutes', minutes: 30 },
  { label: '45 minutes', minutes: 45 },
  { label: '1 hour', minutes: 60 },
  { label: '1.5 hours', minutes: 90 },
  { label: '2 hours', minutes: 120 },
];

export function SleepTimerModal({ visible, onClose }: SleepTimerModalProps) {
  const { colors, isDark } = useTheme();
  const { pauseTrack } = useAudio();
  const [selectedMinutes, setSelectedMinutes] = useState<number | null>(null);
  const [isActive, setIsActive] = useState(false);
  const [remainingTime, setRemainingTime] = useState(0);
  const [timerInterval, setTimerInterval] = useState<NodeJS.Timeout | null>(null);

  const pulseAnimation = useSharedValue(0);
  const progressAnimation = useSharedValue(0);

  useEffect(() => {
    if (isActive) {
      pulseAnimation.value = withRepeat(
        withTiming(1, { duration: 2000 }),
        -1,
        true
      );
    } else {
      pulseAnimation.value = withTiming(0, { duration: 300 });
    }
  }, [isActive]);

  useEffect(() => {
    if (isActive && remainingTime > 0) {
      const totalTime = selectedMinutes! * 60;
      progressAnimation.value = withTiming(
        1 - (remainingTime / totalTime),
        { duration: 1000 }
      );
    }
  }, [remainingTime, isActive, selectedMinutes]);

  const startTimer = (minutes: number) => {
    setSelectedMinutes(minutes);
    setRemainingTime(minutes * 60);
    setIsActive(true);

    const interval = setInterval(() => {
      setRemainingTime((prev) => {
        if (prev <= 1) {
          // Timer finished
          pauseTrack();
          setIsActive(false);
          clearInterval(interval);
          setTimerInterval(null);
          onClose();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    setTimerInterval(interval);
  };

  const stopTimer = () => {
    if (timerInterval) {
      clearInterval(timerInterval);
      setTimerInterval(null);
    }
    setIsActive(false);
    setRemainingTime(0);
    setSelectedMinutes(null);
    progressAnimation.value = withTiming(0, { duration: 300 });
  };

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  const pulseStyle = useAnimatedStyle(() => {
    const scale = interpolate(pulseAnimation.value, [0, 1], [1, 1.1]);
    const opacity = interpolate(pulseAnimation.value, [0, 1], [0.7, 1]);
    
    return {
      transform: [{ scale }],
      opacity,
    };
  });

  const progressStyle = useAnimatedStyle(() => {
    const rotation = interpolate(progressAnimation.value, [0, 1], [0, 360]);
    
    return {
      transform: [{ rotate: `${rotation}deg` }],
    };
  });

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <BlurView intensity={isDark ? 20 : 80} style={styles.modalContent}>
          <View style={styles.header}>
            <View style={styles.headerIcon}>
              <Moon size={24} color={colors.primary} />
            </View>
            <Text style={[styles.title, { color: colors.text }]}>Sleep Timer</Text>
            <Pressable style={styles.closeButton} onPress={onClose}>
              <X size={24} color={colors.textSecondary} />
            </Pressable>
          </View>

          {!isActive ? (
            <>
              <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
                Choose how long you want to listen before the music stops
              </Text>

              <ScrollView style={styles.presetsContainer} showsVerticalScrollIndicator={false}>
                <View style={styles.presetsGrid}>
                  {timerPresets.map((preset) => (
                    <Pressable
                      key={preset.minutes}
                      style={[
                        styles.presetButton,
                        { backgroundColor: colors.surface }
                      ]}
                      onPress={() => startTimer(preset.minutes)}
                    >
                      <Clock size={20} color={colors.primary} />
                      <Text style={[styles.presetText, { color: colors.text }]}>
                        {preset.label}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              </ScrollView>
            </>
          ) : (
            <View style={styles.activeTimerContainer}>
              <Animated.View style={[styles.timerCircle, pulseStyle]}>
                <View style={[styles.timerCircleInner, { backgroundColor: colors.surface }]}>
                  <Animated.View 
                    style={[
                      styles.progressRing, 
                      { borderColor: colors.primary },
                      progressStyle
                    ]} 
                  />
                  <View style={styles.timerContent}>
                    <Moon size={32} color={colors.primary} />
                    <Text style={[styles.timerText, { color: colors.text }]}>
                      {formatTime(remainingTime)}
                    </Text>
                    <Text style={[styles.timerLabel, { color: colors.textSecondary }]}>
                      remaining
                    </Text>
                  </View>
                </View>
              </Animated.View>

              <Text style={[styles.activeTimerInfo, { color: colors.textSecondary }]}>
                Music will stop automatically when the timer reaches zero
              </Text>

              <Pressable
                style={[styles.stopButton, { backgroundColor: colors.error }]}
                onPress={stopTimer}
              >
                <Pause size={20} color={colors.background} />
                <Text style={[styles.stopButtonText, { color: colors.background }]}>
                  Stop Timer
                </Text>
              </Pressable>
            </View>
          )}
        </BlurView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '90%',
    maxWidth: 400,
    borderRadius: 24,
    overflow: 'hidden',
    padding: 24,
    maxHeight: '80%',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  headerIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(99, 102, 241, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  title: {
    flex: 1,
    fontSize: 20,
    fontFamily: 'Inter-Bold',
  },
  closeButton: {
    padding: 4,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 20,
  },
  presetsContainer: {
    maxHeight: 400,
  },
  presetsGrid: {
    gap: 12,
  },
  presetButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    gap: 12,
  },
  presetText: {
    fontSize: 16,
    fontFamily: 'Inter-Medium',
  },
  activeTimerContainer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  timerCircle: {
    width: 200,
    height: 200,
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
  },
  timerCircleInner: {
    width: 180,
    height: 180,
    borderRadius: 90,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  progressRing: {
    position: 'absolute',
    width: 190,
    height: 190,
    borderRadius: 95,
    borderWidth: 3,
    borderStyle: 'dashed',
  },
  timerContent: {
    alignItems: 'center',
    gap: 8,
  },
  timerText: {
    fontSize: 24,
    fontFamily: 'Inter-Bold',
  },
  timerLabel: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  activeTimerInfo: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 20,
  },
  stopButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
    gap: 8,
  },
  stopButtonText: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
  },
});