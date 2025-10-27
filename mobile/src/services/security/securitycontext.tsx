import React, { createContext, useContext, useState, ReactNode } from 'react';
import * as Keychain from 'react-native-keychain';
import { Alert } from 'react-native';

interface SecurityContextType {
  isBiometricSupported: boolean;
  authenticateWithBiometrics: () => Promise<boolean>;
  storePin: (pin: string) => Promise<void>;
  verifyPin: (pin: string) => Promise<boolean>;
  isPinSet: boolean;
}

const SecurityContext = createContext<SecurityContextType | undefined>(undefined);

export const SecurityProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isPinSet, setIsPinSet] = useState(false);

  const isBiometricSupported = true; // In real app, check device capability

  const authenticateWithBiometrics = async (): Promise<boolean> => {
    try {
      const result = await Keychain.getGenericPassword({
        service: 'yazpay_biometrics',
      });
      return !!result;
    } catch (error) {
      console.error('Biometric authentication failed:', error);
      return false;
    }
  };

  const storePin = async (pin: string): Promise<void> => {
    try {
      await Keychain.setGenericPassword('yazpay_pin', pin, {
        service: 'yazpay_security',
        accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
      });
      setIsPinSet(true);
    } catch (error) {
      console.error('Error storing PIN:', error);
      throw new Error('Failed to store PIN');
    }
  };

  const verifyPin = async (pin: string): Promise<boolean> => {
    try {
      const credentials = await Keychain.getGenericPassword({
        service: 'yazpay_security',
      });
      return credentials && credentials.password === pin;
    } catch (error) {
      console.error('Error verifying PIN:', error);
      return false;
    }
  };

  return (
    <SecurityContext.Provider
      value={{
        isBiometricSupported,
        authenticateWithBiometrics,
        storePin,
        verifyPin,
        isPinSet,
      }}
    >
      {children}
    </SecurityContext.Provider>
  );
};

export const useSecurity = (): SecurityContextType => {
  const context = useContext(SecurityContext);
  if (context === undefined) {
    throw new Error('useSecurity must be used within a SecurityProvider');
  }
  return context;
};