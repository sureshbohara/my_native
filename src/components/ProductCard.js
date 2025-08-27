import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { COLORS, SIZES, SHADOWS } from '../theme/theme';

const ProductCard = ({ product, onPress }) => {
  return (
    <TouchableOpacity style={[styles.card, SHADOWS.medium]} onPress={onPress}>
      <Image source={{ uri: product.image }} style={styles.image} />
      <View style={styles.details}>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.category}>{product.category}</Text>

        <View style={styles.row}>
          <Text style={styles.price}>₹ {product.price}</Text>
          {product.old_price && <Text style={styles.oldPrice}>₹ {product.old_price}</Text>}
        </View>

        {product.rating && product.reviews && (
          <View style={styles.ratingRow}>
            <Ionicons name="star" size={14} color="#FFD700" />
            <Text style={styles.ratingText}>
              {product.rating} ({product.reviews} reviews)
            </Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: { flexDirection: 'row', backgroundColor: COLORS.white, borderRadius: SIZES.borderRadius, marginBottom: SIZES.margin, overflow: 'hidden' },
  image: { width: 120, height: 120, resizeMode: 'contain', margin: 10 },
  details: { flex: 1, justifyContent: 'space-between', paddingVertical: 10, paddingRight: 10 },
  name: { fontSize: SIZES.fontMedium, fontWeight: '600', color: COLORS.text, marginBottom: 4 },
  category: { fontSize: SIZES.fontSmall, color: COLORS.muted, marginBottom: 6 },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  price: { fontSize: SIZES.fontMedium, color: COLORS.primary, fontWeight: 'bold', marginRight: 10 },
  oldPrice: { fontSize: SIZES.fontSmall, color: COLORS.muted, textDecorationLine: 'line-through' },
  ratingRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  ratingText: { fontSize: SIZES.fontSmall, color: COLORS.text, marginLeft: 4 },
});

export default ProductCard;
