import React from 'react';
import { View, FlatList, StyleSheet, TouchableOpacity, Text } from 'react-native';
import ProductCard from '../components/ProductCard';
import { products } from '../data/seedData';
import { COLORS, SIZES, SHADOWS } from '../theme/theme';
import Ionicons from 'react-native-vector-icons/Ionicons';

const ProductScreen = ({ route, navigation }) => {
  const category = route.params?.category || 'All Products';
  const filteredProducts =
    category === 'All Products'
      ? products
      : products.filter(p => p.category === category);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{category}</Text>
      </View>

      {/* Product List */}
      <FlatList
        data={filteredProducts}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onAddToCart={() => console.log('Add to cart:', item.name)}
            onPress={() => navigation.navigate('ProductDetail', { product: item })}
          />
        )}
        contentContainerStyle={{ padding: SIZES.padding }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    paddingHorizontal: SIZES.padding,
    paddingVertical: SIZES.padding / 1.5,
    ...SHADOWS.small,
  },
  backButton: { marginRight: 10 },
  headerTitle: { fontSize: SIZES.fontLarge, fontWeight: 'bold', color: COLORS.text },
});

export default ProductScreen;
