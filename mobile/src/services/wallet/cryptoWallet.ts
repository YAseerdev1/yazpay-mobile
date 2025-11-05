import { ethers } from 'ethers';
import * as Keychain from 'react-native-keychain';

interface WalletResponse {
  address: string;
  seedPhrase: string;
}

class CryptoWalletService {
  private wallet: ethers.Wallet | null = null;

  generateWallet = async (): Promise<WalletResponse> => {
    try {
      const wallet = ethers.Wallet.createRandom();
      const mnemonic = wallet.mnemonic?.phrase;

      if (!mnemonic) {
        throw new Error('Failed to generate mnemonic');
      }

      this.wallet = wallet;

      try {
        await Keychain.setInternetCredentials(
          'yazpay_wallet',
          'wallet_seed',
          mnemonic
        );
      } catch (keychainError) {
        console.warn('Failed to save to keychain:', keychainError);
      }

      return {
        address: wallet.address,
        seedPhrase: mnemonic,
      };
    } catch (error) {
      console.error('Wallet generation failed:', error);
      throw new Error('Failed to generate wallet');
    }
  };

  restoreWallet = async (seedPhrase: string): Promise<string> => {
    try {
      this.wallet = ethers.Wallet.fromMnemonic(seedPhrase);
      return this.wallet.address;
    } catch (error) {
      console.error('Wallet restoration failed:', error);
      throw new Error('Invalid seed phrase');
    }
  };

  getBalance = async (address: string): Promise<string> => {
    if (!address) {
      return '0';
    }

    try {
      const provider = new ethers.providers.JsonRpcProvider(
        'https://mainnet.infura.io/v3/YOUR_INFURA_KEY'
      );
      const balance = await provider.getBalance(address);
      return ethers.utils.formatEther(balance);
    } catch (error) {
      console.error('Balance check failed:', error);
      return '0';
    }
  };
}

export const cryptoWalletService = new CryptoWalletService();