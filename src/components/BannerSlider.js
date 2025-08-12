import React from 'react';
import { View, Image, Dimensions, StyleSheet, ScrollView } from 'react-native';
import { banner } from '../data/seedData';
const { width: screenWidth } = Dimensions.get('window');
const BannerSlider = () => {
  return (
    <View style={styles.wrapper}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        pagingEnabled
        snapToAlignment="center"
        decelerationRate="fast"
      >
        {banner.map((item) => (
          <View style={styles.slide} key={item.id}>
            <Image
              source={{ uri: item.image }}
              style={styles.image}
              resizeMode="cover"
            />
          </View>
        ))}
      </ScrollView>
    </View>
  );
};
const styles = StyleSheet.create({
  wrapper: {
    paddingTop: 0,
  },
  slide: {
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    width: screenWidth, 
    marginRight: 0, 
  },
  image: {
    width: '100%',
    height: 160,
  },
});

export default BannerSlider;
