import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Music, Shuffle, Radio, Clock } from 'lucide-react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { useAudio } from '@/contexts/AudioContext';
import { SleepTimerModal } from './SleepTimerModal';

export function QuickActions() {
  const { colors } = useTheme();
  const { tracks, playTrack } = useAudio();
  const [showSleepTimer, setShowSleepTimer] = useState(false);

  const handleShuffleAll = async () => {
    if (tracks.length > 0) {
      const randomIndex = Math.floor(Math.random() * tracks.length);
      await playTrack(tracks[randomIndex], tracks);
    }
  };

  const quickActions = [
    {
      icon: Music,
      title: 'My Music',
      subtitle: `${tracks.length} songs`,
      onPress: () => {},
    },
    {
      icon: Shuffle,
      title: 'Shuffle All',
      subtitle: 'Random playback',
      onPress: handleShuffleAll,
    },
    {
      icon: Radio,
      title: 'Radio',
      subtitle: 'Discover new music',
      onPress: () => {},
    },
    {
      icon: Clock,
      title: 'Sleep Timer',
      subtitle: 'Set automatic stop',
      onPress: () => setShowSleepTimer(true),
    },
  ];

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: colors.text }]}>Quick Actions</Text>
      
      <View style={styles.grid}>
        {quickActions.map((action, index) => (
          <Pressable
            key={index}
            style={[styles.actionCard, { backgroundColor: colors.surface }]}
            onPress={action.onPress}
          >
            <View style={[styles.iconContainer, { backgroundColor: colors.primary + '20' }]}>
              <action.icon size={24} color={colors.primary} />
            </View>
            <Text style={[styles.actionTitle, { color: colors.text }]}>
              {action.title}
            </Text>
            <Text style={[styles.actionSubtitle, { color: colors.textSecondary }]}>
              {action.subtitle}
            </Text>
          </Pressable>
        ))}
      </View>

      <SleepTimerModal 
        visible={showSleepTimer}
        onClose={() => setShowSleepTimer(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 32,
  },
  title: {
    fontSize: 24,
    fontFamily: 'Inter-Bold',
    marginBottom: 20,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  actionCard: {
    flex: 1,
    minWidth: '45%',
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  actionTitle: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    marginBottom: 4,
    textAlign: 'center',
  },
  actionSubtitle: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    textAlign: 'center',
  },
});