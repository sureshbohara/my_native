import React, { useState, useRef, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Image, 
  ScrollView, 
  TouchableOpacity, 
  Dimensions, 
  FlatList, 
  SafeAreaView, 
  Animated 
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { COLORS, SIZES, SHADOWS } from '../theme/theme';

const { width: screenWidth } = Dimensions.get('window');

const ProductDetailScreen = ({ route, navigation }) => {
  const { product } = route.params;
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const ribbonAnim = useRef(new Animated.Value(-50)).current;

  const images = product.images || [product.image];
  const isDiscounted = product.old_price && product.old_price > product.price;
  const discountPercent = isDiscounted
    ? Math.round(((product.old_price - product.price) / product.old_price) * 100)
    : 0;

  useEffect(() => {
    if (isDiscounted) {
      Animated.spring(ribbonAnim, {
        toValue: 0,
        useNativeDriver: true,
        friction: 5,
      }).start();
    }
  }, [isDiscounted]);

  const renderImage = ({ item, index }) => (
    <TouchableOpacity onPress={() => setSelectedImageIndex(index)}>
      <Image
        source={{ uri: item }}
        style={[
          styles.thumbnail,
          index === selectedImageIndex && { borderColor: COLORS.primary, borderWidth: 2 }
        ]}
      />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={SIZES.icon} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>{product.name}</Text>
      </View>

      {/* Scrollable Content */}
      <ScrollView contentContainerStyle={{ paddingBottom: 180 }}>
        {/* Image Carousel */}
        <View style={styles.galleryWrapper}>
          <Image source={{ uri: images[selectedImageIndex] }} style={styles.mainImage} resizeMode="contain" />
          {images.length > 1 && (
            <FlatList
              data={images}
              horizontal
              keyExtractor={(item, index) => index.toString()}
              renderItem={renderImage}
              style={styles.thumbnailList}
              showsHorizontalScrollIndicator={false}
            />
          )}
          {isDiscounted && (
            <Animated.View style={[styles.ribbon, SHADOWS.small, { transform: [{ translateY: ribbonAnim }] }]}>
              <Text style={styles.ribbonText}>{discountPercent}% OFF</Text>
            </Animated.View>
          )}
        </View>

        {/* Product Details Card */}
        <View style={[styles.detailsCard]}>
          <Text style={styles.name}>{product.name}</Text>
          <Text style={styles.category}>{product.category}</Text>

          <View style={styles.priceRow}>
            <Text style={styles.price}>Rs. {product.price}</Text>
            {isDiscounted && <Text style={styles.oldPrice}>Rs {product.old_price}</Text>}
          </View>

          {product.rating && (
            <View style={styles.ratingRow}>
              <Ionicons name="star" size={SIZES.fontSmall + 2} color="#FFD700" />
              <Text style={styles.ratingText}>{product.rating} ({product.reviews} reviews)</Text>
            </View>
          )}

          <Text style={styles.description}>
            {product.description || 'No description available.'}
          </Text>

          {/* Quantity Selector */}
          <View style={styles.quantityRow}>
            <Text style={styles.quantityLabel}>Quantity:</Text>
            <View style={styles.quantitySelector}>
              <TouchableOpacity onPress={() => setQuantity(q => Math.max(1, q - 1))}>
                <Ionicons name="remove-circle-outline" size={28} color={COLORS.primary} />
              </TouchableOpacity>
              <Text style={styles.quantityValue}>{quantity}</Text>
              <TouchableOpacity onPress={() => setQuantity(q => q + 1)}>
                <Ionicons name="add-circle-outline" size={28} color={COLORS.primary} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Bar */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={[styles.addButton, SHADOWS.medium]}>
          <Text style={styles.addButtonText}>Add to Cart</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.buyButton, SHADOWS.medium]}>
          <Text style={styles.buyButtonText}>Buy Now</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SIZES.padding,
    backgroundColor: COLORS.white,
    ...SHADOWS.small,
    zIndex: 10,
  },
  headerTitle: { fontSize: SIZES.fontLarge + 2, fontWeight: 'bold', marginLeft: 12, color: COLORS.text, flexShrink: 1 },

  galleryWrapper: { width: screenWidth, height: screenWidth, backgroundColor: COLORS.background },
  mainImage: { width: '100%', height: '100%' },
  thumbnailList: { marginTop: 12, paddingHorizontal: SIZES.padding / 2 },
  thumbnail: { width: 65, height: 65, marginRight: 10, borderRadius: SIZES.borderRadius + 4, ...SHADOWS.small },

  ribbon: { 
    position: 'absolute', 
    top: 12, 
    right: 12, 
    backgroundColor: COLORS.error, 
    paddingHorizontal: 12, 
    paddingVertical: 6, 
    borderRadius: 8,
    ...SHADOWS.medium
  },
  ribbonText: { color: COLORS.white, fontWeight: 'bold', fontSize: SIZES.fontMedium },

  detailsCard: { 
    marginHorizontal: SIZES.padding, 
    marginTop: -40,
  },
  name: { fontSize: SIZES.fontLarge + 4, fontWeight: 'bold', color: COLORS.text, marginBottom: 6 },
  category: { fontSize: SIZES.fontSmall + 2, color: COLORS.muted, marginBottom: 10 },

  priceRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  price: { fontSize: SIZES.fontMedium + 6, fontWeight: '800', color: COLORS.primary, marginRight: 12 },
  oldPrice: { fontSize: SIZES.fontSmall + 2, color: COLORS.muted, textDecorationLine: 'line-through' },

  ratingRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 14 },
  ratingText: { fontSize: SIZES.fontSmall + 1, marginLeft: 6, color: COLORS.text },

  description: { fontSize: SIZES.fontSmall + 1, color: COLORS.text, marginBottom: 16, lineHeight: 22 },

  quantityRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  quantityLabel: { fontSize: SIZES.fontSmall + 1, fontWeight: 'bold', marginRight: 14 },
  quantitySelector: { flexDirection: 'row', alignItems: 'center' },
  quantityValue: { marginHorizontal: 14, fontSize: SIZES.fontMedium + 2, fontWeight: 'bold' },

  bottomBar: { 
    flexDirection: 'row', 
    position: 'absolute', 
    bottom: 80, 
    left: 0, 
    right: 0, 
    backgroundColor: COLORS.white, 
    padding: SIZES.padding, 
    justifyContent: 'space-between', 
    ...SHADOWS.medium
  },
  addButton: { flex: 1, backgroundColor: COLORS.primary, paddingVertical: 16, borderRadius: SIZES.borderRadius + 8, marginRight: 10, alignItems: 'center', justifyContent: 'center', ...SHADOWS.small },
  addButtonText: { color: COLORS.white, fontWeight: 'bold', fontSize: SIZES.fontMedium + 2 },

  buyButton: { flex: 1, backgroundColor: COLORS.error, paddingVertical: 16, borderRadius: SIZES.borderRadius + 8, marginLeft: 10, alignItems: 'center', justifyContent: 'center', ...SHADOWS.small },
  buyButtonText: { color: COLORS.white, fontWeight: 'bold', fontSize: SIZES.fontMedium + 2 },
});


export default ProductDetailScreen;
