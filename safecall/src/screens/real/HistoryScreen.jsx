import React, { useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSOS } from '../../context/SOSContext';
import { COLORS } from '../../utils/constants';

const STATUS_COLOR = { enviado: '#4CAF50', atendido: '#2196F3', encerrado: '#9E9E9E' };

export default function HistoryScreen() {
  const { history, loadHistory } = useSOS();

  useEffect(() => { loadHistory(); }, []);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primaryDark} />
      <View style={styles.header}>
        <Text style={styles.title}>Histórico de Chamados 📋</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {history.length === 0 ? (
          <View style={styles.empty}>
            <Text style={{ fontSize: 48 }}>✅</Text>
            <Text style={styles.emptyText}>Nenhum chamado registrado</Text>
            <Text style={styles.emptySubtext}>Que bom que você está bem!</Text>
          </View>
        ) : (
          history.map((item) => (
            <View key={item.id} style={[styles.card, { borderLeftColor: STATUS_COLOR[item.status] || '#E91E63' }]}>
              <View style={styles.cardHeader}>
                <Text style={styles.cardType}>{item.type}</Text>
                <View style={[styles.badge, { backgroundColor: (STATUS_COLOR[item.status] || '#E91E63') + '22' }]}>
                  <Text style={[styles.badgeText, { color: STATUS_COLOR[item.status] || '#E91E63' }]}>
                    {item.status}
                  </Text>
                </View>
              </View>
              {item.description ? (
                <Text style={styles.cardDesc}>{item.description}</Text>
              ) : null}
              <Text style={styles.cardCoords}>
                📍 {item.coords?.latitude?.toFixed(4)}, {item.coords?.longitude?.toFixed(4)}
              </Text>
              <Text style={styles.cardDate}>
                🕐 {new Date(item.timestamp).toLocaleString('pt-BR')}
              </Text>
            </View>
          ))
        )}
        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  header: { backgroundColor: COLORS.primaryDark, padding: 16, paddingBottom: 20 },
  title: { color: '#fff', fontSize: 18, fontWeight: '700' },
  empty: { alignItems: 'center', paddingTop: 80, gap: 12 },
  emptyText: { fontSize: 16, fontWeight: '700', color: '#555' },
  emptySubtext: { fontSize: 13, color: '#aaa' },
  card: { backgroundColor: '#fff', marginHorizontal: 16, marginBottom: 10, borderRadius: 14, padding: 14, borderLeftWidth: 4, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6, elevation: 2 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  cardType: { fontSize: 14, fontWeight: '700', color: '#222', flex: 1 },
  badge: { borderRadius: 8, paddingHorizontal: 8, paddingVertical: 3 },
  badgeText: { fontSize: 11, fontWeight: '700' },
  cardDesc: { fontSize: 13, color: '#555', marginBottom: 6, lineHeight: 18 },
  cardCoords: { fontSize: 12, color: '#888', marginBottom: 2 },
  cardDate: { fontSize: 12, color: '#aaa' },
});
