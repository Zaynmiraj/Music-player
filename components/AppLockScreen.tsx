import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, TextInput, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Lock, Fingerprint, Eye, EyeOff } from 'lucide-react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { useAuth } from '@/contexts/AuthContext';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring,
  withSequence,
  withTiming
} from 'react-native-reanimated';

export function AppLockScreen() {
  const { colors } = useTheme();
  const { unlockApp } = useAuth();
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isUnlocking, setIsUnlocking] = useState(false);
  
  const shakeAnimation = useSharedValue(0);
  const scaleAnimation = useSharedValue(1);

  const handleUnlock = async () => {
    setIsUnlocking(true);
    scaleAnimation.value = withSpring(0.95);

    try {
      const success = await unlockApp();
      if (!success) {
        // Shake animation for failed unlock
        shakeAnimation.value = withSequence(
          withTiming(-10, { duration: 50 }),
          withTiming(10, { duration: 50 }),
          withTiming(-10, { duration: 50 }),
          withTiming(10, { duration: 50 }),
          withTiming(0, { duration: 50 })
        );
        Alert.alert('Unlock Failed', 'Please try again');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to unlock app');
    } finally {
      setIsUnlocking(false);
      scaleAnimation.value = withSpring(1);
      setPassword('');
    }
  };

  const handlePasswordUnlock = () => {
    if (password === '1234') {
      unlockApp();
    } else {
      shakeAnimation.value = withSequence(
        withTiming(-10, { duration: 50 }),
        withTiming(10, { duration: 50 }),
        withTiming(-10, { duration: 50 }),
        withTiming(10, { duration: 50 }),
        withTiming(0, { duration: 50 })
      );
      Alert.alert('Wrong Password', 'Please try again');
      setPassword('');
    }
  };

  const shakeStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: shakeAnimation.value },
        { scale: scaleAnimation.value }
      ],
    };
  });

  return (
    <LinearGradient
      colors={[colors.primary, colors.secondary, colors.background]}
      style={styles.container}
    >
      <Animated.View style={[styles.content, shakeStyle]}>
        <View style={[styles.lockIcon, { backgroundColor: colors.background + '20' }]}>
          <Lock size={48} color={colors.background} />
        </View>

        <Text style={[styles.title, { color: colors.background }]}>
          Music Player Locked
        </Text>
        
        <Text style={[styles.subtitle, { color: colors.background + 'CC' }]}>
          Use biometric authentication or enter password to unlock
        </Text>

        <View style={styles.authContainer}>
          <Pressable
            style={[styles.biometricButton, { backgroundColor: colors.background + '20' }]}
            onPress={handleUnlock}
            disabled={isUnlocking}
          >
            <Fingerprint size={32} color={colors.background} />
            <Text style={[styles.biometricText, { color: colors.background }]}>
              {isUnlocking ? 'Unlocking...' : 'Use Biometric'}
            </Text>
          </Pressable>

          <View style={styles.passwordContainer}>
            <View style={[styles.passwordInput, { backgroundColor: colors.background + '20' }]}>
              <TextInput
                style={[styles.passwordField, { color: colors.background }]}
                value={password}
                onChangeText={setPassword}
                placeholder="Enter password (1234)"
                placeholderTextColor={colors.background + '80'}
                secureTextEntry={!showPassword}
                onSubmitEditing={handlePasswordUnlock}
              />
              <Pressable
                style={styles.eyeButton}
                onPress={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff size={20} color={colors.background + '80'} />
                ) : (
                  <Eye size={20} color={colors.background + '80'} />
                )}
              </Pressable>
            </View>

            <Pressable
              style={[styles.unlockButton, { backgroundColor: colors.background }]}
              onPress={handlePasswordUnlock}
            >
              <Text style={[styles.unlockButtonText, { color: colors.primary }]}>
                Unlock
              </Text>
            </Pressable>
          </View>
        </View>
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  content: {
    alignItems: 'center',
    width: '100%',
    maxWidth: 320,
  },
  lockIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
  },
  title: {
    fontSize: 28,
    fontFamily: 'Inter-Bold',
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    textAlign: 'center',
    marginBottom: 48,
    lineHeight: 24,
  },
  authContainer: {
    width: '100%',
    gap: 24,
  },
  biometricButton: {
    alignItems: 'center',
    padding: 24,
    borderRadius: 20,
    gap: 12,
  },
  biometricText: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
  },
  passwordContainer: {
    gap: 16,
  },
  passwordInput: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    paddingHorizontal: 16,
  },
  passwordField: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    paddingVertical: 16,
  },
  eyeButton: {
    padding: 8,
  },
  unlockButton: {
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
  },
  unlockButtonText: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
  },
});