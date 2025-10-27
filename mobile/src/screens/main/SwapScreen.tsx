import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  TextInput,
  Alert,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../store';
import { setNairaBalance, setCryptoBalance, addTransaction } from '../../store/slices/walletSlice';
import Icon from 'react-native-vector-icons/Ionicons';

const SwapScreen = () => {
  const [fromAsset, setFromAsset] = useState<'NGN' | 'USDT'>('NGN');
  const [toAsset, setToAsset] = useState<'NGN' | 'USDT'>('USDT');
  const [fromAmount, setFromAmount] = useState('');
  const [toAmount, setToAmount] = useState('');
  const [isSwapping, setIsSwapping] = useState(false);

  const { nairaBalance, cryptoBalances, exchangeRates } = useSelector((state: RootState) => state.wallet);
  const dispatch = useDispatch();

  const usdtBalance = cryptoBalances.find(c => c.asset === 'USDT')?.balance || '0';

  const exchangeRate = fromAsset === 'NGN' ? exchangeRates.USDT : 1 / exchangeRates.USDT;

  const handleAmountChange = (amount: string, isFrom: boolean) => {
    if (isFrom) {
      setFromAmount(amount);
      if (amount && !isNaN(parseFloat(amount))) {
        const calculatedAmount = (parseFloat(amount) * exchangeRate).toFixed(2);
        setToAmount(calculatedAmount);
      } else {
        setToAmount('');
      }
    } else {
      setToAmount(amount);
      if (amount && !isNaN(parseFloat(amount))) {
        const calculatedAmount = (parseFloat(amount) / exchangeRate).toFixed(2);
        setFromAmount(calculatedAmount);
      } else {
        setFromAmount('');
      }
    }
  };

  const handleSwapAssets = () => {
    setFromAsset(toAsset);
    setToAsset(fromAsset);
    setFromAmount(toAmount);
    setToAmount(fromAmount);
  };

  const handleSwap = async () => {
    if (!fromAmount || !toAmount) {
      Alert.alert('Error', 'Please enter an amount');
      return;
    }

    const fromAmountNum = parseFloat(fromAmount);
    const toAmountNum = parseFloat(toAmount);

    if (fromAsset === 'NGN' && fromAmountNum > nairaBalance) {
      Alert.alert('Error', 'Insufficient Naira balance');
      return;
    }

    if (fromAsset === 'USDT' && fromAmountNum > parseFloat(usdtBalance)) {
      Alert.alert('Error', 'Insufficient USDT balance');
      return;
    }

    setIsSwapping(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 2000));

      if (fromAsset === 'NGN') {
        dispatch(setNairaBalance(nairaBalance - fromAmountNum));
        const newUsdtBalance = (parseFloat(usdtBalance) + toAmountNum).toString();
        dispatch(setCryptoBalance({ asset: 'USDT', balance: newUsdtBalance }));
      } else {
        const newUsdtBalance = (parseFloat(usdtBalance) - fromAmountNum).toString();
        dispatch(setCryptoBalance({ asset: 'USDT', balance: newUsdtBalance }));
        dispatch(setNairaBalance(nairaBalance + toAmountNum));
      }

      dispatch(addTransaction({
        id: Date.now().toString(),
        type: 'swap',
        amount: fromAsset === 'NGN' ? toAmount : fromAmount,
        currency: fromAsset === 'NGN' ? 'USDT' : 'NGN',
        description: `Swapped ${fromAmount} ${fromAsset} to ${toAmount} ${toAsset}`,
        date: new Date().toISOString(),
        status: 'completed',
      }));

      Alert.alert('Success', 'Swap completed successfully!');
      setFromAmount('');
      setToAmount('');
    } catch (error) {
      Alert.alert('Error', 'Swap failed. Please try again.');
    } finally {
      setIsSwapping(false);
    }
  };

  const getAssetBalance = (asset: string) => {
    if (asset === 'NGN') return nairaBalance;
    const crypto = cryptoBalances.find(c => c.asset === asset);
    return crypto ? parseFloat(crypto.balance) : 0;
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Swap Assets</Text>
        <Text style={styles.subtitle}>
          Instantly convert between Naira and Crypto
        </Text>

        {/* From Card */}
        <View style={styles.swapCard}>
          <Text style={styles.cardLabel}>From</Text>
          <View style={styles.cardContent}>
            <View style={styles.assetSelector}>
              <TouchableOpacity style={styles.assetButton}>
                <Text style={styles.assetText}>{fromAsset}</Text>
                <Icon name="chevron-down" size={16} color="#666666" />
              </TouchableOpacity>
              <Text style={styles.balanceText}>
                Balance: {getAssetBalance(fromAsset).toLocaleString()} {fromAsset}
              </Text>
            </View>
            <TextInput
              style={styles.amountInput}
              placeholder="0.00"
              keyboardType="decimal-pad"
              value={fromAmount}
              onChangeText={(text) => handleAmountChange(text, true)}
            />
          </View>
        </View>

        {/* Swap Button */}
        <TouchableOpacity style={styles.swapButton} onPress={handleSwapAssets}>
          <Icon name="swap-vertical" size={24} color="#FFFFFF" />
        </TouchableOpacity>

        {/* To Card */}
        <View style={styles.swapCard}>
          <Text style={styles.cardLabel}>To</Text>
          <View style={styles.cardContent}>
            <View style={styles.assetSelector}>
              <TouchableOpacity style={styles.assetButton}>
                <Text style={styles.assetText}>{toAsset}</Text>
                <Icon name="chevron-down" size={16} color="#666666" />
              </TouchableOpacity>
              <Text style={styles.balanceText}>
                Balance: {getAssetBalance(toAsset).toLocaleString()} {toAsset}
              </Text>
            </View>
            <TextInput
              style={styles.amountInput}
              placeholder="0.00"
              keyboardType="decimal-pad"
              value={toAmount}
              onChangeText={(text) => handleAmountChange(text, false)}
            />
          </View>
        </View>

        {/* Exchange Rate */}
        <View style={styles.rateInfo}>
          <Text style={styles.rateLabel}>Exchange Rate</Text>
          <Text style={styles.rateValue}>
            1 {fromAsset} = {exchangeRate.toLocaleString()} {toAsset}
          </Text>
        </View>

        {/* Fee Info */}
        <View style={styles.feeInfo}>
          <View style={styles.feeRow}>
            <Text style={styles.feeLabel}>Fee</Text>
            <Text style={styles.feeValue}>0.5%</Text>
          </View>
          <View style={styles.feeRow}>
            <Text style={styles.feeLabel}>You'll receive</Text>
            <Text style={styles.feeValue}>{toAmount || '0'} {toAsset}</Text>
          </View>
        </View>

        {/* Swap Button */}
        <TouchableOpacity
          style={[styles.swapActionButton, isSwapping && styles.swapActionButtonDisabled]}
          onPress={handleSwap}
          disabled={isSwapping || !fromAmount || !toAmount}
        >
          <Text style={styles.swapActionText}>
            {isSwapping ? 'Swapping...' : 'Swap Now'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  content: {
    flex: 1,
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666666',
    marginBottom: 32,
  },
  swapCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  cardLabel: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 12,
  },
  cardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  assetSelector: {
    flex: 1,
  },
  assetButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    backgroundColor: '#F8F9FF',
    borderRadius: 8,
    marginBottom: 4,
  },
  assetText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
    marginRight: 8,
  },
  balanceText: {
    fontSize: 12,
    color: '#999999',
  },
  amountInput: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333333',
    textAlign: 'right',
    minWidth: 120,
  },
  swapButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#0066FF',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginVertical: 8,
  },
  rateInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#F8F9FF',
    borderRadius: 8,
    marginBottom: 16,
  },
  rateLabel: {
    fontSize: 14,
    color: '#666666',
  },
  rateValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333333',
  },
  feeInfo: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 16,
    marginBottom: 24,
  },
  feeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  feeLabel: {
    fontSize: 14,
    color: '#666666',
  },
  feeValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333333',
  },
  swapActionButton: {
    backgroundColor: '#0066FF',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
  },
  swapActionButtonDisabled: {
    opacity: 0.6,
  },
  swapActionText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default SwapScreen;