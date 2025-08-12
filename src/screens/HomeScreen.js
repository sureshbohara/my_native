import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet } from 'react-native';

import Header from '../components/Header';
import SubHeader from '../components/SubHeader';
import BannerSlider from '../components/BannerSlider';
import Category from '../components/Category';
import Product from '../components/Product';
import Service from '../components/Service';
import Footer from '../components/Footer';

const HomeScreen = () => (
  <SafeAreaView style={styles.safeArea}>
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
      <Header />
      <BannerSlider />
      <SubHeader />
      <Category />
      <Product />
      <Service />
    </ScrollView>
    <Footer />
  </SafeAreaView>
);

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fff' },
});

export default HomeScreen;
