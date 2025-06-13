import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Image } from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { useAudio } from '@/contexts/AudioContext';

export function RecentlyPlayed() {
  const { colors } = useTheme();
  const { tracks, playTrack } = useAudio();

  // Mock recently played tracks - in a real app, this would come from storage
  const recentTracks = tracks.slice(0, 6);

  if (recentTracks.length === 0) {
    return null;
  }

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: colors.text }]}>Recently Played</Text>
      
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        {recentTracks.map((track) => (
          <Pressable
            key={track.id}
            style={[styles.trackCard, { backgroundColor: colors.surface }]}
            onPress={() => playTrack(track, recentTracks)}
          >
            <Image
              source={{ 
                uri: track.albumArt || 'https://images.pexels.com/photos/167092/pexels-photo-167092.jpeg?auto=compress&cs=tinysrgb&w=200'
              }}
              style={styles.albumArt}
            />
            <Text style={[styles.trackTitle, { color: colors.text }]} numberOfLines={1}>
              {track.title}
            </Text>
            <Text style={[styles.trackArtist, { color: colors.textSecondary }]} numberOfLines={1}>
              {track.artist}
            </Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 32,
  },
  title: {
    fontSize: 20,
    fontFamily: 'Inter-Bold',
    marginBottom: 16,
  },
  scrollView: {
    marginHorizontal: -20,
  },
  scrollContent: {
    paddingHorizontal: 20,
    gap: 16,
  },
  trackCard: {
    width: 140,
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  albumArt: {
    width: 100,
    height: 100,
    borderRadius: 8,
    marginBottom: 8,
  },
  trackTitle: {
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
    textAlign: 'center',
    marginBottom: 4,
  },
  trackArtist: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    textAlign: 'center',
  },
});