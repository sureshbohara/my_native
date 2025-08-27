import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Dimensions, FlatList } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { products } from '../data/seedData';
import { COLORS, SIZES, SHADOWS } from '../theme/theme';

const { width: screenWidth } = Dimensions.get('window');
const cardWidth = (screenWidth - SIZES.padding * 4) / 3;

const Product = ({ navigation }) => {
  const renderItem = ({ item }) => {
    const isDiscounted = item.old_price && item.old_price > item.price;
    const discountPercent = isDiscounted
      ? Math.round(((item.old_price - item.price) / item.old_price) * 100)
      : 0;

    return (
      <TouchableOpacity
        style={[styles.card, SHADOWS.medium]}
        activeOpacity={0.8}
        onPress={() => navigation.navigate('ProductDetail', { product: item })}
      >
        <View style={styles.imageWrapper}>
          <Image source={{ uri: item.image }} style={styles.image} resizeMode="cover" />
          {isDiscounted && (
            <View style={styles.ribbon}>
              <Text style={styles.ribbonText}>{discountPercent}% OFF</Text>
            </View>
          )}
        </View>

        <View style={styles.details}>
          <Text style={styles.name} numberOfLines={2}>{item.name}</Text>
          <View style={styles.bottomRow}>
            <Text style={[styles.price, isDiscounted && { color: COLORS.error }]}>
              Rs.{item.price}
            </Text>
            {isDiscounted && <Text style={styles.oldPrice}>Rs.{item.old_price}</Text>}
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Latest Products</Text>
      <FlatList
        data={products}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        numColumns={3}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 24 }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: SIZES.padding },
  heading: { fontSize: SIZES.fontLarge, fontWeight: '900', marginVertical: SIZES.margin, color: COLORS.text },
  row: { justifyContent: 'space-between', marginBottom: SIZES.margin / 2 },
  card: { width: cardWidth, backgroundColor: COLORS.white, borderRadius: SIZES.borderRadius, overflow: 'hidden' },
  imageWrapper: { width: '100%', aspectRatio: 1, borderTopLeftRadius: SIZES.borderRadius, borderTopRightRadius: SIZES.borderRadius, overflow: 'hidden' },
  image: { width: '100%', height: '100%' },
  ribbon: { position: 'absolute', top: 5, right: 5, backgroundColor: COLORS.error, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  ribbonText: { color: COLORS.white, fontSize: 10, fontWeight: '700' },
  details: { padding: 4 },
  name: { fontSize: 12, fontWeight: '700', color: COLORS.text, lineHeight: 16, marginBottom: 2 },
  bottomRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  price: { fontSize: 12, fontWeight: '900', color: COLORS.primary },
  oldPrice: { fontSize: 10, color: COLORS.muted, textDecorationLine: 'line-through', marginLeft: 4 },
  button: { backgroundColor: COLORS.primary, borderRadius: 12, padding: 4, justifyContent: 'center', alignItems: 'center' },
});

export default Product;
