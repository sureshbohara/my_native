import React from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet, Dimensions } from 'react-native';
import { COLORS, SIZES } from '../theme/theme';
const { width } = Dimensions.get('window');
const Header = () => {
  return (
    <View style={styles.wrapper}>
      <View style={styles.searchWrapper}>
        <TextInput
          placeholder="shoes for ez item"
          placeholderTextColor={COLORS.muted}
          style={styles.textInput}
        />
        <TouchableOpacity style={styles.searchButton}>
          <Text style={styles.searchButtonText}>Search</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    paddingVertical: 8,
    paddingHorizontal: 10,
    backgroundColor: COLORS.primary,
  },
  searchWrapper: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: 30,
    paddingHorizontal: 12,
    alignItems: 'center',
    height: 45,
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    paddingLeft: 8,
    color: COLORS.text,
  },
  searchButton: {
    backgroundColor: '#f85606',
    borderRadius: 25,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  searchButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
});

export default Header;
