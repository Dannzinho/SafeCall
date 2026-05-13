import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View, Text } from 'react-native';

import HomeScreen from '../screens/real/HomeScreen';
import SOSScreen from '../screens/real/SOSScreen';
import ChatIAScreen from '../screens/real/ChatIAScreen';
import HistoryScreen from '../screens/real/HistoryScreen';
import ProfileScreen from '../screens/real/ProfileScreen';
import SOSSentScreen from '../screens/real/SOSSentScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function TabIcon({ name, focused }) {
  const icons = { Home: '🏠', SOS: '🆘', Chat: '💬', Histórico: '📋', Perfil: '👤' };
  return (
    <View style={{ alignItems: 'center' }}>
      <Text style={{ fontSize: 20 }}>{icons[name]}</Text>
      <Text style={{ fontSize: 9, color: focused ? '#C2185B' : '#999', marginTop: 2 }}>{name}</Text>
    </View>
  );
}

function HomeTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: { height: 65, paddingBottom: 8, borderTopColor: '#f0f0f0' },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ tabBarIcon: ({ focused }) => <TabIcon name="Home" focused={focused} /> }}
      />
      <Tab.Screen
        name="SOS"
        component={SOSScreen}
        options={{ tabBarIcon: ({ focused }) => <TabIcon name="SOS" focused={focused} /> }}
      />
      <Tab.Screen
        name="ChatIA"
        component={ChatIAScreen}
        options={{ tabBarIcon: ({ focused }) => <TabIcon name="Chat" focused={focused} /> }}
      />
      <Tab.Screen
        name="History"
        component={HistoryScreen}
        options={{ tabBarIcon: ({ focused }) => <TabIcon name="Histórico" focused={focused} /> }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ tabBarIcon: ({ focused }) => <TabIcon name="Perfil" focused={focused} /> }}
      />
    </Tab.Navigator>
  );
}

export default function RealNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Tabs" component={HomeTabs} />
      <Stack.Screen name="SOSSent" component={SOSSentScreen} />
    </Stack.Navigator>
  );
}
