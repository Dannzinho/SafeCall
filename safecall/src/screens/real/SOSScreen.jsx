import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, TextInput,
  StyleSheet, StatusBar, Alert, Vibration, ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSOS } from '../../context/SOSContext';
import { useAuth } from '../../context/AuthContext';
import { SOS_TYPES, COLORS } from '../../utils/constants';

export default function SOSScreen({ navigation }) {
  const [selected, setSelected] = useState(null);
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const { triggerSOS, location } = useSOS();
  const { user } = useAuth();

  async function handleSOS() {
    if (!selected) {
      Alert.alert('Selecione', 'Escolha o tipo de ocorrência antes de enviar.');
      return;
    }
    Vibration.vibrate([0, 200, 100, 200]);
    setLoading(true);
    try {
      await triggerSOS({
        type: selected.label,
        description,
        user: user || { name: 'Usuária', emergencyContacts: [] },
        silent: false,
      });
      navigation.navigate('SOSSent', { type: selected });
    } catch (e) {
      Alert.alert('Erro', 'Não foi possível enviar o SOS. Tente ligar para o 190.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primaryDark} />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={{ padding: 4 }}>
          <Text style={{ color: '#fff', fontSize: 22 }}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Nova Denúncia</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionLabel}>Tipo de ocorrência</Text>

        {SOS_TYPES.map((type) => (
          <TouchableOpacity
            key={type.id}
            style={[styles.typeCard, selected?.id === type.id && { borderColor: type.color, backgroundColor: type.color + '11' }]}
            onPress={() => setSelected(type)}
            activeOpacity={0.85}
          >
            <Text style={{ fontSize: 28 }}>{type.icon}</Text>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={[styles.typeLabel, selected?.id === type.id && { color: type.color }]}>{type.label}</Text>
              <Text style={styles.typeSub}>{type.subtitle}</Text>
              <Text style={styles.typeDest}>→ {type.destination}</Text>
            </View>
            {selected?.id === type.id && (
              <View style={[styles.checkMark, { backgroundColor: type.color }]}>
                <Text style={{ color: '#fff', fontSize: 14 }}>✓</Text>
              </View>
            )}
          </TouchableOpacity>
        ))}

        <Text style={styles.sectionLabel}>Descrição (opcional)</Text>
        <TextInput
          style={styles.textArea}
          placeholder="Descreva brevemente o que está acontecendo..."
          placeholderTextColor="#ccc"
          value={description}
          onChangeText={setDescription}
          multiline
          numberOfLines={3}
          textAlignVertical="top"
        />

        <View style={styles.locationBox}>
          <Text style={{ fontSize: 16 }}>📍</Text>
          <View style={{ marginLeft: 10 }}>
            <Text style={styles.locationLabel}>Localização detectada</Text>
            <Text style={styles.locationText}>
              {location
                ? `${location.latitude.toFixed(4)}, ${location.longitude.toFixed(4)}`
                : 'Será capturada ao enviar o SOS'}
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={[styles.sendBtn, !selected && { opacity: 0.5 }]}
          onPress={handleSOS}
          disabled={loading || !selected}
          activeOpacity={0.9}
        >
          {loading
            ? <ActivityIndicator color="#fff" />
            : <Text style={styles.sendText}>🆘 Enviar Chamado de Emergência</Text>}
        </TouchableOpacity>

        <Text style={styles.emergencyNote}>
          Em perigo imediato? Ligue 190 (Polícia) ou 180 (Central da Mulher)
        </Text>

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  header: { backgroundColor: COLORS.primaryDark, flexDirection: 'row', alignItems: 'center', padding: 16, gap: 10 },
  title: { color: '#fff', fontSize: 17, fontWeight: '700' },
  sectionLabel: { fontSize: 13, fontWeight: '700', color: COLORS.primaryDark, paddingHorizontal: 16, marginTop: 16, marginBottom: 8 },
  typeCard: { backgroundColor: '#fff', marginHorizontal: 16, marginBottom: 10, borderRadius: 14, padding: 14, flexDirection: 'row', alignItems: 'center', borderWidth: 2, borderColor: 'transparent', shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4, elevation: 1 },
  typeLabel: { fontSize: 15, fontWeight: '700', color: '#222' },
  typeSub: { fontSize: 12, color: '#888', marginTop: 2 },
  typeDest: { fontSize: 11, color: COLORS.primary, marginTop: 3, fontWeight: '600' },
  checkMark: { width: 26, height: 26, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  textArea: { backgroundColor: '#fff', marginHorizontal: 16, borderRadius: 14, padding: 14, fontSize: 14, color: '#333', minHeight: 80, borderWidth: 1.5, borderColor: '#F0F0F0' },
  locationBox: { backgroundColor: '#FCE4EC', marginHorizontal: 16, marginTop: 12, borderRadius: 14, padding: 14, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#F48FB1' },
  locationLabel: { fontSize: 12, fontWeight: '700', color: COLORS.primaryDark },
  locationText: { fontSize: 13, color: '#555', marginTop: 2 },
  sendBtn: { backgroundColor: COLORS.primary, marginHorizontal: 16, marginTop: 20, borderRadius: 16, padding: 18, alignItems: 'center', shadowColor: COLORS.primary, shadowOpacity: 0.4, shadowRadius: 10, elevation: 6 },
  sendText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  emergencyNote: { textAlign: 'center', color: '#aaa', fontSize: 12, marginTop: 12, marginHorizontal: 24, lineHeight: 18 },
});
