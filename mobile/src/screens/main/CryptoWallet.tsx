import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import Icon from 'react-native-vector-icons/Ionicons';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { MainTabParamList } from '../../navigation/MainTabNavigator';

type CryptoWalletScreenProps = {
  navigation: BottomTabNavigationProp<MainTabParamList, 'Crypto'>;
};

const CryptoWallet = ({ navigation }: CryptoWalletScreenProps) => {
  const { cryptoBalances, walletAddress } = useSelector((state: RootState) => state.wallet);

  const cryptoTransactions = useSelector((state: RootState) => 
    state.wallet.transactions.filter(tx => 
      tx.currency === 'BTC' || tx.currency === 'ETH' || tx.currency === 'USDT'
    )
  );

  const quickActions = [
    { icon: 'arrow-up', label: 'Send', color: '#0066FF' },
    { icon: 'arrow-down', label: 'Receive', color: '#00CC88' },
    { icon: 'swap-horizontal', label: 'Swap', color: '#FF6B35' },
    { icon: 'eye', label: 'View Address', color: '#8E44AD' },
  ];

  type CryptoAsset = 'BTC' | 'ETH' | 'USDT';
  
  const getAssetIcon = (asset: string): string => {
    const icons: Record<CryptoAsset, string> = {
      BTC: '₿',
      ETH: 'Ξ',
      USDT: '💵',
    };
    return (icons as Record<string, string>)[asset] || '●';
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {/* Wallet Address */}
        <View style={styles.addressSection}>
          <Text style={styles.addressLabel}>Your Wallet Address</Text>
          <Text style={styles.address} numberOfLines={1} ellipsizeMode="middle">
            {walletAddress || '0x0000...0000'}
          </Text>
          <Text style={styles.addressSubtext}>
            Non-custodial • You control your private keys
          </Text>
        </View>

        {/* Crypto Balances */}
        <View style={styles.balancesSection}>
          <Text style={styles.sectionTitle}>Your Assets</Text>
          {cryptoBalances.map((crypto, index) => (
            <View key={index} style={styles.assetCard}>
              <View style={styles.assetHeader}>
                <View style={styles.assetInfo}>
                  <Text style={styles.assetIcon}>{getAssetIcon(crypto.asset)}</Text>
                  <View>
                    <Text style={styles.assetName}>{crypto.asset}</Text>
                    <Text style={styles.assetBalance}>
                      {parseFloat(crypto.balance).toFixed(8)}
                    </Text>
                  </View>
                </View>
                <View style={styles.assetValue}>
                  <Text style={styles.assetValueText}>
                    ₦{crypto.valueInNaira.toLocaleString()}
                  </Text>
                  <Text style={styles.assetPrice}>
                    ₦{(crypto.valueInNaira / parseFloat(crypto.balance || '1')).toLocaleString()}
                  </Text>
                </View>
              </View>
              <View style={styles.assetActions}>
                <TouchableOpacity style={styles.assetActionButton}>
                  <Icon name="arrow-up" size={16} color="#0066FF" />
                  <Text style={styles.assetActionText}>Send</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.assetActionButton}>
                  <Icon name="arrow-down" size={16} color="#00CC88" />
                  <Text style={styles.assetActionText}>Receive</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.assetActionButton}>
                  <Icon name="swap-horizontal" size={16} color="#FF6B35" />
                  <Text style={styles.assetActionText}>Swap</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          {quickActions.map((action, index) => (
            <TouchableOpacity key={index} style={styles.actionButton}>
              <View style={[styles.actionIcon, { backgroundColor: action.color }]}>
                <Icon name={action.icon} size={20} color="#FFFFFF" />
              </View>
              <Text style={styles.actionLabel}>{action.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Recent Transactions */}
        <View style={styles.transactionsSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Transactions</Text>
            <TouchableOpacity>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>

          {cryptoTransactions.length === 0 ? (
            <View style={styles.emptyState}>
              <Icon name="receipt-outline" size={48} color="#CCCCCC" />
              <Text style={styles.emptyStateText}>No crypto transactions yet</Text>
              <Text style={styles.emptyStateSubtext}>
                Your crypto transactions will appear here
              </Text>
            </View>
          ) : (
            cryptoTransactions.slice(0, 10).map((transaction, index) => (
              <View key={index} style={styles.transactionItem}>
                <View style={styles.transactionIcon}>
                  <Text style={styles.transactionAssetIcon}>
                    {getAssetIcon(transaction.currency)}
                  </Text>
                </View>
                <View style={styles.transactionDetails}>
                  <Text style={styles.transactionTitle}>
                    {transaction.type === 'send' ? 'Sent' : 'Received'} {transaction.currency}
                  </Text>
                  <Text style={styles.transactionDate}>{transaction.date}</Text>
                  {transaction.hash && (
                    <Text style={styles.transactionHash} numberOfLines={1} ellipsizeMode="middle">
                      {transaction.hash}
                    </Text>
                  )}
                </View>
                <Text style={[
                  styles.transactionAmount,
                  { color: transaction.type === 'receive' ? '#00CC88' : '#FF3B30' }
                ]}>
                  {transaction.type === 'send' ? '-' : '+'}{transaction.amount} {transaction.currency}
                </Text>
              </View>
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  scrollView: {
    flex: 1,
  },
  addressSection: {
    backgroundColor: '#FFFFFF',
    margin: 16,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  addressLabel: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 8,
  },
  address: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333333',
    marginBottom: 4,
    fontFamily: 'monospace',
  },
  addressSubtext: {
    fontSize: 12,
    color: '#999999',
  },
  balancesSection: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 16,
  },
  assetCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  assetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  assetInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  assetIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  assetName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 4,
  },
  assetBalance: {
    fontSize: 14,
    color: '#666666',
    fontFamily: 'monospace',
  },
  assetValue: {
    alignItems: 'flex-end',
  },
  assetValueText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 4,
  },
  assetPrice: {
    fontSize: 12,
    color: '#666666',
  },
  assetActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    paddingTop: 12,
  },
  assetActionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  assetActionText: {
    fontSize: 14,
    color: '#333333',
    marginLeft: 4,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 16,
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    borderRadius: 12,
    marginBottom: 24,
  },
  actionButton: {
    alignItems: 'center',
  },
  actionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  actionLabel: {
    fontSize: 12,
    color: '#333333',
    fontWeight: '500',
  },
  transactionsSection: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  viewAllText: {
    color: '#0066FF',
    fontSize: 14,
    fontWeight: '500',
  },
  emptyState: {
    alignItems: 'center',
    padding: 40,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#666666',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#999999',
    textAlign: 'center',
  },
  transactionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  transactionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F8F9FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  transactionAssetIcon: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  transactionDetails: {
    flex: 1,
  },
  transactionTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333333',
    marginBottom: 4,
  },
  transactionDate: {
    fontSize: 12,
    color: '#999999',
    marginBottom: 2,
  },
  transactionHash: {
    fontSize: 10,
    color: '#CCCCCC',
    fontFamily: 'monospace',
  },
  transactionAmount: {
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default CryptoWallet;