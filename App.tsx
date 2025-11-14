/**
 * Food Delivery App
 * Beautiful splash screen
 *
 * @format
 */

import React, {useState} from 'react';
import {LanguageProvider} from './src/context/LanguageContext';
import {ThemeProvider} from './src/context/ThemeContext';
import SplashScreen from './src/screens/SplashScreen';
import HomeScreen from './src/screens/HomeScreen';
import OfferScreen from './src/screens/OfferScreen';
import RestaurantScreen from './src/screens/RestaurantScreen';
import RestaurantDetailsScreen from './src/screens/RestaurantDetailsScreen';
import AdvancedSearchScreen from './src/screens/AdvancedSearchScreen';
import ProductDetailsScreen from './src/screens/ProductDetailsScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import CartScreen from './src/screens/CartScreen';
import CheckoutScreen from './src/screens/CheckoutScreen';
import WishlistScreen from './src/screens/WishlistScreen';
import OrdersScreen from './src/screens/OrdersScreen';
import NotificationsScreen from './src/screens/NotificationsScreen';
import OrderTrackingScreen from './src/screens/OrderTrackingScreen';
import DriverChatScreen from './src/screens/DriverChatScreen';
import LiveChatScreen from './src/screens/LiveChatScreen';
import ReviewsScreen from './src/screens/ReviewsScreen';
import PromoCodeScreen from './src/screens/PromoCodeScreen';
import HelpSupportScreen from './src/screens/HelpSupportScreen';
import AboutUsScreen from './src/screens/AboutUsScreen';
import TermsConditionsScreen from './src/screens/TermsConditionsScreen';
import PrivacyPolicyScreen from './src/screens/PrivacyPolicyScreen';

type Screen = 'Splash' | 'Home' | 'Offers' | 'Restaurants' | 'RestaurantDetails' | 'AdvancedSearch' | 'ProductDetails' | 'Profile' | 'Cart' | 'Checkout' | 'Wishlist' | 'Orders' | 'Notifications' | 'OrderTracking' | 'DriverChat' | 'LiveChat' | 'Reviews' | 'PromoCodes' | 'HelpSupport' | 'AboutUs' | 'TermsConditions' | 'PrivacyPolicy';

function App(): React.JSX.Element {
  const [currentScreen, setCurrentScreen] = useState<Screen>('Splash');
  const [screenParams, setScreenParams] = useState<any>(null);

  const navigate = (screen: Screen, params?: any) => {
    setCurrentScreen(screen);
    setScreenParams(params || null);
  };

  const goBack = () => {
    setCurrentScreen('Home');
    setScreenParams(null);
  };

  return (
    <ThemeProvider>
      <LanguageProvider>
        {currentScreen === 'Splash' && <SplashScreen onFinish={() => navigate('Home')} />}
        {currentScreen === 'Home' && <HomeScreen navigation={{navigate}} />}
        {currentScreen === 'Offers' && <OfferScreen navigation={{goBack}} />}
        {currentScreen === 'Restaurants' && <RestaurantScreen navigation={{navigate, goBack}} />}
        {currentScreen === 'RestaurantDetails' && <RestaurantDetailsScreen navigation={{goBack}} route={{params: screenParams}} />}
        {currentScreen === 'AdvancedSearch' && <AdvancedSearchScreen navigation={{navigate, goBack}} route={{params: screenParams}} />}
        {currentScreen === 'ProductDetails' && <ProductDetailsScreen navigation={{navigate, goBack}} route={{params: screenParams}} />}
        {currentScreen === 'Profile' && <ProfileScreen navigation={{navigate, goBack}} />}
        {currentScreen === 'Cart' && <CartScreen navigation={{navigate, goBack}} />}
        {currentScreen === 'Checkout' && <CheckoutScreen navigation={{goBack}} />}
        {currentScreen === 'Wishlist' && <WishlistScreen navigation={{navigate, goBack}} />}
        {currentScreen === 'Orders' && <OrdersScreen navigation={{navigate, goBack}} />}
        {currentScreen === 'Notifications' && <NotificationsScreen navigation={{goBack}} />}
        {currentScreen === 'OrderTracking' && <OrderTrackingScreen navigation={{navigate, goBack}} />}
        {currentScreen === 'DriverChat' && <DriverChatScreen navigation={{goBack}} />}
        {currentScreen === 'LiveChat' && <LiveChatScreen navigation={{goBack}} />}
        {currentScreen === 'Reviews' && <ReviewsScreen onBack={goBack} productName={screenParams?.productName} productImage={screenParams?.productImage} />}
        {currentScreen === 'PromoCodes' && <PromoCodeScreen navigation={{navigate, goBack}} />}
        {currentScreen === 'HelpSupport' && <HelpSupportScreen navigation={{navigate, goBack}} />}
        {currentScreen === 'AboutUs' && <AboutUsScreen navigation={{navigate, goBack}} />}
        {currentScreen === 'TermsConditions' && <TermsConditionsScreen navigation={{navigate, goBack}} />}
        {currentScreen === 'PrivacyPolicy' && <PrivacyPolicyScreen navigation={{navigate, goBack}} />}
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
