import React from 'react';
import { View, Text, StyleSheet, Dimensions, FlatList } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { services } from '../data/seedData';  // <-- import services here

const { width: screenWidth } = Dimensions.get('window');
const numColumns = 2;
const margin = 16;
const cardWidth = (screenWidth - margin * (numColumns + 1)) / numColumns;
const ICON_COLOR = '#059669';

const ServiceCard = ({ item }) => {
  return (
    <View style={styles.card}>
      <View style={styles.iconWrapper}>
        <MaterialCommunityIcons name={item.icon} size={42} color={ICON_COLOR} />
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
        keyExtractor={(item) => item.id}
        numColumns={numColumns}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 24 }}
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
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingVertical: 15,
    paddingHorizontal: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  iconWrapper: {
    marginBottom: 10,
    padding: 16,
    borderRadius: 50,
    backgroundColor: '#d1fae5',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 6,
    color: '#065f46',
    textAlign: 'center',
  },
  description: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default Service;
