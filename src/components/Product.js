import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  FlatList,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { products } from '../data/seedData';

const { width: screenWidth } = Dimensions.get('window');
const cardWidth = screenWidth / 2 - 24;

const Product = ({ onAddToCart = () => {} }) => {
  const renderItem = ({ item }) => {
    const isDiscounted = item.old_price && item.old_price > item.price;
    return (
      <View style={styles.card}>
        <View style={styles.imageWrapper}>
          <Image
            source={{ uri: item.image }}
            style={styles.image}
            resizeMode="cover"
          />
          {isDiscounted && (
            <View style={styles.ribbon}>
              <Text style={styles.ribbonText}>SALE</Text>
            </View>
          )}
        </View>
        <View style={styles.details}>
          <Text style={styles.name} numberOfLines={2}>
            {item.name}
          </Text>
          <View style={styles.priceRow}>
            <Text style={[styles.price, isDiscounted && { color: '#e53935' }]}>
              ₹{item.price}
            </Text>
            {isDiscounted && (
              <Text style={styles.oldPrice}>₹{item.old_price}</Text>
            )}
          </View>
        </View>
        <TouchableOpacity
          style={styles.button}
          onPress={() => onAddToCart(item)}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Add to Cart</Text>
          <MaterialCommunityIcons
            name="cart-plus"
            size={18}
            color="#fff"
            style={{ marginLeft: 8 }}
          />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Latest Products</Text>
      <FlatList
        data={products}
        renderItem={renderItem}
        keyExtractor={(item) => item.name}
        numColumns={2}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 24 }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    backgroundColor: '#f0f4f8',
  },
  heading: {
    fontSize: 28,
    fontWeight: '900',
    marginVertical: 20,
    color: '#1a202c',
  },
  row: {
    justifyContent: 'space-between',
  },
  card: {
    width: cardWidth,
    backgroundColor: '#fff',
    borderRadius: 16,
    marginVertical: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.06,
    shadowRadius: 14,
    elevation: 10,
  },
  imageWrapper: {
    width: '100%',
    aspectRatio: 1,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#f9fafb',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  ribbon: {
    position: 'absolute',
    top: 12,
    left: -30,
    backgroundColor: '#e53935',
    paddingVertical: 6,
    paddingHorizontal: 50,
    transform: [{ rotate: '-45deg' }],
    shadowColor: '#e53935',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.8,
    shadowRadius: 4,
    elevation: 5,
  },
  ribbonText: {
    color: '#fff',
    fontWeight: '900',
    fontSize: 12,
    textAlign: 'center',
    letterSpacing: 1,
  },
  details: {
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  name: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2d3748',
    marginBottom: 8,
    lineHeight: 22,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  price: {
    fontSize: 20,
    fontWeight: '900',
    color: '#059669',
    marginRight: 8,
  },
  oldPrice: {
    fontSize: 14,
    color: '#a0aec0',
    textDecorationLine: 'line-through',
  },
  button: {
    flexDirection: 'row',
    backgroundColor: '#059669',
    marginHorizontal: 20,
    marginBottom: 16,
    borderRadius: 25,
    paddingVertical: 10,
    paddingHorizontal: 20,
    justifyContent: 'center',
    alignItems: 'center',

    shadowColor: '#059669cc',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.4,
    shadowRadius: 6,

    elevation: 5,
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#fff',
    letterSpacing: 0.6,
  },
});

export default Product;
