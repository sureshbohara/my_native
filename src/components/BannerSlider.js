import React from 'react';
import { View, Image, Dimensions, StyleSheet } from 'react-native';
import Carousel from 'react-native-reanimated-carousel';
import { banner } from '../data/seedData';
import { COLORS, SIZES } from '../theme/theme';

const { width: screenWidth } = Dimensions.get('window');

const BannerSlider = () => {
  const slideWidth = screenWidth - SIZES.padding * 2; // Banner width with padding

  return (
    <View style={styles.wrapper}>
      <Carousel
        loop
        width={slideWidth}
        height={slideWidth * 0.45} // responsive height
        autoPlay={true}
        autoPlayInterval={4000}
        data={banner}
        mode="horizontal-stack"
        modeConfig={{ snapDirection: 'left', stackInterval: 18 }}
        style={{ overflow: 'visible' }}
        renderItem={({ item }) => (
          <View style={styles.slide}>
            <Image
              source={{ uri: item.image }}
              style={styles.image}
              resizeMode="cover"
            />
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: SIZES.padding,
    paddingTop: SIZES.padding / 2,
    backgroundColor: COLORS.background,
  },
  slide: {
    borderRadius: SIZES.borderRadius * 1.5,
    overflow: 'hidden',
    backgroundColor: COLORS.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 6,
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: SIZES.borderRadius * 1.5,
  },
});

export default BannerSlider;
