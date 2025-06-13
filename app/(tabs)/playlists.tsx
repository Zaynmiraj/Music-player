import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Image, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Plus, Music, Clock, Shuffle, Heart, MoreVertical, Trash2 } from 'lucide-react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { useAudio } from '@/contexts/AudioContext';
import { usePlaylist } from '@/contexts/PlaylistContext';
import { CreatePlaylistModal } from '@/components/CreatePlaylistModal';

export default function PlaylistsScreen() {
  const { colors } = useTheme();
  const { tracks, playTrack } = useAudio();
  const { playlists, deletePlaylist } = usePlaylist();
  const [showCreateModal, setShowCreateModal] = useState(false);

  const formatDuration = (duration: number) => {
    const hours = Math.floor(duration / 3600000);
    const minutes = Math.floor((duration % 3600000) / 60000);
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  };

  const handlePlaylistPress = (playlist: any) => {
    const playlistTracks = playlist.tracks.length > 0 ? playlist.tracks : tracks.slice(0, 5);
    if (playlistTracks.length > 0) {
      playTrack(playlistTracks[0], playlistTracks);
    }
  };

  const handleDeletePlaylist = (playlistId: string, playlistName: string) => {
    Alert.alert(
      'Delete Playlist',
      `Are you sure you want to delete "${playlistName}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: () => deletePlaylist(playlistId)
        }
      ]
    );
  };

  const handleShuffleAll = () => {
    if (tracks.length > 0) {
      const randomIndex = Math.floor(Math.random() * tracks.length);
      playTrack(tracks[randomIndex], tracks);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Playlists</Text>
        <Pressable 
          style={[styles.createButton, { backgroundColor: colors.primary }]}
          onPress={() => setShowCreateModal(true)}
        >
          <Plus size={20} color={colors.background} />
        </Pressable>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <Pressable 
            style={[styles.quickAction, { backgroundColor: colors.surface }]}
            onPress={handleShuffleAll}
          >
            <View style={[styles.quickActionIcon, { backgroundColor: colors.primary + '20' }]}>
              <Shuffle size={24} color={colors.primary} />
            </View>
            <View style={styles.quickActionText}>
              <Text style={[styles.quickActionTitle, { color: colors.text }]}>
                Shuffle All
              </Text>
              <Text style={[styles.quickActionSubtitle, { color: colors.textSecondary }]}>
                {tracks.length} songs
              </Text>
            </View>
          </Pressable>

          <Pressable style={[styles.quickAction, { backgroundColor: colors.surface }]}>
            <View style={[styles.quickActionIcon, { backgroundColor: colors.error + '20' }]}>
              <Heart size={24} color={colors.error} />
            </View>
            <View style={styles.quickActionText}>
              <Text style={[styles.quickActionTitle, { color: colors.text }]}>
                Liked Songs
              </Text>
              <Text style={[styles.quickActionSubtitle, { color: colors.textSecondary }]}>
                Your favorites
              </Text>
            </View>
          </Pressable>
        </View>

        {/* Playlists Grid */}
        <View style={styles.playlistsGrid}>
          {playlists.map((playlist) => (
            <View key={playlist.id} style={[styles.playlistCard, { backgroundColor: colors.surface }]}>
              <Pressable
                style={styles.playlistContent}
                onPress={() => handlePlaylistPress(playlist)}
              >
                <Image
                  source={{ uri: playlist.coverArt }}
                  style={styles.playlistCover}
                />
                
                <View style={styles.playlistInfo}>
                  <Text style={[styles.playlistName, { color: colors.text }]} numberOfLines={1}>
                    {playlist.name}
                  </Text>
                  
                  <View style={styles.playlistMeta}>
                    <Music size={12} color={colors.textSecondary} />
                    <Text style={[styles.playlistMetaText, { color: colors.textSecondary }]}>
                      {playlist.tracks.length} songs
                    </Text>
                  </View>
                  
                  <View style={styles.playlistMeta}>
                    <Clock size={12} color={colors.textSecondary} />
                    <Text style={[styles.playlistMetaText, { color: colors.textSecondary }]}>
                      {formatDuration(playlist.tracks.reduce((total, track) => total + track.duration, 0))}
                    </Text>
                  </View>

                  {playlist.isSmartPlaylist && (
                    <View style={[styles.smartBadge, { backgroundColor: colors.primary + '20' }]}>
                      <Text style={[styles.smartBadgeText, { color: colors.primary }]}>
                        Smart
                      </Text>
                    </View>
                  )}
                </View>
              </Pressable>

              {!playlist.isSmartPlaylist && (
                <Pressable 
                  style={styles.moreButton}
                  onPress={() => handleDeletePlaylist(playlist.id, playlist.name)}
                >
                  <Trash2 size={16} color={colors.error} />
                </Pressable>
              )}
            </View>
          ))}
        </View>
      </ScrollView>

      <CreatePlaylistModal 
        visible={showCreateModal}
        onClose={() => setShowCreateModal(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  title: {
    fontSize: 28,
    fontFamily: 'Inter-Bold',
  },
  createButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  quickActions: {
    gap: 12,
    marginBottom: 32,
  },
  quickAction: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
  },
  quickActionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  quickActionText: {
    flex: 1,
  },
  quickActionTitle: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    marginBottom: 2,
  },
  quickActionSubtitle: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
  },
  playlistsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    paddingBottom: 120,
  },
  playlistCard: {
    width: '47%',
    borderRadius: 16,
    position: 'relative',
    overflow: 'hidden',
  },
  playlistContent: {
    padding: 16,
  },
  playlistCover: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 12,
    marginBottom: 12,
  },
  playlistInfo: {
    gap: 6,
  },
  playlistName: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
  },
  playlistMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  playlistMetaText: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
  },
  smartBadge: {
    position: 'absolute',
    top: -16,
    right: -16,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  smartBadgeText: {
    fontSize: 10,
    fontFamily: 'Inter-SemiBold',
    textTransform: 'uppercase',
  },
  moreButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});