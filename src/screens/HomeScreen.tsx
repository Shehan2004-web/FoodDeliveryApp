import React, {useState, useRef, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
  ImageBackground,
  Dimensions,
  FlatList,
  StatusBar,
  Animated,
  Modal,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useLanguage} from '../context/LanguageContext';
import {useTheme} from '../context/ThemeContext';

const {width} = Dimensions.get('window');

interface FoodCategory {
  id: string;
  name: string;
  iconName: string;
}

interface Restaurant {
  id: string;
  name: string;
  rating: number;
  reviews: number;
  category: string;
  discount?: string;
  isNew?: boolean;
}

interface FoodProduct {
  id: string;
  name: string;
  price: number;
  image: any;
  isFavorite?: boolean;
}

interface SpecialOffer {
  id: string;
  title: string;
  discount: string;
  description: string;
  validUntil: string;
  backgroundColor: string;
  icon: string;
}

interface TrendingFood {
  id: string;
  name: string;
  restaurant: string;
  price: number;
  rating: number;
  orders: number;
  image: any;
  badge?: string;
}

const HomeScreen = ({navigation}: any) => {
  const {language, setLanguage, t} = useLanguage();
  const {isDarkMode, toggleTheme, colors} = useTheme();
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [isSidebarVisible, setSidebarVisible] = useState(false);
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null);
  const slideAnim = useRef(new Animated.Value(-width * 0.75)).current;

  // Dynamic styles based on theme
  const styles = getStyles(colors);

  // Log navigation object on mount
  useEffect(() => {
    console.log('HomeScreen mounted');
    console.log('Navigation object available:', !!navigation);
    console.log('Navigation navigate function:', !!navigation?.navigate);
    console.log('Full navigation:', navigation);
  }, [navigation]);

  const handleNavigateToWishlist = () => {
    console.log('Navigating to Wishlist...');
    if (navigation && typeof navigation.navigate === 'function') {
      navigation.navigate('Wishlist');
    } else {
      console.error('Navigation.navigate is not available');
    }
  };

  const toggleSidebar = () => {
    if (isSidebarVisible) {
      // Hide sidebar
      Animated.timing(slideAnim, {
        toValue: -width * 0.75,
        duration: 300,
        useNativeDriver: true,
      }).start(() => setSidebarVisible(false));
    } else {
      // Show sidebar
      setSidebarVisible(true);
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    }
  };

  const foodCategories: FoodCategory[] = [
    { id: '1', name: 'Burger', iconName: 'hamburger' },
    { id: '2', name: 'Steak', iconName: 'food-steak' },
    { id: '3', name: 'Sea Food', iconName: 'fish' },
    { id: '4', name: 'Desserts', iconName: 'cupcake' },
    { id: '5', name: 'Pizza', iconName: 'pizza' },
    { id: '6', name: 'Drinks', iconName: 'cup' },
  ];

  const restaurants: Restaurant[] = [
    {
      id: '1',
      name: "McDonald's",
      rating: 4.8,
      reviews: 1552,
      category: 'Pizza Joint',
      discount: '15% off: NEW15',
    },
    {
      id: '2',
      name: 'New York Pizza',
      rating: 4.6,
      reviews: 891,
      category: 'Pizza Joint',
      isNew: true,
    },
    {
      id: '3',
      name: 'KFC',
      rating: 4.7,
      reviews: 2341,
      category: 'Fast Food',
      discount: '20% off',
    },
  ];

  const foodProducts: FoodProduct[] = [
    {
      id: '1',
      name: 'Spicy Noodles',
      price: 1500,
      image: require('../../assets/images/splash.png'),
      isFavorite: false,
    },
    {
      id: '2',
      name: 'Shrimp Pasta',
      price: 1800,
      image: require('../../assets/images/splash.png'),
      isFavorite: false,
    },
    {
      id: '3',
      name: 'Vegetable Curry',
      price: 1200,
      image: require('../../assets/images/splash.png'),
      isFavorite: true,
    },
    {
      id: '4',
      name: 'Mixed Salad',
      price: 1500,
      image: require('../../assets/images/splash.png'),
      isFavorite: false,
    },
    {
      id: '5',
      name: 'Chicken Pasta Salad',
      price: 1500,
      image: require('../../assets/images/splash.png'),
      isFavorite: false,
    },
    {
      id: '6',
      name: 'Beef Salad',
      price: 1200,
      image: require('../../assets/images/splash.png'),
      isFavorite: false,
    },
  ];

  const specialOffers: SpecialOffer[] = [
    {
      id: '1',
      title: 'The Fastest in Delivery Food',
      discount: '50% OFF',
      description: 'On your first 3 orders',
      validUntil: '11:59 PM',
      backgroundColor: '#FFE8D6',
      icon: 'flash-on',
    },
    {
      id: '2',
      title: 'Free Delivery to Your Home',
      discount: 'FREE',
      description: 'Orders above ₦2000',
      validUntil: 'Today',
      backgroundColor: '#D4F4DD',
      icon: 'local-shipping',
    },
    {
      id: '3',
      title: 'Special Weekend Combo',
      discount: 'BUY 1 GET 1',
      description: 'Selected restaurants',
      validUntil: 'This Week',
      backgroundColor: '#E8D4F4',
      icon: 'redeem',
    },
  ];

  const topRatedFoods: TrendingFood[] = [
    {
      id: '1',
      name: 'Crispy Chicken Wings',
      restaurant: 'KFC',
      price: 2500,
      rating: 4.9,
      orders: 1250,
      image: require('../../assets/images/splash.png'),
      badge: '🔥 Hot',
    },
    {
      id: '2',
      name: 'Margherita Pizza',
      restaurant: 'Pizza Hut',
      price: 3200,
      rating: 4.8,
      orders: 980,
      image: require('../../assets/images/splash.png'),
      badge: '⭐ Top',
    },
    {
      id: '3',
      name: 'Beef Burger Deluxe',
      restaurant: "McDonald's",
      price: 2800,
      rating: 4.7,
      orders: 856,
      image: require('../../assets/images/splash.png'),
    },
  ];

  const newFoods: TrendingFood[] = [
    {
      id: '1',
      name: 'Dragon Roll Sushi',
      restaurant: 'Tokyo Sushi Bar',
      price: 3500,
      rating: 4.6,
      orders: 124,
      image: require('../../assets/images/splash.png'),
      badge: '🆕 New',
    },
    {
      id: '2',
      name: 'Truffle Pasta',
      restaurant: 'Italian Corner',
      price: 4200,
      rating: 4.5,
      orders: 89,
      image: require('../../assets/images/splash.png'),
      badge: '🆕 New',
    },
    {
      id: '3',
      name: 'Vegan Buddha Bowl',
      restaurant: 'Green Life',
      price: 2200,
      rating: 4.4,
      orders: 67,
      image: require('../../assets/images/splash.png'),
      badge: '🆕 New',
    },
  ];

  const renderCategory = ({ item }: { item: FoodCategory }) => (
    <TouchableOpacity
      style={[
        styles.categoryItem,
        selectedCategory === item.id && styles.categoryItemSelected,
      ]}
      onPress={() => setSelectedCategory(item.id)}
    >
      <MaterialCommunityIcons
        name={item.iconName}
        size={24}
        color={selectedCategory === item.id ? '#FFFFFF' : '#FF6B35'}
        style={styles.categoryIcon}
      />
      <Text style={[
        styles.categoryText,
        selectedCategory === item.id && styles.categoryTextSelected,
      ]}>
        {item.name}
      </Text>
    </TouchableOpacity>
  );

  const renderRestaurant = ({ item }: { item: Restaurant }) => (
    <TouchableOpacity 
      style={styles.restaurantCard}
      onPress={() => {
        if (navigation && navigation.navigate) {
          navigation.navigate('RestaurantDetails', { restaurant: item });
        }
      }}
    >
      <View style={styles.restaurantImageContainer}>
        <ImageBackground
          source={require('../../assets/images/splash.png')}
          style={styles.restaurantImage}
          imageStyle={styles.restaurantImageStyle}
        >
          {item.discount && (
            <View style={styles.restaurantDiscountBadge}>
              <Text style={styles.discountText}>{item.discount}</Text>
            </View>
          )}
          {item.isNew && (
            <View style={styles.newBadge}>
              <Text style={styles.newText}>NEW</Text>
            </View>
          )}
          <TouchableOpacity style={styles.favoriteButton}>
            <MaterialIcons name="favorite-border" size={18} color="#FF6B35" />
          </TouchableOpacity>
        </ImageBackground>
      </View>
      <View style={styles.restaurantInfo}>
        <Text style={styles.restaurantName}>{item.name}</Text>
        <View style={styles.restaurantMeta}>
          <View style={styles.ratingContainer}>
            <MaterialIcons name="star" size={14} color="#FFD700" />
            <Text style={styles.rating}>{item.rating}</Text>
          </View>
          <Text style={styles.reviews}>({item.reviews})</Text>
        </View>
        <Text style={styles.category}>$$ • {item.category}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent={true} />
      
      {/* Sidebar */}
      <Modal
        visible={isSidebarVisible}
        transparent={true}
        animationType="none"
        onRequestClose={toggleSidebar}
      >
        <TouchableOpacity 
          style={styles.sidebarOverlay} 
          activeOpacity={1} 
          onPress={toggleSidebar}
        >
          <Animated.View 
            style={[
              styles.sidebarContainer,
              { transform: [{ translateX: slideAnim }] }
            ]}
          >
            {/* Sidebar Header */}
            <View style={styles.sidebarHeader}>
              <View style={styles.profileSection}>
                <View style={styles.profileAvatar}>
                  <MaterialIcons name="person" size={40} color="#FF6B35" />
                </View>
                <Text style={styles.profileName}>John Doe</Text>
                <Text style={styles.profileEmail}>john@example.com</Text>
              </View>
              <TouchableOpacity style={styles.closeButton} onPress={toggleSidebar}>
                <MaterialIcons name="close" size={24} color="#FFFFFF" />
              </TouchableOpacity>
            </View>

            {/* Menu Items */}
            <ScrollView style={styles.sidebarMenu} showsVerticalScrollIndicator={false}>
                {/* Account Section */}
                <Text style={styles.menuSectionTitle}>{t('account').toUpperCase()}</Text>
                
                <TouchableOpacity 
                  style={styles.menuItem}
                  onPress={() => setExpandedMenu(expandedMenu === 'addresses' ? null : 'addresses')}>
                  <MaterialIcons name="location-on" size={24} color="#333" />
                  <Text style={styles.menuItemText}>{t('myAddresses')}</Text>
                  <MaterialIcons 
                    name={expandedMenu === 'addresses' ? "expand-less" : "chevron-right"} 
                    size={20} 
                    color="#999" 
                  />
                </TouchableOpacity>

                {/* Addresses Dropdown */}
                {expandedMenu === 'addresses' && (
                  <View style={styles.expandedContent}>
                    <View style={styles.addressCard}>
                      <View style={styles.addressHeader}>
                        <MaterialIcons name="home" size={20} color="#FF6B35" />
                        <Text style={styles.addressType}>Home</Text>
                        <View style={styles.defaultBadge}>
                          <Text style={styles.defaultText}>Default</Text>
                        </View>
                      </View>
                      <Text style={styles.addressText}>123 Main Street, Colombo 03</Text>
                      <Text style={styles.addressPhone}>+94 71 234 5678</Text>
                    </View>
                    
                    <View style={styles.addressCard}>
                      <View style={styles.addressHeader}>
                        <MaterialIcons name="work" size={20} color="#FF6B35" />
                        <Text style={styles.addressType}>Office</Text>
                      </View>
                      <Text style={styles.addressText}>456 Business Ave, Colombo 05</Text>
                      <Text style={styles.addressPhone}>+94 71 234 5678</Text>
                    </View>

                    <TouchableOpacity style={styles.addAddressButton}>
                      <MaterialIcons name="add" size={20} color="#FF6B35" />
                      <Text style={styles.addAddressText}>Add New Address</Text>
                    </TouchableOpacity>
                  </View>
                )}

                <TouchableOpacity 
                  style={styles.menuItem}
                  onPress={() => setExpandedMenu(expandedMenu === 'payment' ? null : 'payment')}>
                  <MaterialIcons name="credit-card" size={24} color="#333" />
                  <Text style={styles.menuItemText}>{t('paymentMethods')}</Text>
                  <MaterialIcons 
                    name={expandedMenu === 'payment' ? "expand-less" : "chevron-right"} 
                    size={20} 
                    color="#999" 
                  />
                </TouchableOpacity>

                {/* Payment Methods Dropdown */}
                {expandedMenu === 'payment' && (
                  <View style={styles.expandedContent}>
                    <TouchableOpacity style={styles.paymentCard}>
                      <View style={styles.paymentIcon}>
                        <MaterialIcons name="credit-card" size={20} color="#FF6B35" />
                      </View>
                      <View style={styles.paymentInfo}>
                        <Text style={styles.paymentName}>Visa •••• 4242</Text>
                        <Text style={styles.paymentExpiry}>Expires 12/25</Text>
                      </View>
                      <View style={styles.defaultBadge}>
                        <Text style={styles.defaultText}>Default</Text>
                      </View>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.paymentCard}>
                      <View style={styles.paymentIcon}>
                        <MaterialIcons name="account-balance-wallet" size={20} color="#FF6B35" />
                      </View>
                      <View style={styles.paymentInfo}>
                        <Text style={styles.paymentName}>Digital Wallet</Text>
                        <Text style={styles.paymentExpiry}>Balance: ₦5,000</Text>
                      </View>
                    </TouchableOpacity>

                    <TouchableOpacity 
                      style={styles.addAddressButton}
                      onPress={() => {
                        toggleSidebar();
                        navigation.navigate('PaymentMethods');
                      }}>
                      <MaterialIcons name="add" size={20} color="#FF6B35" />
                      <Text style={styles.addAddressText}>Manage Payment Methods</Text>
                    </TouchableOpacity>
                  </View>
                )}

                <TouchableOpacity 
                  style={styles.menuItem}
                  onPress={() => setExpandedMenu(expandedMenu === 'promo' ? null : 'promo')}>
                  <MaterialIcons name="local-offer" size={24} color="#333" />
                  <Text style={styles.menuItemText}>Promotions / Vouchers</Text>
                  <MaterialIcons 
                    name={expandedMenu === 'promo' ? "expand-less" : "chevron-right"} 
                    size={20} 
                    color="#999" 
                  />
                </TouchableOpacity>

                {/* Promotions Dropdown */}
                {expandedMenu === 'promo' && (
                  <View style={styles.expandedContent}>
                    <View style={styles.promoCard}>
                      <View style={styles.promoHeader}>
                        <MaterialIcons name="local-offer" size={18} color="#4CAF50" />
                        <Text style={styles.promoCode}>FIRST15</Text>
                      </View>
                      <Text style={styles.promoDiscount}>15% OFF</Text>
                      <Text style={styles.promoDesc}>First order discount</Text>
                    </View>

                    <View style={styles.promoCard}>
                      <View style={styles.promoHeader}>
                        <MaterialIcons name="local-offer" size={18} color="#FF6B35" />
                        <Text style={styles.promoCode}>WEEKEND20</Text>
                      </View>
                      <Text style={styles.promoDiscount}>20% OFF</Text>
                      <Text style={styles.promoDesc}>Valid until Sunday</Text>
                    </View>

                    <TouchableOpacity 
                      style={styles.addAddressButton}
                      onPress={() => {
                        toggleSidebar();
                        navigation.navigate('PromoCodes');
                      }}>
                      <MaterialIcons name="add" size={20} color="#FF6B35" />
                      <Text style={styles.addAddressText}>View All Promo Codes</Text>
                    </TouchableOpacity>
                  </View>
                )}

                <TouchableOpacity 
                  style={styles.menuItem}
                  onPress={() => {
                    toggleSidebar();
                    navigation.navigate('OrderTracking');
                  }}>
                  <MaterialIcons name="local-shipping" size={24} color="#333" />
                  <Text style={styles.menuItemText}>Order Tracking</Text>
                  <MaterialIcons name="chevron-right" size={20} color="#999" />
                </TouchableOpacity>

                {/* Promotions Dropdown */}
                {expandedMenu === 'promo' && (
                  <View style={styles.expandedContent}>
                    <View style={styles.promoCard}>
                      <View style={styles.promoHeader}>
                        <MaterialIcons name="local-offer" size={18} color="#4CAF50" />
                        <Text style={styles.promoCode}>FIRST15</Text>
                      </View>
                      <Text style={styles.promoDiscount}>15% OFF</Text>
                      <Text style={styles.promoDesc}>First order discount</Text>
                    </View>

                    <View style={styles.promoCard}>
                      <View style={styles.promoHeader}>
                        <MaterialIcons name="local-offer" size={18} color="#FF6B35" />
                        <Text style={styles.promoCode}>WEEKEND20</Text>
                      </View>
                      <Text style={styles.promoDiscount}>20% OFF</Text>
                      <Text style={styles.promoDesc}>Valid until Sunday</Text>
                    </View>

                    <TouchableOpacity 
                      style={styles.addAddressButton}
                      onPress={() => {
                        toggleSidebar();
                        navigation.navigate('PromoCodes');
                      }}>
                      <MaterialIcons name="add" size={20} color="#FF6B35" />
                      <Text style={styles.addAddressText}>View All Promo Codes</Text>
                    </TouchableOpacity>
                  </View>
                )}

                <View style={styles.menuDivider} />

                {/* App Section */}
                <Text style={styles.menuSectionTitle}>{t('app').toUpperCase()}</Text>

                <TouchableOpacity 
                  style={styles.menuItem}
                  onPress={() => setExpandedMenu(expandedMenu === 'help' ? null : 'help')}>
                  <MaterialIcons name="help-outline" size={24} color="#333" />
                  <Text style={styles.menuItemText}>{t('helpSupport')}</Text>
                  <MaterialIcons 
                    name={expandedMenu === 'help' ? "expand-less" : "chevron-right"} 
                    size={20} 
                    color="#999" 
                  />
                </TouchableOpacity>

                {/* Help & Support Dropdown */}
                {expandedMenu === 'help' && (
                  <View style={styles.expandedContent}>
                    <TouchableOpacity 
                      style={styles.helpCard}
                      onPress={() => {
                        toggleSidebar();
                        navigation.navigate('LiveChat');
                      }}>
                      <MaterialIcons name="headset-mic" size={20} color="#FF6B35" />
                      <Text style={styles.helpText}>Live Chat Support</Text>
                      <MaterialIcons name="chevron-right" size={18} color="#999" />
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.helpCard}>
                      <MaterialIcons name="phone" size={20} color="#FF6B35" />
                      <Text style={styles.helpText}>Call: +94 11 234 5678</Text>
                      <MaterialIcons name="chevron-right" size={18} color="#999" />
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.helpCard}>
                      <MaterialIcons name="email" size={20} color="#FF6B35" />
                      <Text style={styles.helpText}>Email Support</Text>
                      <MaterialIcons name="chevron-right" size={18} color="#999" />
                    </TouchableOpacity>

                    <TouchableOpacity 
                      style={styles.addAddressButton}
                      onPress={() => {
                        toggleSidebar();
                        navigation.navigate('HelpSupport');
                      }}>
                      <MaterialIcons name="help" size={20} color="#FF6B35" />
                      <Text style={styles.addAddressText}>View FAQ & More</Text>
                    </TouchableOpacity>
                  </View>
                )}

                <TouchableOpacity 
                  style={styles.menuItem}
                  onPress={() => setExpandedMenu(expandedMenu === 'settings' ? null : 'settings')}>
                  <MaterialIcons name="settings" size={24} color="#333" />
                  <Text style={styles.menuItemText}>Settings</Text>
                  <MaterialIcons 
                    name={expandedMenu === 'settings' ? "expand-less" : "chevron-right"} 
                    size={20} 
                    color="#999" 
                  />
                </TouchableOpacity>

                {/* Settings Dropdown */}
                {expandedMenu === 'settings' && (
                  <View style={styles.expandedContent}>
                    <TouchableOpacity style={styles.settingRow}>
                      <MaterialIcons name="notifications" size={20} color="#FF6B35" />
                      <Text style={styles.settingText}>Notifications</Text>
                      <View style={styles.settingToggle}>
                        <Text style={styles.settingStatus}>ON</Text>
                      </View>
                    </TouchableOpacity>

                    {/* Language Selector */}
                    <View style={styles.languageSection}>
                      <View style={styles.languageHeader}>
                        <MaterialIcons name="language" size={20} color="#FF6B35" />
                        <Text style={styles.settingText}>{t('language')}</Text>
                      </View>
                      
                      <View style={styles.languageOptions}>
                        <TouchableOpacity 
                          style={styles.languageOption}
                          onPress={() => setLanguage('en')}>
                          <Text style={styles.languageText}>🇬🇧 English</Text>
                          <View style={language === 'en' ? styles.radioSelected : styles.radioUnselected}>
                            {language === 'en' && <View style={styles.radioDot} />}
                          </View>
                        </TouchableOpacity>
                        
                        <TouchableOpacity 
                          style={styles.languageOption}
                          onPress={() => setLanguage('si')}>
                          <Text style={styles.languageText}>🇱🇰 සිංහල</Text>
                          <View style={language === 'si' ? styles.radioSelected : styles.radioUnselected}>
                            {language === 'si' && <View style={styles.radioDot} />}
                          </View>
                        </TouchableOpacity>
                      </View>
                    </View>

                    <TouchableOpacity 
                      style={styles.settingRow}
                      onPress={toggleTheme}>
                      <MaterialIcons name="dark-mode" size={20} color="#FF6B35" />
                      <Text style={styles.settingText}>{t('darkMode')}</Text>
                      <View style={styles.settingToggle}>
                        <Text style={styles.settingStatus}>{isDarkMode ? 'ON' : 'OFF'}</Text>
                      </View>
                    </TouchableOpacity>

                    <TouchableOpacity 
                      style={styles.addAddressButton}
                      onPress={() => {
                        toggleSidebar();
                        navigation.navigate('Settings');
                      }}>
                      <MaterialIcons name="settings" size={20} color="#FF6B35" />
                      <Text style={styles.addAddressText}>More Settings</Text>
                    </TouchableOpacity>
                  </View>
                )}

                <View style={styles.menuDivider} />

                {/* Legal & Logout Section */}
                <Text style={styles.menuSectionTitle}>{t('legal').toUpperCase()}</Text>

                <TouchableOpacity 
                  style={styles.menuItem}
                  onPress={() => setExpandedMenu(expandedMenu === 'about' ? null : 'about')}>
                  <MaterialIcons name="info-outline" size={24} color="#333" />
                  <Text style={styles.menuItemText}>{t('aboutUs')}</Text>
                  <MaterialIcons 
                    name={expandedMenu === 'about' ? "expand-less" : "chevron-right"} 
                    size={20} 
                    color="#999" 
                  />
                </TouchableOpacity>

                {/* About Us Dropdown */}
                {expandedMenu === 'about' && (
                  <View style={styles.expandedContent}>
                    <View style={styles.infoCard}>
                      <Text style={styles.infoTitle}>🍔 Food Delivery App</Text>
                      <Text style={styles.infoText}>
                        We deliver happiness to your doorstep! Order from the best restaurants in your area and enjoy fresh, hot meals delivered quickly.
                      </Text>
                      <View style={styles.infoRow}>
                        <MaterialIcons name="email" size={16} color="#FF6B35" />
                        <Text style={styles.infoDetail}>support@fooddelivery.com</Text>
                      </View>
                      <View style={styles.infoRow}>
                        <MaterialIcons name="phone" size={16} color="#FF6B35" />
                        <Text style={styles.infoDetail}>+94 11 234 5678</Text>
                      </View>
                      <View style={styles.infoRow}>
                        <MaterialIcons name="location-on" size={16} color="#FF6B35" />
                        <Text style={styles.infoDetail}>Colombo, Sri Lanka</Text>
                      </View>
                    </View>
                  </View>
                )}

                <TouchableOpacity 
                  style={styles.menuItem}
                  onPress={() => setExpandedMenu(expandedMenu === 'terms' ? null : 'terms')}>
                  <MaterialIcons name="description" size={24} color="#333" />
                  <Text style={styles.menuItemText}>{t('termsConditions')}</Text>
                  <MaterialIcons 
                    name={expandedMenu === 'terms' ? "expand-less" : "chevron-right"} 
                    size={20} 
                    color="#999" 
                  />
                </TouchableOpacity>

                {/* Terms & Conditions Dropdown */}
                {expandedMenu === 'terms' && (
                  <View style={styles.expandedContent}>
                    <View style={styles.infoCard}>
                      <Text style={styles.infoTitle}>📋 Terms & Conditions</Text>
                      <Text style={styles.infoSubtitle}>User Agreement</Text>
                      <Text style={styles.infoText}>
                        • By using this app, you agree to our terms{'\n'}
                        • All orders are subject to availability{'\n'}
                        • Delivery times are estimates{'\n'}
                        • Payment is required at checkout
                      </Text>
                      <Text style={styles.infoSubtitle}>Privacy Policy</Text>
                      <Text style={styles.infoText}>
                        • We protect your personal information{'\n'}
                        • Data is used only for order processing{'\n'}
                        • We never share your data with third parties
                      </Text>
                    </View>
                  </View>
                )}

                <View style={styles.menuDivider} />

                <TouchableOpacity style={[styles.menuItem, styles.logoutItem]}>
                  <MaterialIcons name="logout" size={24} color="#FF3B30" />
                  <Text style={[styles.menuItemText, styles.logoutText]}>{t('logout')}</Text>
                </TouchableOpacity>
              </ScrollView>

              {/* Sidebar Footer */}
              <View style={styles.sidebarFooter}>
                <Text style={styles.footerText}>{t('version')} 1.0.0</Text>
              </View>
          </Animated.View>
        </TouchableOpacity>
      </Modal>

      {/* Top Bar moved into banner */}

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Modern Hero Banner */}
        <View style={styles.discountBanner}>
          <ImageBackground
            source={require('../../assets/images/splash.png')}
            style={styles.bannerBackground}
            imageStyle={styles.bannerImageStyle}
          >
            {/* Gradient Overlay */}
            <View style={styles.gradientOverlay} />
            
            {/* Decorative Circles */}
            <View style={styles.decorativeCircle1} />
            <View style={styles.decorativeCircle2} />
            
            <View style={styles.bannerOverlay}>
              <View style={styles.heroTopRow}>
                <TouchableOpacity style={styles.menuButton} onPress={toggleSidebar}>
                  <MaterialIcons name="menu" size={24} color="#ffffffff" />
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.notificationButton}
                  onPress={() => {
                    if (navigation && navigation.navigate) {
                      navigation.navigate('Notifications');
                    }
                  }}>
                  <View style={styles.notificationDot} />
                  <MaterialIcons name="notifications" size={24} color="#ffffffff" />
                </TouchableOpacity>
              </View>

              {/* Modern Discount Card */}
              <View style={styles.discountCard}>
                <View style={styles.discountBadge}>
                  <MaterialIcons name="local-offer" size={16} color="#FFD700" />
                  <Text style={styles.badgeText}>LIMITED OFFER</Text>
                </View>
                
                <View style={styles.discountContent}>
                  <Text style={styles.discountPercentage}>15%</Text>
                  <View style={styles.discountTextContainer}>
                    <Text style={styles.discountTitle}>EXTRA DISCOUNT</Text>
                    <Text style={styles.discountSubtitle}>
                      🎉 Get your first order delivery free!
                    </Text>
                  </View>
                </View>
                
                {/* Glowing Effect */}
                <View style={styles.glowEffect} />
              </View>

              {/* Search Bar - No margin from discount card */}
              <View style={styles.heroSearchRow}>
                <View style={styles.searchBar}>
                  <View style={styles.searchLeading}>
                    <MaterialIcons name="search" size={20} color="#FF6B35" />
                  </View>
                  <TextInput
                    style={styles.searchInput}
                    placeholder={t('searchPlaceholder')}
                    placeholderTextColor="#999"
                    value={searchText}
                    onChangeText={setSearchText}
                  />
                </View>
                <TouchableOpacity 
                  style={styles.filterButton}
                  onPress={() => navigation.navigate('AdvancedSearch')}>
                  <MaterialIcons name="tune" size={24} color="#FFFFFF" />
                </TouchableOpacity>
              </View>
            </View>
          </ImageBackground>
        </View>

        {/* Search Bar moved into banner */}

        {/* Food Categories */}
        <View style={styles.categoriesSection}>
          <FlatList
            data={foodCategories}
            renderItem={renderCategory}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesList}
          />
        </View>

        {/* Special Offers/Deals Section */}
        <View style={styles.specialOffersSection}>
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>Special Offers 🎁</Text>
              <Text style={styles.sectionSubtitle}>Limited time deals</Text>
            </View>
            <TouchableOpacity
              onPress={() => {
                if (navigation && navigation.navigate) {
                  navigation.navigate('Offers');
                }
              }}>
              <Text style={styles.seeAllText}>View All</Text>
            </TouchableOpacity>
          </View>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.offersList}
          >
            {specialOffers.map((offer) => (
              <TouchableOpacity key={offer.id} style={styles.offerCard}>
                <View style={[styles.offerCardInner, { backgroundColor: offer.backgroundColor }]}>
                  {/* Left Content */}
                  <View style={styles.offerLeftContent}>
                    <Text style={styles.offerCardTitle}>{offer.title}</Text>
                    <TouchableOpacity style={styles.orderNowButton}>
                      <Text style={styles.orderNowText}>Order Now</Text>
                    </TouchableOpacity>
                  </View>
                  
                  {/* Right Illustration */}
                  <View style={styles.offerRightContent}>
                    <View style={styles.illustrationContainer}>
                      <MaterialIcons name={offer.icon} size={60} color="#FF6B35" />
                    </View>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Popular Restaurants */}
        <View style={styles.restaurantsSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Popular Restaurants</Text>
            <TouchableOpacity
              onPress={() => {
                if (navigation && navigation.navigate) {
                  navigation.navigate('Restaurants');
                }
              }}>
              <Text style={styles.seeAllText}>View All</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={restaurants}
            renderItem={renderRestaurant}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.restaurantsList}
          />
        </View>

       

        {/* New on Platform */}
        <View style={styles.newSection}>
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>New on Platform 🆕</Text>
              <Text style={styles.sectionSubtitle}>Fresh additions to try</Text>
            </View>
            <TouchableOpacity
              onPress={() => {
                if (navigation && navigation.navigate) {
                  navigation.navigate('AdvancedSearch');
                }
              }}>
              <Text style={styles.seeAllText}>Explore</Text>
            </TouchableOpacity>
          </View>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.newList}
          >
            {newFoods.map((food) => (
              <TouchableOpacity 
                key={food.id} 
                style={styles.newCard}
                onPress={() => {
                  if (navigation && navigation.navigate) {
                    navigation.navigate('ProductDetails', { 
                      product: {
                        id: food.id,
                        name: food.name,
                        price: food.price,
                        image: food.image,
                        rating: food.rating,
                        restaurant: food.restaurant,
                        orders: food.orders,
                        deliveryTime: '20-30 min',
                        badge: food.badge
                      }
                    });
                  }
                }}>
                <ImageBackground
                  source={food.image}
                  style={styles.newImage}
                  imageStyle={styles.newImageStyle}
                >
                  {food.badge && (
                    <View style={styles.newBadgeContainer}>
                      <Text style={styles.newBadgeText}>{food.badge}</Text>
                    </View>
                  )}
                  <TouchableOpacity style={styles.newFavoriteButton}>
                    <MaterialIcons name="favorite-border" size={18} color="#FF6B35" />
                  </TouchableOpacity>
                </ImageBackground>
                <View style={styles.newInfo}>
                  <Text style={styles.newName}>{food.name}</Text>
                  <View style={styles.newMeta}>
                    <MaterialIcons name="store" size={12} color="#999" />
                    <Text style={styles.newRestaurant}>{food.restaurant}</Text>
                  </View>
                  <View style={styles.newFooter}>
                    <Text style={styles.newPrice}>₦{food.price.toLocaleString()}</Text>
                    <View style={styles.newRating}>
                      <MaterialIcons name="star" size={12} color="#FFD700" />
                      <Text style={styles.newRatingText}>{food.rating}</Text>
                    </View>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Most Popular Food Products */}
        <View style={styles.popularFoodSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Most Popular</Text>
            <TouchableOpacity
              onPress={() => {
                if (navigation && navigation.navigate) {
                  navigation.navigate('AdvancedSearch');
                }
              }}>
              <Text style={styles.seeAllText}>See all →</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.popularFoodGrid}>
            {foodProducts.map((product) => (
              <TouchableOpacity 
                key={product.id} 
                style={styles.productCard}
                onPress={() => {
                  if (navigation && navigation.navigate) {
                    navigation.navigate('ProductDetails', { 
                      product: {
                        id: product.id,
                        name: product.name,
                        price: product.price,
                        image: product.image,
                        rating: 4.5,
                        restaurant: 'Popular Restaurant',
                        orders: 150,
                        deliveryTime: '20-25 min',
                        isFavorite: product.isFavorite
                      }
                    });
                  }
                }}>
                <ImageBackground
                  source={product.image}
                  style={styles.productImage}
                  imageStyle={styles.productImageStyle}
                >
                  <TouchableOpacity style={styles.productFavoriteButton}>
                    <MaterialIcons 
                      name={product.isFavorite ? "favorite" : "favorite-border"} 
                      size={20} 
                      color="#FF6B35" 
                    />
                  </TouchableOpacity>
                </ImageBackground>
                <View style={styles.productInfo}>
                  <Text style={styles.productName}>{product.name}</Text>
                  <Text style={styles.productPrice}>₦{product.price.toLocaleString()}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

         {/* Top Rated This Week */}
        <View style={styles.trendingSection}>
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>Top Rated This Week 🏆</Text>
              <Text style={styles.sectionSubtitle}>Most loved by customers</Text>
            </View>
            <TouchableOpacity
              onPress={() => {
                if (navigation && navigation.navigate) {
                  navigation.navigate('AdvancedSearch');
                }
              }}>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.trendingList}
          >
            {topRatedFoods.map((food) => (
              <TouchableOpacity 
                key={food.id} 
                style={styles.trendingCard}
                onPress={() => {
                  if (navigation && navigation.navigate) {
                    navigation.navigate('ProductDetails', { 
                      product: {
                        id: food.id,
                        name: food.name,
                        price: food.price,
                        image: food.image,
                        rating: food.rating,
                        restaurant: food.restaurant,
                        orders: food.orders,
                        deliveryTime: '15-25 min',
                        badge: food.badge
                      }
                    });
                  }
                }}>
                <ImageBackground
                  source={food.image}
                  style={styles.trendingImage}
                  imageStyle={styles.trendingImageStyle}
                >
                  {food.badge && (
                    <View style={styles.trendingBadge}>
                      <Text style={styles.trendingBadgeText}>{food.badge}</Text>
                    </View>
                  )}
                  <View style={styles.trendingOverlay}>
                    <View style={styles.trendingRating}>
                      <MaterialIcons name="star" size={14} color="#FFD700" />
                      <Text style={styles.trendingRatingText}>{food.rating}</Text>
                    </View>
                  </View>
                </ImageBackground>
                <View style={styles.trendingInfo}>
                  <Text style={styles.trendingName}>{food.name}</Text>
                  <Text style={styles.trendingRestaurant}>{food.restaurant}</Text>
                  <View style={styles.trendingFooter}>
                    <Text style={styles.trendingPrice}>₦{food.price.toLocaleString()}</Text>
                    <View style={styles.trendingOrders}>
                      <MaterialIcons name="local-fire-department" size={14} color="#FF6B35" />
                      <Text style={styles.trendingOrdersText}>{food.orders}+</Text>
                    </View>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </ScrollView>

      {/* Modern Bottom Navigation Bar */}
      <View style={styles.bottomNavContainer}>
        <View style={styles.bottomNavigation}>
          <TouchableOpacity style={styles.navItem}>
            <View style={styles.navIconWrapper}>
              <MaterialIcons name="home" size={26} color="#FF6B35" />
            </View>
            <Text style={[styles.navLabel, styles.navLabelActive]}>{t('home')}</Text>
            <View style={styles.activeIndicator} />
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.navItem}
            activeOpacity={0.7}
            onPress={handleNavigateToWishlist}>
            <View style={styles.navIconWrapper}>
              <MaterialIcons name="favorite-border" size={24} color="#9E9E9E" />
            </View>
            <Text style={styles.navLabel}>{t('wishlist')}</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.navItemCenter}
            activeOpacity={0.7}
            onPress={() => {
              try {
                console.log('Cart button clicked');
                navigation.navigate('Cart');
              } catch (error) {
                console.error('Cart navigation error:', error);
              }
            }}>
            <View style={styles.centerButton}>
              <View style={styles.centerButtonGlow} />
              <View style={styles.centerButtonInner}>
                <MaterialIcons name="shopping-cart" size={28} color="#FFFFFF" />
                <View style={styles.cartBadge}>
                  <Text style={styles.cartBadgeText}>3</Text>
                </View>
              </View>
            </View>
            <Text style={styles.navLabelCenter}>{t('cart')}</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.navItem}
            activeOpacity={0.7}
            onPress={() => {
              try {
                console.log('Orders button clicked');
                navigation.navigate('Orders');
              } catch (error) {
                console.error('Orders navigation error:', error);
              }
            }}>
            <View style={styles.navIconWrapper}>
              <MaterialIcons name="receipt-long" size={24} color="#9E9E9E" />
            </View>
            <Text style={styles.navLabel}>{t('orders')}</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.navItem}
            activeOpacity={0.7}
            onPress={() => {
              try {
                console.log('Profile button clicked');
                navigation.navigate('Profile');
              } catch (error) {
                console.error('Profile navigation error:', error);
              }
            }}>
            <View style={styles.navIconWrapper}>
              <MaterialIcons name="person-outline" size={24} color="#9E9E9E" />
            </View>
            <Text style={styles.navLabel}>{t('profile')}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

// Function to generate styles based on theme colors
const getStyles = (colors: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  // Top Bar
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: 'transparent',
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  menuButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
    borderWidth: 1,
    borderColor: '#eeeeee5b',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 4,
  },
  menuIcon: {
    fontSize: 18,
    color: '#ffffffff',
  },
  locationContainer: {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: 15,
  },
  locationLabel: {
    fontSize: 12,
    color: '#FFE6CF',
    marginBottom: 2,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
    marginLeft: 4,
  },
  locationDot: {
    fontSize: 14,
    color: '#FF6B35',
  },
  notificationButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
    borderWidth: 1,
    borderColor: '#eeeeee5b',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 4,
  },
  notificationIcon: {
    fontSize: 18,
  },
  scrollView: {
    flex: 1,
  },
  // Discount Banner - Full Width
  discountBanner: {
    marginHorizontal: 0,
    marginTop: 0,
    marginBottom: 16,
    borderRadius: 0,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    overflow: 'hidden',
    height: 340,
  },
  bannerBackground: {
    flex: 1,
    justifyContent: 'center',
    width: '100%',
  },
  bannerImageStyle: {
    borderRadius: 0,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  // Gradient Overlay
  gradientOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  // Decorative Elements
  decorativeCircle1: {
    position: 'absolute',
    top: -50,
    right: -50,
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: 'rgba(255, 107, 53, 0.15)',
  },
  decorativeCircle2: {
    position: 'absolute',
    bottom: -30,
    left: -30,
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255, 215, 0, 0.1)',
  },
  bannerOverlay: {
    flex: 1,
    backgroundColor: 'transparent',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 40,
    justifyContent: 'flex-start',
    alignItems: 'stretch',
  },
  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 0,
    width: '100%',
    marginBottom: 20,
  },
  notificationDot: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FF6B35',
    zIndex: 1,
  },
  // Modern Discount Card
  discountCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  discountBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  badgeText: {
    color: '#FFD700',
    fontSize: 10,
    fontWeight: 'bold',
    marginLeft: 4,
    letterSpacing: 1,
  },
  discountContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  discountTextContainer: {
    flex: 1,
    marginLeft: 16,
  },
  discountPercentage: {
    fontSize: 48,
    fontWeight: '900',
    color: '#FFFFFF',
    textShadowColor: 'rgba(255, 107, 53, 0.5)',
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 10,
  },
  discountTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
    letterSpacing: 1,
  },
  discountSubtitle: {
    fontSize: 13,
    color: '#FFE6CF',
    lineHeight: 18,
  },
  glowEffect: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 16,
    backgroundColor: 'transparent',
    shadowColor: '#FF6B35',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
  },
  // Search Bar
  heroSearchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    gap: 10,
    marginBottom: 20,
  },
  searchContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginTop: -26,
    marginBottom: 20,
  },
  searchBar: {
    flex: 1,
    flexGrow: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginRight: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 5,
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 10,
  },
  searchLeading: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#333',
    paddingVertical: 0,
  },
  filterButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#FF6B35',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: -12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 5,
  },
  filterIcon: {
    fontSize: 18,
  },
  // Categories
  categoriesSection: {
    marginBottom: 25,
  },
  categoriesList: {
    paddingHorizontal: 20,
  },
  categoryItem: {
    alignItems: 'center',
    marginRight: 20,
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 20,
    backgroundColor: '#F8F8F8',
    minWidth: 80,
  },
  categoryItemSelected: {
    backgroundColor: '#FF6B35',
  },
  categoryIcon: {
    marginBottom: 5,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#333',
  },
  categoryTextSelected: {
    color: '#FFFFFF',
  },
  // Special Offers Section
  specialOffersSection: {
    marginBottom: 25,
  },
  offersList: {
    paddingHorizontal: 20,
  },
  offerCard: {
    width: 320,
    height: 140,
    marginRight: 16,
    borderRadius: 20,
    overflow: 'hidden',
  },
  offerCardInner: {
    flex: 1,
    flexDirection: 'row',
    padding: 20,
    borderRadius: 20,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  offerLeftContent: {
    flex: 1,
    paddingRight: 16,
    justifyContent: 'center',
  },
  offerCardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2D2D2D',
    marginBottom: 16,
    lineHeight: 24,
  },
  orderNowButton: {
    backgroundColor: '#FF6B35',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
    alignSelf: 'flex-start',
    elevation: 3,
    shadowColor: '#FF6B35',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  orderNowText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  offerRightContent: {
    width: 100,
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  illustrationContainer: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: 'rgba(255, 255, 255, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  // Top Rated/Trending Section
  trendingSection: {
    marginBottom: 25,
  },
  trendingList: {
    paddingHorizontal: 20,
  },
  trendingCard: {
    width: 180,
    marginRight: 16,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  trendingImage: {
    width: '100%',
    height: 140,
    justifyContent: 'space-between',
    padding: 10,
  },
  trendingImageStyle: {
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  trendingBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  trendingBadgeText: {
    fontSize: 11,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  trendingOverlay: {
    alignItems: 'flex-end',
  },
  trendingRating: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  trendingRatingText: {
    fontSize: 12,
    color: '#FFFFFF',
    marginLeft: 4,
    fontWeight: 'bold',
  },
  trendingInfo: {
    padding: 12,
  },
  trendingName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#333',
    marginBottom: 4,
  },
  trendingRestaurant: {
    fontSize: 12,
    color: '#999',
    marginBottom: 8,
  },
  trendingFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  trendingPrice: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FF6B35',
  },
  trendingOrders: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  trendingOrdersText: {
    fontSize: 11,
    color: '#FF6B35',
    marginLeft: 2,
    fontWeight: '600',
  },
  // New on Platform Section
  newSection: {
    marginBottom: 25,
  },
  newList: {
    paddingHorizontal: 20,
  },
  newCard: {
    width: 160,
    marginRight: 14,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 5,
  },
  newImage: {
    width: '100%',
    height: 120,
    justifyContent: 'space-between',
  },
  newImageStyle: {
    borderTopLeftRadius: 14,
    borderTopRightRadius: 14,
  },
  newBadgeContainer: {
    alignSelf: 'flex-start',
    backgroundColor: '#4CAF50',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    margin: 8,
  },
  newBadgeText: {
    fontSize: 10,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  newFavoriteButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  newInfo: {
    padding: 10,
  },
  newName: {
    fontSize: 13,
    fontWeight: '700',
    color: '#333',
    marginBottom: 4,
  },
  newMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  newRestaurant: {
    fontSize: 11,
    color: '#999',
    marginLeft: 4,
  },
  newFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  newPrice: {
    fontSize: 14,
    fontWeight: '800',
    color: '#FF6B35',
  },
  newRating: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  newRatingText: {
    fontSize: 11,
    color: '#333',
    marginLeft: 2,
    fontWeight: '600',
  },
  // Restaurants
  restaurantsSection: {
    marginBottom: 25,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  sectionSubtitle: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
  seeAllText: {
    fontSize: 18,
    color: '#FF6B35',
    fontWeight: 'bold',
  },
  restaurantsList: {
    paddingHorizontal: 20,
  },
  restaurantCard: {
    width: 200,
    marginRight: 15,
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  restaurantImageContainer: {
    position: 'relative',
  },
  restaurantImage: {
    width: '100%',
    height: 120,
    justifyContent: 'space-between',
    padding: 10,
  },
  restaurantImageStyle: {
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
  },
  restaurantDiscountBadge: {
    backgroundColor: '#FF6B35',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  discountText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  newBadge: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  newText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  favoriteButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  favoriteIcon: {
    fontSize: 16,
    color: '#FF6B35',
  },
  restaurantInfo: {
    padding: 12,
  },
  restaurantName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  restaurantMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 8,
  },
  rating: {
    fontSize: 12,
    color: '#333',
    marginLeft: 4,
  },
  starIcon: {
    fontSize: 12,
    marginRight: 4,
  },
  reviews: {
    fontSize: 12,
    color: '#666',
  },
  category: {
    fontSize: 12,
    color: '#666',
  },
  // Popular Food
  popularFoodSection: {
    paddingHorizontal: 16,
    marginBottom: 100,
  },
  popularFoodGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  productCard: {
    width: '48%',
    marginBottom: 16,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#fff',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  productImage: {
    width: '100%',
    height: 160,
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
    padding: 10,
  },
  productImageStyle: {
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  productFavoriteButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
  },
  productInfo: {
    padding: 12,
    backgroundColor: '#fff',
  },
  productName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#2D2D2D',
    marginBottom: 6,
  },
  productPrice: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FF6B35',
  },
  // Modern Bottom Navigation
  bottomNavContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'transparent',
  },
  bottomNavigation: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 8,
    paddingTop: 8,
    paddingBottom: 20,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 20,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
    position: 'relative',
  },
  navItemCenter: {
    flex: 1,
    alignItems: 'center',
    marginTop: -35,
  },
  navIconWrapper: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    marginBottom: 4,
  },
  activeIndicator: {
    width: 24,
    height: 3,
    backgroundColor: '#FF6B35',
    borderRadius: 2,
    position: 'absolute',
    bottom: 0,
  },
  navIconContainer: {
    marginBottom: 2,
  },
  navIcon: {
    fontSize: 20,
    color: '#999',
    marginBottom: 2,
  },
  navIconActive: {
    fontSize: 20,
    color: '#FF6B35',
    marginBottom: 2,
  },
  navLabel: {
    fontSize: 11,
    color: '#9E9E9E',
    fontWeight: '500',
    marginTop: 2,
  },
  navLabelActive: {
    color: '#FF6B35',
    fontWeight: '700',
  },
  navLabelCenter: {
    fontSize: 11,
    color: '#9E9E9E',
    fontWeight: '600',
    marginTop: 6,
  },
  centerButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#FF6B35',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#FF6B35',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
    position: 'relative',
  },
  centerButtonGlow: {
    position: 'absolute',
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#FF6B35',
    opacity: 0.2,
  },
  centerButtonInner: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#FF6B35',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: '#FFFFFF',
  },
  cartBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#FF3B30',
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  cartBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  cartButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#FF6B35',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
  },
  cartIcon: {
    fontSize: 20,
    color: '#FFFFFF',
  },
  // Sidebar Styles
  sidebarOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-start',
  },
  sidebarContainer: {
    width: width * 0.75,
    height: '100%',
    backgroundColor: colors.cardBackground,
    shadowColor: colors.shadow,
    shadowOffset: { width: 2, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 10,
  },
  sidebarHeader: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
    backgroundColor: colors.primary,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  profileSection: {
    alignItems: 'center',
  },
  profileAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  profileName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.white,
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  closeButton: {
    position: 'absolute',
    top: 50,
    right: 20,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sidebarMenu: {
    flex: 1,
    paddingTop: 20,
  },
  menuSectionTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.textTertiary,
    paddingHorizontal: 20,
    paddingVertical: 12,
    letterSpacing: 1,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  menuItemText: {
    flex: 1,
    fontSize: 16,
    color: colors.textPrimary,
    marginLeft: 16,
    fontWeight: '500',
  },
  menuDivider: {
    height: 8,
    backgroundColor: colors.backgroundSecondary,
    marginVertical: 8,
  },
  logoutItem: {
    borderBottomWidth: 0,
    marginTop: 8,
  },
  logoutText: {
    color: '#FF3B30',
  },
  sidebarFooter: {
    padding: 20,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  footerText: {
    fontSize: 12,
    color: '#999',
  },
  // Expandable Menu Styles
  expandedContent: {
    backgroundColor: '#F8F8F8',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E8E8E8',
  },
  addressCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },
  addressHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  addressType: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
    marginLeft: 8,
    flex: 1,
  },
  defaultBadge: {
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
  },
  defaultText: {
    fontSize: 11,
    color: '#2D7A5F',
    fontWeight: '600',
  },
  addressText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  addressPhone: {
    fontSize: 13,
    color: '#999',
  },
  addAddressButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF5F2',
    borderRadius: 12,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#FF6B35',
    borderStyle: 'dashed',
  },
  addAddressText: {
    fontSize: 14,
    color: '#FF6B35',
    fontWeight: '600',
    marginLeft: 8,
  },
  // Info Dropdown Styles
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    marginBottom: 12,
  },
  infoSubtitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FF6B35',
    marginTop: 12,
    marginBottom: 8,
  },
  infoText: {
    fontSize: 13,
    color: '#666',
    lineHeight: 20,
    marginBottom: 8,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  infoDetail: {
    fontSize: 13,
    color: '#666',
    marginLeft: 8,
  },
  // Payment Methods Dropdown Styles
  paymentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },
  paymentIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFF5F2',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  paymentInfo: {
    flex: 1,
  },
  paymentName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  paymentExpiry: {
    fontSize: 13,
    color: '#999',
  },
  // Promo Dropdown Styles
  promoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },
  promoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  promoCode: {
    fontSize: 14,
    fontWeight: '700',
    color: '#333',
    marginLeft: 8,
    letterSpacing: 1,
  },
  promoDiscount: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FF6B35',
    marginBottom: 4,
  },
  promoDesc: {
    fontSize: 12,
    color: '#666',
  },
  // Help & Support Dropdown Styles
  helpCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },
  helpText: {
    flex: 1,
    fontSize: 14,
    color: '#333',
    marginLeft: 12,
    fontWeight: '500',
  },
  // Settings Dropdown Styles
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },
  settingText: {
    flex: 1,
    fontSize: 14,
    color: '#333',
    marginLeft: 12,
    fontWeight: '500',
  },
  settingValue: {
    fontSize: 13,
    color: '#999',
    marginRight: 4,
  },
  settingToggle: {
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  settingStatus: {
    fontSize: 11,
    color: '#2D7A5F',
    fontWeight: '700',
  },
  // Language Selector Styles
  languageSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },
  languageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  languageOptions: {
    marginLeft: 32,
  },
  languageOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginBottom: 8,
    backgroundColor: '#F8F8F8',
  },
  languageText: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  radioSelected: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#FF6B35',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#FF6B35',
  },
  radioUnselected: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#CCC',
  },
});

export default HomeScreen;
