import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, StatusBar, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCart } from '../../context/CartContext';

export default function RestaurantScreen({ route, navigation }) {
  const { restaurant } = route.params;
  const { cart, addItem, removeItem, totalItems, totalPrice, cartRestaurant } = useCart();
  const [flashId, setFlashId] = useState(null);

  function handleAdd(item) {

    if (cartRestaurant && cartRestaurant.id !== restaurant.id && totalItems > 0) {
      Alert.alert(
        'Trocar restaurante?',
        `Seu carrinho tem itens de "${cartRestaurant.name}". Deseja limpar e pedir de "${restaurant.name}"?`,
        [
          { text: 'Cancelar', style: 'cancel' },
          { text: 'Trocar', style: 'destructive', onPress: () => { addItem(item, restaurant); flash(item.id); } },
        ]
      );
      return;
    }
    addItem(item, restaurant);
    flash(item.id);
  }

  function flash(id) {
    setFlashId(id);
    setTimeout(() => setFlashId(null), 700);
  }

  function goToCart() {
    navigation.navigate('Cart');
  }

  const thisTotal = cartRestaurant?.id === restaurant.id ? totalPrice : 0;
  const thisItems = cartRestaurant?.id === restaurant.id ? totalItems : 0;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor="#E91E63" />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={{ color: '#fff', fontSize: 24 }}>←</Text>
        </TouchableOpacity>
        <Text style={styles.restaurantName} numberOfLines={1}>{restaurant.name}</Text>
        {totalItems > 0 && (
          <TouchableOpacity style={styles.headerCartBtn} onPress={goToCart}>
            <Text style={styles.headerCartText}>🛒 {totalItems}</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.heroCard}>
        <Text style={{ fontSize: 44 }}>{restaurant.emoji}</Text>
        <View style={{ marginLeft: 14, flex: 1 }}>
          <Text style={styles.heroName}>{restaurant.name}</Text>
          <Text style={styles.heroMeta}>⭐ {restaurant.rating}  ·  {restaurant.time}</Text>
          <Text style={styles.heroMeta}>🛵 {restaurant.fee}</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Cardápio</Text>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
        {restaurant.menu.map((item) => {
          const qty = (cartRestaurant?.id === restaurant.id ? cart[item.id] : 0) || 0;
          const justAdded = flashId === item.id;

          return (
            <View key={item.id} style={styles.menuCard}>
              <View style={styles.menuInfo}>
                <Text style={{ fontSize: 38 }}>{item.emoji}</Text>
                <View style={{ flex: 1, marginLeft: 12 }}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemDesc} numberOfLines={2}>{item.desc}</Text>
                  <Text style={styles.itemPrice}>R${item.price.toFixed(2)}</Text>
                </View>
              </View>

              <View style={styles.actionsRow}>
                {qty === 0 ? (
                  <TouchableOpacity
                    style={[styles.addToCartBtn, justAdded && styles.addToCartBtnDone]}
                    onPress={() => handleAdd(item)}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.addToCartText}>
                      {justAdded ? '✓  Adicionado!' : '🛒  Adicionar ao carrinho'}
                    </Text>
                  </TouchableOpacity>
                ) : (
                  <View style={styles.qtyAndCartRow}>
                    <View style={styles.qtyControls}>
                      <TouchableOpacity style={styles.qtyBtn} onPress={() => removeItem(item.id)}>
                        <Text style={styles.qtyBtnTxt}>−</Text>
                      </TouchableOpacity>
                      <Text style={styles.qtyNum}>{qty}</Text>
                      <TouchableOpacity style={[styles.qtyBtn, styles.qtyBtnPlus]} onPress={() => handleAdd(item)}>
                        <Text style={[styles.qtyBtnTxt, { color: '#fff' }]}>+</Text>
                      </TouchableOpacity>
                    </View>
                    <TouchableOpacity style={styles.goCartBtn} onPress={goToCart}>
                      <Text style={styles.goCartTxt}>Ver carrinho →</Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            </View>
          );
        })}
      </ScrollView>

      {thisItems > 0 && (
        <View style={styles.floatingBar}>
          <TouchableOpacity style={styles.floatingBtn} onPress={goToCart} activeOpacity={0.9}>
            <View style={styles.floatingBadge}>
              <Text style={styles.floatingBadgeTxt}>{thisItems}</Text>
            </View>
            <Text style={styles.floatingBtnTxt}>Ir para o carrinho</Text>
            <Text style={styles.floatingPrice}>R${thisTotal.toFixed(2)}</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  header: { backgroundColor: '#E91E63', flexDirection: 'row', alignItems: 'center', padding: 16, gap: 10 },
  backBtn: { padding: 4 },
  restaurantName: { color: '#fff', fontSize: 17, fontWeight: '700', flex: 1 },
  headerCartBtn: { backgroundColor: 'rgba(255,255,255,0.25)', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 6 },
  headerCartText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  heroCard: { backgroundColor: '#fff', flexDirection: 'row', alignItems: 'center', padding: 16, marginHorizontal: 12, marginTop: 12, borderRadius: 16, shadowColor: '#000', shadowOpacity: 0.07, shadowRadius: 6, elevation: 2 },
  heroName: { fontSize: 15, fontWeight: '700', color: '#222' },
  heroMeta: { fontSize: 12, color: '#888', marginTop: 4 },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: '#222', margin: 12 },
  menuCard: { backgroundColor: '#fff', marginHorizontal: 12, marginBottom: 10, borderRadius: 14, padding: 14, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4, elevation: 1 },
  menuInfo: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 12 },
  itemName: { fontSize: 14, fontWeight: '700', color: '#222' },
  itemDesc: { fontSize: 12, color: '#888', marginTop: 3, lineHeight: 17 },
  itemPrice: { fontSize: 15, fontWeight: '800', color: '#E91E63', marginTop: 6 },
  actionsRow: { borderTopWidth: 1, borderTopColor: '#F5F5F5', paddingTop: 10 },
  addToCartBtn: { backgroundColor: '#E91E63', borderRadius: 10, paddingVertical: 11, alignItems: 'center' },
  addToCartBtnDone: { backgroundColor: '#4CAF50' },
  addToCartText: { color: '#fff', fontSize: 14, fontWeight: '700' },
  qtyAndCartRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  qtyControls: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  qtyBtn: { width: 34, height: 34, borderRadius: 17, backgroundColor: '#F5F5F5', alignItems: 'center', justifyContent: 'center', borderWidth: 1.5, borderColor: '#E0E0E0' },
  qtyBtnPlus: { backgroundColor: '#E91E63', borderColor: '#E91E63' },
  qtyBtnTxt: { fontSize: 20, fontWeight: '700', color: '#333', lineHeight: 24 },
  qtyNum: { fontSize: 16, fontWeight: '800', color: '#222', minWidth: 24, textAlign: 'center' },
  goCartBtn: { flex: 1, backgroundColor: '#FCE4EC', borderRadius: 10, paddingVertical: 10, alignItems: 'center', borderWidth: 1.5, borderColor: '#F48FB1' },
  goCartTxt: { color: '#C2185B', fontSize: 13, fontWeight: '700' },
  floatingBar: { position: 'absolute', bottom: 16, left: 12, right: 12 },
  floatingBtn: { backgroundColor: '#E91E63', borderRadius: 16, padding: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', shadowColor: '#E91E63', shadowOpacity: 0.45, shadowRadius: 12, elevation: 8 },
  floatingBadge: { backgroundColor: '#fff', borderRadius: 12, width: 28, height: 28, alignItems: 'center', justifyContent: 'center' },
  floatingBadgeTxt: { color: '#E91E63', fontWeight: '800', fontSize: 14 },
  floatingBtnTxt: { color: '#fff', fontSize: 16, fontWeight: '700' },
  floatingPrice: { color: '#fff', fontSize: 15, fontWeight: '700' },
});
