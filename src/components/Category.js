import React from 'react';
import { View, Text, Image, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import { categories } from '../data/seedData';
const screenWidth = Dimensions.get('window').width;
const numColumns = 3;
const itemMargin = 12;
const itemWidth = (screenWidth - itemMargin * (numColumns + 1)) / numColumns;
const Category = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Categories</Text>
      <View style={styles.grid}>
        {categories.map((item, index) => (
          <TouchableOpacity key={index} style={styles.item} activeOpacity={0.7}>
            <View style={styles.imageWrapper}>
              <Image source={{ uri: item.image }} style={styles.image} />
            </View>
            <Text style={styles.text} numberOfLines={2}>{item.name}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    paddingTop: 20,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
    flex: 1,
  },
  heading: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 20,
    color: '#222',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  item: {
    width: itemWidth,
    marginBottom: 16,
    alignItems: 'center',
    backgroundColor: '#fafafa',
    borderRadius: 12,
    paddingVertical: 16,
    // shadow for iOS
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    // elevation for Android
    elevation: 3,
  },
  imageWrapper: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    // subtle shadow
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  text: {
    fontSize: 14,
    fontWeight: '600',
    color: '#444',
    textAlign: 'center',
    paddingHorizontal: 8,
  },
});

export default Category;
