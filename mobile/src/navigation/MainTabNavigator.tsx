import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/Ionicons';
import Dashboard from '../screens/main/Dashboard';
import NairaWallet from '../screens/main/NairaWallet';
import CryptoWallet from '../screens/main/CryptoWallet';
import SwapScreen from '../screens/main/SwapScreen';
import ProfileScreen from '../screens/settings/ProfileScreen';
import SecurityCenter from '../screens/settings/SecurityCenter';
import HelpScreen from '../screens/settings/HelpScreen';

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

const Tab = createBottomTabNavigator<MainTabParamList>();
const ProfileStack = createNativeStackNavigator<ProfileStackParamList>();

const ProfileStackScreen = () => (
  <ProfileStack.Navigator screenOptions={{ headerShown: false }}>
    <ProfileStack.Screen name="ProfileMain" component={ProfileScreen} />
    <ProfileStack.Screen name="SecurityCenter" component={SecurityCenter} />
    <ProfileStack.Screen name="HelpScreen" component={HelpScreen} />
  </ProfileStack.Navigator>
);

const MainTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName = 'home';

          if (route.name === 'Dashboard') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Naira') {
            iconName = focused ? 'card' : 'card-outline';
          } else if (route.name === 'Crypto') {
            iconName = focused ? 'server' : 'server-outline';
          } else if (route.name === 'Swap') {
            iconName = focused ? 'swap-horizontal' : 'swap-horizontal-outline';
          } else if (route.name === 'ProfileStack') {
            iconName = focused ? 'person' : 'person-outline';
          }

          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#0066FF',
        tabBarInactiveTintColor: 'gray',
        headerShown: false,
      })}
    >
      <Tab.Screen name="Dashboard" component={Dashboard} />
      <Tab.Screen name="Naira" component={NairaWallet} />
      <Tab.Screen name="Crypto" component={CryptoWallet} />
      <Tab.Screen name="Swap" component={SwapScreen} />
      <Tab.Screen name="ProfileStack" component={ProfileStackScreen} options={{ title: 'Profile' }} />
    </Tab.Navigator>
  );
};

export default MainTabNavigator;