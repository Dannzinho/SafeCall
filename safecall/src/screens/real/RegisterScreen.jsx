import React, { useState } from 'react';
import {
  View, Text, ScrollView, KeyboardAvoidingView, Platform, StatusBar, Alert, StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../context/AuthContext';
import { InputField, PrimaryButton, OutlineButton, ScreenHeader } from '../../components/UI';

export default function RegisterScreen({ navigation }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { signUp } = useAuth();

  function set(key) { return (val) => setForm((p) => ({ ...p, [key]: val })); }

  async function handleRegister() {
    if (!form.name || !form.email || !form.password) {
      Alert.alert('Atenção', 'Preencha todos os campos obrigatórios.');
      return;
    }
    setLoading(true);
    try {
      await signUp(form);
    } catch (e) {
      Alert.alert('Erro', e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#880E4F' }} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor="#880E4F" />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scroll}>
          <View style={styles.heroSmall}>
            <Text style={styles.appName}>🛡️ SafeCall</Text>
            <Text style={styles.tagline}>Crie sua conta e fique protegida</Text>
          </View>
          <View style={styles.form}>
            <Text style={styles.formTitle}>Cadastro</Text>
            <InputField placeholder="Nome completo *" value={form.name} onChangeText={set('name')} />
            <InputField placeholder="E-mail *" value={form.email} onChangeText={set('email')} keyboardType="email-address" />
            <InputField placeholder="Telefone" value={form.phone} onChangeText={set('phone')} keyboardType="phone-pad" />
            <InputField placeholder="Senha *" value={form.password} onChangeText={set('password')} secure />
            <Text style={styles.hint}>* Campos obrigatórios</Text>
            <PrimaryButton label="Criar conta" onPress={handleRegister} loading={loading} />
            <OutlineButton label="Já tenho conta" onPress={() => navigation.goBack()} />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  scroll: { flexGrow: 1 },
  heroSmall: { alignItems: 'center', paddingTop: 40, paddingBottom: 30 },
  appName: { fontSize: 28, fontWeight: '800', color: '#fff' },
  tagline: { fontSize: 13, color: 'rgba(255,255,255,0.8)', marginTop: 6 },
  form: { backgroundColor: '#fff', borderRadius: 28, padding: 24, margin: 16 },
  formTitle: { fontSize: 18, fontWeight: '700', color: '#333', marginBottom: 16 },
  hint: { fontSize: 11, color: '#aaa', marginBottom: 8 },
});
