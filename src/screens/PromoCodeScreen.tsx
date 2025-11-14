import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  TextInput,
  Modal,
  Alert,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

interface PromoCodeScreenProps {
  navigation: any;
}

const PromoCodeScreen = ({ navigation }: PromoCodeScreenProps) => {
  const [isAddPromoModalVisible, setIsAddPromoModalVisible] = useState(false);
  const [promoCodeInput, setPromoCodeInput] = useState('');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const promoCodes = [
    {
      id: '1',
      code: 'FIRST50',
      discount: '50% OFF',
      description: 'First order special discount',
      minOrder: 'Min order: Rs. 500',
      validUntil: 'Valid until: Dec 31, 2025',
      type: 'Percentage',
      status: 'Active',
      color: '#FF6B35',
    },
    {
      id: '2',
      code: 'FREESHIP',
      discount: 'FREE DELIVERY',
      description: 'Free delivery on all orders',
      minOrder: 'Min order: Rs. 1,000',
      validUntil: 'Valid until: Nov 30, 2025',
      type: 'Free Shipping',
      status: 'Active',
      color: '#2D7A5F',
    },
    {
      id: '3',
      code: 'WEEKEND20',
      discount: '20% OFF',
      description: 'Weekend special offer',
      minOrder: 'Min order: Rs. 800',
      validUntil: 'Valid on: Sat-Sun',
      type: 'Percentage',
      status: 'Active',
      color: '#8B5CF6',
    },
    {
      id: '4',
      code: 'NEWUSER100',
      discount: 'Rs. 100 OFF',
      description: 'New user welcome bonus',
      minOrder: 'Min order: Rs. 600',
      validUntil: 'Valid until: Dec 15, 2025',
      type: 'Fixed Amount',
      status: 'Active',
      color: '#F59E0B',
    },
    {
      id: '5',
      code: 'LUNCH15',
      discount: '15% OFF',
      description: 'Lunchtime deals',
      minOrder: 'Min order: Rs. 400',
      validUntil: 'Valid: 11AM - 2PM',
      type: 'Percentage',
      status: 'Active',
      color: '#EC4899',
    },
    {
      id: '6',
      code: 'SAVE200',
      discount: 'Rs. 200 OFF',
      description: 'Special savings offer',
      minOrder: 'Min order: Rs. 1,500',
      validUntil: 'Valid until: Nov 20, 2025',
      type: 'Fixed Amount',
      status: 'Expired',
      color: '#9CA3AF',
    },
  ];

  const handleCopyCode = (code: string) => {
    setCopiedCode(code);
    Alert.alert('Copied!', `Code "${code}" copied to clipboard`);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const handleApplyPromo = (code: string) => {
    Alert.alert('Success', `Promo code "${code}" applied successfully!`);
  };

  const handleAddPromoCode = () => {
    if (!promoCodeInput.trim()) {
      Alert.alert('Error', 'Please enter a promo code');
      return;
    }
    Alert.alert('Success', `Promo code "${promoCodeInput}" added successfully!`);
    setPromoCodeInput('');
    setIsAddPromoModalVisible(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation && navigation.goBack && navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>Promo Codes</Text>
          <Text style={styles.headerSubtitle}>Save more on your orders</Text>
        </View>
        <TouchableOpacity 
          style={styles.addButton}
          onPress={() => setIsAddPromoModalVisible(true)}>
          <MaterialIcons name="add" size={24} color="#FF6B35" />
        </TouchableOpacity>
      </View>

      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        
        {/* Stats Section */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <View style={styles.statIconContainer}>
              <MaterialIcons name="local-offer" size={24} color="#FF6B35" />
            </View>
            <Text style={styles.statNumber}>{promoCodes.filter(p => p.status === 'Active').length}</Text>
            <Text style={styles.statLabel}>Active Codes</Text>
          </View>
          <View style={styles.statCard}>
            <View style={styles.statIconContainer}>
              <MaterialIcons name="savings" size={24} color="#2D7A5F" />
            </View>
            <Text style={styles.statNumber}>Rs. 850</Text>
            <Text style={styles.statLabel}>Total Saved</Text>
          </View>
        </View>

        {/* Promo Codes List */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Available Codes</Text>
          <View style={styles.sectionBadge}>
            <Text style={styles.sectionBadgeText}>{promoCodes.filter(p => p.status === 'Active').length} Active</Text>
          </View>
        </View>

        {promoCodes.map((promo) => (
          <View key={promo.id} style={styles.promoCard}>
            {/* Promo Card Header */}
            <View style={styles.promoCardHeader}>
              <View style={styles.promoLeft}>
                <View style={[styles.promoIconContainer, { backgroundColor: promo.color + '20' }]}>
                  <MaterialIcons 
                    name={
                      promo.type === 'Free Shipping' ? 'local-shipping' :
                      promo.type === 'Percentage' ? 'percent' : 'money-off'
                    } 
                    size={24} 
                    color={promo.color} 
                  />
                </View>
                <View style={styles.promoInfo}>
                  <Text style={styles.promoCode}>{promo.code}</Text>
                  <Text style={[styles.promoDiscount, { color: promo.color }]}>{promo.discount}</Text>
                </View>
              </View>
              <View style={[styles.statusBadge, promo.status === 'Expired' && styles.expiredBadge]}>
                <Text style={[styles.statusText, promo.status === 'Expired' && styles.expiredText]}>
                  {promo.status}
                </Text>
              </View>
            </View>

            {/* Promo Card Body */}
            <View style={styles.promoCardBody}>
              <Text style={styles.promoDescription}>{promo.description}</Text>
              <View style={styles.promoDetails}>
                <View style={styles.promoDetailRow}>
                  <MaterialIcons name="shopping-bag" size={14} color="#666" />
                  <Text style={styles.promoDetailText}>{promo.minOrder}</Text>
                </View>
                <View style={styles.promoDetailRow}>
                  <MaterialIcons name="schedule" size={14} color="#666" />
                  <Text style={styles.promoDetailText}>{promo.validUntil}</Text>
                </View>
              </View>
            </View>

            {/* Promo Card Footer */}
            {promo.status === 'Active' && (
              <View style={styles.promoCardFooter}>
                <TouchableOpacity 
                  style={styles.copyButton}
                  onPress={() => handleCopyCode(promo.code)}>
                  <MaterialIcons 
                    name={copiedCode === promo.code ? "check" : "content-copy"} 
                    size={18} 
                    color={copiedCode === promo.code ? "#2D7A5F" : "#FF6B35"} 
                  />
                  <Text style={styles.copyButtonText}>
                    {copiedCode === promo.code ? 'Copied!' : 'Copy Code'}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.applyButton}
                  onPress={() => handleApplyPromo(promo.code)}>
                  <Text style={styles.applyButtonText}>Apply Now</Text>
                  <MaterialIcons name="arrow-forward" size={18} color="#fff" />
                </TouchableOpacity>
              </View>
            )}

            {/* Dashed Border for Cut Effect */}
            <View style={styles.cutLine} />
          </View>
        ))}

        {/* Bottom Spacing */}
        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* Add Promo Code Modal */}
      <Modal
        visible={isAddPromoModalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setIsAddPromoModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            {/* Modal Header */}
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Add Promo Code</Text>
              <TouchableOpacity onPress={() => setIsAddPromoModalVisible(false)}>
                <MaterialIcons name="close" size={24} color="#333" />
              </TouchableOpacity>
            </View>

            {/* Modal Content */}
            <ScrollView style={styles.modalContent}>
              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Enter Promo Code</Text>
                <View style={styles.inputWrapper}>
                  <MaterialIcons name="local-offer" size={20} color="#999" style={styles.inputIcon} />
                  <TextInput
                    style={styles.textInput}
                    placeholder="e.g., SAVE50, FREESHIP"
                    placeholderTextColor="#999"
                    value={promoCodeInput}
                    onChangeText={setPromoCodeInput}
                    autoCapitalize="characters"
                  />
                </View>
                <Text style={styles.inputHint}>
                  Enter a valid promo code to get instant discounts
                </Text>
              </View>

              {/* Info Card */}
              <View style={styles.infoCard}>
                <MaterialIcons name="info-outline" size={20} color="#FF6B35" />
                <Text style={styles.infoText}>
                  Promo codes are case-sensitive. Make sure to enter them exactly as shown.
                </Text>
              </View>
            </ScrollView>

            {/* Modal Footer */}
            <View style={styles.modalFooter}>
              <TouchableOpacity 
                style={styles.cancelButton}
                onPress={() => {
                  setPromoCodeInput('');
                  setIsAddPromoModalVisible(false);
                }}>
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.saveButton}
                onPress={handleAddPromoCode}>
                <Text style={styles.saveButtonText}>Add Code</Text>
              </TouchableOpacity>
            </View>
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
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E8E8E8',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F8F9FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitleContainer: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  addButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFF5F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  statIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FFF5F0',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#333',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
  },
  sectionBadge: {
    backgroundColor: '#FFF5F0',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  sectionBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FF6B35',
  },
  promoCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  promoCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  promoLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  promoIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  promoInfo: {
    flex: 1,
  },
  promoCode: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    letterSpacing: 1,
  },
  promoDiscount: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 2,
  },
  statusBadge: {
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  expiredBadge: {
    backgroundColor: '#F5F5F5',
  },
  statusText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#2D7A5F',
  },
  expiredText: {
    color: '#999',
  },
  promoCardBody: {
    padding: 16,
  },
  promoDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
    lineHeight: 20,
  },
  promoDetails: {
    gap: 8,
  },
  promoDetailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  promoDetailText: {
    fontSize: 13,
    color: '#666',
  },
  promoCardFooter: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  copyButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#FFF5F0',
    borderWidth: 1,
    borderColor: '#FF6B35',
    gap: 6,
  },
  copyButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FF6B35',
  },
  applyButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#FF6B35',
    gap: 6,
  },
  applyButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },
  cutLine: {
    height: 1,
    backgroundColor: 'transparent',
    borderTopWidth: 2,
    borderTopColor: '#F0F0F0',
    borderStyle: 'dashed',
    position: 'absolute',
    top: '50%',
    left: 0,
    right: 0,
  },
  
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E8E8E8',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
  },
  modalContent: {
    padding: 20,
  },
  inputContainer: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E8E8E8',
    paddingHorizontal: 12,
  },
  inputIcon: {
    marginRight: 8,
  },
  textInput: {
    flex: 1,
    fontSize: 15,
    color: '#333',
    paddingVertical: 14,
  },
  inputHint: {
    fontSize: 12,
    color: '#999',
    marginTop: 6,
  },
  infoCard: {
    flexDirection: 'row',
    backgroundColor: '#FFF5F0',
    padding: 12,
    borderRadius: 12,
    gap: 10,
  },
  infoText: {
    flex: 1,
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
  },
  modalFooter: {
    flexDirection: 'row',
    padding: 20,
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: '#E8E8E8',
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: '#F8F9FA',
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#666',
  },
  saveButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: '#FF6B35',
    alignItems: 'center',
  },
  saveButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#fff',
  },
  bottomSpacing: {
    height: 20,
  },
});

export default PromoCodeScreen;
