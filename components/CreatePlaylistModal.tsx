import React, { useState } from 'react';
import { View, Text, StyleSheet, Modal, Pressable, TextInput, Alert } from 'react-native';
import { BlurView } from 'expo-blur';
import { X, Plus, Music } from 'lucide-react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { usePlaylist } from '@/contexts/PlaylistContext';

interface CreatePlaylistModalProps {
  visible: boolean;
  onClose: () => void;
}

export function CreatePlaylistModal({ visible, onClose }: CreatePlaylistModalProps) {
  const { colors, isDark } = useTheme();
  const { createPlaylist } = usePlaylist();
  const [playlistName, setPlaylistName] = useState('');

  const handleCreate = () => {
    if (playlistName.trim()) {
      createPlaylist(playlistName.trim());
      setPlaylistName('');
      onClose();
      Alert.alert('Success', `Playlist "${playlistName.trim()}" created successfully!`);
    } else {
      Alert.alert('Error', 'Please enter a playlist name');
    }
  };

  const handleClose = () => {
    setPlaylistName('');
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={handleClose}
    >
      <View style={styles.modalOverlay}>
        <BlurView intensity={isDark ? 20 : 80} style={styles.modalContent}>
          <View style={styles.header}>
            <View style={[styles.headerIcon, { backgroundColor: colors.primary + '20' }]}>
              <Plus size={24} color={colors.primary} />
            </View>
            <Text style={[styles.title, { color: colors.text }]}>Create Playlist</Text>
            <Pressable style={styles.closeButton} onPress={handleClose}>
              <X size={24} color={colors.textSecondary} />
            </Pressable>
          </View>

          <View style={styles.content}>
            <View style={[styles.iconContainer, { backgroundColor: colors.surface }]}>
              <Music size={48} color={colors.primary} />
            </View>

            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              Give your playlist a name
            </Text>

            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: colors.surface,
                  color: colors.text,
                  borderColor: colors.border,
                }
              ]}
              value={playlistName}
              onChangeText={setPlaylistName}
              placeholder="Enter playlist name..."
              placeholderTextColor={colors.textSecondary}
              autoFocus
              maxLength={50}
            />

            <View style={styles.actions}>
              <Pressable
                style={[styles.cancelButton, { backgroundColor: colors.surface }]}
                onPress={handleClose}
              >
                <Text style={[styles.cancelButtonText, { color: colors.text }]}>
                  Cancel
                </Text>
              </Pressable>

              <Pressable
                style={[
                  styles.createButton,
                  {
                    backgroundColor: playlistName.trim() ? colors.primary : colors.border,
                  }
                ]}
                onPress={handleCreate}
                disabled={!playlistName.trim()}
              >
                <Text
                  style={[
                    styles.createButtonText,
                    {
                      color: playlistName.trim() ? colors.background : colors.textSecondary,
                    }
                  ]}
                >
                  Create
                </Text>
              </Pressable>
            </View>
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
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '90%',
    maxWidth: 400,
    borderRadius: 24,
    overflow: 'hidden',
    padding: 24,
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
    alignItems: 'center',
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  subtitle: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    textAlign: 'center',
    marginBottom: 24,
  },
  input: {
    width: '100%',
    padding: 16,
    borderRadius: 16,
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    borderWidth: 1,
    marginBottom: 32,
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  cancelButton: {
    flex: 1,
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
  },
  createButton: {
    flex: 1,
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
  },
  createButtonText: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
  },
});