import React, { useState } from 'react';
import { View, TouchableOpacity, StyleSheet, Text } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS, SIZES, SHADOWS } from '../theme/theme';

const Footer = ({ navigation }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const footerItems = [
    { label: 'Home', iconName: 'home-outline', iconType: 'Ionicons', screen: 'Home' },
    { label: 'List', iconName: 'format-list-bulleted', iconType: 'MaterialCommunityIcons', screen: 'Products' },
    { label: 'Cart', iconName: 'cart-outline', iconType: 'MaterialCommunityIcons', screen: 'Cart' },
    { label: 'Profile', iconName: 'person-outline', iconType: 'Ionicons', screen: 'Profile' },
  ];

  const renderIcon = (iconType, iconName, isActive) => {
    const color = isActive ? COLORS.primary : COLORS.muted;
    const size = SIZES.icon;
    if (iconType === 'Ionicons') return <Ionicons name={iconName} size={size} color={color} />;
    return <MaterialCommunityIcons name={iconName} size={size} color={color} />;
  };

  const handlePress = (index, screen) => {
    setActiveIndex(index);
    if (screen && navigation && navigation.getState().routeNames.includes(screen)) {
      navigation.navigate(screen);
    }
  };

  return (
    <View style={[styles.container, SHADOWS.medium]}>
      {footerItems.map((item, index) => {
        const isActive = index === activeIndex;
        return (
          <TouchableOpacity
            key={index}
            style={styles.iconButton}
            activeOpacity={0.7}
            onPress={() => handlePress(index, item.screen)}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            {renderIcon(item.iconType, item.iconName, isActive)}
            <Text style={[styles.label, isActive && styles.activeLabel]}>{item.label}</Text>
            {isActive && <View style={styles.activeIndicator} />}
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: COLORS.white,
    paddingVertical: 8,
  },
  iconButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 6,
  },
  label: {
    fontSize: SIZES.fontSmall,
    color: COLORS.muted,
    marginTop: 2,
  },
  activeLabel: {
    color: COLORS.primary,
    fontWeight: '600',
  },
  activeIndicator: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.primary,
    marginTop: 2,
  },
});

export default Footer;
