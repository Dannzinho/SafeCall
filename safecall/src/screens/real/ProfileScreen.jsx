import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
  StatusBar, Alert, TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../context/AuthContext';
import { useAppMode } from '../../context/AppModeContext';
import { COLORS } from '../../utils/constants';

export default function ProfileScreen() {
  const { user, signOut, updateUser } = useAuth();
  const { goToDisguise } = useAppMode();
  const [newContact, setNewContact] = useState({ name: '', phone: '' });
  const [adding, setAdding] = useState(false);

  async function addContact() {
    if (!newContact.name || !newContact.phone) {
      Alert.alert('Atenção', 'Preencha nome e telefone do contato.');
      return;
    }
    const updated = [...(user.emergencyContacts || []), newContact];
    await updateUser({ emergencyContacts: updated });
    setNewContact({ name: '', phone: '' });
    setAdding(false);
  }

  async function removeContact(index) {
    const updated = user.emergencyContacts.filter((_, i) => i !== index);
    await updateUser({ emergencyContacts: updated });
  }

  function handleSignOut() {
    Alert.alert('Sair', 'Deseja sair do SafeCall?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Sair', style: 'destructive', onPress: signOut },
    ]);
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primaryDark} />
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={{ fontSize: 32 }}>👤</Text>
        </View>
        <Text style={styles.name}>{user?.name}</Text>
        <Text style={styles.email}>{user?.email}</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {}
        <Text style={styles.sectionTitle}>Dados pessoais</Text>
        <View style={styles.card}>
          <Row label="Nome" value={user?.name} />
          <Row label="E-mail" value={user?.email} />
          <Row label="Telefone" value={user?.phone || 'Não informado'} />
        </View>

        {}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Contatos de emergência</Text>
          <TouchableOpacity onPress={() => setAdding(!adding)}>
            <Text style={styles.addBtn}>{adding ? 'Cancelar' : '+ Adicionar'}</Text>
          </TouchableOpacity>
        </View>

        {adding && (
          <View style={styles.card}>
            <TextInput style={styles.input} placeholder="Nome do contato" value={newContact.name} onChangeText={(v) => setNewContact((p) => ({ ...p, name: v }))} />
            <TextInput style={styles.input} placeholder="Telefone (ex: 11999999999)" value={newContact.phone} onChangeText={(v) => setNewContact((p) => ({ ...p, phone: v }))} keyboardType="phone-pad" />
            <TouchableOpacity style={styles.saveBtn} onPress={addContact}>
              <Text style={styles.saveBtnText}>Salvar contato</Text>
            </TouchableOpacity>
          </View>
        )}

        {user?.emergencyContacts?.length === 0 && (
          <View style={[styles.card, { alignItems: 'center', padding: 20 }]}>
            <Text style={{ color: '#aaa', fontSize: 13 }}>Nenhum contato cadastrado</Text>
          </View>
        )}

        {user?.emergencyContacts?.map((c, i) => (
          <View key={i} style={styles.contactCard}>
            <Text style={{ fontSize: 22 }}>👩</Text>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={styles.contactName}>{c.name}</Text>
              <Text style={styles.contactPhone}>{c.phone}</Text>
            </View>
            <TouchableOpacity onPress={() => removeContact(i)}>
              <Text style={{ color: '#F44336', fontSize: 20 }}>🗑</Text>
            </TouchableOpacity>
          </View>
        ))}

        {}
        <Text style={styles.sectionTitle}>Segurança</Text>
        <TouchableOpacity style={styles.actionCard} onPress={goToDisguise}>
          <Text style={{ fontSize: 20 }}>🍕</Text>
          <Text style={styles.actionText}>Ativar modo camuflagem (SafeEats)</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionCard, { borderColor: '#F44336' }]} onPress={handleSignOut}>
          <Text style={{ fontSize: 20 }}>🚪</Text>
          <Text style={[styles.actionText, { color: '#F44336' }]}>Sair da conta</Text>
        </TouchableOpacity>

        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

function Row({ label, value }) {
  return (
    <View style={{ paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#F5F5F5', flexDirection: 'row', justifyContent: 'space-between' }}>
      <Text style={{ fontSize: 13, color: '#888' }}>{label}</Text>
      <Text style={{ fontSize: 13, fontWeight: '600', color: '#333' }}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  header: { backgroundColor: COLORS.primaryDark, alignItems: 'center', padding: 24, paddingBottom: 28 },
  avatar: { width: 72, height: 72, borderRadius: 36, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  name: { color: '#fff', fontSize: 20, fontWeight: '700' },
  email: { color: 'rgba(255,255,255,0.7)', fontSize: 13, marginTop: 2 },
  sectionTitle: { fontSize: 13, fontWeight: '700', color: COLORS.primaryDark, paddingHorizontal: 16, marginTop: 16, marginBottom: 8 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingRight: 16 },
  addBtn: { color: COLORS.primary, fontSize: 14, fontWeight: '700' },
  card: { backgroundColor: '#fff', marginHorizontal: 16, borderRadius: 14, padding: 14, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4, elevation: 1 },
  input: { backgroundColor: '#F5F5F5', borderRadius: 10, padding: 10, fontSize: 14, color: '#333', marginBottom: 8, borderWidth: 1, borderColor: '#E0E0E0' },
  saveBtn: { backgroundColor: COLORS.primary, borderRadius: 10, padding: 12, alignItems: 'center', marginTop: 4 },
  saveBtnText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  contactCard: { backgroundColor: '#fff', marginHorizontal: 16, marginBottom: 8, borderRadius: 14, padding: 14, flexDirection: 'row', alignItems: 'center', borderLeftWidth: 4, borderLeftColor: COLORS.primary, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4, elevation: 1 },
  contactName: { fontSize: 14, fontWeight: '700', color: '#222' },
  contactPhone: { fontSize: 12, color: '#888', marginTop: 2 },
  actionCard: { backgroundColor: '#fff', marginHorizontal: 16, marginBottom: 8, borderRadius: 14, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12, borderWidth: 1.5, borderColor: COLORS.primary },
  actionText: { fontSize: 14, fontWeight: '600', color: COLORS.primary },
});
