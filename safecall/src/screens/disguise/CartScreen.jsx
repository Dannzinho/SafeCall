import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCart } from '../../context/CartContext';

export default function CartScreen({ navigation }) {
  const { cartItems, cart, cartRestaurant, totalItems, totalPrice, addItem, removeItem, clearCart } = useCart();

  const delivery = 5.99;
  const total = totalPrice + delivery;

  if (cartItems.length === 0) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <StatusBar barStyle="light-content" backgroundColor="#E91E63" />
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={{ padding: 4 }}>
            <Text style={{ color: '#fff', fontSize: 22 }}>←</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Seu Carrinho 🛒</Text>
        </View>
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ fontSize: 48 }}>🛒</Text>
          <Text style={{ fontSize: 16, fontWeight: '700', color: '#555', marginTop: 12 }}>Carrinho vazio</Text>
          <Text style={{ fontSize: 13, color: '#aaa', marginTop: 6 }}>Adicione itens de um restaurante</Text>
          <TouchableOpacity
            style={{ marginTop: 20, backgroundColor: '#E91E63', borderRadius: 12, paddingVertical: 12, paddingHorizontal: 28 }}
            onPress={() => navigation.navigate('DeliveryHome')}
          >
            <Text style={{ color: '#fff', fontWeight: '700' }}>Ver restaurantes</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor="#E91E63" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={{ padding: 4 }}>
          <Text style={{ color: '#fff', fontSize: 22 }}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Seu Carrinho 🛒</Text>
        <Text style={{ color: '#fff', fontSize: 13, marginLeft: 'auto' }}>{totalItems} {totalItems === 1 ? 'item' : 'itens'}</Text>
      </View>

      <ScrollView style={{ flex: 1 }}>
        <View style={styles.card}>
          <Text style={styles.sectionLabel}>{cartRestaurant?.name || 'Restaurante'}</Text>
          {cartItems.map((item) => (
            <View key={item.id} style={styles.itemRow}>
              <Text style={{ fontSize: 24, marginRight: 8 }}>{item.emoji}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemPrice}>R${(item.price * cart[item.id]).toFixed(2)}</Text>
              </View>
              <View style={styles.qtyRow}>
                <TouchableOpacity style={styles.qtyBtn} onPress={() => removeItem(item.id)}>
                  <Text style={styles.qtyBtnText}>−</Text>
                </TouchableOpacity>
                <Text style={styles.qtyNum}>{cart[item.id]}</Text>
                <TouchableOpacity style={[styles.qtyBtn, { backgroundColor: '#E91E63', borderColor: '#E91E63' }]} onPress={() => addItem(item, cartRestaurant)}>
                  <Text style={[styles.qtyBtnText, { color: '#fff' }]}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
          <TouchableOpacity onPress={clearCart} style={styles.clearBtn}>
            <Text style={styles.clearBtnText}>🗑 Limpar carrinho</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.card}>
          <View style={styles.totalRow}><Text style={styles.totalLabel}>Subtotal</Text><Text style={styles.totalValue}>R${totalPrice.toFixed(2)}</Text></View>
          <View style={styles.totalRow}><Text style={styles.totalLabel}>Entrega</Text><Text style={styles.totalValue}>R${delivery.toFixed(2)}</Text></View>
          <View style={[styles.totalRow, styles.totalFinal]}>
            <Text style={styles.totalFinalLabel}>Total</Text>
            <Text style={styles.totalFinalValue}>R${total.toFixed(2)}</Text>
          </View>
        </View>

        <View style={styles.addressBox}>
          <Text style={{ fontSize: 14 }}>📍</Text>
          <View style={{ marginLeft: 8 }}>
            <Text style={styles.addressLabel}>Entregar em</Text>
            <Text style={styles.addressText}>Av. Paulista, 1000 — São Paulo, SP</Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.checkoutBtn}
          onPress={() => navigation.navigate('Checkout', { total })}
          activeOpacity={0.9}
        >
          <Text style={styles.checkoutText}>Ir para pagamento · R${total.toFixed(2)}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  header: { backgroundColor: '#E91E63', flexDirection: 'row', alignItems: 'center', padding: 16, gap: 10 },
  title: { color: '#fff', fontSize: 17, fontWeight: '700' },
  card: { backgroundColor: '#fff', margin: 12, marginBottom: 0, borderRadius: 16, padding: 14, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6, elevation: 2 },
  sectionLabel: { fontSize: 12, fontWeight: '700', color: '#C2185B', marginBottom: 10 },
  itemRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#F5F5F5' },
  itemName: { fontSize: 13, fontWeight: '600', color: '#222' },
  itemPrice: { fontSize: 13, fontWeight: '700', color: '#E91E63', marginTop: 2 },
  qtyRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  qtyBtn: { width: 30, height: 30, borderRadius: 15, backgroundColor: '#F5F5F5', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#E0E0E0' },
  qtyBtnText: { fontSize: 18, fontWeight: '700', color: '#333', lineHeight: 22 },
  qtyNum: { fontSize: 14, fontWeight: '700', color: '#333', minWidth: 20, textAlign: 'center' },
  clearBtn: { marginTop: 10, alignItems: 'center', paddingVertical: 8 },
  clearBtnText: { color: '#F44336', fontSize: 13, fontWeight: '600' },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  totalLabel: { fontSize: 14, color: '#888' },
  totalValue: { fontSize: 14, color: '#333' },
  totalFinal: { borderTopWidth: 1, borderTopColor: '#F5F5F5', paddingTop: 10, marginTop: 6 },
  totalFinalLabel: { fontSize: 15, fontWeight: '700', color: '#222' },
  totalFinalValue: { fontSize: 16, fontWeight: '800', color: '#222' },
  addressBox: { backgroundColor: '#FFF8E1', marginHorizontal: 12, marginTop: 12, borderRadius: 12, padding: 12, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#FFE082' },
  addressLabel: { fontSize: 11, fontWeight: '600', color: '#F57F17' },
  addressText: { fontSize: 13, color: '#333' },
  footer: { padding: 16 },
  checkoutBtn: { backgroundColor: '#E91E63', borderRadius: 16, padding: 18, alignItems: 'center' },
  checkoutText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});
