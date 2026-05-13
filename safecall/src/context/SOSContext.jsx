import React, { createContext, useContext, useState, useRef } from 'react';
import * as Location from 'expo-location';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { sosService } from '../services/sosService';

const SOSContext = createContext({});

const DEFAULT_COORDS = { latitude: -23.5505, longitude: -46.6333 };

export function SOSProvider({ children }) {
  const [sosActive, setSOSActive] = useState(false);
  const [location, setLocation] = useState(null);
  const [history, setHistory] = useState([]);
  const locationWatcher = useRef(null);

  async function getCurrentLocation() {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') return DEFAULT_COORDS;

      const loc = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
        timeInterval: 3000,
      });
      setLocation(loc.coords);
      return loc.coords;
    } catch {

      return DEFAULT_COORDS;
    }
  }

  async function startLocationTracking() {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') return;

      locationWatcher.current = await Location.watchPositionAsync(
        { accuracy: Location.Accuracy.Balanced, timeInterval: 8000, distanceInterval: 20 },
        (loc) => setLocation(loc.coords)
      );
    } catch {

    }
  }

  function stopLocationTracking() {
    if (locationWatcher.current) {
      locationWatcher.current.remove();
      locationWatcher.current = null;
    }
  }

  async function triggerSOS({ type, description, user, silent = false }) {
    setSOSActive(true);

    const coords = await getCurrentLocation();
    startLocationTracking();

    const incident = {
      id: Date.now().toString(),
      type,
      description,
      coords,
      timestamp: new Date().toISOString(),
      status: 'enviado',
      silent,
    };

    try {
      await sosService.send({ incident, user });
    } catch (e) {
      console.log('sosService error (não crítico):', e.message);
    }

    try {
      const stored = await AsyncStorage.getItem('@safecall_history');
      const prev = stored ? JSON.parse(stored) : [];
      const updated = [incident, ...prev];
      await AsyncStorage.setItem('@safecall_history', JSON.stringify(updated));
      setHistory(updated);
    } catch (e) {
      console.log('Histórico error:', e.message);
    }

    return incident;
  }

  async function cancelSOS() {
    setSOSActive(false);
    stopLocationTracking();
  }

  async function loadHistory() {
    try {
      const stored = await AsyncStorage.getItem('@safecall_history');
      if (stored) setHistory(JSON.parse(stored));
    } catch {}
  }

  return (
    <SOSContext.Provider value={{
      sosActive, location, history,
      triggerSOS, cancelSOS, getCurrentLocation, loadHistory,
    }}>
      {children}
    </SOSContext.Provider>
  );
}

export const useSOS = () => useContext(SOSContext);
