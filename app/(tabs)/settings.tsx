import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Switch, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  Moon, 
  Sun, 
  Volume2, 
  Image as ImageIcon, 
  Sliders, 
  Download, 
  Shield, 
  HelpCircle,
  ChevronRight,
  Lock
} from 'lucide-react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { useAuth } from '@/contexts/AuthContext';
import { useEqualizer } from '@/contexts/EqualizerContext';
import { EqualizerModal } from '@/components/EqualizerModal';
import { WallpaperPicker } from '@/components/WallpaperPicker';
import { HelpSupportModal } from '@/components/HelpSupportModal';

export default function SettingsScreen() {
  const { colors, isDark, toggleTheme } = useTheme();
  const { isAppLockEnabled, enableAppLock, disableAppLock } = useAuth();
  const { isEnabled: isEqualizerEnabled, toggleEqualizer } = useEqualizer();
  
  const [showEqualizer, setShowEqualizer] = useState(false);
  const [showWallpaperPicker, setShowWallpaperPicker] = useState(false);
  const [showHelpSupport, setShowHelpSupport] = useState(false);
  const [volumeNormalization, setVolumeNormalization] = useState(true);
  const [autoDownloadMetadata, setAutoDownloadMetadata] = useState(false);

  const handleAppLockToggle = () => {
    if (isAppLockEnabled) {
      Alert.alert(
        'Disable App Lock',
        'Are you sure you want to disable app lock?',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Disable', onPress: disableAppLock }
        ]
      );
    } else {
      enableAppLock();
    }
  };

  const settingsSections = [
    {
      title: 'Appearance',
      items: [
        {
          icon: isDark ? Sun : Moon,
          title: 'Dark Mode',
          subtitle: 'Toggle dark/light theme',
          type: 'switch',
          value: isDark,
          onPress: toggleTheme,
        },
        {
          icon: ImageIcon,
          title: 'Custom Wallpaper',
          subtitle: 'Set background image',
          type: 'action',
          onPress: () => setShowWallpaperPicker(true),
        },
      ],
    },
    {
      title: 'Audio',
      items: [
        {
          icon: Sliders,
          title: 'Equalizer',
          subtitle: isEqualizerEnabled ? 'Enabled' : 'Disabled',
          type: 'action',
          onPress: () => setShowEqualizer(true),
        },
        {
          icon: Volume2,
          title: 'Volume Normalization',
          subtitle: 'Consistent volume levels',
          type: 'switch',
          value: volumeNormalization,
          onPress: () => setVolumeNormalization(!volumeNormalization),
        },
      ],
    },
    {
      title: 'Library',
      items: [
        {
          icon: Download,
          title: 'Auto-Download Metadata',
          subtitle: 'Fetch missing album art and info',
          type: 'switch',
          value: autoDownloadMetadata,
          onPress: () => setAutoDownloadMetadata(!autoDownloadMetadata),
        },
      ],
    },
    {
      title: 'Privacy & Security',
      items: [
        {
          icon: Shield,
          title: 'App Lock',
          subtitle: isAppLockEnabled ? 'Enabled' : 'Disabled',
          type: 'switch',
          value: isAppLockEnabled,
          onPress: handleAppLockToggle,
        },
      ],
    },
    {
      title: 'Support',
      items: [
        {
          icon: HelpCircle,
          title: 'Help & Support',
          subtitle: 'Get help and send feedback',
          type: 'action',
          onPress: () => setShowHelpSupport(true),
        },
      ],
    },
  ];

  const renderSettingItem = (item: any) => {
    const IconComponent = item.icon;

    return (
      <Pressable
        key={item.title}
        style={[styles.settingItem, { backgroundColor: colors.surface }]}
        onPress={item.onPress}
      >
        <View style={[styles.settingIcon, { backgroundColor: colors.primary + '20' }]}>
          <IconComponent size={20} color={colors.primary} />
        </View>
        
        <View style={styles.settingContent}>
          <Text style={[styles.settingTitle, { color: colors.text }]}>
            {item.title}
          </Text>
          <Text style={[styles.settingSubtitle, { color: colors.textSecondary }]}>
            {item.subtitle}
          </Text>
        </View>

        {item.type === 'switch' ? (
          <Switch
            value={item.value}
            onValueChange={item.onPress}
            trackColor={{ false: colors.border, true: colors.primary + '50' }}
            thumbColor={item.value ? colors.primary : colors.textSecondary}
          />
        ) : (
          <ChevronRight size={20} color={colors.textSecondary} />
        )}
      </Pressable>
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Settings</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {settingsSections.map((section) => (
          <View key={section.title} style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
              {section.title.toUpperCase()}
            </Text>
            <View style={styles.sectionContent}>
              {section.items.map(renderSettingItem)}
            </View>
          </View>
        ))}

        <View style={styles.footer}>
          <Text style={[styles.footerText, { color: colors.textSecondary }]}>
            Music Player v1.0.0
          </Text>
          <Text style={[styles.footerText, { color: colors.textSecondary }]}>
            Built with ❤️ for music lovers
          </Text>
        </View>
      </ScrollView>

      <EqualizerModal 
        visible={showEqualizer}
        onClose={() => setShowEqualizer(false)}
      />

      <WallpaperPicker 
        visible={showWallpaperPicker}
        onClose={() => setShowWallpaperPicker(false)}
      />

      <HelpSupportModal 
        visible={showHelpSupport}
        onClose={() => setShowHelpSupport(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  title: {
    fontSize: 28,
    fontFamily: 'Inter-Bold',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 12,
    fontFamily: 'Inter-SemiBold',
    marginBottom: 16,
    letterSpacing: 1,
  },
  sectionContent: {
    gap: 12,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  settingContent: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 32,
    paddingBottom: 120,
    gap: 8,
  },
  footerText: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    textAlign: 'center',
  },
});