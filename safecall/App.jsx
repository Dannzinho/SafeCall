import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

import { AuthProvider } from './src/context/AuthContext';
import { SOSProvider } from './src/context/SOSContext';
import { AppModeProvider } from './src/context/AppModeContext';
import { CartProvider } from './src/context/CartContext';
import RootNavigator from './src/navigation/RootNavigator';

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <SOSProvider>
          <AppModeProvider>
            <CartProvider>
              <NavigationContainer>
                <StatusBar style="light" />
                <RootNavigator />
              </NavigationContainer>
            </CartProvider>
          </AppModeProvider>
        </SOSProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
