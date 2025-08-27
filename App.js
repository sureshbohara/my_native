import React from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { enableScreens } from 'react-native-screens';

import SplashScreen from './src/screens/SplashScreen';
import HomeScreen from './src/screens/HomeScreen';
import ProductScreen from './src/screens/ProductScreen';
import ProductDetailScreen from './src/screens/ProductDetailScreen';
import CartScreen from './src/screens/CartScreen';
import ProfileScreen from './src/screens/ProfileScreen'; 

import Footer from './src/components/Footer';

enableScreens();

const Stack = createNativeStackNavigator();

// Wrapper to include Footer on all screens
const ScreenWrapper = ({ children, navigation }) => {
  return (
    <>
      {children}
      <Footer navigation={navigation} />
    </>
  );
};

export default function App() {
  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Splash" screenOptions={{ headerShown: false }}>

          <Stack.Screen name="Splash" component={SplashScreen} />

          <Stack.Screen name="Home">
            {props => (
              <ScreenWrapper navigation={props.navigation}>
                <HomeScreen {...props} />
              </ScreenWrapper>
            )}
          </Stack.Screen>

          <Stack.Screen name="Products">
            {props => (
              <ScreenWrapper navigation={props.navigation}>
                <ProductScreen {...props} />
              </ScreenWrapper>
            )}
          </Stack.Screen>

          <Stack.Screen name="ProductDetail">
            {props => (
              <ScreenWrapper navigation={props.navigation}>
                <ProductDetailScreen {...props} />
              </ScreenWrapper>
            )}
          </Stack.Screen>

          <Stack.Screen name="Cart">
            {props => (
              <ScreenWrapper navigation={props.navigation}>
                <CartScreen {...props} />
              </ScreenWrapper>
            )}
          </Stack.Screen>

          <Stack.Screen name="Profile">
            {props => (
              <ScreenWrapper navigation={props.navigation}>
                <ProfileScreen {...props} />
              </ScreenWrapper>
            )}
          </Stack.Screen>

        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}
