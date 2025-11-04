import 'react-native-gesture-handler';
import React from 'react';
import { Provider } from 'react-redux';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { store } from './src/store';
import AppNavigator from './src/navigation/AppNavigator';
import { SecurityProvider } from './src/services/security/securitycontext';

console.log ("App executed");

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <SecurityProvider>
          <NavigationContainer>
            <AppNavigator />
          </NavigationContainer>
        </SecurityProvider>
      </SafeAreaProvider>
    </Provider>
  );
};

export default App;