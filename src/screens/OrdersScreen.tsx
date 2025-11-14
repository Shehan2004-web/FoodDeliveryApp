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
  Modal,
  TextInput,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {useLanguage} from '../context/LanguageContext';

interface OrdersScreenProps {
  navigation: any;
}

interface OrderItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
  image: any;
}

interface Order {
  id: string;
  orderNumber: string;
  restaurant: string;
  restaurantRating: number;
  date: string;
  time: string;
  status: 'pending' | 'confirmed' | 'preparing' | 'ontheway' | 'delivered' | 'cancelled';
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  deliveryAddress: string;
  paymentMethod: string;
}

const OrdersScreen = ({ navigation }: OrdersScreenProps) => {
  const {t} = useLanguage();
  const [selectedTab, setSelectedTab] = useState<'all' | 'pending' | 'confirmed' | 'preparing' | 'ontheway' | 'delivered' | 'cancelled'>('all');
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const orders: Order[] = [
    {
      id: '1',
      orderNumber: '#ORD-2025-001',
      restaurant: 'Pizza Hut',
      restaurantRating: 4.5,
      date: 'Nov 13, 2025',
      time: '02:30 PM',
      status: 'ontheway',
      items: [
        {
          id: '1',
          name: 'Beef Pizza',
          quantity: 2,
          price: 12.00,
          image: require('../../assets/images/splash.png'),
        },
        {
          id: '2',
          name: 'Garlic Bread',
          quantity: 1,
          price: 5.00,
          image: require('../../assets/images/splash.png'),
        },
      ],
      subtotal: 29.00,
      deliveryFee: 3.00,
      total: 32.00,
      deliveryAddress: 'Sadia Villa, Habiganj',
      paymentMethod: 'Master Card',
    },
    {
      id: '2',
      orderNumber: '#ORD-2025-002',
      restaurant: 'Burger King',
      restaurantRating: 4.8,
      date: 'Nov 13, 2025',
      time: '01:15 PM',
      status: 'preparing',
      items: [
        {
          id: '1',
          name: 'Egg Burger',
          quantity: 3,
          price: 11.00,
          image: require('../../assets/images/splash.png'),
        },
      ],
      subtotal: 33.00,
      deliveryFee: 2.50,
      total: 35.50,
      deliveryAddress: '8391 Elgin St. Habiganj',
      paymentMethod: 'Cash on Delivery',
    },
    {
      id: '3',
      orderNumber: '#ORD-2025-003',
      restaurant: 'Fresh Garden',
      restaurantRating: 4.2,
      date: 'Nov 12, 2025',
      time: '07:45 PM',
      status: 'delivered',
      items: [
        {
          id: '1',
          name: 'Cucumber Salad',
          quantity: 2,
          price: 12.00,
          image: require('../../assets/images/splash.png'),
        },
        {
          id: '2',
          name: 'Greek Salad',
          quantity: 1,
          price: 14.00,
          image: require('../../assets/images/splash.png'),
        },
      ],
      subtotal: 38.00,
      deliveryFee: 3.50,
      total: 41.50,
      deliveryAddress: 'Sadia Villa, Habiganj',
      paymentMethod: 'Visa Card',
    },
    {
      id: '4',
      orderNumber: '#ORD-2025-004',
      restaurant: 'KFC',
      restaurantRating: 4.6,
      date: 'Nov 11, 2025',
      time: '06:20 PM',
      status: 'delivered',
      items: [
        {
          id: '1',
          name: 'Chicken Wings',
          quantity: 1,
          price: 15.00,
          image: require('../../assets/images/splash.png'),
        },
      ],
      subtotal: 15.00,
      deliveryFee: 2.00,
      total: 17.00,
      deliveryAddress: 'Sadia Villa, Habiganj',
      paymentMethod: 'Master Card',
    },
    {
      id: '5',
      orderNumber: '#ORD-2025-005',
      restaurant: 'Italian Bistro',
      restaurantRating: 4.7,
      date: 'Nov 10, 2025',
      time: '08:10 PM',
      status: 'cancelled',
      items: [
        {
          id: '1',
          name: 'Pasta Carbonara',
          quantity: 2,
          price: 18.00,
          image: require('../../assets/images/splash.png'),
        },
      ],
      subtotal: 36.00,
      deliveryFee: 4.00,
      total: 40.00,
      deliveryAddress: '8391 Elgin St. Habiganj',
      paymentMethod: 'Cash on Delivery',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return '#FFA500';
      case 'confirmed':
        return '#4169E1';
      case 'preparing':
        return '#9370DB';
      case 'ontheway':
        return '#FF6B35';
      case 'delivered':
        return '#2D7A5F';
      case 'cancelled':
        return '#FF3B30';
      default:
        return '#999';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending':
        return t('pending');
      case 'confirmed':
        return t('confirmed');
      case 'preparing':
        return t('preparing');
      case 'ontheway':
        return t('onTheWay');
      case 'delivered':
        return t('delivered');
      case 'cancelled':
        return t('cancelled');
      default:
        return status;
    }
  };

  // Filter orders based on search and tab
  const filteredOrders = orders.filter(order => {
    // Filter by tab
    const tabMatch = selectedTab === 'all' || order.status === selectedTab;
    
    // Filter by search query
    const searchMatch = searchQuery === '' || 
      order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.restaurant.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.deliveryAddress.toLowerCase().includes(searchQuery.toLowerCase());
    
    return tabMatch && searchMatch;
  });

  const getOrderProcess = (status: string) => {
    const allSteps = [
      { key: 'pending', label: t('pending'), icon: 'schedule' },
      { key: 'confirmed', label: t('confirmed'), icon: 'check-circle' },
      { key: 'preparing', label: t('preparing'), icon: 'restaurant' },
      { key: 'ontheway', label: t('onTheWay'), icon: 'delivery-dining' },
      { key: 'delivered', label: t('delivered'), icon: 'done-all' },
    ];

    if (status === 'cancelled') {
      return [
        { key: 'cancelled', label: t('cancelled'), icon: 'cancel', active: true },
      ];
    }

    const statusIndex = allSteps.findIndex(step => step.key === status);
    return allSteps.map((step, index) => ({
      ...step,
      active: index <= statusIndex,
    }));
  };

  const getTabCount = (tab: string) => {
    if (tab === 'all') return orders.length;
    return orders.filter(order => order.status === tab).length;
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
        <Text style={styles.headerTitle}>{t('myOrders')}</Text>
        <View style={styles.orderBadgeContainer}>
          <MaterialIcons name="receipt-long" size={24} color="#2D7A5F" />
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{orders.length}</Text>
          </View>
        </View>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <MaterialIcons name="search" size={22} color="#999" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder={t('searchByOrder')}
          placeholderTextColor="#999"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery !== '' && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <MaterialIcons name="close" size={20} color="#999" />
          </TouchableOpacity>
        )}
      </View>

      {/* Tabs */}
      <View style={styles.tabsWrapper}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabsContentContainer}>
          <TouchableOpacity
            style={[styles.tab, selectedTab === 'all' && styles.tabActive]}
            onPress={() => setSelectedTab('all')}>
            <Text style={[styles.tabText, selectedTab === 'all' && styles.tabTextActive]}>
              {t('all')} ({getTabCount('all')})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tab, selectedTab === 'pending' && styles.tabActive]}
            onPress={() => setSelectedTab('pending')}>
            <Text style={[styles.tabText, selectedTab === 'pending' && styles.tabTextActive]}>
              {t('pending')} ({getTabCount('pending')})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tab, selectedTab === 'confirmed' && styles.tabActive]}
            onPress={() => setSelectedTab('confirmed')}>
            <Text style={[styles.tabText, selectedTab === 'confirmed' && styles.tabTextActive]}>
              {t('confirmed')} ({getTabCount('confirmed')})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tab, selectedTab === 'preparing' && styles.tabActive]}
            onPress={() => setSelectedTab('preparing')}>
            <Text style={[styles.tabText, selectedTab === 'preparing' && styles.tabTextActive]}>
              {t('preparing')} ({getTabCount('preparing')})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tab, selectedTab === 'ontheway' && styles.tabActive]}
            onPress={() => setSelectedTab('ontheway')}>
            <Text style={[styles.tabText, selectedTab === 'ontheway' && styles.tabTextActive]}>
              {t('onTheWay')} ({getTabCount('ontheway')})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tab, selectedTab === 'delivered' && styles.tabActive]}
            onPress={() => setSelectedTab('delivered')}>
            <Text style={[styles.tabText, selectedTab === 'delivered' && styles.tabTextActive]}>
              {t('delivered')} ({getTabCount('delivered')})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tab, selectedTab === 'cancelled' && styles.tabActive]}
            onPress={() => setSelectedTab('cancelled')}>
            <Text style={[styles.tabText, selectedTab === 'cancelled' && styles.tabTextActive]}>
              {t('cancelled')} ({getTabCount('cancelled')})
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      {/* Orders List */}
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {filteredOrders.length === 0 ? (
          <View style={styles.emptyContainer}>
            <MaterialIcons name="receipt-long" size={80} color="#E0E0E0" />
            <Text style={styles.emptyTitle}>{t('noOrdersFound')}</Text>
            <Text style={styles.emptySubtitle}>
              {searchQuery !== '' 
                ? `${t('noOrdersMatching')} "${searchQuery}"`
                : `${t('noOrdersYet')} ${selectedTab !== 'all' ? selectedTab : ''} ${t('ordersYet')}`
              }
            </Text>
          </View>
        ) : (
          <View style={styles.ordersContainer}>
            {filteredOrders.map((order) => (
              <View key={order.id} style={styles.orderCard}>
                {/* Order Header */}
                <View style={styles.orderHeader}>
                  <View style={styles.orderHeaderLeft}>
                    <Text style={styles.orderNumber}>{order.orderNumber}</Text>
                    <Text style={styles.orderDateTime}>{order.date} • {order.time}</Text>
                  </View>
                  <View style={[styles.statusBadge, { backgroundColor: getStatusColor(order.status) + '20' }]}>
                    <Text style={[styles.statusText, { color: getStatusColor(order.status) }]}>
                      {getStatusText(order.status)}
                    </Text>
                  </View>
                </View>

                {/* Restaurant Info */}
                <View style={styles.restaurantInfo}>
                  <MaterialIcons name="store" size={18} color="#FF6B35" />
                  <Text style={styles.restaurantName}>{order.restaurant}</Text>
                  <View style={styles.ratingContainer}>
                    <MaterialIcons name="star" size={14} color="#FFB800" />
                    <Text style={styles.ratingText}>{order.restaurantRating}</Text>
                  </View>
                </View>

                {/* Order Process */}
                {order.status !== 'cancelled' && (
                  <View style={styles.processContainer}>
                    {getOrderProcess(order.status).map((step, index) => (
                      <View key={step.key} style={styles.processStep}>
                        <View style={styles.processIconContainer}>
                          <View style={[
                            styles.processIcon,
                            { backgroundColor: step.active ? getStatusColor(order.status) : '#E0E0E0' }
                          ]}>
                            <MaterialIcons 
                              name={step.icon as any} 
                              size={16} 
                              color="#FFF" 
                            />
                          </View>
                          {index < getOrderProcess(order.status).length - 1 && (
                            <View style={[
                              styles.processLine,
                              { backgroundColor: step.active ? getStatusColor(order.status) : '#E0E0E0' }
                            ]} />
                          )}
                        </View>
                        <Text style={[
                          styles.processLabel,
                          { color: step.active ? '#333' : '#999' }
                        ]}>
                          {step.label}
                        </Text>
                      </View>
                    ))}
                  </View>
                )}

                {/* Order Items */}
                <View style={styles.itemsContainer}>
                  <Text style={styles.sectionTitle}>{t('orderItems')}</Text>
                  {order.items.map((item) => (
                    <View key={item.id} style={styles.orderItem}>
                      <Image source={item.image} style={styles.itemImage} />
                      <View style={styles.itemDetails}>
                        <Text style={styles.itemName}>{item.name}</Text>
                        <Text style={styles.itemQty}>{t('qtyLabel')}: {item.quantity}</Text>
                      </View>
                      <Text style={styles.itemPrice}>${(item.price * item.quantity).toFixed(2)}</Text>
                    </View>
                  ))}
                </View>

                {/* Price Details */}
                <View style={styles.priceDetails}>
                  <View style={styles.priceRow}>
                    <Text style={styles.priceLabel}>{t('subtotalLabel')}</Text>
                    <Text style={styles.priceValue}>${order.subtotal.toFixed(2)}</Text>
                  </View>
                  <View style={styles.priceRow}>
                    <Text style={styles.priceLabel}>{t('deliveryFeeLabel')}</Text>
                    <Text style={styles.priceValue}>${order.deliveryFee.toFixed(2)}</Text>
                  </View>
                  <View style={styles.priceDivider} />
                  <View style={styles.priceRow}>
                    <Text style={styles.totalLabel}>{t('totalLabel')}</Text>
                    <Text style={styles.totalValue}>${order.total.toFixed(2)}</Text>
                  </View>
                </View>

                {/* Delivery & Payment Info */}
                <View style={styles.additionalInfo}>
                  <View style={styles.infoRow}>
                    <MaterialIcons name="location-on" size={16} color="#666" />
                    <Text style={styles.infoText}>{order.deliveryAddress}</Text>
                  </View>
                  <View style={styles.infoRow}>
                    <MaterialIcons name="payment" size={16} color="#666" />
                    <Text style={styles.infoText}>{order.paymentMethod}</Text>
                  </View>
                </View>

                {/* Actions */}
                <View style={styles.actionButtons}>
                  {order.status === 'delivered' && (
                    <TouchableOpacity style={styles.reorderButton}>
                      <MaterialIcons name="replay" size={18} color="#2D7A5F" />
                      <Text style={styles.reorderButtonText}>{t('reorder')}</Text>
                    </TouchableOpacity>
                  )}
                  {(order.status === 'ontheway' || order.status === 'preparing' || order.status === 'confirmed') && (
                    <TouchableOpacity 
                      style={styles.trackButton}
                      onPress={() => navigation.navigate && navigation.navigate('OrderTracking', { orderId: order.id })}>
                      <MaterialIcons name="location-on" size={18} color="#FF6B35" />
                      <Text style={styles.trackButtonText}>{t('trackOrder')}</Text>
                    </TouchableOpacity>
                  )}
                  <TouchableOpacity 
                    style={styles.detailsButton}
                    onPress={() => {
                      setSelectedOrder(order);
                      setShowDetailsModal(true);
                    }}>
                    <Text style={styles.detailsButtonText}>{t('viewDetails')}</Text>
                    <MaterialIcons name="arrow-forward" size={18} color="#FFF" />
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      {/* Order Details Modal */}
      <Modal
        visible={showDetailsModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowDetailsModal(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <ScrollView showsVerticalScrollIndicator={false}>
              {/* Modal Header */}
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>{t('orderDetailsLabel')}</Text>
                <TouchableOpacity
                  style={styles.closeButton}
                  onPress={() => setShowDetailsModal(false)}>
                  <MaterialIcons name="close" size={24} color="#333" />
                </TouchableOpacity>
              </View>

              {selectedOrder && (
                <>
                  {/* Order Info */}
                  <View style={styles.modalSection}>
                    <Text style={styles.modalOrderNumber}>{selectedOrder.orderNumber}</Text>
                    <Text style={styles.modalDateTime}>{selectedOrder.date} • {selectedOrder.time}</Text>
                    <View style={[styles.modalStatusBadge, { backgroundColor: getStatusColor(selectedOrder.status) + '20' }]}>
                      <Text style={[styles.modalStatusText, { color: getStatusColor(selectedOrder.status) }]}>
                        {getStatusText(selectedOrder.status)}
                      </Text>
                    </View>
                  </View>

                  {/* Restaurant Info */}
                  <View style={styles.modalSection}>
                    <Text style={styles.modalSectionTitle}>Restaurant</Text>
                    <View style={styles.modalRestaurantInfo}>
                      <MaterialIcons name="store" size={20} color="#FF6B35" />
                      <Text style={styles.modalRestaurantName}>{selectedOrder.restaurant}</Text>
                      <View style={styles.modalRatingContainer}>
                        <MaterialIcons name="star" size={16} color="#FFB800" />
                        <Text style={styles.modalRatingText}>{selectedOrder.restaurantRating}</Text>
                      </View>
                    </View>
                  </View>

                  {/* Order Progress */}
                  {selectedOrder.status !== 'cancelled' && (
                    <View style={styles.modalSection}>
                      <Text style={styles.modalSectionTitle}>Order Progress</Text>
                      <View style={styles.modalProcessContainer}>
                        {getOrderProcess(selectedOrder.status).map((step, index) => (
                          <View key={step.key} style={styles.modalProcessStep}>
                            <View style={styles.modalProcessIconContainer}>
                              <View style={[
                                styles.modalProcessIcon,
                                { backgroundColor: step.active ? getStatusColor(selectedOrder.status) : '#E0E0E0' }
                              ]}>
                                <MaterialIcons 
                                  name={step.icon as any} 
                                  size={18} 
                                  color="#FFF" 
                                />
                              </View>
                              {index < getOrderProcess(selectedOrder.status).length - 1 && (
                                <View style={[
                                  styles.modalProcessLine,
                                  { backgroundColor: step.active ? getStatusColor(selectedOrder.status) : '#E0E0E0' }
                                ]} />
                              )}
                            </View>
                            <Text style={[
                              styles.modalProcessLabel,
                              { color: step.active ? '#333' : '#999' }
                            ]}>
                              {step.label}
                            </Text>
                          </View>
                        ))}
                      </View>
                    </View>
                  )}

                  {/* Order Items */}
                  <View style={styles.modalSection}>
                    <Text style={styles.modalSectionTitle}>Order Items</Text>
                    {selectedOrder.items.map((item) => (
                      <View key={item.id} style={styles.modalOrderItem}>
                        <Image source={item.image} style={styles.modalItemImage} />
                        <View style={styles.modalItemDetails}>
                          <Text style={styles.modalItemName}>{item.name}</Text>
                          <Text style={styles.modalItemQty}>Qty: {item.quantity}</Text>
                          <Text style={styles.modalItemPrice}>${item.price.toFixed(2)} each</Text>
                        </View>
                        <Text style={styles.modalItemTotal}>${(item.price * item.quantity).toFixed(2)}</Text>
                      </View>
                    ))}
                  </View>

                  {/* Price Summary */}
                  <View style={styles.modalSection}>
                    <Text style={styles.modalSectionTitle}>Price Summary</Text>
                    <View style={styles.modalPriceDetails}>
                      <View style={styles.modalPriceRow}>
                        <Text style={styles.modalPriceLabel}>Subtotal</Text>
                        <Text style={styles.modalPriceValue}>${selectedOrder.subtotal.toFixed(2)}</Text>
                      </View>
                      <View style={styles.modalPriceRow}>
                        <Text style={styles.modalPriceLabel}>Delivery Fee</Text>
                        <Text style={styles.modalPriceValue}>${selectedOrder.deliveryFee.toFixed(2)}</Text>
                      </View>
                      <View style={styles.modalPriceDivider} />
                      <View style={styles.modalPriceRow}>
                        <Text style={styles.modalTotalLabel}>Total</Text>
                        <Text style={styles.modalTotalValue}>${selectedOrder.total.toFixed(2)}</Text>
                      </View>
                    </View>
                  </View>

                  {/* Delivery & Payment */}
                  <View style={styles.modalSection}>
                    <Text style={styles.modalSectionTitle}>Delivery & Payment</Text>
                    <View style={styles.modalInfoRow}>
                      <MaterialIcons name="location-on" size={18} color="#2D7A5F" />
                      <Text style={styles.modalInfoText}>{selectedOrder.deliveryAddress}</Text>
                    </View>
                    <View style={styles.modalInfoRow}>
                      <MaterialIcons name="payment" size={18} color="#2D7A5F" />
                      <Text style={styles.modalInfoText}>{selectedOrder.paymentMethod}</Text>
                    </View>
                  </View>
                </>
              )}

              {/* Cancel/Close Button */}
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setShowDetailsModal(false)}>
                <MaterialIcons name="close" size={20} color="#FFF" />
                <Text style={styles.cancelButtonText}>Close</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F8F9FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
  },
  orderBadgeContainer: {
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
    backgroundColor: '#FF6B35',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  tabsWrapper: {
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  tabsContentContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F8F9FA',
    marginRight: 8,
    height: 36,
    justifyContent: 'center',
  },
  tabActive: {
    backgroundColor: '#2D7A5F',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  tabTextActive: {
    color: '#FFFFFF',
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
    color: '#333',
    marginTop: 20,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 15,
    color: '#666',
    textAlign: 'center',
  },
  ordersContainer: {
    padding: 16,
  },
  orderCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  orderHeaderLeft: {
    flex: 1,
  },
  orderNumber: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    marginBottom: 4,
  },
  orderDateTime: {
    fontSize: 13,
    color: '#666',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '700',
  },
  restaurantInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  restaurantName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
    marginLeft: 8,
    flex: 1,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF9E6',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
    marginLeft: 4,
  },
  processContainer: {
    flexDirection: 'row',
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  processStep: {
    flex: 1,
    alignItems: 'center',
  },
  processIconContainer: {
    position: 'relative',
    width: '100%',
    alignItems: 'center',
    marginBottom: 8,
  },
  processIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  processLine: {
    position: 'absolute',
    top: 16,
    left: '50%',
    right: '-50%',
    height: 2,
    zIndex: 1,
  },
  processLabel: {
    fontSize: 10,
    fontWeight: '600',
    textAlign: 'center',
  },
  itemsContainer: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#333',
    marginBottom: 12,
  },
  orderItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  itemImage: {
    width: 50,
    height: 50,
    borderRadius: 8,
    backgroundColor: '#F0F0F0',
  },
  itemDetails: {
    flex: 1,
    marginLeft: 12,
  },
  itemName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  itemQty: {
    fontSize: 12,
    color: '#666',
  },
  itemPrice: {
    fontSize: 15,
    fontWeight: '700',
    color: '#2D7A5F',
  },
  priceDetails: {
    backgroundColor: '#F8F9FA',
    padding: 12,
    borderRadius: 12,
    marginBottom: 16,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  priceLabel: {
    fontSize: 14,
    color: '#666',
  },
  priceValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  priceDivider: {
    height: 1,
    backgroundColor: '#E0E0E0',
    marginVertical: 8,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2D7A5F',
  },
  additionalInfo: {
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 13,
    color: '#666',
    marginLeft: 8,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  reorderButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F0F9F6',
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#2D7A5F',
  },
  reorderButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2D7A5F',
    marginLeft: 6,
  },
  detailsButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2D7A5F',
    paddingVertical: 12,
    borderRadius: 12,
  },
  detailsButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
    marginRight: 6,
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 20,
    paddingHorizontal: 20,
    paddingBottom: 40,
    maxHeight: '90%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#333',
  },
  closeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F8F9FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalSection: {
    marginBottom: 20,
  },
  modalSectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    marginBottom: 12,
  },
  modalOrderNumber: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
    marginBottom: 4,
  },
  modalDateTime: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
  },
  modalStatusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  modalStatusText: {
    fontSize: 13,
    fontWeight: '700',
  },
  modalRestaurantInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  modalRestaurantName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginLeft: 8,
    flex: 1,
  },
  modalRatingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF9E6',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  modalRatingText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
    marginLeft: 4,
  },
  modalProcessContainer: {
    flexDirection: 'row',
  },
  modalProcessStep: {
    flex: 1,
    alignItems: 'center',
  },
  modalProcessIconContainer: {
    position: 'relative',
    width: '100%',
    alignItems: 'center',
    marginBottom: 8,
  },
  modalProcessIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  modalProcessLine: {
    position: 'absolute',
    top: 18,
    left: '50%',
    right: '-50%',
    height: 2,
    zIndex: 1,
  },
  modalProcessLabel: {
    fontSize: 11,
    fontWeight: '600',
    textAlign: 'center',
  },
  modalOrderItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
  },
  modalItemImage: {
    width: 60,
    height: 60,
    borderRadius: 10,
    backgroundColor: '#E0E0E0',
  },
  modalItemDetails: {
    flex: 1,
    marginLeft: 12,
  },
  modalItemName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  modalItemQty: {
    fontSize: 13,
    color: '#666',
    marginBottom: 2,
  },
  modalItemPrice: {
    fontSize: 12,
    color: '#999',
  },
  modalItemTotal: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2D7A5F',
  },
  modalPriceDetails: {
    backgroundColor: '#F8F9FA',
    padding: 16,
    borderRadius: 12,
  },
  modalPriceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  modalPriceLabel: {
    fontSize: 15,
    color: '#666',
  },
  modalPriceValue: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
  },
  modalPriceDivider: {
    height: 1,
    backgroundColor: '#E0E0E0',
    marginVertical: 10,
  },
  modalTotalLabel: {
    fontSize: 17,
    fontWeight: '700',
    color: '#333',
  },
  modalTotalValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2D7A5F',
  },
  modalInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    backgroundColor: '#F8F9FA',
    padding: 12,
    borderRadius: 10,
  },
  modalInfoText: {
    fontSize: 14,
    color: '#333',
    marginLeft: 10,
    flex: 1,
  },
  cancelButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FF3B30',
    paddingVertical: 16,
    borderRadius: 12,
    marginTop: 10,
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
    marginLeft: 8,
  },
  // Search Styles
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    marginHorizontal: 16,
    marginVertical: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#333',
    padding: 0,
  },
  // Track Button Styles
  trackButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF8F0',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#FF6B35',
    marginRight: 8,
  },
  trackButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FF6B35',
    marginLeft: 6,
  },
});

export default OrdersScreen;
