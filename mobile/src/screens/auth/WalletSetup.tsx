import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  TextInput,
  Alert,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../navigation/AuthNavigator';
import { useDispatch } from 'react-redux';
import { setSeedPhrase, setWalletAddress } from '../../store/slices/walletSlice';
import { cryptoWalletService } from '../../services/wallet/cryptoWallet';
import Icon from 'react-native-vector-icons/Ionicons';

type WalletSetupNavigationProp = NativeStackNavigationProp<
  AuthStackParamList,
  'WalletSetup'
>;

interface Props {
  navigation: WalletSetupNavigationProp;
}

const WalletSetup: React.FC<Props> = ({ navigation }) => {
  const [isCreating, setIsCreating] = useState(false);
  const [seedPhrase, setLocalSeedPhrase] = useState('');
  const [step, setStep] = useState<'intro' | 'backup' | 'verify'>('intro');
  const dispatch = useDispatch();

  const handleCreateWallet = async () => {
    try {
      setIsCreating(true);
      const { address, seedPhrase: generatedSeedPhrase } = await cryptoWalletService.generateWallet();
      
      setLocalSeedPhrase(generatedSeedPhrase);
      dispatch(setSeedPhrase(generatedSeedPhrase));
      dispatch(setWalletAddress(address));
      
      setStep('backup');
    } catch (error) {
      Alert.alert('Error', 'Failed to create wallet. Please try again.');
    } finally {
      setIsCreating(false);
    }
  };

  const handleBackupComplete = () => {
    setStep('verify');
  };

  const handleVerificationComplete = () => {
    navigation.navigate('Security');
  };

  if (step === 'backup') {
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView style={styles.scrollView}>
          <View style={styles.header}>
            <Text style={styles.title}>Backup Your Wallet</Text>
            <Text style={styles.subtitle}>
              Write down these 12 words in order and store them securely.
            </Text>
            <Text style={styles.warning}>
              ⚠️ If you lose this phrase, you will lose access to your funds permanently.
            </Text>
          </View>

          <View style={styles.seedPhraseContainer}>
            {seedPhrase.split(' ').map((word, index) => (
              <View key={index} style={styles.seedWord}>
                <Text style={styles.seedWordNumber}>{index + 1}.</Text>
                <Text style={styles.seedWordText}>{word}</Text>
              </View>
            ))}
          </View>

          <TouchableOpacity 
            style={styles.button}
            onPress={handleBackupComplete}
          >
            <Text style={styles.buttonText}>I've Written It Down</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    );
  }

  if (step === 'verify') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.content}>
          <Text style={styles.title}>Verify Your Backup</Text>
          <Text style={styles.subtitle}>
            Let's make sure you wrote down your seed phrase correctly.
          </Text>
          
          <Text style={styles.verificationText}>
            Please enter word #3 and word #7 from your seed phrase:
          </Text>

          <View style={styles.verificationInputs}>
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Word #3</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter word"
                autoCapitalize="none"
              />
            </View>
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Word #7</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter word"
                autoCapitalize="none"
              />
            </View>
          </View>

          <TouchableOpacity 
            style={styles.button}
            onPress={handleVerificationComplete}
          >
            <Text style={styles.buttonText}>Verify & Continue</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Set Up Your Crypto Wallet</Text>
          <Text style={styles.subtitle}>
            Your crypto wallet is non-custodial. This means you have full control of your funds.
          </Text>
        </View>

        <View style={styles.features}>
          <View style={styles.feature}>
            <Icon name="key-outline" size={24} color="#0066FF" />
            <View style={styles.featureText}>
              <Text style={styles.featureTitle}>You Control Your Keys</Text>
              <Text style={styles.featureDescription}>
                Your private keys are stored securely on your device
              </Text>
            </View>
          </View>

          <View style={styles.feature}>
            <Icon name="shield-checkmark-outline" size={24} color="#0066FF" />
            <View style={styles.featureText}>
              <Text style={styles.featureTitle}>Non-Custodial</Text>
              <Text style={styles.featureDescription}>
                We never have access to your funds
              </Text>
            </View>
          </View>

          <View style={styles.feature}>
            <Icon name="document-text-outline" size={24} color="#0066FF" />
            <View style={styles.featureText}>
              <Text style={styles.featureTitle}>Backup Required</Text>
              <Text style={styles.featureDescription}>
                You must save your 12-word recovery phrase
              </Text>
            </View>
          </View>
        </View>

        <TouchableOpacity 
          style={[styles.button, isCreating && styles.buttonDisabled]}
          onPress={handleCreateWallet}
          disabled={isCreating}
        >
          <Text style={styles.buttonText}>
            {isCreating ? 'Creating Wallet...' : 'Create Wallet'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.restoreButton}>
          <Text style={styles.restoreText}>Restore Existing Wallet</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 24,
    justifyContent: 'space-between',
  },
  header: {
    marginTop: 40,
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
    lineHeight: 24,
  },
  warning: {
    fontSize: 14,
    color: '#FF6B35',
    marginTop: 16,
    lineHeight: 20,
  },
  features: {
    marginVertical: 40,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 24,
  },
  featureText: {
    flex: 1,
    marginLeft: 16,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 14,
    color: '#666666',
    lineHeight: 20,
  },
  seedPhraseContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginVertical: 24,
  },
  seedWord: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '48%',
    padding: 12,
    backgroundColor: '#F8F9FF',
    borderRadius: 8,
    marginBottom: 8,
  },
  seedWordNumber: {
    fontSize: 12,
    color: '#666666',
    marginRight: 8,
  },
  seedWordText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333333',
  },
  verificationText: {
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
    marginBottom: 24,
  },
  verificationInputs: {
    marginBottom: 24,
  },
  inputContainer: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333333',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 8,
    padding: 16,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#0066FF',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  restoreButton: {
    padding: 16,
    alignItems: 'center',
  },
  restoreText: {
    color: '#0066FF',
    fontSize: 16,
  },
});

export default WalletSetup;