import React from 'react';
import { SafeAreaView, FlatList, StyleSheet } from 'react-native';

import Header from '../components/Header';
import SubHeader from '../components/SubHeader';
import BannerSlider from '../components/BannerSlider';
import Category from '../components/Category';
import OfferProduct from '../components/OfferProduct';
import Product from '../components/Product';

const HomeScreen = ({ navigation }) => {
  const renderHeader = () => (
    <>
      <Header />
      <BannerSlider />
      <SubHeader />
      <Category navigation={navigation} />
      <OfferProduct navigation={navigation} />
    </>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <FlatList
        data={[1]}
        keyExtractor={(item, index) => index.toString()}
        ListHeaderComponent={renderHeader}
        renderItem={() => <Product navigation={navigation} />}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fff' },
});

export default HomeScreen;
