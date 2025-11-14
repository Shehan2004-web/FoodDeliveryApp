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

interface PrivacyPolicyScreenProps {
  navigation: any;
}

const PrivacyPolicyScreen = ({ navigation }: PrivacyPolicyScreenProps) => {
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  const sections = [
    {
      id: '1',
      title: '1. Information We Collect',
      icon: 'info',
      content: `We collect several types of information from and about users of our service:

Personal Information: Name, email address, phone number, delivery address, and payment information.

Usage Information: Information about how you use our app, including your orders, search queries, and preferences.

Device Information: Device type, operating system, unique device identifiers, and mobile network information.

Location Information: We collect precise location data to provide delivery services and show nearby restaurants.`,
    },
    {
      id: '2',
      title: '2. How We Use Your Information',
      icon: 'build',
      content: `We use the information we collect to:

• Process and deliver your orders
• Communicate with you about your orders and account
• Provide customer support
• Improve our services and develop new features
• Send promotional offers and updates (with your consent)
• Prevent fraud and ensure security
• Comply with legal obligations
• Analyze usage patterns and optimize the app experience`,
    },
    {
      id: '3',
      title: '3. Information Sharing',
      icon: 'share',
      content: `We may share your information with:

Restaurants: To fulfill your orders and communicate about them.

Delivery Partners: To deliver your orders to the specified address.

Payment Processors: To process your payments securely.

Service Providers: Third-party companies that help us operate our business.

Legal Authorities: When required by law or to protect our rights.

We do not sell your personal information to third parties for marketing purposes.`,
    },
    {
      id: '4',
      title: '4. Data Security',
      icon: 'security',
      content: `We implement appropriate technical and organizational measures to protect your personal information:

• Encryption of data in transit and at rest
• Regular security assessments and updates
• Restricted access to personal information
• Secure payment processing through certified providers

However, no method of transmission over the internet is 100% secure. We cannot guarantee absolute security.`,
    },
    {
      id: '5',
      title: '5. Your Rights and Choices',
      icon: 'verified-user',
      content: `You have the following rights regarding your personal information:

Access: You can request a copy of your personal data.

Correction: You can update or correct your information through the app settings.

Deletion: You can request deletion of your account and personal data.

Opt-out: You can opt out of promotional communications at any time.

Data Portability: You can request a copy of your data in a portable format.

To exercise these rights, contact us at privacy@fooddelivery.lk`,
    },
    {
      id: '6',
      title: '6. Cookies and Tracking',
      icon: 'track-changes',
      content: `We use cookies and similar tracking technologies to:

• Remember your preferences
• Analyze app usage and improve performance
• Provide personalized content and recommendations
• Deliver targeted advertising

You can manage cookie preferences through your device settings. Note that disabling cookies may affect app functionality.`,
    },
    {
      id: '7',
      title: '7. Children\'s Privacy',
      icon: 'child-care',
      content: `Our services are not intended for children under 18 years of age. We do not knowingly collect personal information from children.

If you are a parent or guardian and believe your child has provided us with personal information, please contact us immediately.

We will take steps to delete such information from our systems.`,
    },
    {
      id: '8',
      title: '8. Data Retention',
      icon: 'storage',
      content: `We retain your personal information for as long as necessary to:

• Provide our services to you
• Comply with legal obligations
• Resolve disputes and enforce our agreements
• Maintain business records

When information is no longer needed, we will securely delete or anonymize it.`,
    },
    {
      id: '9',
      title: '9. International Transfers',
      icon: 'public',
      content: `Your information may be transferred to and processed in countries other than Sri Lanka.

We ensure appropriate safeguards are in place to protect your information in accordance with this privacy policy.

By using our services, you consent to such transfers.`,
    },
    {
      id: '10',
      title: '10. Changes to Privacy Policy',
      icon: 'update',
      content: `We may update this Privacy Policy from time to time. We will notify you of any changes by:

• Posting the new Privacy Policy on this page
• Updating the "Last Updated" date
• Sending you an email notification (for significant changes)

Your continued use of our services after changes are posted constitutes acceptance of the updated policy.`,
    },
  ];

  const privacyHighlights = [
    {
      id: '1',
      icon: 'lock',
      title: 'Secure Payments',
      description: 'Your payment info is encrypted and never stored on our servers',
      color: '#2D7A5F',
    },
    {
      id: '2',
      icon: 'visibility-off',
      title: 'No Data Selling',
      description: 'We never sell your personal information to third parties',
      color: '#FF6B35',
    },
    {
      id: '3',
      icon: 'verified',
      title: 'GDPR Compliant',
      description: 'We follow international data protection standards',
      color: '#8B5CF6',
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
          <Text style={styles.headerTitle}>Privacy Policy</Text>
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
          <MaterialIcons name="privacy-tip" size={48} color="#FF6B35" />
          <Text style={styles.introTitle}>Your Privacy Matters</Text>
          <Text style={styles.introText}>
            At Food Delivery App, we are committed to protecting your privacy and personal information. 
            This policy explains how we collect, use, and safeguard your data.
          </Text>
        </View>

        {/* Privacy Highlights */}
        <View style={styles.highlightsContainer}>
          {privacyHighlights.map((highlight) => (
            <View key={highlight.id} style={styles.highlightCard}>
              <View style={[styles.highlightIconContainer, { backgroundColor: highlight.color + '20' }]}>
                <MaterialIcons name={highlight.icon} size={28} color={highlight.color} />
              </View>
              <View style={styles.highlightContent}>
                <Text style={styles.highlightTitle}>{highlight.title}</Text>
                <Text style={styles.highlightDescription}>{highlight.description}</Text>
              </View>
            </View>
          ))}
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
          <Text style={styles.contactTitle}>Privacy Questions?</Text>
          <Text style={styles.contactText}>
            If you have any questions or concerns about our privacy practices, please contact our Data Protection Officer:
          </Text>
          <View style={styles.contactMethods}>
            <View style={styles.contactMethod}>
              <MaterialIcons name="email" size={20} color="#FF6B35" />
              <Text style={styles.contactMethodText}>privacy@fooddelivery.lk</Text>
            </View>
            <View style={styles.contactMethod}>
              <MaterialIcons name="phone" size={20} color="#2D7A5F" />
              <Text style={styles.contactMethodText}>+94 11 234 5678</Text>
            </View>
            <View style={styles.contactMethod}>
              <MaterialIcons name="location-on" size={20} color="#8B5CF6" />
              <Text style={styles.contactMethodText}>123 Galle Road, Colombo 03, Sri Lanka</Text>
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
  highlightsContainer: {
    gap: 12,
    marginBottom: 20,
  },
  highlightCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    gap: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  highlightIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  highlightContent: {
    flex: 1,
  },
  highlightTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  highlightDescription: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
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
    flex: 1,
  },
  bottomSpacing: {
    height: 20,
  },
});

export default PrivacyPolicyScreen;
