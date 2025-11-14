import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

interface TermsConditionsScreenProps {
  navigation: any;
}

const TermsConditionsScreen = ({ navigation }: TermsConditionsScreenProps) => {
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  const sections = [
    {
      id: '1',
      title: '1. Terms of Service',
      icon: 'gavel',
      content: `By accessing and using Food Delivery App, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.

These terms and conditions outline the rules and regulations for the use of Food Delivery App's services. All users are subject to these terms.`,
    },
    {
      id: '2',
      title: '2. User Account',
      icon: 'account-circle',
      content: `You are responsible for maintaining the confidentiality of your account and password. You agree to accept responsibility for all activities that occur under your account.

You must provide accurate and complete information when creating your account. You must promptly update your account information if it changes.

You must be at least 18 years old to use this service.`,
    },
    {
      id: '3',
      title: '3. Orders and Payments',
      icon: 'payment',
      content: `All orders placed through our platform are subject to acceptance by the restaurant. We reserve the right to refuse or cancel any order for any reason.

Prices are subject to change without notice. The price charged will be the price displayed at the time of order placement.

Payment must be made at the time of ordering or upon delivery, depending on the payment method selected. We accept credit cards, debit cards, and cash on delivery.`,
    },
    {
      id: '4',
      title: '4. Delivery',
      icon: 'local-shipping',
      content: `Delivery times are estimates and may vary due to factors beyond our control, including weather, traffic, and restaurant preparation time.

You must provide accurate delivery information. We are not responsible for failed deliveries due to incorrect address or contact information.

You must be available to receive the order at the delivery address. If you are unavailable, the order may be left at the doorstep or returned to the restaurant.`,
    },
    {
      id: '5',
      title: '5. Cancellations and Refunds',
      icon: 'cancel',
      content: `Orders can be cancelled within 5 minutes of placement without charge. After this period, cancellation fees may apply.

Refunds will be processed within 5-7 business days to the original payment method.

We reserve the right to refuse refunds in cases of customer misconduct or abuse of the refund policy.`,
    },
    {
      id: '6',
      title: '6. Food Quality and Safety',
      icon: 'restaurant',
      content: `While we partner with reputable restaurants, we are not responsible for the quality or safety of food prepared by third-party vendors.

Any complaints about food quality should be reported immediately through the app. We will investigate and take appropriate action.

If you have food allergies or dietary restrictions, please communicate them clearly when ordering. However, we cannot guarantee that restaurants will accommodate all requests.`,
    },
    {
      id: '7',
      title: '7. Prohibited Activities',
      icon: 'block',
      content: `You agree not to:
• Use the service for any illegal purpose
• Attempt to gain unauthorized access to our systems
• Upload malicious code or viruses
• Harass or abuse our staff or delivery partners
• Provide false or misleading information
• Use the service to commit fraud

Violation of these terms may result in immediate account termination.`,
    },
    {
      id: '8',
      title: '8. Intellectual Property',
      icon: 'copyright',
      content: `All content on this platform, including logos, text, images, and software, is the property of Food Delivery App or its licensors.

You may not copy, modify, distribute, or reproduce any content without written permission.

Restaurant logos and trademarks are property of their respective owners.`,
    },
    {
      id: '9',
      title: '9. Limitation of Liability',
      icon: 'warning',
      content: `Food Delivery App shall not be liable for any indirect, incidental, special, or consequential damages arising from the use of our services.

Our total liability shall not exceed the amount paid by you for the order in question.

We are not responsible for delays or failures caused by circumstances beyond our reasonable control.`,
    },
    {
      id: '10',
      title: '10. Changes to Terms',
      icon: 'update',
      content: `We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting to the app.

Your continued use of the service after changes are posted constitutes acceptance of the modified terms.

We encourage you to review these terms periodically.`,
    },
  ];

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
          <Text style={styles.headerTitle}>Terms & Conditions</Text>
          <Text style={styles.headerSubtitle}>Last updated: Nov 14, 2025</Text>
        </View>
        <View style={styles.backButton} />
      </View>

      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        
        {/* Introduction */}
        <View style={styles.introCard}>
          <MaterialIcons name="description" size={48} color="#FF6B35" />
          <Text style={styles.introTitle}>Welcome</Text>
          <Text style={styles.introText}>
            Please read these terms and conditions carefully before using our service. 
            By using Food Delivery App, you agree to these terms.
          </Text>
        </View>

        {/* Sections */}
        <View style={styles.sectionsContainer}>
          {sections.map((section) => (
            <View key={section.id} style={styles.sectionCard}>
              <TouchableOpacity
                style={styles.sectionHeader}
                onPress={() => setExpandedSection(expandedSection === section.id ? null : section.id)}>
                <View style={styles.sectionHeaderLeft}>
                  <View style={styles.sectionIconContainer}>
                    <MaterialIcons name={section.icon} size={24} color="#FF6B35" />
                  </View>
                  <Text style={styles.sectionTitle}>{section.title}</Text>
                </View>
                <MaterialIcons 
                  name={expandedSection === section.id ? "expand-less" : "expand-more"} 
                  size={24} 
                  color="#666" 
                />
              </TouchableOpacity>
              {expandedSection === section.id && (
                <View style={styles.sectionContent}>
                  <Text style={styles.sectionText}>{section.content}</Text>
                </View>
              )}
            </View>
          ))}
        </View>

        {/* Contact Section */}
        <View style={styles.contactSection}>
          <Text style={styles.contactTitle}>Questions About Our Terms?</Text>
          <Text style={styles.contactText}>
            If you have any questions about these Terms & Conditions, please contact us:
          </Text>
          <View style={styles.contactMethods}>
            <View style={styles.contactMethod}>
              <MaterialIcons name="email" size={20} color="#FF6B35" />
              <Text style={styles.contactMethodText}>legal@fooddelivery.lk</Text>
            </View>
            <View style={styles.contactMethod}>
              <MaterialIcons name="phone" size={20} color="#2D7A5F" />
              <Text style={styles.contactMethodText}>+94 11 234 5678</Text>
            </View>
          </View>
        </View>

        {/* Bottom Spacing */}
        <View style={styles.bottomSpacing} />
      </ScrollView>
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
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
  },
  headerSubtitle: {
    fontSize: 11,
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
  introCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  introTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#333',
    marginTop: 16,
    marginBottom: 12,
  },
  introText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
  },
  sectionsContainer: {
    gap: 12,
    marginBottom: 20,
  },
  sectionCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  sectionHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 12,
  },
  sectionIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFF5F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
    flex: 1,
  },
  sectionContent: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    paddingLeft: 68,
  },
  sectionText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 22,
  },
  contactSection: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  contactTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
    marginBottom: 12,
  },
  contactText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 16,
  },
  contactMethods: {
    gap: 12,
  },
  contactMethod: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  contactMethodText: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  bottomSpacing: {
    height: 20,
  },
});

export default TermsConditionsScreen;
