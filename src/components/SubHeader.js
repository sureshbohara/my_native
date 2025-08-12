import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';

const SubHeader = () => {
  return (
    <TouchableOpacity activeOpacity={0.85} style={styles.container}>
      <Feather name="phone-call" size={16} color="#2c4341" />
      <Text style={styles.text}>Need Help? Call 9845897843</Text>
      <SimpleLineIcons name="chevron-down" size={14} color="#2c4341" />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 13,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#bbe8ef',
    borderRadius: 12,
    marginHorizontal: 10,
    marginTop: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  text: {
    flex: 1,
    fontSize: 14,
    color: '#2c4341',
    fontWeight: '600',
    marginHorizontal: 6,
    textAlignVertical: 'center',
    lineHeight: 18,
  },
});

export default SubHeader;
