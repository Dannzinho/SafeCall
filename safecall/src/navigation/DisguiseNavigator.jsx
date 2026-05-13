import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import DeliveryHomeScreen from '../screens/disguise/DeliveryHomeScreen';
import RestaurantScreen from '../screens/disguise/RestaurantScreen';
import CartScreen from '../screens/disguise/CartScreen';
import CheckoutScreen from '../screens/disguise/CheckoutScreen';
import OrderConfirmedScreen from '../screens/disguise/OrderConfirmedScreen';

const Stack = createNativeStackNavigator();

export default function DisguiseNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="DeliveryHome" component={DeliveryHomeScreen} />
      <Stack.Screen name="Restaurant" component={RestaurantScreen} />
      <Stack.Screen name="Cart" component={CartScreen} />
      <Stack.Screen name="Checkout" component={CheckoutScreen} />
      <Stack.Screen name="OrderConfirmed" component={OrderConfirmedScreen} />
    </Stack.Navigator>
  );
}
