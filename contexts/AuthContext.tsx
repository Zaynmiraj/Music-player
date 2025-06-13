import React, { createContext, useContext, useState, useEffect } from 'react';
import { Platform } from 'react-native';
import * as LocalAuthentication from 'expo-local-authentication';

interface AuthContextType {
  isLocked: boolean;
  isAppLockEnabled: boolean;
  enableAppLock: () => void;
  disableAppLock: () => void;
  unlockApp: () => Promise<boolean>;
  lockApp: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isLocked, setIsLocked] = useState(false);
  const [isAppLockEnabled, setIsAppLockEnabled] = useState(false);

  useEffect(() => {
    if (isAppLockEnabled) {
      setIsLocked(true);
    }
  }, [isAppLockEnabled]);

  const enableAppLock = () => {
    setIsAppLockEnabled(true);
    setIsLocked(true);
  };

  const disableAppLock = () => {
    setIsAppLockEnabled(false);
    setIsLocked(false);
  };

  const unlockApp = async (): Promise<boolean> => {
    if (Platform.OS === 'web') {
      // Web fallback - simple prompt
      const password = prompt('Enter password to unlock:');
      if (password === '1234') {
        setIsLocked(false);
        return true;
      }
      return false;
    }

    try {
      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      const isEnrolled = await LocalAuthentication.isEnrolledAsync();

      if (hasHardware && isEnrolled) {
        const result = await LocalAuthentication.authenticateAsync({
          promptMessage: 'Unlock Music Player',
          fallbackLabel: 'Use Passcode',
        });

        if (result.success) {
          setIsLocked(false);
          return true;
        }
      }
    } catch (error) {
      console.error('Authentication error:', error);
    }

    return false;
  };

  const lockApp = () => {
    if (isAppLockEnabled) {
      setIsLocked(true);
    }
  };

  return (
    <AuthContext.Provider value={{
      isLocked,
      isAppLockEnabled,
      enableAppLock,
      disableAppLock,
      unlockApp,
      lockApp,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}