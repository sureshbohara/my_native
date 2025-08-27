import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import { COLORS, SIZES, SHADOWS } from '../theme/theme';

const SubHeader = () => {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      style={[styles.container, SHADOWS.small]}
      onPress={() => console.log('Call support pressed')}
      accessibilityLabel="Need Help"
      accessibilityHint="Press to call the support number"
    >
      <Feather name="phone-call" size={SIZES.icon} color={COLORS.white} />
      <Text style={styles.text}>Need Help? Call 9845897843</Text>
      <SimpleLineIcons name="chevron-down" size={SIZES.icon - 2} color={COLORS.white} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: SIZES.padding,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: 10, 
    marginHorizontal: SIZES.padding,
    marginTop: SIZES.padding / 2,
  },
  text: {
    flex: 1,
    fontSize: SIZES.fontMedium,
    color: COLORS.white,
    fontWeight: '600',
    marginHorizontal: 8, 
    lineHeight: 20,
  },
});

export default SubHeader;
