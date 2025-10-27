import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../navigation/AuthNavigator';
import { useDispatch } from 'react-redux';
import { setPin } from '../../store/slices/authSlice';
import { useSecurity } from '../../services/security/securitycontext';
import Icon from 'react-native-vector-icons/Ionicons';

type SecurityScreenNavigationProp = NativeStackNavigationProp<
  AuthStackParamList,
  'Security'
>;

interface Props {
  navigation: SecurityScreenNavigationProp;
}

const SecurityScreen: React.FC<Props> = ({ navigation }) => {
  const [pin, setPinInput] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [step, setStep] = useState<'setup' | 'confirm'>('setup');
  const dispatch = useDispatch();
  const { storePin } = useSecurity();

  const handlePinInput = (digit: string) => {
    if (step === 'setup') {
      const newPin = pin + digit;
      setPinInput(newPin);
      if (newPin.length === 6) {
        setStep('confirm');
      }
    } else {
      const newConfirmPin = confirmPin + digit;
      setConfirmPin(newConfirmPin);
      if (newConfirmPin.length === 6) {
        if (pin === newConfirmPin) {
          handlePinSet(pin);
        } else {
          setPinInput('');
          setConfirmPin('');
          setStep('setup');
        }
      }
    }
  };

  const handleBackspace = () => {
    if (step === 'setup') {
      setPinInput(pin.slice(0, -1));
    } else {
      setConfirmPin(confirmPin.slice(0, -1));
    }
  };

  const handlePinSet = async (finalPin: string) => {
    try {
      await storePin(finalPin);
      dispatch(setPin(true));
    } catch (error) {
      console.error('Error setting PIN:', error);
    }
  };

  const renderPinDots = () => {
    const length = step === 'setup' ? pin.length : confirmPin.length;
    const maxLength = 6;

    return (
      <View style={styles.pinDots}>
        {Array.from({ length: maxLength }).map((_, index) => (
          <View
            key={index}
            style={[
              styles.pinDot,
              index < length && styles.pinDotFilled,
            ]}
          />
        ))}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>
            {step === 'setup' ? 'Set Up PIN' : 'Confirm PIN'}
          </Text>
          <Text style={styles.subtitle}>
            {step === 'setup' 
              ? 'Create a 6-digit PIN to secure your account'
              : 'Confirm your PIN to continue'
            }
          </Text>
        </View>

        {renderPinDots()}

        <View style={styles.keypad}>
          <View style={styles.keypadRow}>
            {[1, 2, 3].map((digit) => (
              <TouchableOpacity
                key={digit}
                style={styles.keypadButton}
                onPress={() => handlePinInput(digit.toString())}
              >
                <Text style={styles.keypadDigit}>{digit}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <View style={styles.keypadRow}>
            {[4, 5, 6].map((digit) => (
              <TouchableOpacity
                key={digit}
                style={styles.keypadButton}
                onPress={() => handlePinInput(digit.toString())}
              >
                <Text style={styles.keypadDigit}>{digit}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <View style={styles.keypadRow}>
            {[7, 8, 9].map((digit) => (
              <TouchableOpacity
                key={digit}
                style={styles.keypadButton}
                onPress={() => handlePinInput(digit.toString())}
              >
                <Text style={styles.keypadDigit}>{digit}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <View style={styles.keypadRow}>
            <View style={styles.keypadButton} />
            <TouchableOpacity
              style={styles.keypadButton}
              onPress={() => handlePinInput('0')}
            >
              <Text style={styles.keypadDigit}>0</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.keypadButton}
              onPress={handleBackspace}
            >
              <Icon name="backspace-outline" size={24} color="#333333" />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    flex: 1,
    padding: 24,
  },
  header: {
    alignItems: 'center',
    marginTop: 80,
    marginBottom: 40,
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
    textAlign: 'center',
  },
  pinDots: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 60,
  },
  pinDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#DDDDDD',
    marginHorizontal: 8,
  },
  pinDotFilled: {
    backgroundColor: '#0066FF',
    borderColor: '#0066FF',
  },
  keypad: {
    marginTop: 'auto',
  },
  keypadRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 16,
  },
  keypadButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
  },
  keypadDigit: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333333',
  },
});

export default SecurityScreen;