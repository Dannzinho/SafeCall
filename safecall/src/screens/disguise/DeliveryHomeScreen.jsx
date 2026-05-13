import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, TextInput, Pressable, StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppMode } from '../../context/AppModeContext';

const CATEGORIES = [
  { label: '🍕 Pizza',      filter: 'pizza'      },
  { label: '🍔 Lanches',    filter: 'lanches'    },
  { label: '🍣 Japonês',    filter: 'japones'    },
  { label: '🥗 Saladas',    filter: 'saladas'    },
  { label: '🍦 Sobremesas', filter: 'sobremesas' },
  { label: '🥤 Bebidas',    filter: 'bebidas'    },
];

export const RESTAURANTS = [
  {
    id: '1', name: 'Pizza Bella Roma', emoji: '🍕',
    rating: '4.8', time: '25–35 min', fee: 'R$5,99',
    tag: 'Promoção', bg: '#FFF3E0', category: 'pizza',
    menu: [
      { id: 'p1', name: 'Pizza Margherita Grande', desc: 'Molho de tomate, mussarela fresca, manjericão', price: 49.90, emoji: '🍕' },
      { id: 'p2', name: 'Pizza Calabresa Especial', desc: 'Molho, calabresa fatiada, cebola roxa, azeitonas', price: 52.90, emoji: '🍕' },
      { id: 'p3', name: 'Pizza Frango com Catupiry', desc: 'Frango desfiado, catupiry, milho', price: 54.90, emoji: '🍕' },
      { id: 'b1', name: 'Refrigerante Lata', desc: 'Coca-Cola, Guaraná ou Sprite — 350ml', price: 6.00, emoji: '🥤' },
      { id: 'b2', name: 'Suco Natural 500ml', desc: 'Laranja, limão ou maracujá', price: 10.00, emoji: '🧃' },
    ],
  },
  {
    id: '2', name: 'Smash Burgers', emoji: '🍔',
    rating: '4.6', time: '20–30 min', fee: 'R$4,99',
    tag: null, bg: '#FCE4EC', category: 'lanches',
    menu: [
      { id: 'h1', name: 'Smash Clássico', desc: 'Pão brioche, carne 180g, queijo cheddar, alface, tomate', price: 32.90, emoji: '🍔' },
      { id: 'h2', name: 'Smash Duplo', desc: 'Dois burgers, queijo duplo, bacon crocante', price: 44.90, emoji: '🍔' },
      { id: 'h3', name: 'Smash Veggie', desc: 'Hambúrguer de grão de bico, queijo, rúcula', price: 34.90, emoji: '🥗' },
      { id: 'h4', name: 'Batata Frita Grande', desc: 'Crocante, com molho especial', price: 18.90, emoji: '🍟' },
      { id: 'h5', name: 'Milkshake 400ml', desc: 'Chocolate, morango ou baunilha', price: 19.90, emoji: '🥤' },
    ],
  },
  {
    id: '3', name: 'Sakura Sushi', emoji: '🍣',
    rating: '4.9', time: '40–55 min', fee: 'Frete grátis',
    tag: 'Novo', bg: '#E0F2F1', category: 'japones',
    menu: [
      { id: 's1', name: 'Combinado 20 peças', desc: 'Salmão, atum, camarão, pepino', price: 62.90, emoji: '🍣' },
      { id: 's2', name: 'Hot Roll Salmão (8un)', desc: 'Salmão, cream cheese, empanado e frito', price: 34.90, emoji: '🍱' },
      { id: 's3', name: 'Temaki Salmão', desc: 'Salmão, cream cheese, pepino', price: 28.90, emoji: '🌮' },
      { id: 's4', name: 'Edamame', desc: 'Grão de soja cozido com sal', price: 14.90, emoji: '🫘' },
      { id: 's5', name: 'Missoshiru', desc: 'Sopa de missô tradicional japonesa', price: 12.00, emoji: '🍵' },
    ],
  },
  {
    id: '4', name: 'Green Bowl', emoji: '🥗',
    rating: '4.7', time: '15–25 min', fee: 'R$3,99',
    tag: null, bg: '#F1F8E9', category: 'saladas',
    menu: [
      { id: 'g1', name: 'Bowl Frango Grelhado', desc: 'Arroz integral, frango, legumes assados, molho tahine', price: 38.90, emoji: '🥗' },
      { id: 'g2', name: 'Bowl Vegano', desc: 'Quinoa, grão de bico, abacate, mix de folhas', price: 36.90, emoji: '🥑' },
      { id: 'g3', name: 'Wrap Proteico', desc: 'Frango, cream cheese light, cenoura, alface', price: 29.90, emoji: '🌯' },
      { id: 'g4', name: 'Vitamina de Frutas', desc: 'Mamão, banana, maçã, mel', price: 16.90, emoji: '🥤' },
      { id: 'g5', name: 'Barra de Proteína', desc: 'Chocolate meio amargo, 60g', price: 12.00, emoji: '🍫' },
    ],
  },
  {
    id: '5', name: 'Doce Encanto', emoji: '🍰',
    rating: '4.8', time: '20–35 min', fee: 'R$4,99',
    tag: '🍦 Novidade', bg: '#F8E8FF', category: 'sobremesas',
    menu: [
      { id: 'd1', name: 'Fatia de Bolo de Chocolate', desc: 'Bolo úmido com ganache e raspas de chocolate', price: 22.90, emoji: '🍰' },
      { id: 'd2', name: 'Cheesecake de Frutas Vermelhas', desc: 'Base de biscoito, cream cheese, calda de morango', price: 26.90, emoji: '🍓' },
      { id: 'd3', name: 'Açaí 500ml', desc: 'Açaí batido com banana, granola e mel', price: 28.90, emoji: '🫐' },
      { id: 'd4', name: 'Brigadeiro Gourmet (6un)', desc: 'Chocolate belga, confeitos coloridos', price: 19.90, emoji: '🍫' },
      { id: 'd5', name: 'Waffle com Nutella', desc: 'Waffle quentinho, Nutella e morango fresco', price: 24.90, emoji: '🧇' },
      { id: 'd6', name: 'Sorvete 2 bolas', desc: 'Sabores: chocolate, morango, creme ou baunilha', price: 16.90, emoji: '🍦' },
    ],
  },
  {
    id: '6', name: 'Bar & Drinks', emoji: '🥤',
    rating: '4.5', time: '10–20 min', fee: 'R$2,99',
    tag: 'Rápido', bg: '#E3F2FD', category: 'bebidas',
    menu: [
      { id: 'bv1', name: 'Suco Verde Detox', desc: 'Couve, maçã verde, gengibre, limão', price: 16.90, emoji: '🥦' },
      { id: 'bv2', name: 'Smoothie de Morango', desc: 'Morango, banana, iogurte, mel', price: 18.90, emoji: '🍓' },
      { id: 'bv3', name: 'Água de Coco 300ml', desc: 'Água de coco natural gelada', price: 10.00, emoji: '🥥' },
      { id: 'bv4', name: 'Café Especial', desc: 'Espresso duplo, leite vaporizado', price: 14.90, emoji: '☕' },
      { id: 'bv5', name: 'Chá Gelado 500ml', desc: 'Chá verde, hibisco ou pêssego com hortelã', price: 12.90, emoji: '🍵' },
      { id: 'bv6', name: 'Kombucha 350ml', desc: 'Fermentada natural, sabor gengibre ou uva', price: 15.90, emoji: '🍶' },
    ],
  },
];

export default function DeliveryHomeScreen({ navigation }) {
  const { startHoldLogo, cancelHoldLogo } = useAppMode();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState(null);

  function toggleCategory(cat) {
    setActiveCategory(prev => prev === cat.filter ? null : cat.filter);
    setSearch('');
  }

  const filtered = RESTAURANTS.filter(r => {
    const matchSearch = r.name.toLowerCase().includes(search.toLowerCase());
    const matchCategory = !activeCategory || r.category === activeCategory;
    return matchSearch && matchCategory;
  });

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor="#E91E63" />

      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Pressable onPressIn={startHoldLogo} onPressOut={cancelHoldLogo}>
            <Text style={styles.logo}>SafeEats 🍕</Text>
            <Text style={styles.logoSub}>Pressione 3s para configurações</Text>
          </Pressable>
          <TouchableOpacity
            style={styles.cartBtn}
            onPress={() => navigation.navigate('Cart', { cart: {}, menu: [], restaurant: null })}
          >
            <Text style={{ fontSize: 22 }}>🛒</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.locationRow}>
          <Text style={styles.locationIcon}>📍</Text>
          <Text style={styles.locationText}>Av. Paulista, 1000 · São Paulo</Text>
        </View>

        <View style={styles.searchBar}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            placeholder="Buscar restaurante..."
            placeholderTextColor="rgba(255,255,255,0.7)"
            style={styles.searchInput}
            value={search}
            onChangeText={t => { setSearch(t); setActiveCategory(null); }}
          />
          {(search.length > 0 || activeCategory) && (
            <TouchableOpacity onPress={() => { setSearch(''); setActiveCategory(null); }}>
              <Text style={{ color: '#fff', fontSize: 16, paddingHorizontal: 4 }}>✕</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesRow}>
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.filter;
            return (
              <TouchableOpacity
                key={cat.filter}
                style={[styles.categoryChip, isActive && styles.categoryChipActive]}
                onPress={() => toggleCategory(cat)}
                activeOpacity={0.8}
              >
                <Text style={[styles.categoryText, isActive && styles.categoryTextActive]}>
                  {cat.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {!search && !activeCategory && (
          <View style={styles.banner}>
            <Text style={styles.bannerText}>🎉 Frete grátis no primeiro pedido!</Text>
          </View>
        )}

        <Text style={styles.sectionTitle}>
          {search
            ? `Resultados para "${search}"`
            : activeCategory
              ? CATEGORIES.find(c => c.filter === activeCategory)?.label
              : 'Perto de você'}
        </Text>

        {filtered.length === 0 && (
          <View style={{ alignItems: 'center', padding: 40 }}>
            <Text style={{ fontSize: 36 }}>🔍</Text>
            <Text style={{ color: '#aaa', marginTop: 8, fontSize: 14 }}>Nenhum restaurante encontrado</Text>
          </View>
        )}

        {filtered.map((r) => (
          <TouchableOpacity
            key={r.id}
            style={styles.restCard}
            onPress={() => navigation.navigate('Restaurant', { restaurant: r })}
            activeOpacity={0.9}
          >
            <View style={[styles.restImage, { backgroundColor: r.bg }]}>
              <Text style={{ fontSize: 48 }}>{r.emoji}</Text>
            </View>
            <View style={styles.restInfo}>
              <View style={styles.restRow}>
                <Text style={styles.restName}>{r.name}</Text>
                {r.tag && (
                  <View style={styles.tagBadge}>
                    <Text style={styles.tagText}>{r.tag}</Text>
                  </View>
                )}
              </View>
              <Text style={styles.restMeta}>⭐ {r.rating} · {r.time} · {r.fee}</Text>
            </View>
          </TouchableOpacity>
        ))}
        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  header: { backgroundColor: '#E91E63', padding: 16, paddingBottom: 20 },
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  logo: { fontSize: 22, fontWeight: '800', color: '#fff' },
  logoSub: { fontSize: 9, color: 'rgba(255,255,255,0.5)', marginTop: 1 },
  cartBtn: { padding: 4 },
  locationRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8, gap: 4 },
  locationIcon: { fontSize: 13 },
  locationText: { color: 'rgba(255,255,255,0.9)', fontSize: 13 },
  searchBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10, marginTop: 12, gap: 8 },
  searchIcon: { fontSize: 15 },
  searchInput: { flex: 1, color: '#fff', fontSize: 14 },
  categoriesRow: { paddingHorizontal: 12, paddingVertical: 12 },
  categoryChip: { backgroundColor: '#fff', borderRadius: 20, paddingHorizontal: 14, paddingVertical: 8, marginRight: 8, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 4, elevation: 1, borderWidth: 2, borderColor: 'transparent' },
  categoryChipActive: { backgroundColor: '#FCE4EC', borderColor: '#E91E63' },
  categoryText: { fontSize: 13, fontWeight: '600', color: '#333' },
  categoryTextActive: { color: '#C2185B' },
  banner: { backgroundColor: '#FFF9C4', marginHorizontal: 12, borderRadius: 12, padding: 12, marginBottom: 8 },
  bannerText: { fontSize: 13, fontWeight: '600', color: '#F57F17', textAlign: 'center' },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#222', paddingHorizontal: 16, marginBottom: 8 },
  restCard: { backgroundColor: '#fff', marginHorizontal: 12, marginBottom: 12, borderRadius: 16, overflow: 'hidden', shadowColor: '#000', shadowOpacity: 0.07, shadowRadius: 6, elevation: 2 },
  restImage: { height: 100, alignItems: 'center', justifyContent: 'center' },
  restInfo: { padding: 12 },
  restRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  restName: { fontSize: 15, fontWeight: '700', color: '#222', flex: 1 },
  restMeta: { fontSize: 12, color: '#888', marginTop: 4 },
  tagBadge: { backgroundColor: '#FCE4EC', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 3, marginLeft: 8 },
  tagText: { fontSize: 11, fontWeight: '700', color: '#C2185B' },
});
