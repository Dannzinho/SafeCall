import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, StatusBar, ActivityIndicator, Vibration } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSOS } from '../../context/SOSContext';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';

export default function CheckoutScreen({ route, navigation }) {
  const { total = 61.89 } = route.params || {};
  const [loading, setLoading] = useState(false);
  const { triggerSOS } = useSOS();
  const { user } = useAuth();
  const { clearCart } = useCart();

  async function handleFinalize() {
    setLoading(true);
    Vibration.vibrate(200);

    try {
      if (user) {
        await triggerSOS({
          type: 'SOS via Camuflagem (SafeEats)',
          description: 'Chamado ativado pelo modo delivery',
          user: user || { name: 'Usuária', emergencyContacts: [] },
          silent: true,
        });
      }
    } catch (e) {
      console.log('SOS silencioso:', e);
    }

    clearCart();
    navigation.navigate('OrderConfirmed');
    setLoading(false);
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor="#E91E63" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={{ padding: 4 }}>
          <Text style={{ color: '#fff', fontSize: 22 }}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Pagamento</Text>
      </View>

      <View style={styles.body}>
        <View style={styles.payCard}>
          <Text style={styles.payTitle}>Selecione o pagamento</Text>
          <TouchableOpacity style={styles.payOption}>
            <Text style={{ fontSize: 22 }}>💳</Text>
            <View style={{ marginLeft: 10 }}>
              <Text style={styles.payLabel}>Cartão de crédito</Text>
              <Text style={styles.payMeta}>**** 4567</Text>
            </View>
            <View style={styles.radioSelected} />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.payOption, { opacity: 0.5 }]}>
            <Text style={{ fontSize: 22 }}>💰</Text>
            <Text style={[styles.payLabel, { marginLeft: 10 }]}>Dinheiro</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.payOption, { opacity: 0.5 }]}>
            <Text style={{ fontSize: 22 }}>📱</Text>
            <Text style={[styles.payLabel, { marginLeft: 10 }]}>Pix</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Total do pedido</Text>
            <Text style={styles.summaryValue}>R${(total - 5.99).toFixed(2)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Taxa de entrega</Text>
            <Text style={styles.summaryValue}>R$5,99</Text>
          </View>
          <View style={[styles.summaryRow, { borderTopWidth: 1, borderTopColor: '#F5F5F5', paddingTop: 8, marginTop: 4 }]}>
            <Text style={{ fontSize: 15, fontWeight: '700', color: '#222' }}>Total</Text>
            <Text style={{ fontSize: 15, fontWeight: '800', color: '#222' }}>R${total.toFixed(2)}</Text>
          </View>
        </View>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.finalizeBtn} onPress={handleFinalize} disabled={loading} activeOpacity={0.9}>
          {loading
            ? <ActivityIndicator color="#fff" />
            : <Text style={styles.finalizeText}>Finalizar Pedido — R${total.toFixed(2)}</Text>}
        </TouchableOpacity>
        <Text style={styles.safeNote}>🔒 Pagamento seguro e criptografado</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  header: { backgroundColor: '#E91E63', flexDirection: 'row', alignItems: 'center', padding: 16, gap: 10 },
  title: { color: '#fff', fontSize: 17, fontWeight: '700' },
  body: { flex: 1, padding: 12 },
  payCard: { backgroundColor: '#fff', borderRadius: 16, padding: 14, marginBottom: 12, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6, elevation: 2 },
  payTitle: { fontSize: 13, fontWeight: '700', color: '#880E4F', marginBottom: 12 },
  payOption: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#F5F5F5' },
  payLabel: { fontSize: 14, fontWeight: '600', color: '#222' },
  payMeta: { fontSize: 12, color: '#888', marginTop: 2 },
  radioSelected: { marginLeft: 'auto', width: 18, height: 18, borderRadius: 9, backgroundColor: '#E91E63' },
  summaryCard: { backgroundColor: '#fff', borderRadius: 16, padding: 14, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6, elevation: 2 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 },
  summaryLabel: { fontSize: 14, color: '#888' },
  summaryValue: { fontSize: 14, fontWeight: '600', color: '#333' },
  footer: { padding: 16, paddingBottom: 24 },
  finalizeBtn: { backgroundColor: '#E91E63', borderRadius: 16, padding: 18, alignItems: 'center' },
  finalizeText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  safeNote: { textAlign: 'center', fontSize: 11, color: '#aaa', marginTop: 8 },
});
