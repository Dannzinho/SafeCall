import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function OrderConfirmedScreen({ navigation }) {
  const scale = new Animated.Value(0);

  useEffect(() => {
    Animated.spring(scale, { toValue: 1, tension: 80, friction: 8, useNativeDriver: true }).start();
  }, []);

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <View style={styles.content}>
        <Animated.View style={[styles.iconCircle, { transform: [{ scale }] }]}>
          <Text style={{ fontSize: 56 }}>✅</Text>
        </Animated.View>

        <Text style={styles.title}>Pedido Confirmado!</Text>
        <Text style={styles.subtitle}>
          Seu pedido foi realizado com sucesso.{'\n'}
          Fique de olho nas atualizações!
        </Text>

        <View style={styles.trackCard}>
          <Text style={styles.trackLabel}>Previsão de entrega</Text>
          <Text style={styles.trackTime}>🕐 30 – 40 minutos</Text>
          <View style={styles.progressBar}>
            <View style={styles.progressFill} />
          </View>
          <Text style={styles.trackStep}>Pedido recebido pelo restaurante</Text>
        </View>

        {}
        <View style={styles.helpBox}>
          <Text style={styles.helpText}>🛡️ Ajuda a caminho. Você não está sozinha.</Text>
        </View>

        <TouchableOpacity
          style={styles.homeBtn}
          onPress={() => navigation.navigate('DeliveryHome')}
        >
          <Text style={styles.homeBtnText}>Voltar ao início</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#E91E63' },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  iconCircle: { width: 120, height: 120, borderRadius: 60, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center', marginBottom: 24 },
  title: { fontSize: 28, fontWeight: '800', color: '#fff', marginBottom: 10, textAlign: 'center' },
  subtitle: { fontSize: 15, color: 'rgba(255,255,255,0.85)', textAlign: 'center', lineHeight: 22, marginBottom: 24 },
  trackCard: { backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 16, padding: 16, width: '100%', marginBottom: 16, borderWidth: 1, borderColor: 'rgba(255,255,255,0.25)' },
  trackLabel: { color: 'rgba(255,255,255,0.7)', fontSize: 12, marginBottom: 4 },
  trackTime: { color: '#fff', fontSize: 18, fontWeight: '700', marginBottom: 12 },
  progressBar: { height: 4, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 2, overflow: 'hidden', marginBottom: 8 },
  progressFill: { width: '20%', height: '100%', backgroundColor: '#fff', borderRadius: 2 },
  trackStep: { color: 'rgba(255,255,255,0.8)', fontSize: 12 },
  helpBox: { backgroundColor: 'rgba(0,0,0,0.15)', borderRadius: 12, padding: 12, width: '100%', marginBottom: 24, borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)' },
  helpText: { color: '#fff', fontSize: 13, textAlign: 'center', fontWeight: '600' },
  homeBtn: { backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 14, paddingVertical: 14, paddingHorizontal: 40, borderWidth: 1, borderColor: 'rgba(255,255,255,0.35)' },
  homeBtnText: { color: '#fff', fontSize: 15, fontWeight: '700' },
});
