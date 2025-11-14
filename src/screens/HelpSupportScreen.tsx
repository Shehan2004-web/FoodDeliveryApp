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
  Linking,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

interface HelpSupportScreenProps {
  navigation: any;
}

const HelpSupportScreen = ({ navigation }: HelpSupportScreenProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedFaq, setExpandedFaq] = useState<string | null>(null);
  const [isContactModalVisible, setIsContactModalVisible] = useState(false);
  const [selectedContactMethod, setSelectedContactMethod] = useState('');
  const [messageText, setMessageText] = useState('');
  const [emailText, setEmailText] = useState('');
  const [subjectText, setSubjectText] = useState('');

  const helpCategories = [
    {
      id: '1',
      icon: 'shopping-bag',
      title: 'Orders',
      description: 'Track, modify or cancel orders',
      color: '#FF6B35',
      backgroundColor: '#FFF5F0',
    },
    {
      id: '2',
      icon: 'payment',
      title: 'Payments',
      description: 'Payment methods & refunds',
      color: '#2D7A5F',
      backgroundColor: '#F0F9F6',
    },
    {
      id: '3',
      icon: 'local-shipping',
      title: 'Delivery',
      description: 'Delivery status & issues',
      color: '#8B5CF6',
      backgroundColor: '#F5F3FF',
    },
    {
      id: '4',
      icon: 'account-circle',
      title: 'Account',
      description: 'Manage your account settings',
      color: '#F59E0B',
      backgroundColor: '#FFFBEB',
    },
  ];

  const faqs = [
    {
      id: '1',
      question: 'How do I track my order?',
      answer: 'You can track your order in real-time by going to the Orders section and selecting the active order. You\'ll see the current status and estimated delivery time.',
      category: 'Orders',
    },
    {
      id: '2',
      question: 'What payment methods do you accept?',
      answer: 'We accept Visa, Mastercard, and Cash on Delivery (COD). You can add or manage payment methods in your Profile settings.',
      category: 'Payments',
    },
    {
      id: '3',
      question: 'How do I cancel my order?',
      answer: 'You can cancel your order within 5 minutes of placing it. Go to Orders, select the order, and tap "Cancel Order". Cancellation may not be available once the restaurant starts preparing your food.',
      category: 'Orders',
    },
    {
      id: '4',
      question: 'What is the delivery time?',
      answer: 'Delivery time varies by restaurant and your location, typically ranging from 20-45 minutes. You can see the estimated delivery time before placing your order.',
      category: 'Delivery',
    },
    {
      id: '5',
      question: 'How do I apply a promo code?',
      answer: 'Go to the Promo Codes section in your profile, copy the code you want to use, then paste it in the checkout page before confirming your order.',
      category: 'Payments',
    },
    {
      id: '6',
      question: 'How do I change my delivery address?',
      answer: 'You can add or edit delivery addresses in your Profile under "My Addresses". You can also select a different address during checkout.',
      category: 'Account',
    },
    {
      id: '7',
      question: 'What if my order is delayed?',
      answer: 'If your order is delayed, you can track it in real-time and contact the delivery driver through the app. You can also reach out to our support team for assistance.',
      category: 'Delivery',
    },
    {
      id: '8',
      question: 'How do I get a refund?',
      answer: 'If you\'re eligible for a refund, it will be processed automatically to your original payment method within 5-7 business days. Contact support if you have any issues.',
      category: 'Payments',
    },
  ];

  const contactMethods = [
    {
      id: 'phone',
      icon: 'phone',
      title: 'Phone Support',
      subtitle: '+94 11 234 5678',
      color: '#FF6B35',
    },
    {
      id: 'email',
      icon: 'email',
      title: 'Email Support',
      subtitle: 'support@fooddelivery.lk',
      color: '#2D7A5F',
    },
    {
      id: 'chat',
      icon: 'chat',
      title: 'Live Chat',
      subtitle: 'Chat with us now',
      color: '#8B5CF6',
    },
    {
      id: 'whatsapp',
      icon: 'whatsapp',
      title: 'WhatsApp',
      subtitle: '+94 77 234 5678',
      color: '#25D366',
    },
  ];

  const handleContactMethod = (method: string) => {
    setSelectedContactMethod(method);
    
    if (method === 'phone') {
      Linking.openURL('tel:+94112345678');
    } else if (method === 'whatsapp') {
      Linking.openURL('whatsapp://send?phone=+94772345678');
    } else {
      setIsContactModalVisible(true);
    }
  };

  const handleSendMessage = () => {
    if (selectedContactMethod === 'email') {
      if (!emailText || !subjectText || !messageText) {
        Alert.alert('Error', 'Please fill all fields');
        return;
      }
      Alert.alert('Success', 'Your email has been sent. We\'ll get back to you soon!');
    } else if (selectedContactMethod === 'chat') {
      if (!messageText) {
        Alert.alert('Error', 'Please enter a message');
        return;
      }
      Alert.alert('Success', 'Message sent! A support agent will respond shortly.');
    }
    
    setEmailText('');
    setSubjectText('');
    setMessageText('');
    setIsContactModalVisible(false);
  };

  const filteredFaqs = searchQuery
    ? faqs.filter(faq => 
        faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : faqs;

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
          <Text style={styles.headerTitle}>Help & Support</Text>
          <Text style={styles.headerSubtitle}>We're here to help</Text>
        </View>
        <View style={styles.backButton} />
      </View>

      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <MaterialIcons name="search" size={20} color="#999" />
            <TextInput
              style={styles.searchInput}
              placeholder="Search for help..."
              placeholderTextColor="#999"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')}>
                <MaterialIcons name="close" size={20} color="#999" />
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Help Categories */}
        {!searchQuery && (
          <>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Browse by Category</Text>
            </View>
            <View style={styles.categoriesGrid}>
              {helpCategories.map((category) => (
                <TouchableOpacity 
                  key={category.id} 
                  style={styles.categoryCard}
                  activeOpacity={0.7}>
                  <View style={[styles.categoryIconContainer, { backgroundColor: category.backgroundColor }]}>
                    <MaterialIcons name={category.icon} size={32} color={category.color} />
                  </View>
                  <Text style={styles.categoryTitle}>{category.title}</Text>
                  <Text style={styles.categoryDescription}>{category.description}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </>
        )}

        {/* FAQs Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            {searchQuery ? `Search Results (${filteredFaqs.length})` : 'Frequently Asked Questions'}
          </Text>
        </View>

        {filteredFaqs.length === 0 ? (
          <View style={styles.emptyState}>
            <MaterialIcons name="search-off" size={64} color="#E0E0E0" />
            <Text style={styles.emptyStateText}>No results found</Text>
            <Text style={styles.emptyStateSubtext}>Try different keywords</Text>
          </View>
        ) : (
          <View style={styles.faqContainer}>
            {filteredFaqs.map((faq) => (
              <View key={faq.id} style={styles.faqCard}>
                <TouchableOpacity
                  style={styles.faqHeader}
                  onPress={() => setExpandedFaq(expandedFaq === faq.id ? null : faq.id)}>
                  <View style={styles.faqHeaderLeft}>
                    <View style={styles.faqIconContainer}>
                      <MaterialIcons 
                        name="help-outline" 
                        size={20} 
                        color="#FF6B35" 
                      />
                    </View>
                    <Text style={styles.faqQuestion}>{faq.question}</Text>
                  </View>
                  <MaterialIcons 
                    name={expandedFaq === faq.id ? "expand-less" : "expand-more"} 
                    size={24} 
                    color="#666" 
                  />
                </TouchableOpacity>
                {expandedFaq === faq.id && (
                  <View style={styles.faqAnswer}>
                    <Text style={styles.faqAnswerText}>{faq.answer}</Text>
                    <View style={styles.faqFooter}>
                      <Text style={styles.faqCategory}>{faq.category}</Text>
                      <TouchableOpacity style={styles.helpfulButton}>
                        <MaterialIcons name="thumb-up-outline" size={16} color="#666" />
                        <Text style={styles.helpfulText}>Helpful?</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                )}
              </View>
            ))}
          </View>
        )}

        {/* Contact Support Section */}
        {!searchQuery && (
          <>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Contact Support</Text>
              <Text style={styles.sectionSubtitle}>Choose how you want to reach us</Text>
            </View>

            <View style={styles.contactGrid}>
              {contactMethods.map((method) => (
                <TouchableOpacity 
                  key={method.id}
                  style={styles.contactCard}
                  onPress={() => handleContactMethod(method.id)}>
                  <View style={[styles.contactIconContainer, { backgroundColor: method.color + '20' }]}>
                    <MaterialIcons name={method.icon} size={28} color={method.color} />
                  </View>
                  <Text style={styles.contactTitle}>{method.title}</Text>
                  <Text style={styles.contactSubtitle}>{method.subtitle}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Quick Actions */}
            <View style={styles.quickActionsContainer}>
              <Text style={styles.sectionTitle}>Quick Actions</Text>
              <TouchableOpacity style={styles.quickActionCard}>
                <MaterialIcons name="article" size={24} color="#FF6B35" />
                <View style={styles.quickActionContent}>
                  <Text style={styles.quickActionTitle}>View Terms & Conditions</Text>
                  <Text style={styles.quickActionSubtitle}>Read our policies</Text>
                </View>
                <MaterialIcons name="chevron-right" size={24} color="#999" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.quickActionCard}>
                <MaterialIcons name="privacy-tip" size={24} color="#2D7A5F" />
                <View style={styles.quickActionContent}>
                  <Text style={styles.quickActionTitle}>Privacy Policy</Text>
                  <Text style={styles.quickActionSubtitle}>How we protect your data</Text>
                </View>
                <MaterialIcons name="chevron-right" size={24} color="#999" />
              </TouchableOpacity>
            </View>
          </>
        )}

        {/* Bottom Spacing */}
        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* Contact Modal */}
      <Modal
        visible={isContactModalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setIsContactModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            {/* Modal Header */}
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {selectedContactMethod === 'email' ? 'Send Email' : 'Live Chat'}
              </Text>
              <TouchableOpacity onPress={() => setIsContactModalVisible(false)}>
                <MaterialIcons name="close" size={24} color="#333" />
              </TouchableOpacity>
            </View>

            {/* Modal Content */}
            <ScrollView style={styles.modalContent}>
              {selectedContactMethod === 'email' && (
                <>
                  <View style={styles.inputContainer}>
                    <Text style={styles.inputLabel}>Your Email</Text>
                    <TextInput
                      style={styles.textInput}
                      placeholder="your.email@example.com"
                      placeholderTextColor="#999"
                      value={emailText}
                      onChangeText={setEmailText}
                      keyboardType="email-address"
                      autoCapitalize="none"
                    />
                  </View>

                  <View style={styles.inputContainer}>
                    <Text style={styles.inputLabel}>Subject</Text>
                    <TextInput
                      style={styles.textInput}
                      placeholder="What do you need help with?"
                      placeholderTextColor="#999"
                      value={subjectText}
                      onChangeText={setSubjectText}
                    />
                  </View>
                </>
              )}

              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Message</Text>
                <TextInput
                  style={[styles.textInput, styles.textArea]}
                  placeholder="Describe your issue in detail..."
                  placeholderTextColor="#999"
                  value={messageText}
                  onChangeText={setMessageText}
                  multiline
                  numberOfLines={6}
                  textAlignVertical="top"
                />
              </View>

              {/* Info Card */}
              <View style={styles.infoCard}>
                <MaterialIcons name="info-outline" size={20} color="#FF6B35" />
                <Text style={styles.infoText}>
                  Our support team typically responds within 24 hours.
                </Text>
              </View>
            </ScrollView>

            {/* Modal Footer */}
            <View style={styles.modalFooter}>
              <TouchableOpacity 
                style={styles.cancelButton}
                onPress={() => {
                  setEmailText('');
                  setSubjectText('');
                  setMessageText('');
                  setIsContactModalVisible(false);
                }}>
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.saveButton}
                onPress={handleSendMessage}>
                <Text style={styles.saveButtonText}>Send Message</Text>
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  searchContainer: {
    marginBottom: 24,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#E8E8E8',
    gap: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#333',
  },
  sectionHeader: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
  },
  sectionSubtitle: {
    fontSize: 13,
    color: '#666',
    marginTop: 4,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 24,
  },
  categoryCard: {
    width: '48%',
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
  categoryIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  categoryDescription: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  faqContainer: {
    gap: 12,
    marginBottom: 24,
  },
  faqCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  faqHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  faqHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 12,
  },
  faqIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFF5F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  faqQuestion: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
    flex: 1,
  },
  faqAnswer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    paddingLeft: 64,
  },
  faqAnswerText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 12,
  },
  faqFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  faqCategory: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FF6B35',
  },
  helpfulButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  helpfulText: {
    fontSize: 12,
    color: '#666',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 48,
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#999',
    marginTop: 16,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#999',
    marginTop: 4,
  },
  contactGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 24,
  },
  contactCard: {
    width: '48%',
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
  contactIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  contactTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  contactSubtitle: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  quickActionsContainer: {
    marginBottom: 24,
  },
  quickActionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginTop: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    gap: 12,
  },
  quickActionContent: {
    flex: 1,
  },
  quickActionTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
  },
  quickActionSubtitle: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  bottomSpacing: {
    height: 20,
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
  textInput: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E8E8E8',
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 15,
    color: '#333',
  },
  textArea: {
    height: 120,
    paddingTop: 12,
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
});

export default HelpSupportScreen;
