import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  Pressable,
  ScrollView,
  Linking,
  Alert,
} from 'react-native';
import { BlurView } from 'expo-blur';
import {
  X,
  HelpCircle,
  Mail,
  MessageCircle,
  ExternalLink,
  Star,
} from 'lucide-react-native';
import { useTheme } from '@/contexts/ThemeContext';

interface HelpSupportModalProps {
  visible: boolean;
  onClose: () => void;
}

export function HelpSupportModal({ visible, onClose }: HelpSupportModalProps) {
  const { colors, isDark } = useTheme();

  const supportOptions = [
    {
      icon: Mail,
      title: 'Email Support',
      subtitle: 'Get help via email',
      action: () => {
        Linking.openURL(
          'mailto:zayn.miraj@gmail.com?subject=Music Player Support'
        );
      },
    },
    {
      icon: MessageCircle,
      title: 'Live Chat',
      subtitle: 'Chat with our support team',
      action: () => {
        Alert.alert('Live Chat', 'Live chat feature coming soon!');
      },
    },
    {
      icon: ExternalLink,
      title: 'FAQ & Documentation',
      subtitle: 'Browse frequently asked questions',
      action: () => {
        Alert.alert(
          'FAQ & Documentation',
          'FAQ and documentation coming soon!'
        );
      },
    },
    {
      icon: Star,
      title: 'Rate the App',
      subtitle: 'Leave a review on the app store',
      action: () => {
        Alert.alert(
          'Rate App',
          'Thank you for using our app! Please rate us on the app store.'
        );
      },
    },
  ];

  const faqItems = [
    {
      question: 'How do I create a playlist?',
      answer:
        'Go to the Playlists tab and tap the + button to create a new playlist.',
    },
    {
      question: 'How do I enable app lock?',
      answer:
        'Go to Settings > Privacy & Security > App Lock to enable biometric or password protection.',
    },
    {
      question: 'How do I change the equalizer settings?',
      answer:
        'Go to Settings > Audio > Equalizer to adjust audio settings and presets.',
    },
    {
      question: 'How do I set a custom wallpaper?',
      answer:
        'Go to Settings > Appearance > Custom Wallpaper to choose from presets or upload your own.',
    },
    {
      question: 'How do I use the sleep timer?',
      answer:
        'On the home screen, tap Sleep Timer in Quick Actions to set a timer for automatic music stop.',
    },
  ];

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
            <View
              style={[
                styles.headerIcon,
                { backgroundColor: colors.primary + '20' },
              ]}
            >
              <HelpCircle size={24} color={colors.primary} />
            </View>
            <Text style={[styles.title, { color: colors.text }]}>
              Help & Support
            </Text>
            <Pressable style={styles.closeButton} onPress={onClose}>
              <X size={24} color={colors.textSecondary} />
            </Pressable>
          </View>

          <ScrollView
            style={styles.content}
            showsVerticalScrollIndicator={false}
          >
            <Text
              style={[styles.sectionTitle, { color: colors.textSecondary }]}
            >
              GET SUPPORT
            </Text>

            <View style={styles.supportOptions}>
              {supportOptions.map((option, index) => (
                <Pressable
                  key={index}
                  style={[
                    styles.supportOption,
                    { backgroundColor: colors.surface },
                  ]}
                  onPress={option.action}
                >
                  <View
                    style={[
                      styles.optionIcon,
                      { backgroundColor: colors.primary + '20' },
                    ]}
                  >
                    <option.icon size={20} color={colors.primary} />
                  </View>
                  <View style={styles.optionContent}>
                    <Text style={[styles.optionTitle, { color: colors.text }]}>
                      {option.title}
                    </Text>
                    <Text
                      style={[
                        styles.optionSubtitle,
                        { color: colors.textSecondary },
                      ]}
                    >
                      {option.subtitle}
                    </Text>
                  </View>
                  <ExternalLink size={16} color={colors.textSecondary} />
                </Pressable>
              ))}
            </View>

            <Text
              style={[styles.sectionTitle, { color: colors.textSecondary }]}
            >
              FREQUENTLY ASKED QUESTIONS
            </Text>

            <View style={styles.faqContainer}>
              {faqItems.map((item, index) => (
                <View
                  key={index}
                  style={[styles.faqItem, { backgroundColor: colors.surface }]}
                >
                  <Text style={[styles.faqQuestion, { color: colors.text }]}>
                    {item.question}
                  </Text>
                  <Text
                    style={[styles.faqAnswer, { color: colors.textSecondary }]}
                  >
                    {item.answer}
                  </Text>
                </View>
              ))}
            </View>

            <View style={[styles.appInfo, { backgroundColor: colors.surface }]}>
              <Text style={[styles.appInfoTitle, { color: colors.text }]}>
                Music Player v1.0.0
              </Text>
              <Text
                style={[styles.appInfoText, { color: colors.textSecondary }]}
              >
                Built with ❤️ for music lovers
              </Text>
              <Text
                style={[styles.appInfoText, { color: colors.textSecondary }]}
              >
                © 2025 Music Player. All rights reserved by zaynmiraj.
              </Text>
            </View>
          </ScrollView>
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
    height: '85%',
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
    marginTop: 8,
  },
  supportOptions: {
    gap: 12,
    marginBottom: 32,
  },
  supportOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    gap: 12,
  },
  optionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionContent: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    marginBottom: 2,
  },
  optionSubtitle: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
  },
  faqContainer: {
    gap: 12,
    marginBottom: 32,
  },
  faqItem: {
    padding: 16,
    borderRadius: 16,
  },
  faqQuestion: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    marginBottom: 8,
  },
  faqAnswer: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    lineHeight: 20,
  },
  appInfo: {
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 20,
  },
  appInfoTitle: {
    fontSize: 18,
    fontFamily: 'Inter-Bold',
    marginBottom: 8,
  },
  appInfoText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    textAlign: 'center',
    marginBottom: 4,
  },
});
