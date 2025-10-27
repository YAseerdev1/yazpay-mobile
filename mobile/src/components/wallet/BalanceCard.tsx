import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

interface BalanceCardProps {
  title: string;
  balance: string;
  currency: string;
  onPress?: () => void;
  variant?: 'primary' | 'secondary';
}

const BalanceCard: React.FC<BalanceCardProps> = ({
  title,
  balance,
  currency,
  onPress,
  variant = 'primary',
}) => {
  return (
    <TouchableOpacity
      style={[
        styles.card,
        variant === 'primary' ? styles.primaryCard : styles.secondaryCard,
      ]}
      onPress={onPress}
      disabled={!onPress}
    >
      <Text style={[
        styles.title,
        variant === 'primary' ? styles.primaryTitle : styles.secondaryTitle
      ]}>
        {title}
      </Text>
      <Text style={[
        styles.balance,
        variant === 'primary' ? styles.primaryBalance : styles.secondaryBalance
      ]}>
        {balance}
      </Text>
      <Text style={[
        styles.currency,
        variant === 'primary' ? styles.primaryCurrency : styles.secondaryCurrency
      ]}>
        {currency}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 20,
    borderRadius: 12,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  primaryCard: {
    backgroundColor: '#0066FF',
  },
  secondaryCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E5E5',
  },
  title: {
    fontSize: 16,
    marginBottom: 8,
    opacity: 0.9,
  },
  primaryTitle: {
    color: '#FFFFFF',
  },
  secondaryTitle: {
    color: '#666666',
  },
  balance: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  primaryBalance: {
    color: '#FFFFFF',
  },
  secondaryBalance: {
    color: '#333333',
  },
  currency: {
    fontSize: 14,
    opacity: 0.8,
  },
  primaryCurrency: {
    color: '#FFFFFF',
  },
  secondaryCurrency: {
    color: '#666666',
  },
});

export default BalanceCard;