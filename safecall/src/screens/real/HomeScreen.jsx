import React, { useEffect, useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, StatusBar, Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../context/AuthContext';
import { useSOS } from '../../context/SOSContext';
import { locationService } from '../../services/locationService';
import { COLORS } from '../../utils/constants';

export default function HomeScreen({ navigation }) {
  const { user } = useAuth();
  const { getCurrentLocation, sosActive } = useSOS();
  const [address, setAddress] = useState('Obtendo localização...');
  const pulseAnim = new Animated.Value(1);

  useEffect(() => {
    loadLocation();
    startPulse();
  }, []);

  function startPulse() {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.08, duration: 900, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 900, useNativeDriver: true }),
      ])
    ).start();
  }

  async function loadLocation() {
    try {
      const coords = await getCurrentLocation();
      const addr = await locationService.getAddressFromCoords(coords);
      setAddress(addr);
    } catch {
      setAddress('Localização indisponível');
    }
  }

  const firstName = user?.name?.split(' ')[0] || 'Ana';

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primaryDark} />

      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Olá, {firstName} 👋</Text>
          <Text style={styles.subtitle}>Você está protegida</Text>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('Profile')} style={styles.avatar}>
          <Text style={{ fontSize: 24 }}>👤</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {}
        <View style={styles.sosContainer}>
          <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
            <TouchableOpacity
              style={styles.sosButton}
              onPress={() => navigation.navigate('SOS')}
              activeOpacity={0.85}
            >
              <Text style={styles.sosEmoji}>🆘</Text>
              <Text style={styles.sosLabel}>SOS</Text>
              <Text style={styles.sosSub}>Toque para pedir ajuda</Text>
            </TouchableOpacity>
          </Animated.View>
          <Text style={styles.sosHint}>1 toque envia sua localização à polícia</Text>
        </View>

        {}
        <View style={styles.locationCard}>
          <Text style={{ fontSize: 18 }}>📍</Text>
          <View style={{ flex: 1, marginLeft: 10 }}>
            <Text style={styles.locationLabel}>Sua localização atual</Text>
            <Text style={styles.locationText}>{address}</Text>
          </View>
        </View>

        {}
        <Text style={styles.sectionTitle}>Acesso rápido</Text>
        <View style={styles.grid}>
          {[
            { label: 'Denúncia', emoji: '🚨', screen: 'SOS' },
            { label: 'Chat IA', emoji: '💬', screen: 'ChatIA' },
            { label: 'Histórico', emoji: '📋', screen: 'History' },
            { label: 'Perfil', emoji: '👤', screen: 'Profile' },
          ].map((item) => (
            <TouchableOpacity
              key={item.label}
              style={styles.gridItem}
              onPress={() => navigation.navigate(item.screen)}
            >
              <Text style={{ fontSize: 28 }}>{item.emoji}</Text>
              <Text style={styles.gridLabel}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {}
        {user?.emergencyContacts?.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Contatos de emergência</Text>
            {user.emergencyContacts.map((c, i) => (
              <View key={i} style={styles.contactCard}>
                <Text style={{ fontSize: 22 }}>👩</Text>
                <View style={{ marginLeft: 12 }}>
                  <Text style={styles.contactName}>{c.name}</Text>
                  <Text style={styles.contactPhone}>{c.phone}</Text>
                </View>
              </View>
            ))}
          </>
        )}

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  header: { backgroundColor: COLORS.primaryDark, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, paddingBottom: 20 },
  greeting: { color: '#fff', fontSize: 20, fontWeight: '700' },
  subtitle: { color: 'rgba(255,255,255,0.8)', fontSize: 13, marginTop: 2 },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  sosContainer: { alignItems: 'center', padding: 24 },
  sosButton: { width: 180, height: 180, borderRadius: 90, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center', shadowColor: COLORS.primary, shadowOpacity: 0.5, shadowRadius: 20, elevation: 10 },
  sosEmoji: { fontSize: 44 },
  sosLabel: { color: '#fff', fontSize: 26, fontWeight: '800', marginTop: 4, letterSpacing: 2 },
  sosSub: { color: 'rgba(255,255,255,0.85)', fontSize: 11, marginTop: 4 },
  sosHint: { color: '#999', fontSize: 12, marginTop: 12, textAlign: 'center' },
  locationCard: { backgroundColor: '#fff', marginHorizontal: 16, borderRadius: 14, padding: 14, flexDirection: 'row', alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6, elevation: 2 },
  locationLabel: { fontSize: 11, fontWeight: '600', color: COLORS.primaryDark },
  locationText: { fontSize: 13, color: '#555', marginTop: 2 },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: '#222', paddingHorizontal: 16, marginTop: 16, marginBottom: 8 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 12, gap: 10 },
  gridItem: { flex: 1, minWidth: '45%', backgroundColor: '#fff', borderRadius: 14, padding: 16, alignItems: 'center', gap: 6, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4, elevation: 1 },
  gridLabel: { fontSize: 13, fontWeight: '600', color: '#333' },
  contactCard: { backgroundColor: '#fff', marginHorizontal: 16, marginBottom: 8, borderRadius: 14, padding: 14, flexDirection: 'row', alignItems: 'center', borderLeftWidth: 4, borderLeftColor: COLORS.primary },
  contactName: { fontSize: 14, fontWeight: '700', color: '#222' },
  contactPhone: { fontSize: 12, color: '#888', marginTop: 2 },
});
