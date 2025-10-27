import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

interface TransactionItemProps {
  type: 'send' | 'receive' | 'swap';
  amount: string;
  currency: string;
  description: string;
  date: string;
  status: 'pending' | 'completed' | 'failed';
}

const TransactionItem: React.FC<TransactionItemProps> = ({
  type,
  amount,
  currency,
  description,
  date,
  status,
}) => {
  const getIconName = () => {
    switch (type) {
      case 'send': return 'arrow-up';
      case 'receive': return 'arrow-down';
      case 'swap': return 'swap-horizontal';
      default: return 'card';
    }
  };

  const getIconColor = () => {
    switch (type) {
      case 'send': return '#FF6B35';
      case 'receive': return '#00CC88';
      case 'swap': return '#0066FF';
      default: return '#666666';
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'completed': return '#00CC88';
      case 'pending': return '#FFA500';
      case 'failed': return '#FF3B30';
      default: return '#666666';
    }
  };

  return (
    <View style={styles.container}>
      <View style={[styles.icon, { backgroundColor: getIconColor() }]}>
        <Icon name={getIconName()} size={20} color="#FFFFFF" />
      </View>
      
      <View style={styles.details}>
        <Text style={styles.description}>{description}</Text>
        <Text style={styles.date}>{date}</Text>
        <Text style={[styles.status, { color: getStatusColor() }]}>
          {status.toUpperCase()}
        </Text>
      </View>
      
      <View style={styles.amount}>
        <Text style={[
          styles.amountText,
          type === 'send' ? styles.amountNegative : styles.amountPositive
        ]}>
          {type === 'send' ? '-' : '+'}{amount} {currency}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  icon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  details: {
    flex: 1,
  },
  description: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333333',
    marginBottom: 4,
  },
  date: {
    fontSize: 12,
    color: '#999999',
    marginBottom: 2,
  },
  status: {
    fontSize: 10,
    fontWeight: '500',
  },
  amount: {
    alignItems: 'flex-end',
  },
  amountText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  amountNegative: {
    color: '#333333',
  },
  amountPositive: {
    color: '#00CC88',
  },
});

export default TransactionItem;