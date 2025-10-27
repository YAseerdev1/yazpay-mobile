import { ethers } from 'ethers';
import * as Keychain from 'react-native-keychain';

export class CryptoWalletService {
  private wallet: ethers.Wallet | null = null;

  async generateWallet(): Promise<{ address: string; seedPhrase: string }> {
    try {
      // Generate random mnemonic
      const mnemonic = ethers.Wallet.createRandom().mnemonic.phrase;
      this.wallet = ethers.Wallet.fromMnemonic(mnemonic);
      
      // Store seed phrase securely (in production, use more secure storage)
      await Keychain.setGenericPassword('yazpay_seed_phrase', mnemonic, {
        service: 'yazpay_wallet',
      });

      return {
        address: this.wallet.address,
        seedPhrase: mnemonic,
      };
    } catch (error) {
      console.error('Error generating wallet:', error);
      throw new Error('Failed to generate wallet');
    }
  }

  async restoreWallet(seedPhrase: string): Promise<string> {
    try {
      this.wallet = ethers.Wallet.fromMnemonic(seedPhrase);
      return this.wallet.address;
    } catch (error) {
      console.error('Error restoring wallet:', error);
      throw new Error('Invalid seed phrase');
    }
  }

  async getBalance(address: string): Promise<string> {
    try {
      // Using Ethereum mainnet provider
      const provider = new ethers.providers.InfuraProvider('mainnet', 'YOUR_INFURA_PROJECT_ID');
      const balance = await provider.getBalance(address);
      return ethers.utils.formatEther(balance);
    } catch (error) {
      console.error('Error getting balance:', error);
      return '0';
    }
  }

  async sendTransaction(to: string, amount: string, privateKey: string): Promise<string> {
    try {
      const provider = new ethers.providers.InfuraProvider('mainnet', 'YOUR_INFURA_PROJECT_ID');
      const wallet = new ethers.Wallet(privateKey, provider);
      
      const transaction = {
        to,
        value: ethers.utils.parseEther(amount),
        gasLimit: 21000,
      };

      const tx = await wallet.sendTransaction(transaction);
      return tx.hash;
    } catch (error) {
      console.error('Error sending transaction:', error);
      throw new Error('Transaction failed');
    }
  }

  async getTokenBalance(tokenAddress: string, walletAddress: string): Promise<string> {
    try {
      // ERC-20 token ABI (simplified)
      const tokenABI = [
        'function balanceOf(address) view returns (uint256)',
        'function decimals() view returns (uint8)',
      ];

      const provider = new ethers.providers.InfuraProvider('mainnet', 'YOUR_INFURA_PROJECT_ID');
      const tokenContract = new ethers.Contract(tokenAddress, tokenABI, provider);
      
      const balance = await tokenContract.balanceOf(walletAddress);
      const decimals = await tokenContract.decimals();
      
      return ethers.utils.formatUnits(balance, decimals);
    } catch (error) {
      console.error('Error getting token balance:', error);
      return '0';
    }
  }
}

export const cryptoWalletService = new CryptoWalletService();