import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, FlatList, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, Grid, List, Filter } from 'lucide-react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { useAudio } from '@/contexts/AudioContext';
import { SearchBar } from '@/components/SearchBar';
import { TrackList } from '@/components/TrackList';

type ViewMode = 'list' | 'grid';
type FilterType = 'all' | 'songs' | 'albums' | 'artists';

export default function LibraryScreen() {
  const { colors } = useTheme();
  const { tracks, playTrack } = useAudio();
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [filter, setFilter] = useState<FilterType>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTracks = tracks.filter(track => {
    const matchesSearch = track.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         track.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         track.album.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  const filters = [
    { key: 'all', label: 'All' },
    { key: 'songs', label: 'Songs' },
    { key: 'albums', label: 'Albums' },
    { key: 'artists', label: 'Artists' },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Library</Text>
        
        <View style={styles.headerActions}>
          <Pressable 
            style={[styles.headerButton, { backgroundColor: colors.surface }]}
            onPress={() => setViewMode(viewMode === 'list' ? 'grid' : 'list')}
          >
            {viewMode === 'list' ? (
              <Grid size={20} color={colors.text} />
            ) : (
              <List size={20} color={colors.text} />
            )}
          </Pressable>
          
          <Pressable style={[styles.headerButton, { backgroundColor: colors.surface }]}>
            <Filter size={20} color={colors.text} />
          </Pressable>
        </View>
      </View>

      <SearchBar 
        value={searchQuery}
        onChangeText={setSearchQuery}
        placeholder="Search your music..."
      />

      <ScrollView 
        horizontal 
        style={styles.filtersContainer}
        showsHorizontalScrollIndicator={false}
      >
        {filters.map((filterItem) => (
          <Pressable
            key={filterItem.key}
            style={[
              styles.filterChip,
              {
                backgroundColor: filter === filterItem.key ? colors.primary : colors.surface,
              }
            ]}
            onPress={() => setFilter(filterItem.key as FilterType)}
          >
            <Text
              style={[
                styles.filterText,
                {
                  color: filter === filterItem.key ? colors.background : colors.text,
                }
              ]}
            >
              {filterItem.label}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      <TrackList 
        tracks={filteredTracks}
        viewMode={viewMode}
        onTrackPress={(track) => playTrack(track, filteredTracks)}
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
  headerActions: {
    flexDirection: 'row',
    gap: 8,
  },
  headerButton: {
    padding: 12,
    borderRadius: 12,
  },
  filtersContainer: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
  },
  filterText: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
  },
});