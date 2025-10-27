import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { setCryptoBalance, setNairaBalance } from '../store/slices/walletSlice';
import { cryptoWalletService } from '../services/wallet/cryptoWallet';

export const useWallet = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const dispatch = useDispatch();
  const { walletAddress, cryptoBalances } = useSelector((state: RootState) => state.wallet);

  const refreshBalances = async () => {
    if (!walletAddress) return;
    
    setLoading(true);
    setError(null);
    
    try {
      // Refresh ETH balance
      const ethBalance = await cryptoWalletService.getBalance(walletAddress);
      dispatch(setCryptoBalance({ 
        asset: 'ETH', 
        balance: ethBalance,
        valueInNaira: parseFloat(ethBalance) * 1800000 // Example rate
      }));

      // Refresh other token balances would go here
      
    } catch (err) {
      setError('Failed to refresh balances');
      console.error('Error refreshing balances:', err);
    } finally {
      setLoading(false);
    }
  };

  const sendTransaction = async (to: string, amount: string, privateKey: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const txHash = await cryptoWalletService.sendTransaction(to, amount, privateKey);
      await refreshBalances(); // Refresh after send
      return txHash;
    } catch (err) {
      setError('Transaction failed');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (walletAddress) {
      refreshBalances();
    }
  }, [walletAddress]);

  return {
    loading,
    error,
    refreshBalances,
    sendTransaction,
  };
};