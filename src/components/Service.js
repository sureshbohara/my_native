import React from 'react';
import { View, Text, StyleSheet, Dimensions, FlatList } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { services } from '../data/seedData';
import { COLORS, SIZES, SHADOWS } from '../theme/theme';

const { width: screenWidth } = Dimensions.get('window');
const numColumns = 2;
const margin = SIZES.padding;
const cardWidth = (screenWidth - margin * (numColumns + 1)) / numColumns;

const ServiceCard = ({ item }) => {
  return (
    <View style={[styles.card, SHADOWS.medium]}>
      <View style={[styles.iconWrapper, SHADOWS.small]}>
        <MaterialCommunityIcons name={item.icon} size={42} color={COLORS.primary} />
      </View>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.description}>{item.description}</Text>
    </View>
  );
};

const Service = () => {
  return (
    <View style={styles.container}>
      <FlatList
      data={services}
      renderItem={({ item }) => <ServiceCard item={item} />}
      keyExtractor={(item) => item.id.toString()}
      numColumns={numColumns}
      columnWrapperStyle={styles.row}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 24 }}
      nestedScrollEnabled
      scrollEnabled={false} 
    />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: margin,
    flex: 1,
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: margin,
  },
  card: {
    width: cardWidth,
    backgroundColor: COLORS.white,
    borderRadius: SIZES.borderRadius,
    paddingVertical: SIZES.padding,
    paddingHorizontal: SIZES.padding / 2,
    alignItems: 'center',
  },
  iconWrapper: {
    marginBottom: 10,
    padding: 16,
    borderRadius: 50,
    backgroundColor: COLORS.background,
  },
  title: {
    fontSize: SIZES.fontMedium,
    fontWeight: '700',
    marginBottom: 6,
    color: COLORS.primary,
    textAlign: 'center',
  },
  description: {
    fontSize: SIZES.fontSmall,
    color: COLORS.muted,
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default Service;