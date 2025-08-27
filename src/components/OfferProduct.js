import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, FlatList, Dimensions } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { offerProducts } from '../data/seedData';
import { COLORS, SIZES, SHADOWS } from '../theme/theme';

const { width: screenWidth } = Dimensions.get('window');
const cardWidth = (screenWidth - SIZES.padding * 4) / 3;

const OfferProduct = ({ navigation }) => {
  const renderItem = ({ item }) => {
    const discountPercent = item.old_price
      ? Math.round(((item.old_price - item.price) / item.old_price) * 100)
      : 0;

    return (
      <TouchableOpacity
        style={[styles.card, SHADOWS.medium]}
        onPress={() => navigation.navigate('ProductDetail', { product: item })}
      >
        <Image source={{ uri: item.image }} style={styles.image} resizeMode="cover" />
        {discountPercent > 0 && (
          <View style={styles.ribbon}>
            <Text style={styles.ribbonText}>{discountPercent}% OFF</Text>
          </View>
        )}
        <View style={styles.details}>
          <Text style={styles.name} numberOfLines={2}>{item.name}</Text>
          <Text style={[styles.price, discountPercent > 0 && { color: COLORS.error }]}>Rs.{item.price}</Text>
          {discountPercent > 0 && <Text style={styles.oldPrice}>Rs.{item.old_price}</Text>}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Special Offers</Text>
      <FlatList
        data={offerProducts}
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
  image: { width: '100%', height: cardWidth },
  ribbon: { position: 'absolute', top: 5, right: 5, backgroundColor: COLORS.error, paddingVertical: 2, paddingHorizontal: 4, borderRadius: 4 },
  ribbonText: { color: COLORS.white, fontSize: 10, fontWeight: '700' },
  details: { padding: 4 },
  name: { fontSize: 12, fontWeight: '700', color: COLORS.text, lineHeight: 16, marginBottom: 2 },
  price: { fontSize: 12, fontWeight: '900', color: COLORS.primary },
  oldPrice: { fontSize: 10, color: COLORS.muted, textDecorationLine: 'line-through' },
});

export default OfferProduct;
