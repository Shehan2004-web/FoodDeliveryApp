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
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

interface CheckoutScreenProps {
  navigation: any;
}

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: any;
}

interface Address {
  id: string;
  label: string;
  phone: string;
  address: string;
}

const CheckoutScreen = ({ navigation }: CheckoutScreenProps) => {
  const [selectedAddress, setSelectedAddress] = useState('home');
  const [selectedPayment, setSelectedPayment] = useState('mastercard');
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [newAddress, setNewAddress] = useState({
    label: '',
    address: '',
    district: '',
    province: '',
    city: '',
    postalCode: '',
    mobile: '',
  });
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
      quantity: 1,
      image: require('../../assets/images/splash.png'),
    },
    {
      id: '3',
      name: 'Cucumber Salad',
      price: 12.00,
      quantity: 1,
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

  const calculateSubtotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const addresses = [
    {
      id: 'home',
      label: 'Home',
      phone: '(675) 876-785',
      address: 'Sadia Villa, Habiganj',
    },
    {
      id: 'office',
      label: 'Office',
      phone: '(217) 555-0113',
      address: '8391 Elgin St. Habiganj',
    },
  ];

  const paymentMethods = [
    {
      id: 'mastercard',
      label: 'Master Card',
      icon: 'credit-card',
      iconType: 'material',
      color: '#EB001B',
    },
    {
      id: 'visa',
      label: 'Visa Card',
      icon: 'credit-card',
      iconType: 'material',
      color: '#1A1F71',
    },
    {
      id: 'cod',
      label: 'Cash on Delivery',
      icon: 'local-atm',
      iconType: 'material',
      color: '#2D7A5F',
    },
  ];

  const subtotal = calculateSubtotal();
  const total = subtotal;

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
        <Text style={styles.headerTitle}>Checkout</Text>
        <View style={styles.cartBadgeContainer}>
          <MaterialIcons name="shopping-bag" size={24} color="#2D7A5F" />
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{cartItems.length}</Text>
          </View>
        </View>
      </View>

      <ScrollView 
        style={styles.scrollView} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        
        {/* Order Items */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Order Items</Text>
          
          {cartItems.map((item) => (
            <View key={item.id} style={styles.orderItem}>
              <Image source={item.image} style={styles.orderItemImage} />
              
              <View style={styles.orderItemDetails}>
                <Text style={styles.orderItemName}>{item.name}</Text>
                <Text style={styles.orderItemPrice}>${item.price.toFixed(2)}</Text>
              </View>

              <View style={styles.quantityContainer}>
                <TouchableOpacity
                  style={styles.quantityButton}
                  onPress={() => updateQuantity(item.id, false)}>
                  <MaterialIcons name="remove" size={14} color="#FFFFFF" />
                </TouchableOpacity>
                <Text style={styles.quantityText}>{item.quantity}</Text>
                <TouchableOpacity
                  style={styles.quantityButton}
                  onPress={() => updateQuantity(item.id, true)}>
                  <MaterialIcons name="add" size={14} color="#FFFFFF" />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
        
        {/* Shipping Address */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Shipping to</Text>
          
          {addresses.map((address) => (
            <TouchableOpacity
              key={address.id}
              style={[
                styles.addressCard,
                selectedAddress === address.id && styles.addressCardSelected
              ]}
              onPress={() => setSelectedAddress(address.id)}>
              <View style={styles.radioButton}>
                {selectedAddress === address.id && (
                  <View style={styles.radioButtonInner} />
                )}
              </View>
              <View style={styles.addressContent}>
                <View style={styles.addressHeader}>
                  <Text style={styles.addressLabel}>{address.label}</Text>
                  <TouchableOpacity style={styles.editButton}>
                    <MaterialIcons name="edit" size={18} color="#666" />
                  </TouchableOpacity>
                </View>
                <Text style={styles.addressPhone}>{address.phone}</Text>
                <Text style={styles.addressText}>{address.address}</Text>
              </View>
            </TouchableOpacity>
          ))}
          
          {/* Add New Address Button */}
          <TouchableOpacity 
            style={styles.addAddressButton}
            onPress={() => setShowAddressModal(true)}>
            <MaterialIcons name="add-circle-outline" size={24} color="#2D7A5F" />
            <Text style={styles.addAddressText}>Add New Address</Text>
          </TouchableOpacity>
        </View>

        {/* Payment Method */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Payment Method</Text>
          
          {paymentMethods.map((method) => (
            <TouchableOpacity
              key={method.id}
              style={styles.paymentCard}
              onPress={() => setSelectedPayment(method.id)}>
              <View style={styles.paymentLeft}>
                <View style={[styles.paymentIconContainer, { backgroundColor: method.color }]}>
                  {method.iconType === 'material' ? (
                    <MaterialIcons name={method.icon} size={20} color="#FFFFFF" />
                  ) : (
                    <MaterialCommunityIcons name={method.icon} size={20} color="#FFFFFF" />
                  )}
                </View>
                <Text style={styles.paymentLabel}>{method.label}</Text>
              </View>
              <View style={styles.radioButton}>
                {selectedPayment === method.id && (
                  <View style={styles.radioButtonInner} />
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Price Summary */}
        <View style={styles.priceSection}>
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Sub total</Text>
            <Text style={styles.priceValue}>${subtotal.toFixed(2)}</Text>
          </View>
          <View style={styles.dashedLine} />
          <View style={[styles.priceRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>${total.toFixed(2)}</Text>
          </View>
        </View>
      </ScrollView>

      {/* Place Order Button */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.orderButton}>
          <Text style={styles.orderButtonText}>Place to Order</Text>
        </TouchableOpacity>
      </View>

      {/* Add Address Modal */}
      <Modal
        visible={showAddressModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowAddressModal(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Add New Address</Text>
              <TouchableOpacity onPress={() => setShowAddressModal(false)}>
                <MaterialIcons name="close" size={24} color="#333" />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={styles.formGroup}>
                <Text style={styles.formLabel}>Address Label (e.g., Home, Office)</Text>
                <TextInput
                  style={styles.formInput}
                  placeholder="Enter label"
                  value={newAddress.label}
                  onChangeText={(text) => setNewAddress({...newAddress, label: text})}
                />
              </View>

              <View style={styles.formGroup}>
                <Text style={styles.formLabel}>Address</Text>
                <TextInput
                  style={[styles.formInput, styles.formTextArea]}
                  placeholder="Enter street address"
                  multiline
                  numberOfLines={3}
                  value={newAddress.address}
                  onChangeText={(text) => setNewAddress({...newAddress, address: text})}
                />
              </View>

              <View style={styles.formGroup}>
                <Text style={styles.formLabel}>City</Text>
                <TextInput
                  style={styles.formInput}
                  placeholder="Enter city"
                  value={newAddress.city}
                  onChangeText={(text) => setNewAddress({...newAddress, city: text})}
                />
              </View>

              <View style={styles.formGroup}>
                <Text style={styles.formLabel}>District</Text>
                <TextInput
                  style={styles.formInput}
                  placeholder="Enter district"
                  value={newAddress.district}
                  onChangeText={(text) => setNewAddress({...newAddress, district: text})}
                />
              </View>

              <View style={styles.formGroup}>
                <Text style={styles.formLabel}>Province</Text>
                <TextInput
                  style={styles.formInput}
                  placeholder="Enter province"
                  value={newAddress.province}
                  onChangeText={(text) => setNewAddress({...newAddress, province: text})}
                />
              </View>

              <View style={styles.formGroup}>
                <Text style={styles.formLabel}>Postal Code</Text>
                <TextInput
                  style={styles.formInput}
                  placeholder="Enter postal code"
                  keyboardType="number-pad"
                  value={newAddress.postalCode}
                  onChangeText={(text) => setNewAddress({...newAddress, postalCode: text})}
                />
              </View>

              <View style={styles.formGroup}>
                <Text style={styles.formLabel}>Mobile Number</Text>
                <TextInput
                  style={styles.formInput}
                  placeholder="Enter mobile number"
                  keyboardType="phone-pad"
                  value={newAddress.mobile}
                  onChangeText={(text) => setNewAddress({...newAddress, mobile: text})}
                />
              </View>

              <TouchableOpacity 
                style={styles.saveAddressButton}
                onPress={() => {
                  // Here you would save the address
                  setShowAddressModal(false);
                  setNewAddress({
                    label: '',
                    address: '',
                    district: '',
                    province: '',
                    city: '',
                    postalCode: '',
                    mobile: '',
                  });
                }}>
                <Text style={styles.saveAddressButtonText}>Save Address</Text>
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
    backgroundColor: '#F5F5F5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E8E8E8',
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
  },
  cartBadgeContainer: {
    position: 'relative',
    padding: 4,
  },
  badge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: '#2D7A5F',
    borderRadius: 10,
    width: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  section: {
    marginTop: 20,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    marginBottom: 16,
  },
  addressCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: '#E8E8E8',
  },
  addressCardSelected: {
    borderColor: '#2D7A5F',
    backgroundColor: '#F0F9F6',
  },
  radioButton: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    marginTop: 2,
  },
  radioButtonInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#333',
  },
  addressContent: {
    flex: 1,
  },
  addressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  addressLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
  },
  editButton: {
    padding: 4,
  },
  addressPhone: {
    fontSize: 13,
    color: '#666',
    marginBottom: 4,
  },
  addressText: {
    fontSize: 13,
    color: '#666',
  },
  paymentCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },
  paymentLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  paymentIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  paymentLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
  },
  priceSection: {
    backgroundColor: '#FFFFFF',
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
    color: '#666',
  },
  priceValue: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
  },
  dashedLine: {
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: '#E8E8E8',
    marginVertical: 8,
  },
  totalRow: {
    marginBottom: 0,
    marginTop: 4,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
  },
  buttonContainer: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#E8E8E8',
  },
  orderButton: {
    backgroundColor: '#2D7A5F',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  orderButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  // Order Items Styles
  orderItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },
  orderItemImage: {
    width: 50,
    height: 50,
    borderRadius: 10,
    backgroundColor: '#F5F5F5',
  },
  orderItemDetails: {
    flex: 1,
    marginLeft: 12,
  },
  orderItemName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  orderItemPrice: {
    fontSize: 13,
    fontWeight: '600',
    color: '#666',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2D7A5F',
    borderRadius: 16,
    paddingHorizontal: 6,
    paddingVertical: 3,
  },
  quantityButton: {
    padding: 3,
  },
  quantityText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
    marginHorizontal: 10,
    minWidth: 18,
    textAlign: 'center',
  },
  // Add Address Button
  addAddressButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F0F9F6',
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    borderColor: '#2D7A5F',
    borderStyle: 'dashed',
  },
  addAddressText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#2D7A5F',
    marginLeft: 8,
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
    marginBottom: 24,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
  },
  formGroup: {
    marginBottom: 20,
  },
  formLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  formInput: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    color: '#333',
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },
  formTextArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  saveAddressButton: {
    backgroundColor: '#2D7A5F',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 20,
  },
  saveAddressButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});

export default CheckoutScreen;
