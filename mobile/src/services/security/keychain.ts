import * as Keychain from 'react-native-keychain';

export const KeychainService = {
  async saveSecureItem(key: string, value: string): Promise<boolean> {
    try {
      await Keychain.setInternetCredentials(key, key, value);
      return true;
    } catch (error) {
      console.warn('Keychain save failed:', error);
      return false;
    }
  },

  async getSecureItem(key: string): Promise<string | null> {
    try {
      const credentials = await Keychain.getInternetCredentials(key);
      if (credentials) {
        return credentials.password;
      }
      return null;
    } catch (error) {
      console.warn('Keychain retrieval failed:', error);
      return null;
    }
  },

  async removeSecureItem(key: string): Promise<boolean> {
    try {
      await Keychain.resetInternetCredentials(key);
      return true;
    } catch (error) {
      console.warn('Keychain removal failed:', error);
      return false;
    }
  }
};