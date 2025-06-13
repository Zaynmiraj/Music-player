import React from 'react';
import { View, Text, StyleSheet, FlatList, Pressable, Image } from 'react-native';
import { MoreVertical, Play } from 'lucide-react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { useAudio, Track } from '@/contexts/AudioContext';

interface TrackListProps {
  tracks: Track[];
  viewMode: 'list' | 'grid';
  onTrackPress: (track: Track) => void;
}

export function TrackList({ tracks, viewMode, onTrackPress }: TrackListProps) {
  const { colors } = useTheme();
  const { currentTrack, isPlaying } = useAudio();

  const formatDuration = (duration: number) => {
    const minutes = Math.floor(duration / 60000);
    const seconds = Math.floor((duration % 60000) / 1000);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const renderListItem = ({ item }: { item: Track }) => {
    const isCurrentTrack = currentTrack?.id === item.id;

    return (
      <Pressable
        style={[
          styles.listItem,
          {
            backgroundColor: isCurrentTrack ? colors.primary + '10' : 'transparent',
          }
        ]}
        onPress={() => onTrackPress(item)}
      >
        <Image
          source={{ 
            uri: item.albumArt || 'https://images.pexels.com/photos/167092/pexels-photo-167092.jpeg?auto=compress&cs=tinysrgb&w=100'
          }}
          style={styles.listAlbumArt}
        />
        
        <View style={styles.listTrackInfo}>
          <Text 
            style={[
              styles.listTrackTitle, 
              { 
                color: isCurrentTrack ? colors.primary : colors.text 
              }
            ]} 
            numberOfLines={1}
          >
            {item.title}
          </Text>
          <Text style={[styles.listTrackArtist, { color: colors.textSecondary }]} numberOfLines={1}>
            {item.artist} • {item.album}
          </Text>
        </View>

        <Text style={[styles.duration, { color: colors.textSecondary }]}>
          {formatDuration(item.duration)}
        </Text>

        <Pressable style={styles.moreButton}>
          <MoreVertical size={20} color={colors.textSecondary} />
        </Pressable>

        {isCurrentTrack && isPlaying && (
          <View style={[styles.playingIndicator, { backgroundColor: colors.primary }]}>
            <Play size={12} color={colors.background} fill={colors.background} />
          </View>
        )}
      </Pressable>
    );
  };

  const renderGridItem = ({ item }: { item: Track }) => {
    const isCurrentTrack = currentTrack?.id === item.id;

    return (
      <Pressable
        style={[
          styles.gridItem,
          { backgroundColor: colors.surface }
        ]}
        onPress={() => onTrackPress(item)}
      >
        <Image
          source={{ 
            uri: item.albumArt || 'https://images.pexels.com/photos/167092/pexels-photo-167092.jpeg?auto=compress&cs=tinysrgb&w=200'
          }}
          style={styles.gridAlbumArt}
        />
        
        <Text 
          style={[
            styles.gridTrackTitle, 
            { 
              color: isCurrentTrack ? colors.primary : colors.text 
            }
          ]} 
          numberOfLines={2}
        >
          {item.title}
        </Text>
        <Text style={[styles.gridTrackArtist, { color: colors.textSecondary }]} numberOfLines={1}>
          {item.artist}
        </Text>

        {isCurrentTrack && isPlaying && (
          <View style={[styles.gridPlayingIndicator, { backgroundColor: colors.primary }]}>
            <Play size={10} color={colors.background} fill={colors.background} />
          </View>
        )}
      </Pressable>
    );
  };

  if (tracks.length === 0) {
    return (
      <View style={styles.emptyState}>
        <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
          No music found
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      data={tracks}
      renderItem={viewMode === 'list' ? renderListItem : renderGridItem}
      keyExtractor={(item) => item.id}
      numColumns={viewMode === 'grid' ? 2 : 1}
      key={viewMode}
      contentContainerStyle={[
        styles.listContainer,
        viewMode === 'grid' && styles.gridContainer
      ]}
      showsVerticalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({
  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 120,
  },
  gridContainer: {
    gap: 16,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 60,
  },
  emptyText: {
    fontSize: 16,
    fontFamily: 'Inter-Medium',
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 12,
    marginBottom: 8,
    position: 'relative',
  },
  listAlbumArt: {
    width: 48,
    height: 48,
    borderRadius: 8,
    marginRight: 12,
  },
  listTrackInfo: {
    flex: 1,
    marginRight: 12,
  },
  listTrackTitle: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    marginBottom: 4,
  },
  listTrackArtist: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
  },
  duration: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    marginRight: 8,
  },
  moreButton: {
    padding: 8,
  },
  playingIndicator: {
    position: 'absolute',
    right: 8,
    top: 8,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gridItem: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    position: 'relative',
  },
  gridAlbumArt: {
    width: 120,
    height: 120,
    borderRadius: 12,
    marginBottom: 12,
  },
  gridTrackTitle: {
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
    textAlign: 'center',
    marginBottom: 4,
  },
  gridTrackArtist: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    textAlign: 'center',
  },
  gridPlayingIndicator: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 16,
    height: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
});