import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, ScrollView,
  StyleSheet, StatusBar, KeyboardAvoidingView, Platform, ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { aiService } from '../../services/aiService';
import { useSOS } from '../../context/SOSContext';
import { COLORS } from '../../utils/constants';

const INITIAL_MESSAGES = [
  { role: 'assistant', text: 'Olá. Estou aqui com você. O que está acontecendo? Você está em segurança agora?' },
  { role: 'assistant', text: '🛡️ Lembre-se: se precisar de ajuda imediata, use o botão SOS para chamar a polícia agora.', special: true },
];

export default function ChatIAScreen({ navigation }) {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);
  const { location } = useSOS();

  useEffect(() => {
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);
  }, [messages]);

  async function sendMessage() {
    const text = input.trim();
    if (!text || loading) return;

    const userMsg = { role: 'user', text };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    const history = messages
      .filter((m) => !m.special)
      .map((m) => ({ role: m.role === 'assistant' ? 'assistant' : 'user', content: m.text }));
    history.push({ role: 'user', content: text });

    try {
      const reply = await aiService.sendMessage(history, location);
      setMessages((prev) => [...prev, { role: 'assistant', text: reply }]);
    } catch {
      setMessages((prev) => [...prev, {
        role: 'assistant',
        text: 'Estou aqui. Se estiver em perigo, use o botão SOS agora.',
      }]);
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
        <View style={styles.botAvatar}>
          <Text style={{ fontSize: 18 }}>🛡️</Text>
        </View>
        <View>
          <Text style={styles.botName}>Apoio SafeCall</Text>
          <Text style={styles.botStatus}>IA de suporte — sempre online</Text>
        </View>
      </View>

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView
          ref={scrollRef}
          style={styles.chatBody}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingVertical: 12 }}
        >
          {messages.map((msg, i) => (
            <View
              key={i}
              style={[
                styles.msgWrap,
                msg.role === 'user' ? styles.msgUser : styles.msgBot,
              ]}
            >
              <View style={[
                styles.bubble,
                msg.role === 'user' ? styles.bubbleUser : styles.bubbleBot,
                msg.special && styles.bubbleSpecial,
              ]}>
                <Text style={[
                  styles.bubbleText,
                  msg.role === 'user' && { color: '#fff' },
                  msg.special && { color: COLORS.primaryDark, fontWeight: '600' },
                ]}>
                  {msg.text}
                </Text>
              </View>
            </View>
          ))}
          {loading && (
            <View style={[styles.msgWrap, styles.msgBot]}>
              <View style={[styles.bubble, styles.bubbleBot]}>
                <ActivityIndicator size="small" color={COLORS.primary} />
              </View>
            </View>
          )}
        </ScrollView>

        <View style={styles.inputRow}>
          <TouchableOpacity
            style={styles.sosQuickBtn}
            onPress={() => navigation.navigate('SOS')}
          >
            <Text style={{ fontSize: 20 }}>🆘</Text>
          </TouchableOpacity>
          <TextInput
            style={styles.input}
            placeholder="Digite aqui..."
            placeholderTextColor="#ccc"
            value={input}
            onChangeText={setInput}
            onSubmitEditing={sendMessage}
            returnKeyType="send"
          />
          <TouchableOpacity
            style={[styles.sendBtn, !input.trim() && { opacity: 0.4 }]}
            onPress={sendMessage}
            disabled={!input.trim() || loading}
          >
            <Text style={{ color: '#fff', fontSize: 16 }}>→</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  header: { backgroundColor: COLORS.primaryDark, flexDirection: 'row', alignItems: 'center', padding: 16, gap: 10 },
  botAvatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#F48FB1', alignItems: 'center', justifyContent: 'center' },
  botName: { color: '#fff', fontSize: 15, fontWeight: '700' },
  botStatus: { color: 'rgba(255,255,255,0.7)', fontSize: 11 },
  chatBody: { flex: 1 },
  msgWrap: { marginHorizontal: 12, marginVertical: 3, maxWidth: '80%' },
  msgBot: { alignSelf: 'flex-start' },
  msgUser: { alignSelf: 'flex-end' },
  bubble: { borderRadius: 18, padding: 12 },
  bubbleBot: { backgroundColor: '#fff', borderBottomLeftRadius: 4, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 3, elevation: 1 },
  bubbleUser: { backgroundColor: COLORS.primary, borderBottomRightRadius: 4 },
  bubbleSpecial: { backgroundColor: '#FCE4EC' },
  bubbleText: { fontSize: 14, color: '#333', lineHeight: 20 },
  inputRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', padding: 10, gap: 8, borderTopWidth: 1, borderTopColor: '#F0F0F0' },
  sosQuickBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#FCE4EC', alignItems: 'center', justifyContent: 'center' },
  input: { flex: 1, backgroundColor: '#F5F5F5', borderRadius: 20, paddingHorizontal: 14, paddingVertical: 10, fontSize: 14, color: '#333' },
  sendBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center' },
});
