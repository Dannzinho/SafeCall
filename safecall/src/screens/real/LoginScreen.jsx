import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, ScrollView,
  KeyboardAvoidingView, Platform, StatusBar, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../context/AuthContext';
import { InputField, PrimaryButton, OutlineButton } from '../../components/UI';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { signIn } = useAuth();

  async function handleLogin() {
    setLoading(true);
    try {
      await signIn(email, password);
    } catch (e) {
      Alert.alert('Erro', e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor="#880E4F" />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scroll}>
          <View style={styles.hero}>
            <Text style={styles.logo}>🛡️</Text>
            <Text style={styles.appName}>SafeCall</Text>
            <Text style={styles.tagline}>Segurança na palma da sua mão</Text>
          </View>

          <View style={styles.form}>
            <Text style={styles.formTitle}>Entrar na sua conta</Text>
            <InputField placeholder="E-mail" value={email} onChangeText={setEmail} keyboardType="email-address" />
            <InputField placeholder="Senha" value={password} onChangeText={setPassword} secure />
            <PrimaryButton label="Entrar" onPress={handleLogin} loading={loading} />
            <OutlineButton label="Criar conta" onPress={() => navigation.navigate('Register')} />
            <Text style={styles.privacy}>
              Seus dados são protegidos e nunca compartilhados sem sua autorização.
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#880E4F' },
  scroll: { flexGrow: 1 },
  hero: { alignItems: 'center', paddingTop: 60, paddingBottom: 40 },
  logo: { fontSize: 64 },
  appName: { fontSize: 36, fontWeight: '800', color: '#fff', marginTop: 8 },
  tagline: { fontSize: 15, color: 'rgba(255,255,255,0.8)', marginTop: 6 },
  form: { backgroundColor: '#fff', borderRadius: 28, padding: 24, margin: 16 },
  formTitle: { fontSize: 18, fontWeight: '700', color: '#333', marginBottom: 16 },
  privacy: { fontSize: 11, color: '#aaa', textAlign: 'center', marginTop: 8, lineHeight: 16 },
});
