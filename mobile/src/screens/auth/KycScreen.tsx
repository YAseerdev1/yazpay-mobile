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
import { updateKycStatus } from '../../store/slices/authSlice';
import Icon from 'react-native-vector-icons/Ionicons';

type KycScreenNavigationProp = NativeStackNavigationProp<
  AuthStackParamList,
  'Kyc'
>;

interface Props {
  navigation: KycScreenNavigationProp;
}

const KycScreen: React.FC<Props> = ({ navigation }) => {
  const [kycStep, setKycStep] = useState<'intro' | 'basic' | 'verified' | 'full'>('intro');
  const [personalInfo, setPersonalInfo] = useState({
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    address: '',
  });
  const dispatch = useDispatch();

  const handleBasicKyc = () => {
    if (!personalInfo.firstName || !personalInfo.lastName || !personalInfo.dateOfBirth || !personalInfo.address) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    
    dispatch(updateKycStatus('basic'));
    setKycStep('verified');
  };

  const handleVerifiedKyc = () => {
    dispatch(updateKycStatus('verified'));
    setKycStep('full');
  };

  const handleFullKyc = () => {
    dispatch(updateKycStatus('full'));
    Alert.alert('KYC Complete', 'Your identity has been verified successfully!');
    navigation.navigate('WalletSetup');
  };

  if (kycStep === 'basic') {
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView style={styles.scrollView}>
          <View style={styles.header}>
            <Text style={styles.title}>Basic Information</Text>
            <Text style={styles.subtitle}>
              Please provide your basic details to get started.
            </Text>
          </View>

          <View style={styles.form}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>First Name</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your first name"
                value={personalInfo.firstName}
                onChangeText={(text) => setPersonalInfo({ ...personalInfo, firstName: text })}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Last Name</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your last name"
                value={personalInfo.lastName}
                onChangeText={(text) => setPersonalInfo({ ...personalInfo, lastName: text })}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Date of Birth</Text>
              <TextInput
                style={styles.input}
                placeholder="DD/MM/YYYY"
                value={personalInfo.dateOfBirth}
                onChangeText={(text) => setPersonalInfo({ ...personalInfo, dateOfBirth: text })}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Residential Address</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Enter your address"
                value={personalInfo.address}
                onChangeText={(text) => setPersonalInfo({ ...personalInfo, address: text })}
                multiline
                numberOfLines={3}
              />
            </View>

            <TouchableOpacity style={styles.button} onPress={handleBasicKyc}>
              <Text style={styles.buttonText}>Continue</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  if (kycStep === 'verified') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>BVN Verification</Text>
            <Text style={styles.subtitle}>
              For enhanced security and higher limits, verify your Bank Verification Number (BVN).
            </Text>
          </View>

          <View style={styles.features}>
            <View style={styles.feature}>
              <Icon name="shield-checkmark-outline" size={24} color="#0066FF" />
              <View style={styles.featureText}>
                <Text style={styles.featureTitle}>Secure</Text>
                <Text style={styles.featureDescription}>
                  Your BVN is encrypted and secure
                </Text>
              </View>
            </View>

            <View style={styles.feature}>
              <Icon name="trending-up-outline" size={24} color="#0066FF" />
              <View style={styles.featureText}>
                <Text style={styles.featureTitle}>Higher Limits</Text>
                <Text style={styles.featureDescription}>
                  Up to ₦500,000 daily transaction limit
                </Text>
              </View>
            </View>

            <View style={styles.feature}>
              <Icon name="flash-outline" size={24} color="#0066FF" />
              <View style={styles.featureText}>
                <Text style={styles.featureTitle}>Faster Processing</Text>
                <Text style={styles.featureDescription}>
                  Quick verification process
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.bvnInput}>
            <Text style={styles.label}>Bank Verification Number (BVN)</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your 11-digit BVN"
              keyboardType="number-pad"
              maxLength={11}
            />
            <Text style={styles.bvnNote}>
              Your BVN is used for identity verification only. We do not store your full BVN.
            </Text>
          </View>

          <TouchableOpacity style={styles.button} onPress={handleVerifiedKyc}>
            <Text style={styles.buttonText}>Verify with BVN</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.skipButton}
            onPress={() => navigation.navigate('WalletSetup')}
          >
            <Text style={styles.skipText}>Skip for now</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  if (kycStep === 'full') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>Document Verification</Text>
            <Text style={styles.subtitle}>
              Upload a valid ID document for full verification and the highest limits.
            </Text>
          </View>

          <View style={styles.documents}>
            <TouchableOpacity style={styles.documentCard}>
              <Icon name="camera-outline" size={32} color="#0066FF" />
              <Text style={styles.documentText}>International Passport</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.documentCard}>
              <Icon name="camera-outline" size={32} color="#0066FF" />
              <Text style={styles.documentText}>Driver's License</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.documentCard}>
              <Icon name="camera-outline" size={32} color="#0066FF" />
              <Text style={styles.documentText}>National ID</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.button} onPress={handleFullKyc}>
            <Text style={styles.buttonText}>Continue</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.skipButton}
            onPress={() => navigation.navigate('WalletSetup')}
          >
            <Text style={styles.skipText}>Skip for now</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Verify Your Identity</Text>
          <Text style={styles.subtitle}>
            Complete KYC to unlock higher transaction limits and full app features.
          </Text>
        </View>

        <View style={styles.kycLevels}>
          <View style={styles.kycLevel}>
            <View style={styles.levelHeader}>
              <Text style={styles.levelTitle}>Tier 1 - Basic</Text>
              <Text style={styles.levelStatus}>Current</Text>
            </View>
            <Text style={styles.levelDescription}>
              • Daily limit: ₦50,000{'\n'}
              • Basic personal information
            </Text>
          </View>

          <View style={styles.kycLevel}>
            <View style={styles.levelHeader}>
              <Text style={styles.levelTitle}>Tier 2 - Verified</Text>
              <Text style={styles.levelStatus}>Next</Text>
            </View>
            <Text style={styles.levelDescription}>
              • Daily limit: ₦500,000{'\n'}
              • BVN verification
            </Text>
          </View>

          <View style={styles.kycLevel}>
            <View style={styles.levelHeader}>
              <Text style={styles.levelTitle}>Tier 3 - Full</Text>
              <Text style={styles.levelStatus}>Highest</Text>
            </View>
            <Text style={styles.levelDescription}>
              • Daily limit: ₦5,000,000{'\n'}
              • Document verification
            </Text>
          </View>
        </View>

        <TouchableOpacity 
          style={styles.button}
          onPress={() => setKycStep('basic')}
        >
          <Text style={styles.buttonText}>Start Verification</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.skipButton}
          onPress={() => navigation.navigate('WalletSetup')}
        >
          <Text style={styles.skipText}>Skip for now</Text>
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
  content: {
    flex: 1,
    padding: 24,
    justifyContent: 'space-between',
  },
  scrollView: {
    flex: 1,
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
  kycLevels: {
    marginVertical: 40,
  },
  kycLevel: {
    backgroundColor: '#F8F9FF',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
  },
  levelHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  levelTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
  },
  levelStatus: {
    fontSize: 12,
    color: '#0066FF',
    fontWeight: '500',
    backgroundColor: '#E6F0FF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  levelDescription: {
    fontSize: 14,
    color: '#666666',
    lineHeight: 20,
  },
  form: {
    marginTop: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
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
  textArea: {
    height: 80,
    textAlignVertical: 'top',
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
  bvnInput: {
    marginBottom: 40,
  },
  bvnNote: {
    fontSize: 12,
    color: '#999999',
    marginTop: 8,
    fontStyle: 'italic',
  },
  documents: {
    marginVertical: 40,
  },
  documentCard: {
    alignItems: 'center',
    padding: 24,
    borderWidth: 2,
    borderColor: '#E5E5E5',
    borderStyle: 'dashed',
    borderRadius: 12,
    marginBottom: 16,
  },
  documentText: {
    fontSize: 16,
    color: '#333333',
    marginTop: 12,
  },
  button: {
    backgroundColor: '#0066FF',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  skipButton: {
    padding: 16,
    alignItems: 'center',
  },
  skipText: {
    color: '#0066FF',
    fontSize: 16,
  },
});

export default KycScreen;