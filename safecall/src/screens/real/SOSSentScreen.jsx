import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../../utils/constants';

export default function SOSSentScreen({ route, navigation }) {
  const { type } = route.params || {};
  const scale = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(scale, { toValue: 1, tension: 80, friction: 7, useNativeDriver: true }).start();
  }, []);

  function goHome() {

    navigation.navigate('Tabs', { screen: 'Home' });
  }

  function goChat() {

    navigation.navigate('Tabs', { screen: 'ChatIA' });
  }

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <View style={styles.content}>
        <Animated.View style={[styles.iconWrap, { transform: [{ scale }] }]}>
          <Text style={{ fontSize: 64 }}>🛡️</Text>
        </Animated.View>

        <Text style={styles.title}>SOS Enviado!</Text>
        <Text style={styles.subtitle}>
          Sua localização foi enviada{'\n'}para os órgãos competentes.
        </Text>

        <View style={styles.statusCard}>
          {[
            { label: 'Polícia Militar — 190', status: 'Notificada' },
            { label: type?.destination || 'Delegacia da Mulher', status: 'Notificada' },
            { label: 'Contatos de emergência', status: 'SMS enviado' },
          ].map((item, i) => (
            <View key={i} style={[styles.statusRow, i === 2 && { borderBottomWidth: 0 }]}>
              <Text style={{ fontSize: 16, marginRight: 10 }}>✅</Text>
              <Text style={styles.statusLabel}>{item.label}</Text>
              <Text style={styles.statusBadge}>{item.status}</Text>
            </View>
          ))}
        </View>

        <View style={styles.tipsCard}>
          <Text style={styles.tipsTitle}>O que fazer agora:</Text>
          <Text style={styles.tip}>• Vá para um local com mais pessoas</Text>
          <Text style={styles.tip}>• Se possível, ligue para um familiar</Text>
          <Text style={styles.tip}>• Aguarde a chegada da polícia</Text>
          <Text style={styles.tip}>• Use o Chat IA para orientações</Text>
        </View>

        <TouchableOpacity style={styles.chatBtn} onPress={goChat}>
          <Text style={styles.chatBtnText}>💬 Abrir Chat de Apoio</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.homeBtn} onPress={goHome}>
          <Text style={styles.homeBtnText}>Voltar ao início</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.primaryDark },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  iconWrap: { width: 120, height: 120, borderRadius: 60, backgroundColor: 'rgba(255,255,255,0.15)', alignItems: 'center', justifyContent: 'center', marginBottom: 20 },
  title: { fontSize: 30, fontWeight: '800', color: '#fff', marginBottom: 8 },
  subtitle: { fontSize: 15, color: 'rgba(255,255,255,0.8)', textAlign: 'center', lineHeight: 22, marginBottom: 20 },
  statusCard: { backgroundColor: 'rgba(255,255,255,0.12)', borderRadius: 16, padding: 16, width: '100%', marginBottom: 14, borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)' },
  statusRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.1)' },
  statusLabel: { color: 'rgba(255,255,255,0.9)', fontSize: 13, flex: 1 },
  statusBadge: { color: '#A5D6A7', fontSize: 11, fontWeight: '700' },
  tipsCard: { backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 14, padding: 14, width: '100%', marginBottom: 16 },
  tipsTitle: { color: '#fff', fontSize: 13, fontWeight: '700', marginBottom: 8 },
  tip: { color: 'rgba(255,255,255,0.8)', fontSize: 13, lineHeight: 22 },
  chatBtn: { backgroundColor: '#F48FB1', borderRadius: 14, paddingVertical: 14, paddingHorizontal: 32, marginBottom: 10, width: '100%', alignItems: 'center' },
  chatBtnText: { color: COLORS.primaryDark, fontSize: 15, fontWeight: '700' },
  homeBtn: { paddingVertical: 12, paddingHorizontal: 32 },
  homeBtnText: { color: 'rgba(255,255,255,0.6)', fontSize: 14 },
});
