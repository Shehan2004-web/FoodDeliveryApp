import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ImageBackground,
  SafeAreaView,
  StatusBar,
  Dimensions,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const { width } = Dimensions.get('window');

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  rating: number;
  orders: number;
  image: any;
  category: string;
}

const RestaurantDetailsScreen = ({ navigation, route }: any) => {
  const [selectedTab, setSelectedTab] = useState('Popular');
  const { restaurant } = route?.params || {};

  const tabs = ['Popular', 'Appetizer', 'Burger', 'Steak', 'Pizza'];

  const menuItems: MenuItem[] = [
    {
      id: '1',
      name: 'Big Mac Burger',
      description: 'Double patty burger with special sauce',
      price: 4.50,
      rating: 4.8,
      orders: 1652,
      image: require('../../assets/images/splash.png'),
      category: 'Popular',
    },
    {
      id: '2',
      name: 'Surf Cheeseburgers',
      description: 'Grilled burger with cheddar cheese',
      price: 10,
      rating: 4.9,
      orders: 2341,
      image: require('../../assets/images/splash.png'),
      category: 'Popular',
    },
    {
      id: '3',
      name: 'Chicken Nuggets',
      description: 'Crispy golden chicken nuggets',
      price: 3.50,
      rating: 4.7,
      orders: 980,
      image: require('../../assets/images/splash.png'),
      category: 'Appetizer',
    },
    {
      id: '4',
      name: 'Classic Burger',
      description: 'Traditional beef burger',
      price: 5.00,
      rating: 4.6,
      orders: 1200,
      image: require('../../assets/images/splash.png'),
      category: 'Burger',
    },
  ];

  const filteredItems = selectedTab === 'Popular' 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedTab);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent={true} />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Hero Image Section */}
        <View style={styles.heroSection}>
          <ImageBackground
            source={require('../../assets/images/splash.png')}
            style={styles.heroImage}
            imageStyle={styles.heroImageStyle}
          >
            {/* Header Buttons */}
            <View style={styles.headerButtons}>
              <TouchableOpacity 
                style={styles.backButton}
                onPress={() => navigation && navigation.goBack && navigation.goBack()}
              >
                <MaterialIcons name="arrow-back" size={24} color="#333" />
              </TouchableOpacity>
              <View style={styles.headerRight}>
                <TouchableOpacity style={styles.iconButton}>
                  <MaterialIcons name="share" size={22} color="#333" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.iconButton}>
                  <MaterialIcons name="favorite-border" size={22} color="#FF6B35" />
                </TouchableOpacity>
              </View>
            </View>

            {/* Discount Badge on Image */}
            {restaurant?.discount && (
              <View style={styles.heroDiscountBadge}>
                <MaterialIcons name="local-offer" size={16} color="#FFFFFF" />
                <Text style={styles.heroDiscountText}>{restaurant.discount}</Text>
              </View>
            )}
          </ImageBackground>
        </View>

        {/* Restaurant Info Card */}
        <View style={styles.infoCard}>
          <View style={styles.infoHeader}>
            <Text style={styles.restaurantName}>{restaurant?.name || "McDonald's Maison"}</Text>
            <View style={styles.ratingBadge}>
              <MaterialIcons name="star" size={16} color="#FFFFFF" />
              <Text style={styles.ratingText}>{restaurant?.rating || 4.8}</Text>
            </View>
          </View>

          <View style={styles.metaRow}>
            <View style={styles.metaItem}>
              <MaterialIcons name="star" size={14} color="#FFD700" />
              <Text style={styles.metaText}>{restaurant?.rating || 4.8} ({restaurant?.reviews || 1652})</Text>
            </View>
            <Text style={styles.metaDot}>•</Text>
            <Text style={styles.metaText}>Foody Plus</Text>
            <Text style={styles.metaDot}>•</Text>
            <Text style={styles.metaText}>0.1 mi</Text>
          </View>

          {/* Delivery Info */}
          <View style={styles.deliveryInfo}>
            <View style={styles.deliveryItem}>
              <View style={styles.deliveryIconContainer}>
                <MaterialCommunityIcons name="bike-fast" size={20} color="#FF6B35" />
              </View>
              <View>
                <Text style={styles.deliveryLabel}>Delivery Time: 10-20 min</Text>
                <Text style={styles.deliverySubtext}>Charge: 3.5$ • Min. Order: 27$</Text>
              </View>
            </View>
          </View>

          {/* Offer Coupons */}
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.couponsContainer}
          >
            <View style={styles.couponCard}>
              <MaterialIcons name="discount" size={24} color="#FF6B35" />
              <View style={styles.couponContent}>
                <Text style={styles.couponTitle}>50% off</Text>
                <Text style={styles.couponDescription}>Minimum order $20. Valid for all items. Auto-applied</Text>
              </View>
            </View>
            <View style={styles.couponCard}>
              <MaterialIcons name="local-shipping" size={24} color="#4CAF50" />
              <View style={styles.couponContent}>
                <Text style={styles.couponTitle}>30% off</Text>
                <Text style={styles.couponDescription}>Minimum order $15. Valid for all items. Auto-applied</Text>
              </View>
            </View>
          </ScrollView>
        </View>

        {/* Category Tabs */}
        <View style={styles.tabsContainer}>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.tabsScrollContent}
          >
            {tabs.map((tab) => (
              <TouchableOpacity
                key={tab}
                style={[
                  styles.tab,
                  selectedTab === tab && styles.tabActive
                ]}
                onPress={() => setSelectedTab(tab)}
              >
                <Text style={[
                  styles.tabText,
                  selectedTab === tab && styles.tabTextActive
                ]}>
                  {tab}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Menu Items Grid */}
        <View style={styles.menuSection}>
          {filteredItems.map((item) => (
            <TouchableOpacity key={item.id} style={styles.menuCard}>
              <ImageBackground
                source={item.image}
                style={styles.menuImage}
                imageStyle={styles.menuImageStyle}
              >
                <TouchableOpacity style={styles.menuFavoriteButton}>
                  <MaterialIcons name="favorite-border" size={18} color="#FF6B35" />
                </TouchableOpacity>
              </ImageBackground>
              
              <View style={styles.menuInfo}>
                <Text style={styles.menuName}>{item.name}</Text>
                <Text style={styles.menuDescription} numberOfLines={1}>
                  {item.description}
                </Text>
                
                <View style={styles.menuFooter}>
                  <View style={styles.menuPriceContainer}>
                    <Text style={styles.menuPrice}>${item.price.toFixed(2)}</Text>
                    <Text style={styles.originalPrice}>${(item.price * 1.2).toFixed(2)}</Text>
                  </View>
                  
                  <View style={styles.menuMeta}>
                    <View style={styles.menuRating}>
                      <MaterialIcons name="star" size={12} color="#FFD700" />
                      <Text style={styles.menuRatingText}>{item.rating}</Text>
                    </View>
                    <Text style={styles.menuOrders}>({item.orders})</Text>
                  </View>
                </View>

                <TouchableOpacity style={styles.addButton}>
                  <MaterialIcons name="add" size={20} color="#FFFFFF" />
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  scrollView: {
    flex: 1,
  },
  heroSection: {
    height: 250,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroImageStyle: {
    resizeMode: 'cover',
  },
  headerButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 50,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  headerRight: {
    flexDirection: 'row',
    gap: 10,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  heroDiscountBadge: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FF6B35',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 4,
  },
  heroDiscountText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -24,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  infoHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  restaurantName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1A1A1A',
    flex: 1,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FF6B35',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
    gap: 4,
  },
  ratingText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 13,
    color: '#666',
  },
  metaDot: {
    marginHorizontal: 8,
    color: '#999',
  },
  deliveryInfo: {
    backgroundColor: '#FFF5F0',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
  },
  deliveryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  deliveryIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  deliveryLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 2,
  },
  deliverySubtext: {
    fontSize: 12,
    color: '#666',
  },
  couponsContainer: {
    paddingVertical: 4,
    gap: 12,
  },
  couponCard: {
    flexDirection: 'row',
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 12,
    marginRight: 12,
    width: width - 80,
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },
  couponContent: {
    marginLeft: 12,
    flex: 1,
  },
  couponTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  couponDescription: {
    fontSize: 11,
    color: '#666',
    lineHeight: 16,
  },
  tabsContainer: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E8E8E8',
  },
  tabsScrollContent: {
    paddingHorizontal: 20,
    gap: 12,
  },
  tab: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F8F9FA',
  },
  tabActive: {
    backgroundColor: '#FF6B35',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  tabTextActive: {
    color: '#FFFFFF',
  },
  menuSection: {
    padding: 20,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  menuCard: {
    width: (width - 52) / 2,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  menuImage: {
    width: '100%',
    height: 120,
  },
  menuImageStyle: {
    resizeMode: 'cover',
  },
  menuFavoriteButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  menuInfo: {
    padding: 12,
  },
  menuName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  menuDescription: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8,
  },
  menuFooter: {
    marginBottom: 8,
  },
  menuPriceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  menuPrice: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FF6B35',
  },
  originalPrice: {
    fontSize: 12,
    color: '#999',
    textDecorationLine: 'line-through',
  },
  menuMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  menuRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  menuRatingText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  menuOrders: {
    fontSize: 11,
    color: '#999',
  },
  addButton: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FF6B35',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#FF6B35',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
});

export default RestaurantDetailsScreen;
