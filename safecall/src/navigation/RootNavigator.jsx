import React from 'react';
import { useAppMode } from '../context/AppModeContext';
import { useAuth } from '../context/AuthContext';
import { View, ActivityIndicator } from 'react-native';

import DisguiseNavigator from './DisguiseNavigator';
import RealNavigator from './RealNavigator';
import AuthNavigator from './AuthNavigator';
import PinEntryScreen from '../screens/real/PinEntryScreen';

export default function RootNavigator() {
  const { mode } = useAppMode();
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#E91E63' }}>
        <ActivityIndicator color="#fff" size="large" />
      </View>
    );
  }

  if (mode === 'disguise') {
    return <DisguiseNavigator />;
  }

  if (mode === 'pin_entry') {
    return <PinEntryScreen />;
  }

  if (!user) {
    return <AuthNavigator />;
  }

  return <RealNavigator />;
}
