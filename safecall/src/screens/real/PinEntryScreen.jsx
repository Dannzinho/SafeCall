import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, StatusBar, Vibration,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppMode } from '../../context/AppModeContext';

const KEYS = ['1','2','3','4','5','6','7','8','9','←','0','✓'];

export default function PinEntryScreen() {
  const [pin, setPin] = useState('');
  const { enterPin, pinError, goToDisguise } = useAppMode();

  function pressKey(key) {
    if (key === '←') {
      setPin((p) => p.slice(0, -1));
    } else if (key === '✓') {
      enterPin(pin);
      if (pinError) Vibration.vibrate(300);
    } else if (pin.length < 4) {
      setPin((p) => p + key);
    }
  }

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <StatusBar barStyle="light-content" backgroundColor="#880E4F" />

      <TouchableOpacity style={styles.backLink} onPress={goToDisguise}>
        <Text style={styles.backLinkText}>← Voltar ao app</Text>
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={styles.logo}>🛡️</Text>
        <Text style={styles.title}>SafeCall</Text>
        <Text style={styles.subtitle}>Digite o PIN de acesso</Text>

        <View style={styles.dotsRow}>
          {[0,1,2,3].map((i) => (
            <View key={i} style={[styles.dot, i < pin.length && styles.dotFilled]} />
          ))}
        </View>

        {!!pinError && <Text style={styles.errorText}>{pinError}</Text>}

        <View style={styles.keypad}>
          {KEYS.map((key) => (
            <TouchableOpacity
              key={key}
              style={[styles.key, key === '✓' && styles.keyConfirm]}
              onPress={() => pressKey(key)}
              activeOpacity={0.7}
            >
              <Text style={[styles.keyText, key === '✓' && styles.keyTextConfirm]}>{key}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.hint}>PIN padrão de desenvolvimento: 1234</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#880E4F' },
  backLink: { padding: 16 },
  backLinkText: { color: 'rgba(255,255,255,0.7)', fontSize: 14 },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 40 },
  logo: { fontSize: 56, marginBottom: 8 },
  title: { fontSize: 28, fontWeight: '800', color: '#fff', marginBottom: 4 },
  subtitle: { fontSize: 15, color: 'rgba(255,255,255,0.75)', marginBottom: 32 },
  dotsRow: { flexDirection: 'row', gap: 16, marginBottom: 16 },
  dot: { width: 18, height: 18, borderRadius: 9, backgroundColor: 'rgba(255,255,255,0.3)', borderWidth: 2, borderColor: 'rgba(255,255,255,0.5)' },
  dotFilled: { backgroundColor: '#fff' },
  errorText: { color: '#FFB3C1', fontSize: 13, marginBottom: 12 },
  keypad: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', width: 240, gap: 12, marginTop: 16 },
  key: { width: 64, height: 64, borderRadius: 32, backgroundColor: 'rgba(255,255,255,0.15)', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)' },
  keyConfirm: { backgroundColor: '#F48FB1' },
  keyText: { fontSize: 22, fontWeight: '600', color: '#fff' },
  keyTextConfirm: { fontSize: 22, color: '#880E4F' },
  hint: { fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 32 },
});
