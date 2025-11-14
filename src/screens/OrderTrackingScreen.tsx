import React, {useState, useRef, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  StatusBar,
  Dimensions,
  Image,
  Linking,
  Animated,
  Modal,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const {width} = Dimensions.get('window');

interface DeliveryStep {
  id: string;
  title: string;
  description: string;
  time: string;
  completed: boolean;
  icon: string;
}

const OrderTrackingScreen = ({navigation}: any) => {
  const [currentStep] = useState(2);
  const [modalVisible, setModalVisible] = useState(false);
  const progressAnim = useRef(new Animated.Value(0)).current;

  const orderDetails = {
    orderId: '#12345',
    restaurant: 'KFC',
    items: 3,
    total: 2500,
    estimatedTime: '20-25 min',
    deliveryAddress: '123 Main Street, Colombo 03',
  };

  const orderItems = [
    {
      id: '1',
      name: 'Zinger Burger',
      quantity: 2,
      price: 850,
      image: require('../../assets/images/splash.png'),
      customization: 'Extra cheese, No onions',
    },
    {
      id: '2',
      name: 'Chicken Wings (6pcs)',
      quantity: 1,
      price: 900,
      image: require('../../assets/images/splash.png'),
      customization: 'Spicy',
    },
    {
      id: '3',
      name: 'Coca Cola (500ml)',
      quantity: 2,
      price: 200,
      image: require('../../assets/images/splash.png'),
      customization: null,
    },
  ];

  const pricing = {
    subtotal: 2500,
    deliveryFee: 200,
    serviceFee: 100,
    discount: 300,
    total: 2500,
  };

  const deliveryPerson = {
    name: 'Kamal Perera',
    phone: '+94 71 234 5678',
    rating: 4.9,
    deliveries: 1250,
    vehicleNumber: 'CAB-1234',
    photo: require('../../assets/images/splash.png'),
  };

  const deliverySteps: DeliveryStep[] = [
    {
      id: '1',
      title: 'Order Placed',
      description: 'Your order has been confirmed',
      time: '2:30 PM',
      completed: true,
      icon: 'receipt-long',
    },
    {
      id: '2',
      title: 'Preparing Food',
      description: 'Restaurant is preparing your order',
      time: '2:35 PM',
      completed: true,
      icon: 'restaurant',
    },
    {
      id: '3',
      title: 'Out for Delivery',
      description: 'Driver picked up your order',
      time: '2:45 PM',
      completed: true,
      icon: 'delivery-dining',
    },
    {
      id: '4',
      title: 'Nearby',
      description: 'Driver is 2 min away',
      time: 'In progress',
      completed: false,
      icon: 'location-on',
    },
    {
      id: '5',
      title: 'Delivered',
      description: 'Enjoy your meal!',
      time: 'Expected 3:00 PM',
      completed: false,
      icon: 'check-circle',
    },
  ];

  useEffect(() => {
    // Animate progress bar
    Animated.timing(progressAnim, {
      toValue: currentStep,
      duration: 1000,
      useNativeDriver: false,
    }).start();
  }, [currentStep]);

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, deliverySteps.length - 1],
    outputRange: ['0%', '100%'],
  });

  const callDriver = () => {
    Linking.openURL(`tel:${deliveryPerson.phone}`);
  };

  const messageDriver = () => {
    Linking.openURL(`sms:${deliveryPerson.phone}`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Track Order</Text>
          <Text style={styles.headerSubtitle}>{orderDetails.orderId}</Text>
        </View>
        <TouchableOpacity style={styles.moreButton}>
          <MaterialIcons name="more-vert" size={24} color="#333" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Enhanced Interactive Map View */}
        <View style={styles.mapContainer}>
          <View style={styles.mapView}>
            {/* Animated Background with Grid */}
            <View style={styles.mapGridContainer}>
              {[...Array(10)].map((_, i) => (
                <View key={`v${i}`} style={styles.verticalGridLine} />
              ))}
            </View>
            <View style={styles.mapGridContainer}>
              {[...Array(8)].map((_, i) => (
                <View key={`h${i}`} style={styles.horizontalGridLine} />
              ))}
            </View>

            {/* Animated Route Path */}
            <View style={styles.routePath}>
              <View style={styles.routeSegment1} />
              <View style={styles.routeSegment2} />
            </View>

            {/* Restaurant Marker */}
            <View style={styles.restaurantPin}>
              <View style={[styles.pinCircle, styles.restaurantCircle]}>
                <MaterialIcons name="restaurant" size={20} color="#FFFFFF" />
              </View>
              <View style={[styles.pinTail, styles.restaurantTail]} />
              <View style={styles.pinLabel}>
                <Text style={styles.pinLabelText}>🍔 KFC</Text>
              </View>
            </View>

            {/* Delivery Person Marker (Animated) */}
            <Animated.View style={styles.deliveryPin}>
              <View style={styles.deliveryPulseOuter} />
              <View style={styles.deliveryPulseInner} />
              <View style={styles.deliveryCircle}>
                <MaterialIcons name="delivery-dining" size={24} color="#FFFFFF" />
              </View>
              <View style={styles.deliveryLabel}>
                <Text style={styles.deliveryLabelText}>🏍️ On the way</Text>
              </View>
            </Animated.View>

            {/* Customer Location Marker */}
            <View style={styles.customerPin}>
              <View style={[styles.pinCircle, styles.customerCircle]}>
                <MaterialIcons name="home" size={20} color="#FFFFFF" />
              </View>
              <View style={[styles.pinTail, styles.customerTail]} />
              <View style={styles.pinLabel}>
                <Text style={styles.pinLabelText}>📍 You</Text>
              </View>
            </View>

            {/* Map Decorations */}
            <View style={styles.mapDecor1} />
            <View style={styles.mapDecor2} />
            <View style={styles.mapDecor3} />

            {/* LIVE Badge */}
            <View style={styles.liveBadge}>
              <View style={styles.liveBlinkDot} />
              <Text style={styles.liveText}>LIVE TRACKING</Text>
            </View>

            {/* Map Info */}
            <View style={styles.mapInfo}>
              <MaterialIcons name="map" size={16} color="#999" />
              <Text style={styles.mapInfoText}>Colombo, Sri Lanka</Text>
            </View>
          </View>

          {/* Floating ETA Card */}
          <View style={styles.etaCard}>
            <View style={styles.etaLeft}>
              <MaterialIcons name="access-time" size={24} color="#FF6B35" />
              <View style={styles.etaText}>
                <Text style={styles.etaLabel}>Estimated Time</Text>
                <Text style={styles.etaTime}>{orderDetails.estimatedTime}</Text>
              </View>
            </View>
            <View style={styles.pulseContainer}>
              <View style={styles.pulse} />
              <MaterialIcons name="two-wheeler" size={24} color="#FFFFFF" />
            </View>
          </View>
        </View>

        {/* Delivery Person Card */}
        <View style={styles.driverCard}>
          <View style={styles.driverHeader}>
            <Text style={styles.driverTitle}>Your Delivery Partner</Text>
            <View style={styles.driverRating}>
              <MaterialIcons name="star" size={14} color="#FFD700" />
              <Text style={styles.ratingText}>{deliveryPerson.rating}</Text>
            </View>
          </View>

          <View style={styles.driverInfo}>
            <View style={styles.driverLeft}>
              <View style={styles.driverPhotoContainer}>
                <Image source={deliveryPerson.photo} style={styles.driverPhoto} />
                <View style={styles.onlineBadge}>
                  <View style={styles.onlineDot} />
                </View>
              </View>
              <View style={styles.driverDetails}>
                <Text style={styles.driverName}>{deliveryPerson.name}</Text>
                <Text style={styles.driverMeta}>
                  {deliveryPerson.deliveries}+ deliveries
                </Text>
                <View style={styles.vehicleInfo}>
                  <MaterialIcons name="two-wheeler" size={12} color="#999" />
                  <Text style={styles.vehicleNumber}>{deliveryPerson.vehicleNumber}</Text>
                </View>
              </View>
            </View>

            <View style={styles.driverActions}>
              <TouchableOpacity style={styles.actionButton} onPress={callDriver}>
                <View style={styles.actionIconContainer}>
                  <MaterialIcons name="phone" size={22} color="#4CAF50" />
                </View>
                <Text style={styles.actionLabel}>Call</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButton} onPress={messageDriver}>
                <View style={styles.actionIconContainer}>
                  <MaterialIcons name="message" size={22} color="#2196F3" />
                </View>
                <Text style={styles.actionLabel}>Message</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Delivery Progress */}
        <View style={styles.progressCard}>
          <Text style={styles.progressTitle}>Delivery Status</Text>

          {/* Progress Bar */}
          <View style={styles.progressBarContainer}>
            <View style={styles.progressBarBg}>
              <Animated.View 
                style={[
                  styles.progressBarFill,
                  { width: progressWidth }
                ]} 
              />
            </View>
          </View>

          {/* Steps */}
          <View style={styles.stepsContainer}>
            {deliverySteps.map((step, index) => (
              <View key={step.id} style={styles.stepRow}>
                <View style={styles.stepLeft}>
                  <View
                    style={[
                      styles.stepIconContainer,
                      step.completed && styles.stepIconCompleted,
                      index === currentStep && styles.stepIconCurrent,
                    ]}>
                    <MaterialIcons
                      name={step.icon}
                      size={20}
                      color={
                        step.completed
                          ? '#FFFFFF'
                          : index === currentStep
                          ? '#FF6B35'
                          : '#999'
                      }
                    />
                  </View>
                  {index < deliverySteps.length - 1 && (
                    <View
                      style={[
                        styles.stepLine,
                        step.completed && styles.stepLineCompleted,
                      ]}
                    />
                  )}
                </View>

                <View style={styles.stepContent}>
                  <Text
                    style={[
                      styles.stepTitle,
                      step.completed && styles.stepTitleCompleted,
                      index === currentStep && styles.stepTitleCurrent,
                    ]}>
                    {step.title}
                  </Text>
                  <Text style={styles.stepDescription}>{step.description}</Text>
                  <Text style={styles.stepTime}>{step.time}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Order Details */}
        <View style={styles.orderCard}>
          <Text style={styles.orderTitle}>Order Details</Text>

          <View style={styles.orderRow}>
            <View style={styles.orderLeft}>
              <MaterialIcons name="restaurant" size={20} color="#FF6B35" />
              <View style={styles.orderInfo}>
                <Text style={styles.orderLabel}>Restaurant</Text>
                <Text style={styles.orderValue}>{orderDetails.restaurant}</Text>
              </View>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.orderRow}>
            <View style={styles.orderLeft}>
              <MaterialIcons name="shopping-bag" size={20} color="#FF6B35" />
              <View style={styles.orderInfo}>
                <Text style={styles.orderLabel}>Items</Text>
                <Text style={styles.orderValue}>{orderDetails.items} items</Text>
              </View>
            </View>
            <Text style={styles.orderPrice}>₦{orderDetails.total.toLocaleString()}</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.orderRow}>
            <View style={styles.orderLeft}>
              <MaterialIcons name="location-on" size={20} color="#FF6B35" />
              <View style={styles.orderInfo}>
                <Text style={styles.orderLabel}>Delivery Address</Text>
                <Text style={styles.orderValue}>{orderDetails.deliveryAddress}</Text>
              </View>
            </View>
          </View>

          <TouchableOpacity 
            style={styles.viewDetailsButton}
            onPress={() => setModalVisible(true)}
            activeOpacity={0.7}>
            <Text style={styles.viewDetailsText}>View Full Order Details</Text>
            <MaterialIcons name="chevron-right" size={20} color="#FF6B35" />
          </TouchableOpacity>
        </View>

        {/* Help Section */}
        <TouchableOpacity 
          style={styles.helpCard}
          onPress={() => navigation.navigate('DriverChat')}
          activeOpacity={0.7}>
          <MaterialIcons name="help-outline" size={24} color="#FF6B35" />
          <View style={styles.helpText}>
            <Text style={styles.helpTitle}>Need Help?</Text>
            <Text style={styles.helpDescription}>
              Chat with your delivery driver
            </Text>
          </View>
          <View style={styles.helpButton}>
            <MaterialIcons name="chat" size={20} color="#FF6B35" />
          </View>
        </TouchableOpacity>
      </ScrollView>

      {/* Bottom Action */}
      <View style={styles.bottomAction}>
        <TouchableOpacity style={styles.cancelButton}>
          <MaterialIcons name="cancel" size={20} color="#F44336" />
          <Text style={styles.cancelText}>Cancel Order</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.shareButton}>
          <MaterialIcons name="share" size={20} color="#FF6B35" />
          <Text style={styles.shareText}>Share Tracking</Text>
        </TouchableOpacity>
      </View>

      {/* Order Details Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            {/* Modal Header */}
            <View style={styles.modalHeader}>
              <View style={styles.modalHeaderLeft}>
                <MaterialIcons name="receipt-long" size={24} color="#FF6B35" />
                <Text style={styles.modalTitle}>Order Details</Text>
              </View>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setModalVisible(false)}>
                <MaterialIcons name="close" size={24} color="#666" />
              </TouchableOpacity>
            </View>

            {/* Modal Drag Indicator */}
            <View style={styles.dragIndicator} />

            <ScrollView 
              style={styles.modalContent}
              showsVerticalScrollIndicator={false}>
              
              {/* Order ID & Status */}
              <View style={styles.modalOrderHeader}>
                <View style={styles.orderIdContainer}>
                  <Text style={styles.orderIdLabel}>Order ID</Text>
                  <Text style={styles.orderIdValue}>{orderDetails.orderId}</Text>
                </View>
                <View style={styles.orderStatusBadge}>
                  <View style={styles.statusDot} />
                  <Text style={styles.orderStatusText}>In Transit</Text>
                </View>
              </View>

              {/* Restaurant Info */}
              <View style={styles.modalSection}>
                <Text style={styles.sectionTitle}>Restaurant</Text>
                <View style={styles.restaurantCard}>
                  <Image 
                    source={require('../../assets/images/splash.png')}
                    style={styles.restaurantImage}
                  />
                  <View style={styles.restaurantInfo}>
                    <Text style={styles.restaurantName}>{orderDetails.restaurant}</Text>
                    <View style={styles.restaurantRating}>
                      <MaterialIcons name="star" size={16} color="#FFC107" />
                      <Text style={styles.modalRatingText}>4.5</Text>
                      <Text style={styles.ratingCount}>(2.5k reviews)</Text>
                    </View>
                  </View>
                  <TouchableOpacity style={styles.restaurantCallBtn}>
                    <MaterialIcons name="phone" size={20} color="#FF6B35" />
                  </TouchableOpacity>
                </View>
              </View>

              {/* Order Items */}
              <View style={styles.modalSection}>
                <Text style={styles.sectionTitle}>Items ({orderItems.length})</Text>
                {orderItems.map((item, index) => (
                  <View key={item.id} style={styles.itemCard}>
                    <View style={styles.itemImageContainer}>
                      <Image source={item.image} style={styles.itemImage} />
                      <View style={styles.itemQuantityBadge}>
                        <Text style={styles.itemQuantityText}>{item.quantity}x</Text>
                      </View>
                    </View>
                    <View style={styles.itemDetails}>
                      <Text style={styles.itemName}>{item.name}</Text>
                      {item.customization && (
                        <Text style={styles.itemCustomization}>
                          {item.customization}
                        </Text>
                      )}
                      <Text style={styles.itemPrice}>₨ {item.price}</Text>
                    </View>
                  </View>
                ))}
              </View>

              {/* Delivery Address */}
              <View style={styles.modalSection}>
                <Text style={styles.sectionTitle}>Delivery Address</Text>
                <View style={styles.addressCard}>
                  <View style={styles.addressIconContainer}>
                    <MaterialIcons name="location-on" size={24} color="#FF6B35" />
                  </View>
                  <View style={styles.addressDetails}>
                    <Text style={styles.addressType}>Home</Text>
                    <Text style={styles.addressText}>{orderDetails.deliveryAddress}</Text>
                  </View>
                </View>
              </View>

              {/* Payment Details */}
              <View style={styles.modalSection}>
                <Text style={styles.sectionTitle}>Payment Summary</Text>
                <View style={styles.paymentCard}>
                  <View style={styles.paymentRow}>
                    <Text style={styles.paymentLabel}>Subtotal</Text>
                    <Text style={styles.paymentValue}>₨ {pricing.subtotal}</Text>
                  </View>
                  <View style={styles.paymentRow}>
                    <Text style={styles.paymentLabel}>Delivery Fee</Text>
                    <Text style={styles.paymentValue}>₨ {pricing.deliveryFee}</Text>
                  </View>
                  <View style={styles.paymentRow}>
                    <Text style={styles.paymentLabel}>Service Fee</Text>
                    <Text style={styles.paymentValue}>₨ {pricing.serviceFee}</Text>
                  </View>
                  <View style={styles.paymentRow}>
                    <Text style={styles.paymentLabel}>Discount</Text>
                    <Text style={styles.paymentDiscount}>-₨ {pricing.discount}</Text>
                  </View>
                  <View style={styles.paymentDivider} />
                  <View style={styles.paymentRow}>
                    <Text style={styles.paymentTotalLabel}>Total</Text>
                    <Text style={styles.paymentTotalValue}>₨ {pricing.total}</Text>
                  </View>
                </View>
              </View>

              {/* Payment Method */}
              <View style={styles.modalSection}>
                <Text style={styles.sectionTitle}>Payment Method</Text>
                <View style={styles.paymentMethodCard}>
                  <View style={styles.paymentMethodIcon}>
                    <MaterialIcons name="account-balance-wallet" size={24} color="#4CAF50" />
                  </View>
                  <View style={styles.paymentMethodDetails}>
                    <Text style={styles.paymentMethodName}>Cash on Delivery</Text>
                    <Text style={styles.paymentMethodDesc}>Pay when you receive</Text>
                  </View>
                  <View style={styles.paymentMethodBadge}>
                    <MaterialIcons name="check-circle" size={20} color="#4CAF50" />
                  </View>
                </View>
              </View>

              {/* Extra spacing at bottom */}
              <View style={{height: 20}} />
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
    backgroundColor: '#F8F8F8',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
  moreButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollView: {
    flex: 1,
  },
  mapContainer: {
    height: 280,
    backgroundColor: '#E8E8E8',
    position: 'relative',
  },
  mapView: {
    flex: 1,
    backgroundColor: '#E8F5E9',
    position: 'relative',
    overflow: 'hidden',
  },
  mapGridContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  verticalGridLine: {
    width: 1,
    height: '100%',
    backgroundColor: '#C8E6C9',
    opacity: 0.5,
  },
  horizontalGridLine: {
    width: '100%',
    height: 1,
    backgroundColor: '#C8E6C9',
    opacity: 0.5,
    position: 'absolute',
  },
  routePath: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  routeSegment1: {
    position: 'absolute',
    top: '25%',
    left: '15%',
    width: '40%',
    height: 4,
    backgroundColor: '#4CAF50',
    borderRadius: 2,
    transform: [{rotate: '25deg'}],
  },
  routeSegment2: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: '35%',
    height: 4,
    backgroundColor: '#FF6B35',
    borderRadius: 2,
    transform: [{rotate: '20deg'}],
  },
  restaurantPin: {
    position: 'absolute',
    top: '18%',
    left: '12%',
    alignItems: 'center',
  },
  pinCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 3},
    shadowOpacity: 0.3,
    shadowRadius: 6,
    borderWidth: 4,
    borderColor: '#FFFFFF',
  },
  restaurantCircle: {
    backgroundColor: '#4CAF50',
  },
  customerCircle: {
    backgroundColor: '#2196F3',
  },
  pinTail: {
    width: 0,
    height: 0,
    borderLeftWidth: 10,
    borderRightWidth: 10,
    borderTopWidth: 15,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    marginTop: -2,
  },
  restaurantTail: {
    borderTopColor: '#4CAF50',
  },
  customerTail: {
    borderTopColor: '#2196F3',
  },
  pinLabel: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    marginTop: 4,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  pinLabelText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#333',
  },
  deliveryPin: {
    position: 'absolute',
    top: '48%',
    left: '52%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  deliveryPulseOuter: {
    position: 'absolute',
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#FF6B35',
    opacity: 0.2,
  },
  deliveryPulseInner: {
    position: 'absolute',
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FF6B35',
    opacity: 0.3,
  },
  deliveryCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#FF6B35',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.4,
    shadowRadius: 8,
    borderWidth: 4,
    borderColor: '#FFFFFF',
  },
  deliveryLabel: {
    backgroundColor: '#FF6B35',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    marginTop: 8,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  deliveryLabelText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  customerPin: {
    position: 'absolute',
    top: '70%',
    right: '12%',
    alignItems: 'center',
  },
  mapDecor1: {
    position: 'absolute',
    top: '10%',
    right: '20%',
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#81C784',
    opacity: 0.3,
  },
  mapDecor2: {
    position: 'absolute',
    bottom: '15%',
    left: '25%',
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#A5D6A7',
    opacity: 0.3,
  },
  mapDecor3: {
    position: 'absolute',
    top: '55%',
    left: '15%',
    width: 25,
    height: 25,
    borderRadius: 12.5,
    backgroundColor: '#66BB6A',
    opacity: 0.3,
  },
  mapInfo: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  mapInfoText: {
    fontSize: 11,
    color: '#666',
    marginLeft: 4,
    fontWeight: '500',
  },
  liveBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F44336',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  liveBlinkDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FFFFFF',
    marginRight: 6,
  },
  liveText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  etaCard: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    right: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.15,
    shadowRadius: 12,
  },
  etaLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  etaText: {
    marginLeft: 12,
  },
  etaLabel: {
    fontSize: 12,
    color: '#999',
    fontWeight: '500',
  },
  etaTime: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 2,
  },
  pulseContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#FF6B35',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  pulse: {
    position: 'absolute',
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#FF6B35',
    opacity: 0.3,
  },
  driverCard: {
    backgroundColor: '#FFFFFF',
    margin: 16,
    borderRadius: 16,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  driverHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  driverTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  driverRating: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF8E1',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  ratingText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#333',
    marginLeft: 4,
  },
  driverInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  driverLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  driverPhotoContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    position: 'relative',
  },
  driverPhoto: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#E0E0E0',
  },
  onlineBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  onlineDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#4CAF50',
  },
  driverDetails: {
    marginLeft: 12,
    flex: 1,
  },
  driverName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  driverMeta: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4,
  },
  vehicleInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  vehicleNumber: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
    fontWeight: '500',
  },
  driverActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    alignItems: 'center',
  },
  actionIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  actionLabel: {
    fontSize: 11,
    color: '#666',
    fontWeight: '500',
  },
  progressCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 16,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  progressTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  progressBarContainer: {
    marginBottom: 24,
  },
  progressBarBg: {
    height: 6,
    backgroundColor: '#F0F0F0',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: 6,
    backgroundColor: '#FF6B35',
    borderRadius: 3,
  },
  stepsContainer: {
    marginTop: 8,
  },
  stepRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  stepLeft: {
    alignItems: 'center',
    marginRight: 16,
  },
  stepIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#E0E0E0',
  },
  stepIconCompleted: {
    backgroundColor: '#FF6B35',
    borderColor: '#FF6B35',
  },
  stepIconCurrent: {
    backgroundColor: '#FFFFFF',
    borderColor: '#FF6B35',
    borderWidth: 3,
  },
  stepLine: {
    width: 2,
    flex: 1,
    backgroundColor: '#E0E0E0',
    marginVertical: 4,
  },
  stepLineCompleted: {
    backgroundColor: '#FF6B35',
  },
  stepContent: {
    flex: 1,
    paddingBottom: 16,
  },
  stepTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#999',
    marginBottom: 4,
  },
  stepTitleCompleted: {
    color: '#333',
    fontWeight: 'bold',
  },
  stepTitleCurrent: {
    color: '#FF6B35',
    fontWeight: 'bold',
  },
  stepDescription: {
    fontSize: 13,
    color: '#999',
    marginBottom: 4,
  },
  stepTime: {
    fontSize: 12,
    color: '#BDBDBD',
    fontWeight: '500',
  },
  orderCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 16,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  orderTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  orderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  orderLeft: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    flex: 1,
  },
  orderInfo: {
    marginLeft: 12,
    flex: 1,
  },
  orderLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4,
  },
  orderValue: {
    fontSize: 14,
    color: '#333',
    fontWeight: '600',
  },
  orderPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FF6B35',
  },
  divider: {
    height: 1,
    backgroundColor: '#F0F0F0',
  },
  viewDetailsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
    paddingVertical: 12,
    backgroundColor: '#FFF8F0',
    borderRadius: 12,
  },
  viewDetailsText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FF6B35',
    marginRight: 4,
  },
  helpCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  helpText: {
    flex: 1,
    marginLeft: 12,
  },
  helpTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  helpDescription: {
    fontSize: 12,
    color: '#999',
  },
  helpButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFF8F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomAction: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: '#FFEBEE',
  },
  cancelText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#F44336',
    marginLeft: 8,
  },
  shareButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: '#FFF8F0',
  },
  shareText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FF6B35',
    marginLeft: 8,
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    maxHeight: '90%',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: -4},
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  modalHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 12,
  },
  closeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dragIndicator: {
    width: 40,
    height: 4,
    backgroundColor: '#E0E0E0',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 12,
  },
  modalContent: {
    paddingHorizontal: 20,
  },
  modalOrderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFF8F0',
    padding: 16,
    borderRadius: 16,
    marginBottom: 20,
  },
  orderIdContainer: {
    flex: 1,
  },
  orderIdLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4,
  },
  orderIdValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FF6B35',
  },
  orderStatusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#4CAF50',
    marginRight: 6,
  },
  orderStatusText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#4CAF50',
  },
  modalSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  restaurantCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F8F8',
    padding: 12,
    borderRadius: 16,
  },
  restaurantImage: {
    width: 60,
    height: 60,
    borderRadius: 12,
    backgroundColor: '#E0E0E0',
  },
  restaurantInfo: {
    flex: 1,
    marginLeft: 12,
  },
  restaurantName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  restaurantRating: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  modalRatingText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginLeft: 4,
  },
  ratingCount: {
    fontSize: 12,
    color: '#999',
    marginLeft: 6,
  },
  restaurantCallBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFF8F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemCard: {
    flexDirection: 'row',
    backgroundColor: '#F8F8F8',
    padding: 12,
    borderRadius: 16,
    marginBottom: 12,
  },
  itemImageContainer: {
    position: 'relative',
  },
  itemImage: {
    width: 70,
    height: 70,
    borderRadius: 12,
    backgroundColor: '#E0E0E0',
  },
  itemQuantityBadge: {
    position: 'absolute',
    top: -6,
    right: -6,
    backgroundColor: '#FF6B35',
    borderRadius: 12,
    minWidth: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  itemQuantityText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  itemDetails: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  itemName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  itemCustomization: {
    fontSize: 12,
    color: '#999',
    marginBottom: 6,
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FF6B35',
  },
  addressCard: {
    flexDirection: 'row',
    backgroundColor: '#F8F8F8',
    padding: 16,
    borderRadius: 16,
  },
  addressIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFF8F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addressDetails: {
    flex: 1,
    marginLeft: 12,
  },
  addressType: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FF6B35',
    marginBottom: 4,
  },
  addressText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  paymentCard: {
    backgroundColor: '#F8F8F8',
    padding: 16,
    borderRadius: 16,
  },
  paymentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  paymentLabel: {
    fontSize: 14,
    color: '#666',
  },
  paymentValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  paymentDiscount: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4CAF50',
  },
  paymentDivider: {
    height: 1,
    backgroundColor: '#E0E0E0',
    marginVertical: 8,
  },
  paymentTotalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  paymentTotalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FF6B35',
  },
  paymentMethodCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F8F8',
    padding: 16,
    borderRadius: 16,
  },
  paymentMethodIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#E8F5E9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  paymentMethodDetails: {
    flex: 1,
    marginLeft: 12,
  },
  paymentMethodName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  paymentMethodDesc: {
    fontSize: 13,
    color: '#999',
  },
  paymentMethodBadge: {
    marginLeft: 12,
  },
});

export default OrderTrackingScreen;
