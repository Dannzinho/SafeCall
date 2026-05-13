import React from 'react';
import {
  TouchableOpacity, Text, View, ActivityIndicator,
  TextInput, StyleSheet,
} from 'react-native';
import { COLORS, RADIUS, SPACING, FONTS } from '../utils/constants';

export function PrimaryButton({ label, onPress, loading, style, color }) {
  const bg = color || COLORS.primary;
  return (
    <TouchableOpacity
      style={[styles.primaryBtn, { backgroundColor: bg }, style]}
      onPress={onPress}
      disabled={loading}
      activeOpacity={0.85}
    >
      {loading
        ? <ActivityIndicator color="#fff" />
        : <Text style={styles.primaryBtnText}>{label}</Text>}
    </TouchableOpacity>
  );
}

export function OutlineButton({ label, onPress, style }) {
  return (
    <TouchableOpacity style={[styles.outlineBtn, style]} onPress={onPress} activeOpacity={0.85}>
      <Text style={styles.outlineBtnText}>{label}</Text>
    </TouchableOpacity>
  );
}

export function InputField({ placeholder, value, onChangeText, secure, keyboardType, style }) {
  return (
    <TextInput
      style={[styles.input, style]}
      placeholder={placeholder}
      placeholderTextColor={COLORS.textMuted}
      value={value}
      onChangeText={onChangeText}
      secureTextEntry={secure}
      keyboardType={keyboardType || 'default'}
      autoCapitalize="none"
    />
  );
}

export function Card({ children, style }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function Tag({ label, color }) {
  return (
    <View style={[styles.tag, { backgroundColor: color ? color + '22' : COLORS.primaryLight }]}>
      <Text style={[styles.tagText, { color: color || COLORS.primaryDark }]}>{label}</Text>
    </View>
  );
}

export function ScreenHeader({ title, subtitle, onBack, color }) {
  const bg = color || COLORS.primaryDark;
  return (
    <View style={[styles.header, { backgroundColor: bg }]}>
      {onBack && (
        <TouchableOpacity onPress={onBack} style={styles.backBtn}>
          <Text style={{ color: '#fff', fontSize: 24 }}>←</Text>
        </TouchableOpacity>
      )}
      <View style={{ flex: 1 }}>
        <Text style={styles.headerTitle}>{title}</Text>
        {subtitle ? <Text style={styles.headerSubtitle}>{subtitle}</Text> : null}
      </View>
    </View>
  );
}

export function Divider() {
  return <View style={styles.divider} />;
}

const styles = StyleSheet.create({
  primaryBtn: {
    borderRadius: RADIUS.md,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: SPACING.sm,
  },
  primaryBtnText: {
    color: '#fff',
    fontSize: 16,
    ...FONTS.bold,
  },
  outlineBtn: {
    borderRadius: RADIUS.md,
    paddingVertical: 13,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.primary,
    marginVertical: SPACING.sm,
  },
  outlineBtnText: {
    color: COLORS.primary,
    fontSize: 16,
    ...FONTS.bold,
  },
  input: {
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.sm,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.md,
    paddingVertical: 11,
    fontSize: 15,
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    marginVertical: SPACING.xs,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  tag: {
    borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    alignSelf: 'flex-start',
  },
  tagText: { fontSize: 11, ...FONTS.bold },
  header: {
    paddingHorizontal: SPACING.lg,
    paddingTop: 52,
    paddingBottom: SPACING.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  backBtn: { padding: 4 },
  headerTitle: { color: '#fff', fontSize: 18, ...FONTS.bold },
  headerSubtitle: { color: 'rgba(255,255,255,0.8)', fontSize: 12, marginTop: 2 },
  divider: { height: 1, backgroundColor: COLORS.border, marginVertical: SPACING.sm },
});
