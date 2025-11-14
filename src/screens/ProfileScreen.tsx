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
  Switch,
  Modal,
  TextInput,
  Alert,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useLanguage} from '../context/LanguageContext';
import {useTheme} from '../context/ThemeContext';

interface ProfileScreenProps {
  navigation: any;
}

const ProfileScreen = ({ navigation }: ProfileScreenProps) => {
  const {language, setLanguage, t} = useLanguage();
  const {isDarkMode, toggleTheme, colors} = useTheme();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [isProfilePicModalVisible, setIsProfilePicModalVisible] = useState(false);
  const [isAddAddressModalVisible, setIsAddAddressModalVisible] = useState(false);
  const [isAddPaymentModalVisible, setIsAddPaymentModalVisible] = useState(false);
  
  // Edit form states
  const [fullName, setFullName] = useState('John Doe');
  const [email, setEmail] = useState('john.doe@example.com');
  const [phone, setPhone] = useState('+94 71 234 5678');
  const [dateOfBirth, setDateOfBirth] = useState('January 15, 1990');
  const [profileImage, setProfileImage] = useState(require('../../assets/images/logo.jpg'));

  // Dynamic styles based on theme
  const styles = getStyles(colors);

  // Address form states
  const [addressType, setAddressType] = useState('Home');
  const [addressLabel, setAddressLabel] = useState('');
  const [addressLine, setAddressLine] = useState('');
  const [province, setProvince] = useState('');
  const [district, setDistrict] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [addressPhone, setAddressPhone] = useState('');

  // Payment form states
  const [cardType, setCardType] = useState('Visa');
  const [cardNumber, setCardNumber] = useState('');
  const [cardHolderName, setCardHolderName] = useState('');
  const [expiryMonth, setExpiryMonth] = useState('');
  const [expiryYear, setExpiryYear] = useState('');
  const [cvv, setCvv] = useState('');

  const toggleSection = (id: string) => {
    setExpandedSection(expandedSection === id ? null : id);
  };

  const handleSaveProfile = () => {
    // Save logic here
    Alert.alert('Success', 'Profile updated successfully!');
    setIsEditModalVisible(false);
  };

  const handleChangeProfilePic = (imageType: string) => {
    // Simulate image change
    Alert.alert('Photo Selected', `${imageType} photo selected successfully!`);
    setIsProfilePicModalVisible(false);
    // In real app, you would use image picker here
  };

  const handleSaveAddress = () => {
    if (!addressLine || !province || !district || !city || !postalCode) {
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }
    // Save logic here
    Alert.alert('Success', 'Address added successfully!');
    setIsAddAddressModalVisible(false);
    // Clear form
    setAddressType('Home');
    setAddressLabel('');
    setAddressLine('');
    setProvince('');
    setDistrict('');
    setCity('');
    setPostalCode('');
    setAddressPhone('');
  };

  const handleSavePayment = () => {
    if (!cardNumber || !cardHolderName || !expiryMonth || !expiryYear || !cvv) {
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }
    if (cardNumber.length !== 16) {
      Alert.alert('Error', 'Card number must be 16 digits');
      return;
    }
    if (cvv.length !== 3) {
      Alert.alert('Error', 'CVV must be 3 digits');
      return;
    }
    // Save logic here
    Alert.alert('Success', 'Payment method added successfully!');
    setIsAddPaymentModalVisible(false);
    // Clear form
    setCardType('Visa');
    setCardNumber('');
    setCardHolderName('');
    setExpiryMonth('');
    setExpiryYear('');
    setCvv('');
  };

  const editProfileContent = (
    <View style={styles.expandedContent}>
      <View style={styles.infoRow}>
        <Text style={styles.infoLabel}>Full Name</Text>
        <Text style={styles.infoValue}>{fullName}</Text>
      </View>
      <View style={styles.infoRow}>
        <Text style={styles.infoLabel}>Email</Text>
        <Text style={styles.infoValue}>{email}</Text>
      </View>
      <View style={styles.infoRow}>
        <Text style={styles.infoLabel}>Phone</Text>
        <Text style={styles.infoValue}>{phone}</Text>
      </View>
      <View style={styles.infoRow}>
        <Text style={styles.infoLabel}>Date of Birth</Text>
        <Text style={styles.infoValue}>{dateOfBirth}</Text>
      </View>
      <TouchableOpacity 
        style={styles.editInfoButton}
        onPress={() => setIsEditModalVisible(true)}>
        <Text style={styles.editInfoButtonText}>Edit Information</Text>
      </TouchableOpacity>
    </View>
  );

  const addressesContent = (
    <View style={styles.expandedContent}>
      <View style={styles.addressCard}>
        <View style={styles.addressHeader}>
          <MaterialIcons name="home" size={20} color="#FF6B35" />
          <Text style={styles.addressType}>Home</Text>
          <View style={styles.defaultBadge}>
            <Text style={styles.defaultText}>Default</Text>
          </View>
        </View>
        <Text style={styles.addressText}>123 Main Street, Apartment 4B</Text>
        <Text style={styles.addressCity}>Colombo 00700, Sri Lanka</Text>
      </View>
      
      <View style={styles.addressCard}>
        <View style={styles.addressHeader}>
          <MaterialIcons name="work" size={20} color="#FF6B35" />
          <Text style={styles.addressType}>Work</Text>
        </View>
        <Text style={styles.addressText}>456 Business Avenue, 5th Floor</Text>
        <Text style={styles.addressCity}>Colombo 00300, Sri Lanka</Text>
      </View>

      <TouchableOpacity 
        style={styles.addAddressButton}
        onPress={() => setIsAddAddressModalVisible(true)}>
        <MaterialIcons name="add" size={20} color="#FF6B35" />
        <Text style={styles.addAddressText}>Add New Address</Text>
      </TouchableOpacity>
    </View>
  );

  const paymentMethodsContent = (
    <View style={styles.expandedContent}>
      {/* Visa Card */}
      <View style={styles.paymentCard}>
        <View style={styles.paymentHeader}>
          <View style={styles.paymentLeft}>
            <View style={styles.visaIconContainer}>
              <Text style={styles.visaText}>VISA</Text>
            </View>
            <View style={styles.paymentInfo}>
              <Text style={styles.paymentType}>Visa Card</Text>
              <Text style={styles.paymentNumber}>•••• •••• •••• 4532</Text>
            </View>
          </View>
          <View style={styles.defaultBadge}>
            <Text style={styles.defaultText}>Default</Text>
          </View>
        </View>
        <Text style={styles.paymentExpiry}>Expires 12/25</Text>
      </View>

      {/* Mastercard */}
      <View style={styles.paymentCard}>
        <View style={styles.paymentHeader}>
          <View style={styles.paymentLeft}>
            <View style={styles.mastercardIconContainer}>
              <View style={styles.mastercardCircle1} />
              <View style={styles.mastercardCircle2} />
            </View>
            <View style={styles.paymentInfo}>
              <Text style={styles.paymentType}>Mastercard</Text>
              <Text style={styles.paymentNumber}>•••• •••• •••• 8790</Text>
            </View>
          </View>
        </View>
        <Text style={styles.paymentExpiry}>Expires 08/26</Text>
      </View>

      {/* Cash on Delivery */}
      <View style={styles.paymentCard}>
        <View style={styles.paymentHeader}>
          <View style={styles.paymentLeft}>
            <View style={styles.codIconContainer}>
              <MaterialIcons name="money" size={24} color="#34C759" />
            </View>
            <View style={styles.paymentInfo}>
              <Text style={styles.paymentType}>Cash on Delivery</Text>
              <Text style={styles.paymentNumber}>Pay when you receive</Text>
            </View>
          </View>
          <MaterialIcons name="check-circle" size={20} color="#34C759" />
        </View>
      </View>

      <TouchableOpacity 
        style={styles.addAddressButton}
        onPress={() => setIsAddPaymentModalVisible(true)}>
        <MaterialIcons name="add" size={20} color="#FF6B35" />
        <Text style={styles.addAddressText}>Add Payment Method</Text>
      </TouchableOpacity>
    </View>
  );

  const orderHistoryContent = (
    <View style={styles.expandedContent}>
      <View style={styles.orderCard}>
        <View style={styles.orderHeader}>
          <Text style={styles.orderNumber}>Order #12345</Text>
          <View style={styles.deliveredBadge}>
            <Text style={styles.deliveredText}>Delivered</Text>
          </View>
        </View>
        <Text style={styles.orderRestaurant}>Pizza Palace</Text>
        <Text style={styles.orderItems}>2 items • Rs. 1,850.00</Text>
        <Text style={styles.orderDate}>Nov 10, 2025 • 7:30 PM</Text>
      </View>

      <View style={styles.orderCard}>
        <View style={styles.orderHeader}>
          <Text style={styles.orderNumber}>Order #12344</Text>
          <View style={styles.deliveredBadge}>
            <Text style={styles.deliveredText}>Delivered</Text>
          </View>
        </View>
        <Text style={styles.orderRestaurant}>Burger House</Text>
        <Text style={styles.orderItems}>3 items • Rs. 2,340.00</Text>
        <Text style={styles.orderDate}>Nov 08, 2025 • 12:15 PM</Text>
      </View>

      <View style={styles.orderCard}>
        <View style={styles.orderHeader}>
          <Text style={styles.orderNumber}>Order #12343</Text>
          <View style={styles.deliveredBadge}>
            <Text style={styles.deliveredText}>Delivered</Text>
          </View>
        </View>
        <Text style={styles.orderRestaurant}>Sushi Bar</Text>
        <Text style={styles.orderItems}>5 items • Rs. 3,750.00</Text>
        <Text style={styles.orderDate}>Nov 05, 2025 • 8:00 PM</Text>
      </View>

      <TouchableOpacity 
        style={styles.viewAllButton}
        onPress={() => navigation && navigation.navigate && navigation.navigate('Orders')}>
        <Text style={styles.viewAllText}>View All Orders</Text>
        <MaterialIcons name="chevron-right" size={20} color="#2D7A5F" />
      </TouchableOpacity>
    </View>
  );

  const favoritesContent = (
    <View style={styles.expandedContent}>
      <View style={styles.favoriteCard}>
        <View style={styles.favoriteImagePlaceholder}>
          <MaterialIcons name="local-pizza" size={32} color="#FF6B35" />
        </View>
        <View style={styles.favoriteInfo}>
          <Text style={styles.favoriteName}>Margherita Pizza</Text>
          <Text style={styles.favoriteRestaurant}>Pizza Palace</Text>
          <Text style={styles.favoritePrice}>Rs. 850.00</Text>
        </View>
        <TouchableOpacity style={styles.favoriteButton}>
          <MaterialIcons name="favorite" size={20} color="#FF3B30" />
        </TouchableOpacity>
      </View>

      <View style={styles.favoriteCard}>
        <View style={styles.favoriteImagePlaceholder}>
          <MaterialIcons name="lunch-dining" size={32} color="#FF6B35" />
        </View>
        <View style={styles.favoriteInfo}>
          <Text style={styles.favoriteName}>Classic Burger</Text>
          <Text style={styles.favoriteRestaurant}>Burger House</Text>
          <Text style={styles.favoritePrice}>Rs. 650.00</Text>
        </View>
        <TouchableOpacity style={styles.favoriteButton}>
          <MaterialIcons name="favorite" size={20} color="#FF3B30" />
        </TouchableOpacity>
      </View>

      <View style={styles.favoriteCard}>
        <View style={styles.favoriteImagePlaceholder}>
          <MaterialIcons name="set-meal" size={32} color="#FF6B35" />
        </View>
        <View style={styles.favoriteInfo}>
          <Text style={styles.favoriteName}>Salmon Sushi Roll</Text>
          <Text style={styles.favoriteRestaurant}>Sushi Bar</Text>
          <Text style={styles.favoritePrice}>Rs. 950.00</Text>
        </View>
        <TouchableOpacity style={styles.favoriteButton}>
          <MaterialIcons name="favorite" size={20} color="#FF3B30" />
        </TouchableOpacity>
      </View>

      <TouchableOpacity 
        style={styles.viewAllButton}
        onPress={() => navigation && navigation.navigate && navigation.navigate('Wishlist')}>
        <Text style={styles.viewAllButtonText}>View All Favorites</Text>
        <MaterialIcons name="arrow-forward" size={18} color="#2D7A5F" />
      </TouchableOpacity>
    </View>
  );

  const promoCodesContent = (
    <View style={styles.expandedContent}>
      <View style={styles.promoCard}>
        <View style={styles.promoLeft}>
          <MaterialIcons name="local-offer" size={28} color="#FF6B35" />
          <View style={styles.promoInfo}>
            <Text style={styles.promoCode}>FIRST50</Text>
            <Text style={styles.promoDesc}>50% off on first order</Text>
          </View>
        </View>
        <View style={styles.activeBadge}>
          <Text style={styles.activeText}>Active</Text>
        </View>
      </View>

      <View style={styles.promoCard}>
        <View style={styles.promoLeft}>
          <MaterialIcons name="local-offer" size={28} color="#34C759" />
          <View style={styles.promoInfo}>
            <Text style={styles.promoCode}>FREESHIP</Text>
            <Text style={styles.promoDesc}>Free delivery on orders over Rs. 1000</Text>
          </View>
        </View>
        <View style={styles.activeBadge}>
          <Text style={styles.activeText}>Active</Text>
        </View>
      </View>

      <View style={styles.promoCard}>
        <View style={styles.promoLeft}>
          <MaterialIcons name="local-offer" size={28} color="#666" />
          <View style={styles.promoInfo}>
            <Text style={styles.promoCode}>WEEKEND20</Text>
            <Text style={styles.promoDesc}>20% off on weekend orders</Text>
          </View>
        </View>
        <Text style={styles.expiredText}>Expired</Text>
      </View>

      <TouchableOpacity style={styles.addAddressButton}>
        <MaterialIcons name="add" size={20} color="#FF6B35" />
        <Text style={styles.addAddressText}>Add Promo Code</Text>
      </TouchableOpacity>
    </View>
  );

  const helpSupportContent = (
    <View style={styles.expandedContent}>
      <View style={styles.helpSection}>
        <Text style={styles.helpTitle}>Frequently Asked Questions</Text>
        
        <View style={styles.faqItem}>
          <Text style={styles.faqQuestion}>How do I track my order?</Text>
          <Text style={styles.faqAnswer}>
            You can track your order in real-time from the Order History section. 
            Click on any active order to see the delivery status and estimated time.
          </Text>
        </View>

        <View style={styles.faqItem}>
          <Text style={styles.faqQuestion}>How can I cancel my order?</Text>
          <Text style={styles.faqAnswer}>
            Orders can be cancelled within 2 minutes of placement. Go to Order History, 
            select your order, and tap the "Cancel Order" button.
          </Text>
        </View>

        <View style={styles.faqItem}>
          <Text style={styles.faqQuestion}>What payment methods are accepted?</Text>
          <Text style={styles.faqAnswer}>
            We accept Credit/Debit Cards, Digital Wallets, and Cash on Delivery.
          </Text>
        </View>
      </View>

      <View style={styles.contactSection}>
        <Text style={styles.helpTitle}>Contact Us</Text>
        
        <TouchableOpacity style={styles.contactCard}>
          <MaterialIcons name="phone" size={24} color="#FF6B35" />
          <View style={styles.contactInfo}>
            <Text style={styles.contactLabel}>Phone</Text>
            <Text style={styles.contactValue}>+94 11 234 5678</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.contactCard}>
          <MaterialIcons name="email" size={24} color="#FF6B35" />
          <View style={styles.contactInfo}>
            <Text style={styles.contactLabel}>Email</Text>
            <Text style={styles.contactValue}>support@fooddelivery.com</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.contactCard}>
          <MaterialIcons name="chat" size={24} color="#FF6B35" />
          <View style={styles.contactInfo}>
            <Text style={styles.contactLabel}>Live Chat</Text>
            <Text style={styles.contactValue}>Available 24/7</Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );

  const aboutUsContent = (
    <View style={styles.expandedContent}>
      <Text style={styles.aboutText}>
        <Text style={styles.aboutBold}>Food Delivery App</Text> is your trusted partner 
        for delicious meals delivered right to your doorstep. We connect you with the 
        best restaurants in your area, ensuring fresh, hot food every time.
      </Text>

      <View style={styles.statsGrid}>
        <View style={styles.statBox}>
          <Text style={styles.statBoxNumber}>500+</Text>
          <Text style={styles.statBoxLabel}>Restaurants</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statBoxNumber}>50K+</Text>
          <Text style={styles.statBoxLabel}>Happy Customers</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statBoxNumber}>100K+</Text>
          <Text style={styles.statBoxLabel}>Orders Delivered</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statBoxNumber}>4.8★</Text>
          <Text style={styles.statBoxLabel}>Average Rating</Text>
        </View>
      </View>

      <Text style={styles.aboutText}>
        Our mission is to make food ordering simple, fast, and enjoyable. 
        With real-time tracking, multiple payment options, and excellent customer service, 
        we're here to serve you better every day.
      </Text>

      <Text style={styles.versionInfo}>Version 1.0.0 • Built with ❤️ in Sri Lanka</Text>
    </View>
  );

  const termsContent = (
    <View style={styles.expandedContent}>
      <Text style={styles.legalTitle}>Terms & Conditions</Text>
      <Text style={styles.legalDate}>Last Updated: November 13, 2025</Text>

      <View style={styles.legalSection}>
        <Text style={styles.legalHeading}>1. Acceptance of Terms</Text>
        <Text style={styles.legalText}>
          By accessing and using this application, you accept and agree to be bound by 
          the terms and conditions of this agreement.
        </Text>
      </View>

      <View style={styles.legalSection}>
        <Text style={styles.legalHeading}>2. Use of Service</Text>
        <Text style={styles.legalText}>
          You must be at least 18 years old to use this service. You are responsible 
          for maintaining the confidentiality of your account credentials.
        </Text>
      </View>

      <View style={styles.legalSection}>
        <Text style={styles.legalHeading}>3. Order & Payment</Text>
        <Text style={styles.legalText}>
          All orders are subject to availability. We reserve the right to refuse or 
          cancel any order. Prices are subject to change without notice.
        </Text>
      </View>

      <View style={styles.legalSection}>
        <Text style={styles.legalHeading}>4. Delivery</Text>
        <Text style={styles.legalText}>
          Delivery times are estimates and may vary. We are not responsible for delays 
          caused by factors beyond our control.
        </Text>
      </View>

      <View style={styles.legalSection}>
        <Text style={styles.legalHeading}>5. Cancellation & Refunds</Text>
        <Text style={styles.legalText}>
          Orders can be cancelled within 2 minutes of placement. Refunds will be 
          processed within 5-7 business days.
        </Text>
      </View>
    </View>
  );

  const privacyContent = (
    <View style={styles.expandedContent}>
      <Text style={styles.legalTitle}>Privacy Policy</Text>
      <Text style={styles.legalDate}>Last Updated: November 13, 2025</Text>

      <View style={styles.legalSection}>
        <Text style={styles.legalHeading}>1. Information We Collect</Text>
        <Text style={styles.legalText}>
          We collect personal information such as name, email, phone number, and 
          delivery addresses to provide our services effectively.
        </Text>
      </View>

      <View style={styles.legalSection}>
        <Text style={styles.legalHeading}>2. How We Use Your Information</Text>
        <Text style={styles.legalText}>
          Your information is used to process orders, communicate updates, and improve 
          our services. We do not sell your personal data to third parties.
        </Text>
      </View>

      <View style={styles.legalSection}>
        <Text style={styles.legalHeading}>3. Data Security</Text>
        <Text style={styles.legalText}>
          We implement industry-standard security measures to protect your personal 
          information from unauthorized access or disclosure.
        </Text>
      </View>

      <View style={styles.legalSection}>
        <Text style={styles.legalHeading}>4. Cookies & Tracking</Text>
        <Text style={styles.legalText}>
          We use cookies and similar technologies to enhance user experience and 
          analyze app usage patterns.
        </Text>
      </View>

      <View style={styles.legalSection}>
        <Text style={styles.legalHeading}>5. Your Rights</Text>
        <Text style={styles.legalText}>
          You have the right to access, update, or delete your personal information. 
          Contact our support team for assistance.
        </Text>
      </View>

      <View style={styles.legalSection}>
        <Text style={styles.legalHeading}>6. Contact Information</Text>
        <Text style={styles.legalText}>
          For privacy-related questions, email us at privacy@fooddelivery.com
        </Text>
      </View>
    </View>
  );

  const languageContent = (
    <View style={styles.expandedContent}>
      <Text style={styles.languageTitle}>{t('selectLanguage')}</Text>
      
      <TouchableOpacity 
        style={[
          styles.languageOption,
          language === 'en' && styles.languageOptionSelected
        ]}
        onPress={() => setLanguage('en')}>
        <View style={styles.languageLeft}>
          <Text style={styles.languageFlag}>🇬🇧</Text>
          <View style={styles.languageInfo}>
            <Text style={[
              styles.languageName,
              language === 'en' && styles.languageNameSelected
            ]}>English</Text>
            <Text style={styles.languageNative}>English</Text>
          </View>
        </View>
        {language === 'en' && (
          <MaterialIcons name="check-circle" size={24} color="#FF6B35" />
        )}
      </TouchableOpacity>

      <TouchableOpacity 
        style={[
          styles.languageOption,
          language === 'si' && styles.languageOptionSelected
        ]}
        onPress={() => setLanguage('si')}>
        <View style={styles.languageLeft}>
          <Text style={styles.languageFlag}>🇱🇰</Text>
          <View style={styles.languageInfo}>
            <Text style={[
              styles.languageName,
              language === 'si' && styles.languageNameSelected
            ]}>Sinhala</Text>
            <Text style={styles.languageNative}>සිංහල</Text>
          </View>
        </View>
        {language === 'si' && (
          <MaterialIcons name="check-circle" size={24} color="#FF6B35" />
        )}
      </TouchableOpacity>

      <Text style={styles.languageNote}>
        {t('languagePreference')}
      </Text>
    </View>
  );

  const profileSections = [
    {
      title: t('account'),
      items: [
        { id: '1', icon: 'person-outline', label: t('editProfile'), iconType: 'MaterialIcons' },
        { id: '2', icon: 'location-on', label: t('myAddresses'), iconType: 'MaterialIcons' },
        { id: '3', icon: 'credit-card', label: t('paymentMethods'), iconType: 'MaterialIcons' },
      ],
    },
    {
      title: t('orders'),
      items: [
        { id: '4', icon: 'receipt-long', label: t('orderHistory'), iconType: 'MaterialIcons' },
        { id: '5', icon: 'favorite-border', label: t('favorites'), iconType: 'MaterialIcons' },
        { id: '6', icon: 'local-offer', label: t('promoCodes'), iconType: 'MaterialIcons' },
      ],
    },
    {
      title: t('settings'),
      items: [
        { id: '7', icon: 'notifications', label: t('notifications'), iconType: 'MaterialIcons', hasSwitch: true, value: notificationsEnabled, onToggle: setNotificationsEnabled },
        { id: '8', icon: 'dark-mode', label: t('darkMode'), iconType: 'MaterialIcons', hasSwitch: true, value: isDarkMode, onToggle: toggleTheme },
        { id: '9', icon: 'language', label: t('language'), iconType: 'MaterialIcons', subtitle: language === 'en' ? 'English' : 'සිංහල' },
      ],
    },
    {
      title: t('support'),
      items: [
        { id: '10', icon: 'help-outline', label: t('helpSupport'), iconType: 'MaterialIcons' },
        { id: '11', icon: 'info-outline', label: t('aboutUs'), iconType: 'MaterialIcons' },
        { id: '12', icon: 'description', label: t('termsConditions'), iconType: 'MaterialIcons' },
        { id: '13', icon: 'privacy-tip', label: t('privacyPolicy'), iconType: 'MaterialIcons' },
      ],
    },
  ];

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
        <Text style={styles.headerTitle}>{t('profile')}</Text>
        <TouchableOpacity style={styles.editButton}>
          <MaterialIcons name="edit" size={22} color="#FF6B35" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Profile Card */}
        <View style={styles.profileCard}>
          <TouchableOpacity 
            style={styles.avatarContainer}
            onPress={() => setIsProfilePicModalVisible(true)}>
            <Image
              source={profileImage}
              style={styles.avatar}
            />
            <View style={styles.verifiedBadge}>
              <MaterialIcons name="verified" size={20} color="#34C759" />
            </View>
            <View style={styles.cameraIconContainer}>
              <MaterialIcons name="camera-alt" size={18} color="#FFFFFF" />
            </View>
          </TouchableOpacity>
          <Text style={styles.userName}>{fullName}</Text>
          <Text style={styles.userEmail}>{email}</Text>
          <Text style={styles.userPhone}>{phone}</Text>

          {/* Stats */}
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <MaterialCommunityIcons name="receipt-text" size={24} color="#FF6B35" />
              <Text style={styles.statValue}>24</Text>
              <Text style={styles.statLabel}>{t('orders')}</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <MaterialIcons name="favorite" size={24} color="#FF6B35" />
              <Text style={styles.statValue}>12</Text>
              <Text style={styles.statLabel}>{t('favorites')}</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <MaterialIcons name="stars" size={24} color="#FF6B35" />
              <Text style={styles.statValue}>850</Text>
              <Text style={styles.statLabel}>{t('points')}</Text>
            </View>
          </View>
        </View>

        {/* Menu Sections */}
        {profileSections.map((section, sectionIndex) => (
          <View key={sectionIndex} style={styles.menuSection}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <View style={styles.menuCard}>
              {section.items.map((item, itemIndex) => (
                <View key={item.id}>
                  <TouchableOpacity 
                    style={styles.menuItem}
                    onPress={() => {
                      // Navigate to dedicated screens or toggle expandable sections
                      if (item.id === '5') {
                        navigation && navigation.navigate && navigation.navigate('Wishlist');
                      } else if (item.id === '6') {
                        navigation && navigation.navigate && navigation.navigate('PromoCodes');
                      } else if (item.id === '10') {
                        navigation && navigation.navigate && navigation.navigate('HelpSupport');
                      } else if (item.id === '11') {
                        navigation && navigation.navigate && navigation.navigate('AboutUs');
                      } else if (item.id === '12') {
                        navigation && navigation.navigate && navigation.navigate('TermsConditions');
                      } else if (item.id === '13') {
                        navigation && navigation.navigate && navigation.navigate('PrivacyPolicy');
                      } else if (['1', '2', '3', '4', '9'].includes(item.id)) {
                        toggleSection(item.id);
                      }
                    }}>
                    <View style={styles.menuItemLeft}>
                      <View style={styles.iconContainer}>
                        <MaterialIcons name={item.icon} size={22} color="#FF6B35" />
                      </View>
                      <View style={styles.menuItemText}>
                        <Text style={styles.menuLabel}>{item.label}</Text>
                        {item.subtitle && (
                          <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
                        )}
                      </View>
                    </View>
                    {item.hasSwitch ? (
                      <Switch
                        value={item.value}
                        onValueChange={item.onToggle}
                        trackColor={{ false: '#E0E0E0', true: '#FFD4B3' }}
                        thumbColor={item.value ? '#FF6B35' : '#f4f3f4'}
                      />
                    ) : (
                      <MaterialIcons 
                        name={expandedSection === item.id ? "expand-less" : "chevron-right"} 
                        size={22} 
                        color="#999" 
                      />
                    )}
                  </TouchableOpacity>
                  
                  {/* Expanded Content */}
                  {expandedSection === item.id && item.id === '1' && editProfileContent}
                  {expandedSection === item.id && item.id === '2' && addressesContent}
                  {expandedSection === item.id && item.id === '3' && paymentMethodsContent}
                  {expandedSection === item.id && item.id === '4' && orderHistoryContent}
                  {expandedSection === item.id && item.id === '5' && favoritesContent}
                  {expandedSection === item.id && item.id === '6' && promoCodesContent}
                  {expandedSection === item.id && item.id === '9' && languageContent}
                  {expandedSection === item.id && item.id === '10' && helpSupportContent}
                  {expandedSection === item.id && item.id === '11' && aboutUsContent}
                  {expandedSection === item.id && item.id === '12' && termsContent}
                  {expandedSection === item.id && item.id === '13' && privacyContent}
                  
                  {itemIndex < section.items.length - 1 && (
                    <View style={styles.menuDivider} />
                  )}
                </View>
              ))}
            </View>
          </View>
        ))}

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton}>
          <MaterialIcons name="logout" size={22} color="#FF3B30" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>

        {/* Version */}
        <Text style={styles.versionText}>Version 1.0.0</Text>
      </ScrollView>

      {/* Edit Profile Modal */}
      <Modal
        visible={isEditModalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setIsEditModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Edit Profile</Text>
              <TouchableOpacity onPress={() => setIsEditModalVisible(false)}>
                <MaterialIcons name="close" size={24} color="#333" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalContent}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Full Name</Text>
                <TextInput
                  style={styles.input}
                  value={fullName}
                  onChangeText={setFullName}
                  placeholder="Enter your full name"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Email</Text>
                <TextInput
                  style={styles.input}
                  value={email}
                  onChangeText={setEmail}
                  placeholder="Enter your email"
                  keyboardType="email-address"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Phone</Text>
                <TextInput
                  style={styles.input}
                  value={phone}
                  onChangeText={setPhone}
                  placeholder="Enter your phone"
                  keyboardType="phone-pad"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Date of Birth</Text>
                <TextInput
                  style={styles.input}
                  value={dateOfBirth}
                  onChangeText={setDateOfBirth}
                  placeholder="Enter your date of birth"
                />
              </View>
            </ScrollView>

            <View style={styles.modalFooter}>
              <TouchableOpacity 
                style={styles.cancelButton}
                onPress={() => setIsEditModalVisible(false)}>
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.saveButton}
                onPress={handleSaveProfile}>
                <Text style={styles.saveButtonText}>Save Changes</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Profile Picture Change Modal */}
      <Modal
        visible={isProfilePicModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setIsProfilePicModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.profilePicModal}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Change Profile Picture</Text>
              <TouchableOpacity onPress={() => setIsProfilePicModalVisible(false)}>
                <MaterialIcons name="close" size={24} color="#333" />
              </TouchableOpacity>
            </View>

            <View style={styles.profilePicOptions}>
              <TouchableOpacity 
                style={styles.picOption}
                onPress={() => handleChangeProfilePic('Camera')}>
                <View style={styles.picOptionIcon}>
                  <MaterialIcons name="camera-alt" size={32} color="#FF6B35" />
                </View>
                <Text style={styles.picOptionText}>Take Photo</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.picOption}
                onPress={() => handleChangeProfilePic('Gallery')}>
                <View style={styles.picOptionIcon}>
                  <MaterialIcons name="photo-library" size={32} color="#FF6B35" />
                </View>
                <Text style={styles.picOptionText}>Choose from Gallery</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.picOption}
                onPress={() => {
                  setProfileImage(require('../../assets/images/logo.jpg'));
                  setIsProfilePicModalVisible(false);
                }}>
                <View style={styles.picOptionIcon}>
                  <MaterialIcons name="person" size={32} color="#FF6B35" />
                </View>
                <Text style={styles.picOptionText}>Remove Photo</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Add Address Modal */}
      <Modal
        visible={isAddAddressModalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setIsAddAddressModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Add New Address</Text>
              <TouchableOpacity onPress={() => setIsAddAddressModalVisible(false)}>
                <MaterialIcons name="close" size={24} color="#1A1A1A" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalContent} showsVerticalScrollIndicator={false}>
              {/* Address Type Selector */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Address Type *</Text>
                <View style={styles.addressTypeContainer}>
                  <TouchableOpacity 
                    style={[
                      styles.addressTypeOption,
                      addressType === 'Home' && styles.addressTypeOptionActive
                    ]}
                    onPress={() => setAddressType('Home')}>
                    <MaterialIcons 
                      name="home" 
                      size={20} 
                      color={addressType === 'Home' ? '#FF6B35' : '#999'} 
                    />
                    <Text style={[
                      styles.addressTypeText,
                      addressType === 'Home' && styles.addressTypeTextActive
                    ]}>Home</Text>
                  </TouchableOpacity>

                  <TouchableOpacity 
                    style={[
                      styles.addressTypeOption,
                      addressType === 'Work' && styles.addressTypeOptionActive
                    ]}
                    onPress={() => setAddressType('Work')}>
                    <MaterialIcons 
                      name="work" 
                      size={20} 
                      color={addressType === 'Work' ? '#FF6B35' : '#999'} 
                    />
                    <Text style={[
                      styles.addressTypeText,
                      addressType === 'Work' && styles.addressTypeTextActive
                    ]}>Work</Text>
                  </TouchableOpacity>

                  <TouchableOpacity 
                    style={[
                      styles.addressTypeOption,
                      addressType === 'Other' && styles.addressTypeOptionActive
                    ]}
                    onPress={() => setAddressType('Other')}>
                    <MaterialIcons 
                      name="location-on" 
                      size={20} 
                      color={addressType === 'Other' ? '#FF6B35' : '#999'} 
                    />
                    <Text style={[
                      styles.addressTypeText,
                      addressType === 'Other' && styles.addressTypeTextActive
                    ]}>Other</Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* Address Label */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Address Label (Optional)</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g., My House, Office Building, etc."
                  placeholderTextColor="#999"
                  value={addressLabel}
                  onChangeText={setAddressLabel}
                />
              </View>

              {/* Address Line */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Address Line *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter street address, apartment, etc."
                  placeholderTextColor="#999"
                  value={addressLine}
                  onChangeText={setAddressLine}
                  multiline
                />
              </View>

              {/* Province */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Province *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter province"
                  placeholderTextColor="#999"
                  value={province}
                  onChangeText={setProvince}
                />
              </View>

              {/* District */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>District *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter district"
                  placeholderTextColor="#999"
                  value={district}
                  onChangeText={setDistrict}
                />
              </View>

              {/* City */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>City *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter city name"
                  placeholderTextColor="#999"
                  value={city}
                  onChangeText={setCity}
                />
              </View>

              {/* Postal Code */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Postal Code *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter postal code"
                  placeholderTextColor="#999"
                  value={postalCode}
                  onChangeText={setPostalCode}
                  keyboardType="numeric"
                />
              </View>

              {/* Phone Number */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Phone Number (Optional)</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter contact number"
                  placeholderTextColor="#999"
                  value={addressPhone}
                  onChangeText={setAddressPhone}
                  keyboardType="phone-pad"
                />
              </View>
            </ScrollView>

            <View style={styles.modalFooter}>
              <TouchableOpacity 
                style={styles.cancelButton}
                onPress={() => setIsAddAddressModalVisible(false)}>
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.saveButton}
                onPress={handleSaveAddress}>
                <Text style={styles.saveButtonText}>Save Address</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Add Payment Method Modal */}
      <Modal
        visible={isAddPaymentModalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setIsAddPaymentModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Add Payment Method</Text>
              <TouchableOpacity onPress={() => setIsAddPaymentModalVisible(false)}>
                <MaterialIcons name="close" size={24} color="#1A1A1A" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalContent} showsVerticalScrollIndicator={false}>
              {/* Card Type Selector */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Card Type *</Text>
                <View style={styles.addressTypeContainer}>
                  <TouchableOpacity 
                    style={[
                      styles.addressTypeOption,
                      cardType === 'Visa' && styles.addressTypeOptionActive
                    ]}
                    onPress={() => setCardType('Visa')}>
                    <View style={styles.visaIconContainer}>
                      <Text style={styles.visaText}>VISA</Text>
                    </View>
                    <Text style={[
                      styles.addressTypeText,
                      cardType === 'Visa' && styles.addressTypeTextActive
                    ]}>Visa</Text>
                  </TouchableOpacity>

                  <TouchableOpacity 
                    style={[
                      styles.addressTypeOption,
                      cardType === 'Mastercard' && styles.addressTypeOptionActive
                    ]}
                    onPress={() => setCardType('Mastercard')}>
                    <View style={styles.mastercardIconContainer}>
                      <View style={styles.mastercardCircle1} />
                      <View style={styles.mastercardCircle2} />
                    </View>
                    <Text style={[
                      styles.addressTypeText,
                      cardType === 'Mastercard' && styles.addressTypeTextActive
                    ]}>Mastercard</Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* Card Number */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Card Number *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="1234 5678 9012 3456"
                  placeholderTextColor="#999"
                  value={cardNumber}
                  onChangeText={setCardNumber}
                  keyboardType="numeric"
                  maxLength={16}
                />
              </View>

              {/* Card Holder Name */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Card Holder Name *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter name on card"
                  placeholderTextColor="#999"
                  value={cardHolderName}
                  onChangeText={setCardHolderName}
                />
              </View>

              {/* Expiry Date */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Expiry Date *</Text>
                <View style={styles.expiryRow}>
                  <TextInput
                    style={[styles.input, styles.expiryInput]}
                    placeholder="MM"
                    placeholderTextColor="#999"
                    value={expiryMonth}
                    onChangeText={setExpiryMonth}
                    keyboardType="numeric"
                    maxLength={2}
                  />
                  <Text style={styles.expirySlash}>/</Text>
                  <TextInput
                    style={[styles.input, styles.expiryInput]}
                    placeholder="YY"
                    placeholderTextColor="#999"
                    value={expiryYear}
                    onChangeText={setExpiryYear}
                    keyboardType="numeric"
                    maxLength={2}
                  />
                </View>
              </View>

              {/* CVV */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>CVV *</Text>
                <TextInput
                  style={[styles.input, styles.cvvInput]}
                  placeholder="123"
                  placeholderTextColor="#999"
                  value={cvv}
                  onChangeText={setCvv}
                  keyboardType="numeric"
                  maxLength={3}
                  secureTextEntry
                />
              </View>
            </ScrollView>

            <View style={styles.modalFooter}>
              <TouchableOpacity 
                style={styles.cancelButton}
                onPress={() => setIsAddPaymentModalVisible(false)}>
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.saveButton}
                onPress={handleSavePayment}>
                <Text style={styles.saveButtonText}>Add Card</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

// Function to generate styles based on theme colors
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
  editButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primaryLight + '20',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollView: {
    flex: 1,
  },
  profileCard: {
    backgroundColor: colors.cardBackground,
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 16,
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 4,
    borderColor: colors.primary,
  },
  verifiedBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: colors.cardBackground,
    borderRadius: 12,
    padding: 2,
  },
  cameraIconContainer: {
    position: 'absolute',
    bottom: -5,
    right: -5,
    backgroundColor: colors.primary,
    borderRadius: 20,
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: colors.white,
  },
  userName: {
    fontSize: 24,
    fontWeight: '900',
    color: colors.textPrimary,
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 2,
  },
  userPhone: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primaryLight + '20',
    borderRadius: 16,
    padding: 20,
    width: '100%',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: colors.border,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '900',
    color: '#1A1A1A',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
    marginTop: 4,
  },
  menuSection: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textTertiary,
    marginLeft: 20,
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  menuCard: {
    backgroundColor: colors.cardBackground,
    marginHorizontal: 20,
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: colors.primaryLight + '20',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  menuItemText: {
    flex: 1,
  },
  menuLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  menuSubtitle: {
    fontSize: 13,
    color: colors.textTertiary,
    marginTop: 2,
  },
  menuDivider: {
    height: 1,
    backgroundColor: colors.divider,
    marginLeft: 68,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.cardBackground,
    marginHorizontal: 20,
    marginTop: 8,
    marginBottom: 16,
    paddingVertical: 16,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: colors.error,
    gap: 8,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.error,
  },
  versionText: {
    fontSize: 12,
    color: colors.textTertiary,
    textAlign: 'center',
    marginBottom: 20,
  },
  expandedContent: {
    backgroundColor: '#F8F9FA',
    padding: 16,
    marginHorizontal: 16,
    marginTop: 8,
    marginBottom: 12,
    borderRadius: 12,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E8E8E8',
  },
  infoLabel: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  infoValue: {
    fontSize: 14,
    color: '#333',
    fontWeight: '600',
  },
  editInfoButton: {
    backgroundColor: '#FF6B35',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginTop: 16,
    alignItems: 'center',
  },
  editInfoButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  addressCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },
  addressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  addressType: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  defaultBadge: {
    backgroundColor: '#FF6B35',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  defaultText: {
    fontSize: 11,
    color: '#fff',
    fontWeight: '600',
  },
  addressText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  addressCity: {
    fontSize: 13,
    color: '#999',
    marginTop: 4,
  },
  addAddressButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#FF6B35',
    borderStyle: 'dashed',
  },
  addAddressText: {
    fontSize: 14,
    color: '#FF6B35',
    fontWeight: '600',
    marginLeft: 8,
  },
  // Payment Methods Styles
  paymentCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },
  paymentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  paymentLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  paymentInfo: {
    marginLeft: 12,
  },
  paymentType: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  paymentNumber: {
    fontSize: 13,
    color: '#666',
    marginTop: 2,
  },
  paymentExpiry: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  // Order History Styles
  orderCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  orderNumber: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
  },
  deliveredBadge: {
    backgroundColor: '#34C759',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  deliveredText: {
    fontSize: 11,
    color: '#fff',
    fontWeight: '600',
  },
  orderRestaurant: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666',
    marginBottom: 4,
  },
  orderItems: {
    fontSize: 13,
    color: '#999',
    marginBottom: 2,
  },
  orderDate: {
    fontSize: 12,
    color: '#999',
  },
  viewAllButton: {
    backgroundColor: '#F0F9F6',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    borderWidth: 2,
    borderColor: '#2D7A5F',
  },
  viewAllButtonText: {
    color: '#2D7A5F',
    fontSize: 15,
    fontWeight: '700',
    marginRight: 6,
  },
  viewAllText: {
    color: '#2D7A5F',
    fontSize: 15,
    fontWeight: '700',
    marginRight: 6,
  },
  // Favorites Styles
  favoriteCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E8E8E8',
    alignItems: 'center',
  },
  favoriteImagePlaceholder: {
    width: 60,
    height: 60,
    borderRadius: 8,
    backgroundColor: '#FFF8F0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  favoriteInfo: {
    flex: 1,
    marginLeft: 12,
  },
  favoriteName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  favoriteRestaurant: {
    fontSize: 13,
    color: '#666',
    marginBottom: 4,
  },
  favoritePrice: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FF6B35',
  },
  favoriteButton: {
    padding: 8,
  },
  // Promo Codes Styles
  promoCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E8E8E8',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  promoLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  promoInfo: {
    marginLeft: 12,
    flex: 1,
  },
  promoCode: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    marginBottom: 4,
  },
  promoDesc: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
  },
  activeBadge: {
    backgroundColor: '#34C759',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  activeText: {
    fontSize: 11,
    color: '#fff',
    fontWeight: '600',
  },
  expiredText: {
    fontSize: 12,
    color: '#999',
    fontWeight: '500',
  },
  // Help & Support Styles
  helpSection: {
    marginBottom: 20,
  },
  helpTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
    marginBottom: 16,
  },
  faqItem: {
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E8E8E8',
  },
  faqQuestion: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  faqAnswer: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  contactSection: {
    marginTop: 8,
  },
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },
  contactInfo: {
    marginLeft: 14,
  },
  contactLabel: {
    fontSize: 13,
    color: '#999',
    marginBottom: 2,
  },
  contactValue: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
  },
  // About Us Styles
  aboutText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 22,
    marginBottom: 20,
  },
  aboutBold: {
    fontWeight: '700',
    color: '#333',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  statBox: {
    width: '48%',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },
  statBoxNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FF6B35',
    marginBottom: 4,
  },
  statBoxLabel: {
    fontSize: 13,
    color: '#666',
    textAlign: 'center',
  },
  versionInfo: {
    fontSize: 13,
    color: '#999',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  // Legal Styles (Terms & Privacy)
  legalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
    marginBottom: 8,
  },
  legalDate: {
    fontSize: 13,
    color: '#999',
    marginBottom: 20,
  },
  legalSection: {
    marginBottom: 20,
  },
  legalHeading: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  legalText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  // Language Styles
  languageTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  languageOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: '#E8E8E8',
  },
  languageOptionSelected: {
    borderColor: '#FF6B35',
    backgroundColor: '#FFF8F0',
  },
  languageLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  languageFlag: {
    fontSize: 32,
    marginRight: 12,
  },
  languageInfo: {
    marginLeft: 4,
  },
  languageName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  languageNameSelected: {
    color: '#FF6B35',
  },
  languageNative: {
    fontSize: 13,
    color: '#999',
  },
  languageNote: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
    marginTop: 8,
    fontStyle: 'italic',
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: '90%',
    maxHeight: '80%',
    backgroundColor: colors.cardBackground,
    borderRadius: 20,
    overflow: 'hidden',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  modalContent: {
    padding: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 8,
  },
  input: {
    backgroundColor: colors.inputBackground,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
    color: colors.textPrimary,
    borderWidth: 1,
    borderColor: colors.inputBorder,
  },
  modalFooter: {
    flexDirection: 'row',
    padding: 20,
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    backgroundColor: colors.inputBackground,
    borderWidth: 1,
    borderColor: colors.inputBorder,
  },
  cancelButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  saveButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    backgroundColor: colors.primary,
  },
  saveButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.white,
  },
  // Profile Picture Modal Styles
  profilePicModal: {
    width: '85%',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    overflow: 'hidden',
  },
  profilePicOptions: {
    padding: 20,
  },
  picOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    marginBottom: 12,
  },
  picOptionIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#FFF5F0',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  picOptionText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  // Address Type Selector Styles
  addressTypeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  addressTypeOption: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 12,
    backgroundColor: '#F8F9FA',
    borderWidth: 2,
    borderColor: '#E8E8E8',
    gap: 6,
  },
  addressTypeOptionActive: {
    backgroundColor: '#FFF5F0',
    borderColor: '#FF6B35',
  },
  addressTypeText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#999',
  },
  addressTypeTextActive: {
    color: '#FF6B35',
  },
  // Payment Method Icon Styles
  visaIconContainer: {
    width: 48,
    height: 32,
    backgroundColor: '#1A1F71',
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  visaText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 1,
  },
  mastercardIconContainer: {
    width: 48,
    height: 32,
    borderRadius: 6,
    backgroundColor: '#F8F9FA',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    position: 'relative',
    flexDirection: 'row',
  },
  mastercardCircle1: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#EB001B',
    position: 'absolute',
    left: 10,
  },
  mastercardCircle2: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#FF5F00',
    position: 'absolute',
    right: 10,
    opacity: 0.8,
  },
  codIconContainer: {
    width: 48,
    height: 32,
    backgroundColor: '#E8F5E9',
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  // Payment Form Styles
  expiryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  expiryInput: {
    flex: 1,
    textAlign: 'center',
  },
  expirySlash: {
    fontSize: 20,
    fontWeight: '600',
    color: '#999',
  },
  cvvInput: {
    width: '40%',
  },
});

export default ProfileScreen;
