import React from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity, Dimensions, Platform } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Feather from 'react-native-vector-icons/Feather';

const COLORS = {
  primary: '#77ac1a', 
  secondary: '#4d7312', 
  background: '#ffffff',
  text: '#222222',
  placeholder: '#999999',
  icon: '#555555',
  shadow: '#000000', 
};
const SIZES = {
  icon: 20,
  inputHeight: 48,
  micButtonSize: 44,
  borderRadius: 12,
  padding: 12,
  shadowRadius: 6,
};

const { width } = Dimensions.get('window');

const Header = () => {
  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        <View style={styles.inputBox}>
          <Ionicons name="search" size={SIZES.icon} color={COLORS.icon} />
          <TextInput
            placeholder="Search Ez store products..."
            placeholderTextColor={COLORS.placeholder}
            style={styles.textInput}
            returnKeyType="search"
            accessibilityLabel="Search products"
            accessibilityHint="Enter a product name to search"
          />
          <AntDesign name="scan1" size={SIZES.icon} color={COLORS.icon} />
        </View>

        <TouchableOpacity
          activeOpacity={0.7}
          style={styles.micWrapper}
          accessibilityLabel="Voice search"
          accessibilityHint="Press to start voice search"
        >
          <Feather name="mic" size={SIZES.icon} color={COLORS.background} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    padding: SIZES.padding,
    paddingTop: Platform.OS === 'ios' ? SIZES.padding + 24 : SIZES.padding + 8,
    backgroundColor: COLORS.primary,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  inputBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderRadius: SIZES.borderRadius,
    paddingHorizontal: SIZES.padding,
    height: SIZES.inputHeight,
    elevation: 4,
    shadowColor: COLORS.shadow,
    shadowOpacity: 0.1,
    shadowRadius: SIZES.shadowRadius,
    shadowOffset: { width: 0, height: 3 },
    maxWidth: width - SIZES.micButtonSize - SIZES.padding * 3,
  },
  textInput: {
    flex: 1,
    paddingHorizontal: 10,
    fontSize: 16,
    color: COLORS.text,
    fontWeight: '400',
  },
  micWrapper: {
    marginLeft: SIZES.padding,
    backgroundColor: COLORS.secondary,
    borderRadius: SIZES.borderRadius,
    width: SIZES.micButtonSize,
    height: SIZES.micButtonSize,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: COLORS.shadow,
    shadowOpacity: 0.1,
    shadowRadius: SIZES.shadowRadius,
    shadowOffset: { width: 0, height: 3 },
  },
});

export default Header;