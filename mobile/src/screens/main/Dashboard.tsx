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

const Dashboard = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const { nairaBalance, cryptoBalances, transactions } = useSelector((state: RootState) => state.wallet);

  const totalCryptoValue = cryptoBalances.reduce((total, crypto) => total + crypto.valueInNaira, 0);
  const totalPortfolio = nairaBalance + totalCryptoValue;

  const quickActions = [
    { icon: 'arrow-up', label: 'Send', color: '#0066FF' },
    { icon: 'arrow-down', label: 'Receive', color: '#00CC88' },
    { icon: 'swap-horizontal', label: 'Swap', color: '#FF6B35' },
    { icon: 'add', label: 'Add Money', color: '#8E44AD' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Hello, {user?.phone}</Text>
            <Text style={styles.portfolioLabel}>Total Portfolio</Text>
            <Text style={styles.portfolioValue}>₦{totalPortfolio.toLocaleString()}</Text>
          </View>
          <TouchableOpacity style={styles.notificationButton}>
            <Icon name="notifications-outline" size={24} color="#333333" />
          </TouchableOpacity>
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

        {/* Wallet Balances */}
        <View style={styles.balancesSection}>
          <Text style={styles.sectionTitle}>Your Wallets</Text>
          
          {/* Naira Wallet */}
          <View style={styles.balanceCard}>
            <View style={styles.balanceHeader}>
              <Text style={styles.balanceTitle}>Naira Wallet</Text>
              <Text style={styles.balanceAmount}>₦{nairaBalance.toLocaleString()}</Text>
            </View>
            <TouchableOpacity style={styles.viewAllButton}>
              <Text style={styles.viewAllText}>View Details</Text>
            </TouchableOpacity>
          </View>

          {/* Crypto Wallet */}
          <View style={styles.balanceCard}>
            <View style={styles.balanceHeader}>
              <Text style={styles.balanceTitle}>Crypto Wallet</Text>
              <Text style={styles.balanceAmount}>₦{totalCryptoValue.toLocaleString()}</Text>
            </View>
            <View style={styles.cryptoBreakdown}>
              {cryptoBalances.map((crypto, index) => (
                <View key={index} style={styles.cryptoItem}>
                  <Text style={styles.cryptoAsset}>{crypto.asset}</Text>
                  <Text style={styles.cryptoBalance}>
                    {parseFloat(crypto.balance).toFixed(8)}
                  </Text>
                </View>
              ))}
            </View>
            <TouchableOpacity style={styles.viewAllButton}>
              <Text style={styles.viewAllText}>View Details</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Recent Transactions */}
        <View style={styles.transactionsSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Transactions</Text>
            <TouchableOpacity>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>
          
          {transactions.length === 0 ? (
            <View style={styles.emptyState}>
              <Icon name="receipt-outline" size={48} color="#CCCCCC" />
              <Text style={styles.emptyStateText}>No transactions yet</Text>
              <Text style={styles.emptyStateSubtext}>
                Your transactions will appear here
              </Text>
            </View>
          ) : (
            transactions.slice(0, 5).map((transaction, index) => (
              <View key={index} style={styles.transactionItem}>
                <View style={styles.transactionIcon}>
                  <Icon 
                    name={transaction.type === 'send' ? 'arrow-up' : 'arrow-down'} 
                    size={20} 
                    color="#FFFFFF" 
                  />
                </View>
                <View style={styles.transactionDetails}>
                  <Text style={styles.transactionTitle}>{transaction.description}</Text>
                  <Text style={styles.transactionDate}>{transaction.date}</Text>
                </View>
                <Text style={[
                  styles.transactionAmount,
                  { color: transaction.type === 'receive' ? '#00CC88' : '#FF3B30' }
                ]}>
                  {transaction.type === 'send' ? '-' : '+'}{transaction.amount}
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: 24,
    paddingTop: 16,
  },
  greeting: {
    fontSize: 18,
    color: '#666666',
    marginBottom: 4,
  },
  portfolioLabel: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 4,
  },
  portfolioValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333333',
  },
  notificationButton: {
    padding: 8,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 24,
    paddingTop: 0,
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
  balancesSection: {
    padding: 24,
    paddingTop: 0,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 16,
  },
  balanceCard: {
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
  balanceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  balanceTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333333',
  },
  balanceAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
  },
  cryptoBreakdown: {
    marginBottom: 12,
  },
  cryptoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  cryptoAsset: {
    fontSize: 14,
    color: '#666666',
  },
  cryptoBalance: {
    fontSize: 14,
    color: '#333333',
    fontFamily: 'monospace',
  },
  viewAllButton: {
    padding: 8,
  },
  viewAllText: {
    color: '#0066FF',
    fontSize: 14,
    fontWeight: '500',
  },
  transactionsSection: {
    padding: 24,
    paddingTop: 0,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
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
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    marginBottom: 8,
  },
  transactionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#0066FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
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
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default Dashboard;