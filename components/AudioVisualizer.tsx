import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withRepeat,
  withSequence,
} from 'react-native-reanimated';
import { useTheme } from '@/contexts/ThemeContext';

interface AudioVisualizerProps {
  isPlaying: boolean;
}

export function AudioVisualizer({ isPlaying }: AudioVisualizerProps) {
  const { colors } = useTheme();
  
  const bar1Height = useSharedValue(8);
  const bar2Height = useSharedValue(12);
  const bar3Height = useSharedValue(16);
  const bar4Height = useSharedValue(10);
  const bar5Height = useSharedValue(14);

  useEffect(() => {
    if (isPlaying) {
      bar1Height.value = withRepeat(
        withSequence(
          withTiming(20, { duration: 400 }),
          withTiming(8, { duration: 400 })
        ),
        -1,
        false
      );
      
      bar2Height.value = withRepeat(
        withSequence(
          withTiming(28, { duration: 500 }),
          withTiming(12, { duration: 500 })
        ),
        -1,
        false
      );
      
      bar3Height.value = withRepeat(
        withSequence(
          withTiming(32, { duration: 300 }),
          withTiming(16, { duration: 300 })
        ),
        -1,
        false
      );
      
      bar4Height.value = withRepeat(
        withSequence(
          withTiming(24, { duration: 450 }),
          withTiming(10, { duration: 450 })
        ),
        -1,
        false
      );
      
      bar5Height.value = withRepeat(
        withSequence(
          withTiming(26, { duration: 350 }),
          withTiming(14, { duration: 350 })
        ),
        -1,
        false
      );
    } else {
      bar1Height.value = withTiming(8, { duration: 200 });
      bar2Height.value = withTiming(12, { duration: 200 });
      bar3Height.value = withTiming(16, { duration: 200 });
      bar4Height.value = withTiming(10, { duration: 200 });
      bar5Height.value = withTiming(14, { duration: 200 });
    }
  }, [isPlaying]);

  const bar1Style = useAnimatedStyle(() => {
    return {
      height: bar1Height.value,
      backgroundColor: colors.primary,
    };
  });

  const bar2Style = useAnimatedStyle(() => {
    return {
      height: bar2Height.value,
      backgroundColor: colors.secondary,
    };
  });

  const bar3Style = useAnimatedStyle(() => {
    return {
      height: bar3Height.value,
      backgroundColor: colors.primary,
    };
  });

  const bar4Style = useAnimatedStyle(() => {
    return {
      height: bar4Height.value,
      backgroundColor: colors.secondary,
    };
  });

  const bar5Style = useAnimatedStyle(() => {
    return {
      height: bar5Height.value,
      backgroundColor: colors.primary,
    };
  });

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.bar, bar1Style]} />
      <Animated.View style={[styles.bar, bar2Style]} />
      <Animated.View style={[styles.bar, bar3Style]} />
      <Animated.View style={[styles.bar, bar4Style]} />
      <Animated.View style={[styles.bar, bar5Style]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    height: 40,
    gap: 3,
  },
  bar: {
    width: 4,
    borderRadius: 2,
    minHeight: 8,
  },
});