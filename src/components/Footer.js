import React, { useState } from 'react';
import { View, TouchableOpacity, StyleSheet, Text, Animated } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const Footer = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const footerItems = [
    { label: 'Home', iconName: 'home-outline', iconType: 'Ionicons' },
    { label: 'List', iconName: 'format-list-bulleted', iconType: 'MaterialCommunityIcons' },
    { label: 'Cart', iconName: 'cart-outline', iconType: 'MaterialCommunityIcons' },
    { label: 'Wishlist', iconName: 'heart-outline', iconType: 'MaterialCommunityIcons' },
    { label: 'Profile', iconName: 'person-outline', iconType: 'Ionicons' },
  ];

  const renderIcon = (iconType, iconName, isActive) => {
    const color = isActive ? '#3b82f6' : '#6b7280'; 
    const size = 26;
    if (iconType === 'Ionicons') {
      return <Ionicons name={iconName} size={size} color={color} />;
    }
    return <MaterialCommunityIcons name={iconName} size={size} color={color} />;
  };

  return (
    <View style={styles.container}>
      {footerItems.map((item, index) => {
        const isActive = index === activeIndex;
        return (
          <TouchableOpacity
            key={index}
            style={[styles.iconButton, isActive && styles.activeButton]}
            activeOpacity={0.7}
            onPress={() => setActiveIndex(index)}
          >
            {renderIcon(item.iconType, item.iconName, isActive)}
            <Text style={[styles.label, isActive && styles.activeLabel]}>{item.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 15,
    left: 15,
    right: 15,
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#fff',
    borderRadius: 30,
    paddingVertical: 10,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  iconButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 4,
  },
 
  label: {
    fontSize: 12,
    color: '#6b7280', 
    marginTop: 2,
  },
  activeLabel: {
    color: '#3b82f6',
    fontWeight: '600',
  },
});

export default Footer;
