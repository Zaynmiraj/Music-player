import React, { useState } from 'react';
import { View, Text, StyleSheet, Modal, Pressable, ScrollView, Image, Alert } from 'react-native';
import { BlurView } from 'expo-blur';
import { X, Image as ImageIcon, Check } from 'lucide-react-native';
import { useTheme } from '@/contexts/ThemeContext';
import * as ImagePicker from 'expo-image-picker';

interface WallpaperPickerProps {
  visible: boolean;
  onClose: () => void;
}

const presetWallpapers = [
  'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/167092/pexels-photo-167092.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/1464375/pexels-photo-1464375.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/1552617/pexels-photo-1552617.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/2693208/pexels-photo-2693208.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/1629236/pexels-photo-1629236.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/1694000/pexels-photo-1694000.jpeg?auto=compress&cs=tinysrgb&w=800',
];

export function WallpaperPicker({ visible, onClose }: WallpaperPickerProps) {
  const { colors, isDark, wallpaper, setCustomWallpaper } = useTheme();
  const [selectedWallpaper, setSelectedWallpaper] = useState<string | null>(wallpaper);

  const pickCustomImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [9, 16],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        setSelectedWallpaper(result.assets[0].uri);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to pick image');
    }
  };

  const applyWallpaper = () => {
    setCustomWallpaper(selectedWallpaper || '');
    onClose();
    Alert.alert('Success', 'Wallpaper applied successfully!');
  };

  const removeWallpaper = () => {
    setSelectedWallpaper(null);
    setCustomWallpaper('');
    onClose();
    Alert.alert('Success', 'Wallpaper removed successfully!');
  };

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
            <View style={[styles.headerIcon, { backgroundColor: colors.primary + '20' }]}>
              <ImageIcon size={24} color={colors.primary} />
            </View>
            <Text style={[styles.title, { color: colors.text }]}>Choose Wallpaper</Text>
            <Pressable style={styles.closeButton} onPress={onClose}>
              <X size={24} color={colors.textSecondary} />
            </Pressable>
          </View>

          <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
            <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
              PRESET WALLPAPERS
            </Text>

            <View style={styles.wallpaperGrid}>
              {presetWallpapers.map((uri, index) => (
                <Pressable
                  key={index}
                  style={[
                    styles.wallpaperItem,
                    selectedWallpaper === uri && { borderColor: colors.primary, borderWidth: 3 }
                  ]}
                  onPress={() => setSelectedWallpaper(uri)}
                >
                  <Image source={{ uri }} style={styles.wallpaperImage} />
                  {selectedWallpaper === uri && (
                    <View style={[styles.selectedOverlay, { backgroundColor: colors.primary + '40' }]}>
                      <Check size={24} color={colors.background} />
                    </View>
                  )}
                </Pressable>
              ))}
            </View>

            <Pressable
              style={[styles.customButton, { backgroundColor: colors.surface }]}
              onPress={pickCustomImage}
            >
              <ImageIcon size={24} color={colors.primary} />
              <Text style={[styles.customButtonText, { color: colors.text }]}>
                Choose from Gallery
              </Text>
            </Pressable>
          </ScrollView>

          <View style={styles.actions}>
            <Pressable
              style={[styles.removeButton, { backgroundColor: colors.error + '20' }]}
              onPress={removeWallpaper}
            >
              <Text style={[styles.removeButtonText, { color: colors.error }]}>
                Remove
              </Text>
            </Pressable>

            <Pressable
              style={[
                styles.applyButton,
                {
                  backgroundColor: selectedWallpaper ? colors.primary : colors.border,
                }
              ]}
              onPress={applyWallpaper}
              disabled={!selectedWallpaper}
            >
              <Text
                style={[
                  styles.applyButtonText,
                  {
                    color: selectedWallpaper ? colors.background : colors.textSecondary,
                  }
                ]}
              >
                Apply
              </Text>
            </Pressable>
          </View>
        </BlurView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    height: '80%',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: 'hidden',
    padding: 20,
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
  content: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 12,
    fontFamily: 'Inter-SemiBold',
    letterSpacing: 1,
    marginBottom: 16,
  },
  wallpaperGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 24,
  },
  wallpaperItem: {
    width: '30%',
    aspectRatio: 9 / 16,
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
  },
  wallpaperImage: {
    width: '100%',
    height: '100%',
  },
  selectedOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  customButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    gap: 12,
    marginBottom: 24,
  },
  customButtonText: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    paddingTop: 16,
  },
  removeButton: {
    flex: 1,
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
  },
  removeButtonText: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
  },
  applyButton: {
    flex: 2,
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
  },
  applyButtonText: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
  },
});