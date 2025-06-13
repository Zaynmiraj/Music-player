import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ImageBackground, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@/contexts/ThemeContext';
import { useAudio } from '@/contexts/AudioContext';
import { AdvancedPlayer } from '@/components/AdvancedPlayer';
import { EnhancedMiniPlayer } from '@/components/EnhancedMiniPlayer';
import { RecentlyPlayed } from '@/components/RecentlyPlayed';
import { QuickActions } from '@/components/QuickActions';
import { LinearGradient } from 'expo-linear-gradient';
import { Maximize2 } from 'lucide-react-native';

export default function HomeScreen() {
  const { colors, wallpaper } = useTheme();
  const { loadTracks, currentTrack } = useAudio();
  const [showFullPlayer, setShowFullPlayer] = useState(false);

  useEffect(() => {
    loadTracks();
  }, []);

  const backgroundContent = (
    <LinearGradient
      colors={[colors.primary + '15', colors.secondary + '08', colors.background]}
      style={styles.gradient}
    >
      <SafeAreaView style={styles.container}>
        {showFullPlayer && currentTrack ? (
          <AdvancedPlayer />
        ) : (
          <>
            <View style={styles.content}>
              <QuickActions />
              <RecentlyPlayed />
            </View>
            
            {currentTrack && (
              <>
                <EnhancedMiniPlayer />
                <Pressable 
                  style={[styles.expandButton, { backgroundColor: colors.primary }]}
                  onPress={() => setShowFullPlayer(true)}
                >
                  <Maximize2 size={16} color={colors.background} />
                </Pressable>
              </>
            )}
          </>
        )}
        
        {showFullPlayer && (
          <Pressable 
            style={styles.collapseArea}
            onPress={() => setShowFullPlayer(false)}
          />
        )}
      </SafeAreaView>
    </LinearGradient>
  );

  if (wallpaper) {
    return (
      <ImageBackground source={{ uri: wallpaper }} style={styles.backgroundImage}>
        <View style={[styles.overlay, { backgroundColor: colors.background + 'DD' }]}>
          {backgroundContent}
        </View>
      </ImageBackground>
    );
  }

  return backgroundContent;
}

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
  },
  overlay: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  expandButton: {
    position: 'absolute',
    bottom: 140,
    right: 20,
    width: 36,
    height: 36,
    borderRadius: 18,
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
  collapseArea: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 60,
  },
});