import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';
import { COLORS, SIZES, SHADOWS } from '../theme/theme';
import Ionicons from 'react-native-vector-icons/Ionicons';

const initialCartItems = [
  { id: 1, name: 'Amul Gold Cream Milk', price: 299, old_price: 350, image: 'https://m.media-amazon.com/images/I/812816L+HkL._AC_UL640_QL65_.jpg', quantity: 1 },
  { id: 2, name: 'BranO Plus Brown Bread', price: 499, old_price: 599, image: 'https://m.media-amazon.com/images/I/71dpKUWhfmL._AC_UL640_QL65_.jpg', quantity: 2 },
];

const CartScreen = () => {
  const [cartItems, setCartItems] = useState(initialCartItems);

  const updateQuantity = (id, action) => {
    setCartItems(prev =>
      prev.map(item => {
        if (item.id === id) {
          const newQty = action === 'inc' ? item.quantity + 1 : Math.max(1, item.quantity - 1);
          return { ...item, quantity: newQty };
        }
        return item;
      })
    );
  };

  const removeItem = id => setCartItems(prev => prev.filter(item => item.id !== id));

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const renderItem = ({ item }) => (
    <View style={[styles.cartItem, SHADOWS.small]}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.details}>
        <Text style={styles.name}>{item.name}</Text>
        <View style={styles.priceRow}>
          <Text style={styles.price}>Rs {item.price}</Text>
          {item.old_price && <Text style={styles.oldPrice}>Rs {item.old_price}</Text>}
        </View>
        <View style={styles.quantityRow}>
          <TouchableOpacity
            style={styles.qtyButton}
            onPress={() => updateQuantity(item.id, 'dec')}
          >
            <Ionicons name="remove" size={20} color={COLORS.text} />
          </TouchableOpacity>
          <Text style={styles.quantityText}>{item.quantity}</Text>
          <TouchableOpacity
            style={styles.qtyButton}
            onPress={() => updateQuantity(item.id, 'inc')}
          >
            <Ionicons name="add" size={20} color={COLORS.text} />
          </TouchableOpacity>
        </View>
      </View>
      <TouchableOpacity style={styles.removeButton} onPress={() => removeItem(item.id)}>
        <Ionicons name="trash-outline" size={24} color={COLORS.error} />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>My Cart</Text>

      <FlatList
        data={cartItems}
        keyExtractor={item => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ padding: SIZES.padding, paddingBottom: 160 }}
        showsVerticalScrollIndicator={false}
      />

      <View style={[styles.summary, SHADOWS.medium]}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalAmount}>Rs {total}</Text>
        </View>
        <TouchableOpacity style={styles.checkoutButton}>
          <Text style={styles.checkoutText}>Order Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { fontSize: SIZES.fontLarge, fontWeight: 'bold', color: COLORS.text, padding: SIZES.padding },
  
  cartItem: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    marginBottom: SIZES.margin,
    alignItems: 'center',
  },
  image: { width: 90, height: 90, borderRadius: SIZES.borderRadius, marginRight: SIZES.padding },
  details: { flex: 1 },
  name: { fontSize: SIZES.fontMedium, fontWeight: '600', color: COLORS.text, marginBottom: 4 },
  priceRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  price: { fontSize: SIZES.fontSmall, color: COLORS.primary, fontWeight: 'bold', marginRight: 8 },
  oldPrice: { fontSize: SIZES.fontSmall, color: COLORS.muted, textDecorationLine: 'line-through' },
  quantityRow: { flexDirection: 'row', alignItems: 'center' },
  qtyButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityText: { marginHorizontal: 12, fontSize: SIZES.fontMedium, fontWeight: 'bold' },
  removeButton: { padding: 6 },
  summary: {
    position: 'absolute',
    bottom: 100,
    left: 10,
    right: 10,
    backgroundColor: COLORS.white,
    padding: SIZES.padding,
    borderRadius: SIZES.borderRadius,
  },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: SIZES.padding / 2 },
  totalLabel: { fontSize: SIZES.fontMedium, fontWeight: '600', color: COLORS.text },
  totalAmount: { fontSize: SIZES.fontMedium, fontWeight: 'bold', color: COLORS.text },

  checkoutButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: SIZES.padding,
    borderRadius: SIZES.borderRadius / 2,
    alignItems: 'center',
  },
  checkoutText: { color: COLORS.white, fontSize: SIZES.fontMedium, fontWeight: 'bold' },
});

export default CartScreen;
