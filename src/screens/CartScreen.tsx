import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  SafeAreaView,
  StatusBar,
  TextInput,
  Animated,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {useLanguage} from '../context/LanguageContext';
import {useTheme} from '../context/ThemeContext';

interface CartScreenProps {
  navigation: any;
}

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: any;
}

const CartScreen = ({ navigation }: CartScreenProps) => {
  const {t} = useLanguage();
  const {colors} = useTheme();
  const styles = getStyles(colors);
  const [promoCode, setPromoCode] = useState('');
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: '1',
      name: 'Beef Pizza',
      price: 12.00,
      quantity: 2,
      image: require('../../assets/images/splash.png'),
    },
    {
      id: '2',
      name: 'Egg Burger',
      price: 11.00,
      quantity: 2,
      image: require('../../assets/images/splash.png'),
    },
    {
      id: '3',
      name: 'Cucumber Salad',
      price: 12.00,
      quantity: 2,
      image: require('../../assets/images/splash.png'),
    },
  ]);

  const updateQuantity = (id: string, increment: boolean) => {
    setCartItems(prevItems =>
      prevItems.map(item => {
        if (item.id === id) {
          const newQuantity = increment ? item.quantity + 1 : item.quantity - 1;
          return { ...item, quantity: Math.max(1, newQuantity) };
        }
        return item;
      })
    );
  };

  const removeItem = (id: string) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  const calculateSubtotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const deliveryFee = 3.50;
  const subtotal = calculateSubtotal();
  const total = subtotal + deliveryFee;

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
        <Text style={styles.headerTitle}>{t('cart')}</Text>
        <TouchableOpacity style={styles.closeButton} onPress={() => navigation.goBack()}>
          <MaterialIcons name="close" size={24} color="#333" />
        </TouchableOpacity>
      </View>

      <ScrollView 
        style={styles.scrollView} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        
        {/* Cart Items */}
        {cartItems.length === 0 ? (
          // Empty Cart Creative Message
          <View style={styles.emptyCartContainer}>
            <View style={styles.emptyCartIconContainer}>
              <View style={styles.cartIconCircle}>
                <MaterialIcons name="shopping-cart" size={80} color="#FFD700" />
              </View>
              <View style={styles.emptyBadge}>
                <Text style={styles.emptyBadgeText}>0</Text>
              </View>
            </View>
            
            <Text style={styles.emptyCartTitle}>Your Cart is Empty! 🛒</Text>
            <Text style={styles.emptyCartMessage}>
              Looks like you haven't added{'\n'}
              anything to your cart yet
            </Text>
            
            <View style={styles.emptyCartSuggestions}>
              <View style={styles.suggestionItem}>
                <MaterialIcons name="restaurant-menu" size={24} color="#FF6B35" />
                <Text style={styles.suggestionText}>Browse Restaurants</Text>
              </View>
              <View style={styles.suggestionItem}>
                <MaterialIcons name="local-offer" size={24} color="#FF6B35" />
                <Text style={styles.suggestionText}>Check Special Offers</Text>
              </View>
              <View style={styles.suggestionItem}>
                <MaterialIcons name="star" size={24} color="#FF6B35" />
                <Text style={styles.suggestionText}>Try Top Rated Items</Text>
              </View>
            </View>

            <TouchableOpacity 
              style={styles.startShoppingButton}
              onPress={() => {
                if (navigation && navigation.navigate) {
                  navigation.navigate('Home');
                }
              }}>
              <MaterialIcons name="storefront" size={24} color="#FFFFFF" />
              <Text style={styles.startShoppingText}>Start Shopping</Text>
            </TouchableOpacity>

            <View style={styles.decorativeElements}>
              <View style={[styles.floatingCircle, styles.circle1]} />
              <View style={[styles.floatingCircle, styles.circle2]} />
              <View style={[styles.floatingCircle, styles.circle3]} />
            </View>
          </View>
        ) : (
          <>
            <View style={styles.cartItemsContainer}>
              {cartItems.map((item) => (
                <View key={item.id} style={styles.cartItem}>
                  <Image source={item.image} style={styles.itemImage} />
                  
                  <View style={styles.itemDetails}>
                    <Text style={styles.itemName}>{item.name}</Text>
                    <Text style={styles.itemPrice}>${item.price.toFixed(2)}</Text>
                  </View>

                  <View style={styles.itemActions}>
                    <View style={styles.quantityContainer}>
                      <TouchableOpacity
                        style={styles.quantityButton}
                        onPress={() => updateQuantity(item.id, false)}>
                        <MaterialIcons name="remove" size={16} color="#FFFFFF" />
                      </TouchableOpacity>
                      <Text style={styles.quantityText}>{item.quantity}</Text>
                      <TouchableOpacity
                        style={styles.quantityButton}
                        onPress={() => updateQuantity(item.id, true)}>
                        <MaterialIcons name="add" size={16} color="#FFFFFF" />
                      </TouchableOpacity>
                    </View>
                    
                    {/* Remove Button */}
                    <TouchableOpacity
                      style={styles.removeButton}
                      onPress={() => removeItem(item.id)}>
                      <MaterialIcons name="delete-outline" size={22} color="#FF6B6B" />
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
            </View>

            {/* Promo Code */}
            <View style={styles.promoSection}>
              <View style={styles.promoInputContainer}>
                <MaterialIcons name="local-offer" size={20} color="#999" />
                <TextInput
                  style={styles.promoInput}
                  placeholder={t('promoCode')}
                  placeholderTextColor="#999"
                  value={promoCode}
                  onChangeText={setPromoCode}
                />
              </View>
              <TouchableOpacity style={styles.applyButton}>
                <Text style={styles.applyButtonText}>{t('apply')}</Text>
              </TouchableOpacity>
            </View>

            {/* Price Breakdown */}
            <View style={styles.priceBreakdown}>
              <View style={styles.priceRow}>
                <Text style={styles.priceLabel}>{t('subtotal')}</Text>
                <Text style={styles.priceValue}>${subtotal.toFixed(2)}</Text>
              </View>
              <View style={styles.priceRow}>
                <Text style={styles.priceLabel}>{t('delivery')}</Text>
                <Text style={styles.priceValue}>${deliveryFee.toFixed(2)}</Text>
              </View>
              <View style={[styles.priceRow, styles.totalRow]}>
                <Text style={styles.totalLabel}>{t('total')}</Text>
                <Text style={styles.totalValue}>${total.toFixed(2)}</Text>
              </View>
            </View>
          </>
        )}
      </ScrollView>

      {/* Checkout Button - Only show when cart has items */}
      {cartItems.length > 0 && (
        <View style={styles.checkoutContainer}>
          <TouchableOpacity 
            style={styles.checkoutButton}
            onPress={() => {
              if (navigation && navigation.navigate) {
                navigation.navigate('Checkout');
              }
            }}>
            <Text style={styles.checkoutButtonText}>{t('checkOut')}</Text>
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
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: colors.cardBackground,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  closeButton: {
    padding: 4,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  // Empty Cart Styles
  emptyCartContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    paddingVertical: 60,
    minHeight: 500,
  },
  emptyCartIconContainer: {
    position: 'relative',
    marginBottom: 32,
  },
  cartIconCircle: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: colors.rating + '20',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.rating,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  emptyBadge: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: colors.primary,
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: colors.cardBackground,
  },
  emptyBadgeText: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.white,
  },
  emptyCartTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 12,
    textAlign: 'center',
  },
  emptyCartMessage: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
  },
  emptyCartSuggestions: {
    width: '100%',
    backgroundColor: colors.cardBackground,
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  suggestionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  suggestionText: {
    fontSize: 15,
    color: colors.textPrimary,
    marginLeft: 12,
    fontWeight: '500',
  },
  startShoppingButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 12,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  startShoppingText: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.white,
    marginLeft: 8,
  },
  decorativeElements: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    top: 0,
    left: 0,
    zIndex: -1,
  },
  floatingCircle: {
    position: 'absolute',
    borderRadius: 100,
    opacity: 0.1,
  },
  circle1: {
    width: 120,
    height: 120,
    backgroundColor: '#FF6B35',
    top: 50,
    left: 20,
  },
  circle2: {
    width: 80,
    height: 80,
    backgroundColor: '#FFD700',
    bottom: 100,
    right: 30,
  },
  circle3: {
    width: 100,
    height: 100,
    backgroundColor: '#2D7A5F',
    bottom: 50,
    left: 40,
  },
  // Cart Items Styles
  cartItemsContainer: {
    backgroundColor: colors.cardBackground,
    marginTop: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginHorizontal: 16,
  },
  cartItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  itemImage: {
    width: 60,
    height: 60,
    borderRadius: 12,
    backgroundColor: colors.inputBackground,
  },
  itemDetails: {
    flex: 1,
    marginLeft: 12,
  },
  itemName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 4,
  },
  itemPrice: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  itemActions: {
    alignItems: 'center',
    gap: 8,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.accent,
    borderRadius: 20,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  quantityButton: {
    padding: 4,
  },
  quantityText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.white,
    marginHorizontal: 12,
    minWidth: 20,
    textAlign: 'center',
  },
  removeButton: {
    padding: 6,
    backgroundColor: colors.error + '20',
    borderRadius: 8,
  },
  promoSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 20,
    gap: 12,
  },
  promoInputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.cardBackground,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },
  promoInput: {
    flex: 1,
    fontSize: 14,
    color: '#333',
    marginLeft: 8,
    padding: 0,
  },
  applyButton: {
    backgroundColor: '#FF6B6B',
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 12,
  },
  applyButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.white,
  },
  priceBreakdown: {
    backgroundColor: colors.cardBackground,
    marginHorizontal: 16,
    marginTop: 20,
    padding: 20,
    borderRadius: 16,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  priceLabel: {
    fontSize: 15,
    color: colors.textSecondary,
  },
  priceValue: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  totalRow: {
    marginTop: 8,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    marginBottom: 0,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  totalValue: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  checkoutContainer: {
    backgroundColor: colors.cardBackground,
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  checkoutButton: {
    backgroundColor: colors.accent,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  checkoutButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.white,
    letterSpacing: 0.5,
  },
});

export default CartScreen;
