import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Image,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {useLanguage} from '../context/LanguageContext';
import {useTheme} from '../context/ThemeContext';

interface WishlistScreenProps {
  navigation: any;
}

interface WishlistItem {
  id: string;
  name: string;
  restaurant: string;
  price: number;
  rating: number;
  image: any;
}

const WishlistScreen = ({ navigation }: WishlistScreenProps) => {
  const {t} = useLanguage();
  const {colors} = useTheme();
  const styles = getStyles(colors);
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([
    {
      id: '1',
      name: 'Beef Pizza',
      restaurant: 'Pizza Hut',
      price: 12.00,
      rating: 4.5,
      image: require('../../assets/images/splash.png'),
    },
    {
      id: '2',
      name: 'Egg Burger',
      restaurant: 'Burger King',
      price: 11.00,
      rating: 4.8,
      image: require('../../assets/images/splash.png'),
    },
    {
      id: '3',
      name: 'Cucumber Salad',
      restaurant: 'Fresh Garden',
      price: 12.00,
      rating: 4.2,
      image: require('../../assets/images/splash.png'),
    },
    {
      id: '4',
      name: 'Chicken Wings',
      restaurant: 'KFC',
      price: 15.00,
      rating: 4.6,
      image: require('../../assets/images/splash.png'),
    },
    {
      id: '5',
      name: 'Pasta Carbonara',
      restaurant: 'Italian Bistro',
      price: 18.00,
      rating: 4.7,
      image: require('../../assets/images/splash.png'),
    },
  ]);

  const removeFromWishlist = (id: string) => {
    setWishlistItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  const addToCart = (item: WishlistItem) => {
    // Add to cart logic here
    console.log('Added to cart:', item.name);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation && navigation.goBack && navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('myWishlist')}</Text>
        <View style={styles.wishlistBadgeContainer}>
          <MaterialIcons name="favorite" size={24} color="#FF6B6B" />
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{wishlistItems.length}</Text>
          </View>
        </View>
      </View>

      {/* Content */}
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {wishlistItems.length === 0 ? (
          <View style={styles.emptyContainer}>
            <MaterialIcons name="favorite-border" size={80} color="#E0E0E0" />
            <Text style={styles.emptyTitle}>Your wishlist is empty</Text>
            <Text style={styles.emptySubtitle}>
              Add your favorite items to wishlist
            </Text>
            <TouchableOpacity
              style={styles.browseButton}
              onPress={() => navigation && navigation.goBack && navigation.goBack()}>
              <Text style={styles.browseButtonText}>Browse Menu</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.itemsContainer}>
            <Text style={styles.itemCount}>
              {wishlistItems.length} {t('items')}
            </Text>

            {wishlistItems.map((item) => (
              <View key={item.id} style={styles.wishlistCard}>
                <Image source={item.image} style={styles.itemImage} />
                
                <View style={styles.itemDetails}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <View style={styles.restaurantContainer}>
                    <MaterialIcons name="store" size={14} color="#666" />
                    <Text style={styles.restaurantName}>{item.restaurant}</Text>
                  </View>
                  
                  <View style={styles.ratingPriceRow}>
                    <View style={styles.ratingContainer}>
                      <MaterialIcons name="star" size={16} color="#FFB800" />
                      <Text style={styles.ratingText}>{item.rating}</Text>
                    </View>
                    <Text style={styles.itemPrice}>${item.price.toFixed(2)}</Text>
                  </View>
                </View>

                <View style={styles.actionButtons}>
                  <TouchableOpacity
                    style={styles.removeButton}
                    onPress={() => removeFromWishlist(item.id)}>
                    <MaterialIcons name="delete-outline" size={20} color="#FF6B6B" />
                  </TouchableOpacity>
                  
                  <TouchableOpacity
                    style={styles.addToCartButton}
                    onPress={() => addToCart(item)}>
                    <MaterialIcons name="shopping-cart" size={18} color="#FFF" />
                    <Text style={styles.addToCartText}>{t('add')}</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      {/* Bottom Action */}
      {wishlistItems.length > 0 && (
        <View style={styles.bottomContainer}>
          <TouchableOpacity
            style={styles.addAllButton}
            onPress={() => {
              wishlistItems.forEach(item => addToCart(item));
            }}>
            <MaterialIcons name="add-shopping-cart" size={22} color="#FFF" />
            <Text style={styles.addAllButtonText}>{t('addAllToCart')}</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
};

const getStyles = (colors: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundSecondary,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: colors.cardBackground,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.inputBackground,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  wishlistBadgeContainer: {
    position: 'relative',
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    top: -2,
    right: -2,
    backgroundColor: colors.accent,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
  },
  badgeText: {
    color: colors.white,
    fontSize: 11,
    fontWeight: '700',
  },
  scrollView: {
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 100,
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.textPrimary,
    marginTop: 20,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 15,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: 30,
  },
  browseButton: {
    backgroundColor: colors.accent,
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 25,
  },
  browseButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '700',
  },
  itemsContainer: {
    padding: 20,
  },
  itemCount: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 16,
  },
  wishlistCard: {
    backgroundColor: colors.cardBackground,
    borderRadius: 16,
    padding: 12,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: colors.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  itemImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
    backgroundColor: colors.inputBackground,
  },
  itemDetails: {
    flex: 1,
    marginLeft: 12,
    marginRight: 8,
  },
  itemName: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 4,
  },
  restaurantContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  restaurantName: {
    fontSize: 13,
    color: colors.textSecondary,
    marginLeft: 4,
  },
  ratingPriceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.rating + '20',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  ratingText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textPrimary,
    marginLeft: 4,
  },
  itemPrice: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.accent,
  },
  actionButtons: {
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  removeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.error + '20',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  addToCartButton: {
    backgroundColor: colors.accent,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  addToCartText: {
    color: colors.white,
    fontSize: 13,
    fontWeight: '600',
    marginLeft: 4,
  },
  bottomContainer: {
    backgroundColor: colors.cardBackground,
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  addAllButton: {
    backgroundColor: colors.accent,
    paddingVertical: 16,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addAllButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '700',
    marginLeft: 8,
  },
});

export default WishlistScreen;
