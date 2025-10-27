import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import WelcomeScreen from '../screens/auth/WelcomeScreen';
import PhoneVerification from '../screens/auth/PhoneVerification';
import KycScreen from '../screens/auth/KycScreen';
import WalletSetup from '../screens/auth/WalletSetup';
import SecurityScreen from '../screens/auth/SecurityScreen';

export type AuthStackParamList = {
  Welcome: undefined;
  PhoneVerification: undefined;
  Kyc: undefined;
  WalletSetup: undefined;
  Security: undefined;
};

const Stack = createNativeStackNavigator<AuthStackParamList>();

const AuthNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="PhoneVerification" component={PhoneVerification} />
      <Stack.Screen name="Kyc" component={KycScreen} />
      <Stack.Screen name="WalletSetup" component={WalletSetup} />
      <Stack.Screen name="Security" component={SecurityScreen} />
    </Stack.Navigator>
  );
};

export default AuthNavigator;