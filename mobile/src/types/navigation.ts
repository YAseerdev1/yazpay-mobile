import { NativeStackNavigationProp } from '@react-navigation/native-stack';

export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
};

export type AuthStackParamList = {
  Welcome: undefined;
  PhoneVerification: undefined;
  Kyc: undefined;
  WalletSetup: undefined;
  Security: undefined;
};

export type MainTabParamList = {
  Dashboard: undefined;
  Naira: undefined;
  Crypto: undefined;
  Swap: undefined;
  ProfileStack: undefined;
};

export type ProfileStackParamList = {
  ProfileMain: undefined;
  SecurityCenter: undefined;
  HelpScreen: undefined;
};

export type NavigationProp = NativeStackNavigationProp<RootStackParamList>;