import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'si';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    // Home Screen
    home: 'Home',
    wishlist: 'Wishlist',
    cart: 'Cart',
    orders: 'Orders',
    profile: 'Profile',
    searchPlaceholder: 'Search by name & restaurant',
    limitedOffer: 'LIMITED OFFER',
    specialOffers: 'Special Offers 🎁',
    limitedTimeDeals: 'Limited time deals',
    viewAll: 'View All',
    popularRestaurants: 'Popular Restaurants',
    newOnPlatform: 'New on Platform 🆕',
    freshAdditions: 'Fresh additions to try',
    explore: 'Explore',
    mostPopular: 'Most Popular',
    seeAll: 'See all →',
    topRatedThisWeek: 'Top Rated This Week 🏆',
    mostLoved: 'Most loved by customers',
    
    // Profile Screen
    editProfile: 'Edit Profile',
    myAddresses: 'My Addresses',
    paymentMethods: 'Payment Methods',
    orderHistory: 'Order History',
    favorites: 'Favorites',
    promoCodes: 'Promo Codes',
    notifications: 'Notifications',
    darkMode: 'Dark Mode',
    language: 'Language',
    english: 'English',
    helpSupport: 'Help & Support',
    aboutUs: 'About Us',
    termsConditions: 'Terms & Conditions',
    privacyPolicy: 'Privacy Policy',
    logout: 'Logout',
    version: 'Version',
    
    // Settings
    account: 'ACCOUNT',
    settings: 'SETTINGS',
    support: 'SUPPORT',
    legal: 'LEGAL',
    app: 'APP',
    
    // Profile Details
    fullName: 'Full Name',
    email: 'Email',
    phone: 'Phone Number',
    dateOfBirth: 'Date of Birth',
    editInformation: 'Edit Information',
    changeProfilePicture: 'Change Profile Picture',
    
    // Addresses
    home_address: 'Home',
    work_address: 'Work',
    other_address: 'Other',
    addNewAddress: 'Add New Address',
    
    // Payment
    visaCard: 'Visa Card',
    mastercard: 'Mastercard',
    cashOnDelivery: 'Cash on Delivery',
    addPaymentMethod: 'Add Payment Method',
    
    // Orders
    delivered: 'Delivered',
    pending: 'Pending',
    cancelled: 'Cancelled',
    viewAllOrders: 'View All Orders',
    
    // Common
    save: 'Save',
    cancel: 'Cancel',
    done: 'Done',
    close: 'Close',
    apply: 'Apply',
    delete: 'Delete',
    edit: 'Edit',
    add: 'Add',
    points: 'Points',
    
    // Wishlist Screen
    myWishlist: 'My Wishlist',
    items: 'Items',
    addToCart: 'Add',
    addAllToCart: 'Add All to Cart',
    
    // Cart Screen
    promoCode: 'Promo Code',
    subtotal: 'Subtotal',
    delivery: 'Delivery',
    total: 'Total',
    checkOut: 'CHECK OUT',
    
    // Orders Screen
    myOrders: 'My Orders',
    searchByOrder: 'Search by order #, restaurant or address...',
    all: 'All',
    confirmed: 'Confirmed',
    preparing: 'Preparing',
    onTheWay: 'On the Way',
    orderItems: 'Order Items',
    qty: 'Qty',
    deliveryFee: 'Delivery Fee',
    trackOrder: 'Track Order',
    viewDetails: 'View Details',
    
    // Sidebar Menu
    promotionsVouchers: 'Promotions / Vouchers',
    orderTracking: 'Order Tracking',
    liveChatSupport: 'Live Chat Support',
    emailSupport: 'Email Support',
    moreSettings: 'More Settings',
    defaultLabel: 'Default',
    office: 'Office',
    managePaymentMethods: 'Manage Payment Methods',
    digitalWallet: 'Digital Wallet',
    balance: 'Balance',
    expiresLabel: 'Expires',
    
    // Language Selection
    selectLanguage: 'Select Language',
    languagePreference: 'Language preference will be applied across the entire app.',
    
    // Checkout Screen
    checkout: 'Checkout',
    deliveryAddress: 'Delivery Address',
    paymentMethod: 'Payment Method',
    orderSummary: 'Order Summary',
    addAddress: 'Add Address',
    change: 'Change',
    label: 'Label',
    address: 'Address',
    district: 'District',
    province: 'Province',
    city: 'City',
    postalCode: 'Postal Code',
    mobile: 'Mobile',
    placeOrder: 'PLACE ORDER',
    
    // Notifications Screen
    unread: 'Unread',
    markAllAsRead: 'Mark All as Read',
    clearAll: 'Clear All',
    noNotifications: 'No notifications yet',
    stayTuned: 'Stay tuned for updates!',
    orderDelivered: 'Order Delivered!',
    orderDeliveredMsg: 'has been delivered successfully. Enjoy your meal!',
    specialWeekendOffer: 'Special Weekend Offer!',
    getDiscount: 'Get',
    offOnAllOrders: 'OFF on all orders this weekend. Use code:',
    driverNearby: 'Driver is nearby',
    driverMinutesAway: 'Your delivery driver is 2 minutes away from your location.',
    orderConfirmedNotif: 'Order Confirmed',
    orderConfirmedMsg: 'has been confirmed. Preparing your food now.',
    newRestaurantAlert: 'New Restaurant Alert!',
    nowDelivering: 'is now delivering in your area. Order now!',
    paymentSuccessful: 'Payment Successful',
    paymentSuccessfulMsg: 'was successful for order',
    minAgo: 'min ago',
    hourAgo: 'hour ago',
    hoursAgo: 'hours ago',
    dayAgo: 'day ago',
    daysAgo: 'days ago',
    
    // Order Details
    orderNumber: 'Order Number',
    restaurant: 'Restaurant',
    date: 'Date',
    time: 'Time',
    status: 'Status',
    reorder: 'Reorder',
    helpCenter: 'Help Center',
    
    // Order Tracking Details
    orderId: 'Order ID',
    estimatedDelivery: 'Estimated Delivery',
    vehicleNumber: 'Vehicle Number',
    currentLocation: 'Current Location',
    arrived: 'Arrived',
    min: 'min',
    rating: 'Rating',
    viewOrderDetails: 'View Order Details',
    itemsOrdered: 'Items Ordered',
    customization: 'Customization',
    priceBreakdown: 'Price Breakdown',
    serviceFee: 'Service Fee',
    discount: 'Discount',
    
    // Special Offers
    orderNow: 'Order Now',
    validUntil: 'Valid until',
    
    // Restaurant Details
    pizzaJoint: 'Pizza Joint',
    fastFood: 'Fast Food',
    reviews: 'reviews',
    off: 'off',
    new: 'NEW',
    
    // Address Labels
    homeLabel: 'Home',
    workLabel: 'Work',
    otherLabel: 'Other',
    
    // Payment Labels  
    cardEnding: 'ending in',
    expires: 'Expires',
    cod: 'Cash on Delivery',
    
    // Actions
    remove: 'Remove',
    update: 'Update',
    confirm: 'Confirm',
    back: 'Back',
    next: 'Next',
    submit: 'Submit',
    search: 'Search',
    filter: 'Filter',
    sort: 'Sort',
    
    // Units & Measurements
    rs: 'Rs.',
    lkr: 'LKR',
    free: 'FREE',
    
    // Days & Time
    today: 'Today',
    yesterday: 'Yesterday',
    thisWeek: 'This Week',
    lastWeek: 'Last Week',
    am: 'AM',
    pm: 'PM',
    
    // Empty States
    noOrdersFound: 'No orders found',
    noOrdersMatching: 'No orders matching',
    noOrdersYet: "You don't have any",
    ordersYet: 'orders yet',
    
    // Order Card Labels
    subtotalLabel: 'Subtotal',
    deliveryFeeLabel: 'Delivery Fee',
    totalLabel: 'Total',
    qtyLabel: 'Qty',
    orderDetailsLabel: 'Order Details',
    
    // Notifications Screen
    notificationsTitle: 'Notifications',
    unreadLabel: 'unread',
    markAllAsReadLabel: 'Mark all as read',
    markAllAsUnreadLabel: 'Mark all as unread',
    deleteAllReadLabel: 'Delete all read',
    allTab: 'All',
    unreadTab: 'Unread',
    ordersTab: 'Orders',
    promotionsTab: 'Promotions',
    deliveryTab: 'Delivery',
    noNotificationsYet: 'No notifications yet',
    weWillNotify: "We'll notify you when something arrives",
    
    // Advanced Search Screen
    discoverFood: 'Discover Food',
    searchFoodRestaurant: 'Search food, restaurant...',
    category: 'Category',
    priceRange: 'Price Range',
    ratingLabel: 'Rating',
    resetAllFilters: 'Reset All Filters',
    popular: 'Popular',
    ratingSort: 'Rating',
    priceLowToHigh: 'Price: Low to High',
    priceHighToLow: 'Price: High to Low',
    deliveryTime: 'Delivery Time',
    itemsFound: 'items found',
    hot: 'Hot',
    top: 'Top',
    
    // Product Details Screen
    addToCartBtn: 'Add to Cart',
    buyNow: 'Buy Now',
    customerReviews: 'Customer Reviews',
    reviewsCount: 'reviews',
    addReview: 'Add Review',
    writeAReview: 'Write a Review',
    yourRating: 'Your Rating',
    yourReview: 'Your Review',
    shareExperience: 'Share your experience with this product...',
    addPhotos: 'Add Photos (Optional)',
    helpOthers: 'Help others by showing how the product looks',
    addPhoto: 'Add Photo',
    submitReview: 'Submit Review',
    kcal: 'kcal',
    readMore: 'Read More',
    helpful: 'Helpful',
    
    // Order Tracking Screen
    trackOrderTitle: 'Track Order',
    liveTracking: 'LIVE TRACKING',
    estimatedTime: 'Estimated Time',
    yourDeliveryPartner: 'Your Delivery Partner',
    deliveriesCount: 'deliveries',
    callDriver: 'Call',
    messageDriver: 'Message',
    deliveryStatus: 'Delivery Status',
    orderPlacedStatus: 'Order Placed',
    yourOrderConfirmed: 'Your order has been confirmed',
    preparingFoodStatus: 'Preparing Food',
    restaurantPreparing: 'Restaurant is preparing your order',
    outForDelivery: 'Out for Delivery',
    driverPickedUp: 'Driver picked up your order',
    nearbyStatus: 'Nearby',
    driverMinAway: 'Driver is 2 min away',
    deliveredStatus: 'Delivered',
    enjoyMeal: 'Enjoy your meal!',
    expectedTime: 'Expected',
    inProgress: 'In progress',
    cancelOrderBtn: 'Cancel Order',
    shareTrackingBtn: 'Share Tracking',
    
    // Promo Codes Screen
    promoCodesTitle: 'Promo Codes',
    saveMoreOnOrders: 'Save more on your orders',
    activeCodes: 'Active Codes',
    totalSaved: 'Total Saved',
    availableCodes: 'Available Codes',
    activeLabel: 'Active',
    firstOrderDiscount: 'First order special discount',
    minOrder: 'Min order',
    validUntilLabel: 'Valid until',
    copyCode: 'Copy Code',
    applyNow: 'Apply Now',
    freeDelivery: 'FREE DELIVERY',
    freeDeliveryOnAll: 'Free delivery on all orders',
  },
  si: {
    // Home Screen
    home: 'මුල් පිටුව',
    wishlist: 'ප්‍රියතම',
    cart: 'කරත්තය',
    orders: 'ඇණවුම්',
    profile: 'පැතිකඩ',
    searchPlaceholder: 'නම සහ ආපනශාලාව අනුව සොයන්න',
    limitedOffer: 'සීමිත දීමනාව',
    specialOffers: 'විශේෂ දීමනා 🎁',
    limitedTimeDeals: 'කෙටි කාලීන දීමනා',
    viewAll: 'සියල්ල බලන්න',
    popularRestaurants: 'ජනප්‍රිය ආපනශාලා',
    newOnPlatform: 'නව ආහාර 🆕',
    freshAdditions: 'නව එකතු කිරීම්',
    explore: 'ගවේෂණය කරන්න',
    mostPopular: 'වඩාත් ජනප්‍රිය',
    seeAll: 'සියල්ල බලන්න →',
    topRatedThisWeek: 'මෙම සතියේ ඉහළම ශ්‍රේණිගත කිරීම් 🏆',
    mostLoved: 'පාරිභෝගිකයන් විසින් වඩාත් ප්‍රිය කරන',
    
    // Profile Screen
    editProfile: 'පැතිකඩ සංස්කරණය',
    myAddresses: 'මගේ ලිපින',
    paymentMethods: 'ගෙවීම් ක්‍රම',
    orderHistory: 'ඇණවුම් ඉතිහාසය',
    favorites: 'ප්‍රියතම',
    promoCodes: 'ප්‍රවර්ධන කේත',
    notifications: 'දැනුම්දීම්',
    darkMode: 'අඳුරු මාදිලිය',
    language: 'භාෂාව',
    english: 'ඉංග්‍රීසි',
    helpSupport: 'උදව් සහ සහාය',
    aboutUs: 'අප ගැන',
    termsConditions: 'නියම සහ කොන්දේසි',
    privacyPolicy: 'රහස්‍යතා ප්‍රතිපත්තිය',
    logout: 'ඉවත් වන්න',
    version: 'අනුවාදය',
    
    // Settings
    account: 'ගිණුම',
    settings: 'සැකසුම්',
    support: 'සහාය',
    legal: 'නීතිමය',
    app: 'යෙදුම',
    
    // Profile Details
    fullName: 'සම්පූර්ණ නම',
    email: 'විද්‍යුත් ලිපිනය',
    phone: 'දුරකථන අංකය',
    dateOfBirth: 'උපන් දිනය',
    editInformation: 'තොරතුරු සංස්කරණය',
    changeProfilePicture: 'පැතිකඩ පින්තූරය වෙනස් කරන්න',
    
    // Addresses
    home_address: 'නිවස',
    work_address: 'කාර්යාලය',
    other_address: 'වෙනත්',
    addNewAddress: 'නව ලිපිනයක් එක් කරන්න',
    
    // Payment
    visaCard: 'Visa කාඩ්පත',
    mastercard: 'Mastercard',
    cashOnDelivery: 'භාර ගැනීමේදී මුදල්',
    addPaymentMethod: 'ගෙවීම් ක්‍රමය එක් කරන්න',
    
    // Orders
    delivered: 'භාර දී ඇත',
    pending: 'ලඹ‍ාපෑමේ',
    cancelled: 'අවලංගු කර ඇත',
    viewAllOrders: 'සියලු ඇණවුම් බලන්න',
    
    // Common
    save: 'සුරකින්න',
    cancel: 'අවලංගු කරන්න',
    done: 'අවසන්',
    close: 'වසන්න',
    apply: 'යොදන්න',
    delete: 'මකන්න',
    edit: 'සංස්කරණය',
    add: 'එක් කරන්න',
    points: 'ලකුණු',
    
    // Wishlist Screen
    myWishlist: 'මගේ ප්‍රියතම',
    items: 'භාණ්ඩ',
    addToCart: 'එක් කරන්න',
    addAllToCart: 'සියල්ල කරත්තයට එක් කරන්න',
    
    // Cart Screen
    promoCode: 'ප්‍රවර්ධන කේතය',
    subtotal: 'උප එකතුව',
    delivery: 'බෙදාහැරීම',
    total: 'මුළු එකතුව',
    checkOut: 'ගෙවීම සිදු කරන්න',
    
    // Orders Screen
    myOrders: 'මගේ ඇණවුම්',
    searchByOrder: 'ඇණවුම් අංකය, ආපනශාලාව හෝ ලිපිනය අනුව සොයන්න...',
    all: 'සියල්ල',
    confirmed: 'තහවුරු කළ',
    preparing: 'සකස් කරමින්',
    onTheWay: 'පැමිණෙමින්',
    orderItems: 'ඇණවුම් භාණ්ඩ',
    qty: 'ප්‍රමාණය',
    deliveryFee: 'බෙදාහැරීමේ ගාස්තුව',
    trackOrder: 'ඇණවුම ලුහුබඳින්න',
    viewDetails: 'විස්තර බලන්න',
    
    // Sidebar Menu
    promotionsVouchers: 'ප්‍රවර්ධන / වවුචර්',
    orderTracking: 'ඇණවුම් ලුහුබැඳීම',
    liveChatSupport: 'සජීවී කතාබස් සහාය',
    emailSupport: 'විද්‍යුත් තැපැල් සහාය',
    moreSettings: 'වැඩි සැකසුම්',
    defaultLabel: 'පෙරනිමි',
    office: 'කාර්යාලය',
    managePaymentMethods: 'ගෙවීම් ක්‍රම කළමනාකරණය',
    digitalWallet: 'ඩිජිටල් පසුම්බිය',
    balance: 'ශේෂය',
    expiresLabel: 'කල් ඉකුත් වේ',
    
    // Language Selection
    selectLanguage: 'භාෂාව තෝරන්න',
    languagePreference: 'භාෂා මනාපය සම්පූර්ණ යෙදුම පුරා යොදනු ලැබේ.',
    
    // Checkout Screen
    checkout: 'ගෙවීම',
    deliveryAddress: 'බෙදාහැරීමේ ලිපිනය',
    paymentMethod: 'ගෙවීම් ක්‍රමය',
    orderSummary: 'ඇණවුම් සාරාංශය',
    addAddress: 'ලිපිනය එක් කරන්න',
    change: 'වෙනස් කරන්න',
    label: 'ලේබලය',
    address: 'ලිපිනය',
    district: 'දිස්ත්‍රික්කය',
    province: 'පළාත',
    city: 'නගරය',
    postalCode: 'තැපැල් කේතය',
    mobile: 'ජංගම',
    placeOrder: 'ඇණවුම කරන්න',
    
    // Notifications Screen
    unread: 'නොකියවූ',
    markAllAsRead: 'සියල්ල කියවූ ලෙස සලකුණු කරන්න',
    clearAll: 'සියල්ල ඉවත් කරන්න',
    noNotifications: 'තවමත් දැනුම්දීම් නැත',
    stayTuned: 'යාවත්කාලීන සඳහා රැඳී සිටින්න!',
    orderDelivered: 'ඇණවුම භාර දී ඇත!',
    orderDeliveredMsg: 'සාර්ථකව බෙදා හැර ඇත. ඔබේ ආහාරය භුක්ති විඳින්න!',
    specialWeekendOffer: 'විශේෂ සති අන්ත දීමනාව!',
    getDiscount: 'ලබා ගන්න',
    offOnAllOrders: 'මෙම සති අන්තයේ සියලුම ඇණවුම් සඳහා. කේතය භාවිතා කරන්න:',
    driverNearby: 'රියදුරු අසල ඇත',
    driverMinutesAway: 'ඔබේ බෙදාහැරීමේ රියදුරු ඔබේ ස්ථානයෙන් මිනිත්තු 2ක් දුරින් පවතී.',
    orderConfirmedNotif: 'ඇණවුම තහවුරු කළා',
    orderConfirmedMsg: 'තහවුරු කර ඇත. දැන් ඔබේ ආහාර සකස් කරමින් පවතී.',
    newRestaurantAlert: 'නව ආපනශාලා අනතුරු ඇඟවීම!',
    nowDelivering: 'දැන් ඔබේ ප්‍රදේශයට බෙදා හරියි. දැන් ඇණවුම් කරන්න!',
    paymentSuccessful: 'ගෙවීම සාර්ථකයි',
    paymentSuccessfulMsg: 'ඇණවුම සඳහා සාර්ථකයි',
    minAgo: 'මිනි පෙර',
    hourAgo: 'පැයකට පෙර',
    hoursAgo: 'පැය පෙර',
    dayAgo: 'දිනකට පෙර',
    daysAgo: 'දින පෙර',
    
    // Order Details
    orderNumber: 'ඇණවුම් අංකය',
    restaurant: 'ආපනශාලාව',
    date: 'දිනය',
    time: 'වේලාව',
    status: 'තත්ත්වය',
    reorder: 'නැවත ඇණවුම් කරන්න',
    helpCenter: 'උදව් මධ්‍යස්ථානය',
    
    // Order Tracking Details
    orderId: 'ඇණවුම් හැඳුනුම්පත',
    estimatedDelivery: 'ඇස්තමේන්තුගත බෙදාහැරීම',
    vehicleNumber: 'වාහන අංකය',
    currentLocation: 'වත්මන් ස්ථානය',
    arrived: 'පැමිණියා',
    min: 'මිනි',
    rating: 'ශ්‍රේණිගත කිරීම',
    viewOrderDetails: 'ඇණවුම් විස්තර බලන්න',
    itemsOrdered: 'ඇණවුම් කළ භාණ්ඩ',
    customization: 'අභිරුචිකරණය',
    priceBreakdown: 'මිල බිඳවැටීම',
    serviceFee: 'සේවා ගාස්තුව',
    discount: 'වට්ටම',
    
    // Special Offers
    orderNow: 'දැන් ඇණවුම් කරන්න',
    validUntil: 'වලංගු දක්වා',
    
    // Restaurant Details
    pizzaJoint: 'පීසා සන්ධිය',
    fastFood: 'ක්ෂණික ආහාර',
    reviews: 'සමාලෝචන',
    off: 'වට්ටම',
    new: 'නව',
    
    // Address Labels
    homeLabel: 'නිවස',
    workLabel: 'කාර්යාලය',
    otherLabel: 'වෙනත්',
    
    // Payment Labels
    cardEnding: 'අවසන් වන්නේ',
    expires: 'කල් ඉකුත් වේ',
    cod: 'භාර ගැනීමේදී මුදල්',
    
    // Actions
    remove: 'ඉවත් කරන්න',
    update: 'යාවත්කාලීන කරන්න',
    confirm: 'තහවුරු කරන්න',
    back: 'ආපසු',
    next: 'ඊළඟ',
    submit: 'ඉදිරිපත් කරන්න',
    search: 'සොයන්න',
    filter: 'පෙරහන',
    sort: 'වර්ග කරන්න',
    
    // Units & Measurements
    rs: 'රු.',
    lkr: 'LKR',
    free: 'නොමිලේ',
    
    // Days & Time
    today: 'අද',
    yesterday: 'ඊයේ',
    thisWeek: 'මෙම සතිය',
    lastWeek: 'පසුගිය සතිය',
    am: 'පෙ.ව.',
    pm: 'ප.ව.',
    
    // Empty States
    noOrdersFound: 'ඇණවුම් හමු නොවුනි',
    noOrdersMatching: 'ගැළපෙන ඇණවුම් නැත',
    noOrdersYet: 'ඔබට තවමත්',
    ordersYet: 'ඇණවුම් නැත',
    
    // Order Card Labels
    subtotalLabel: 'උප එකතුව',
    deliveryFeeLabel: 'බෙදාහැරීමේ ගාස්තුව',
    totalLabel: 'මුළු එකතුව',
    qtyLabel: 'ප්‍රමාණය',
    orderDetailsLabel: 'ඇණවුම් විස්තර',
    
    // Notifications Screen
    notificationsTitle: 'දැනුම්දීම්',
    unreadLabel: 'නොකියවූ',
    markAllAsReadLabel: 'සියල්ල කියවූ ලෙස සලකුණු කරන්න',
    markAllAsUnreadLabel: 'සියල්ල නොකියවූ ලෙස සලකුණු කරන්න',
    deleteAllReadLabel: 'කියවූ සියල්ල මකන්න',
    allTab: 'සියල්ල',
    unreadTab: 'නොකියවූ',
    ordersTab: 'ඇණවුම්',
    promotionsTab: 'ප්‍රවර්ධන',
    deliveryTab: 'බෙදාහැරීම',
    noNotificationsYet: 'තවමත් දැනුම්දීම් නැත',
    weWillNotify: 'යමක් පැමිණෙන විට අපි ඔබට දැනුම් දෙන්නෙමු',
    
    // Advanced Search Screen
    discoverFood: 'ආහාර සොයන්න',
    searchFoodRestaurant: 'ආහාර, ආපනශාලාව සොයන්න...',
    category: 'වර්ගය',
    priceRange: 'මිල පරාසය',
    ratingLabel: 'ශ්‍රේණිගත කිරීම',
    resetAllFilters: 'සියලු පෙරහන් නැවත සකසන්න',
    popular: 'ජනප්‍රිය',
    ratingSort: 'ශ්‍රේණිගත කිරීම',
    priceLowToHigh: 'මිල: අඩු සිට ඉහළ',
    priceHighToLow: 'මිල: ඉහළ සිට අඩු',
    deliveryTime: 'බෙදාහැරීමේ කාලය',
    itemsFound: 'භාණ්ඩ හමු විය',
    hot: 'උණුසුම්',
    top: 'ඉහළ',
    
    // Product Details Screen
    addToCartBtn: 'කරත්තයට එක් කරන්න',
    buyNow: 'දැන් මිලදී ගන්න',
    customerReviews: 'පාරිභෝගික සමාලෝචන',
    reviewsCount: 'සමාලෝචන',
    addReview: 'සමාලෝචනයක් එක් කරන්න',
    writeAReview: 'සමාලෝචනයක් ලියන්න',
    yourRating: 'ඔබේ ශ්‍රේණිගත කිරීම',
    yourReview: 'ඔබේ සමාලෝචනය',
    shareExperience: 'මෙම නිෂ්පාදනය සමඟ ඔබේ අත්දැකීම් බෙදාගන්න...',
    addPhotos: 'ඡායාරූප එක් කරන්න (අවශ්‍ය නොවේ)',
    helpOthers: 'නිෂ්පාදනය පෙනෙන ආකාරය පෙන්වීමෙන් අන් අයට උදව් කරන්න',
    addPhoto: 'ඡායාරූපයක් එක් කරන්න',
    submitReview: 'සමාලෝචනය ඉදිරිපත් කරන්න',
    kcal: 'kcal',
    readMore: 'තවත් කියවන්න',
    helpful: 'ප්‍රයෝජනවත්',
    
    // Order Tracking Screen
    trackOrderTitle: 'ඇණවුම ලුහුබඳින්න',
    liveTracking: 'සජීවී ලුහුබැඳීම',
    estimatedTime: 'ඇස්තමේන්තුගත කාලය',
    yourDeliveryPartner: 'ඔබේ බෙදාහැරීමේ සහකරු',
    deliveriesCount: 'බෙදාහැරීම්',
    callDriver: 'අමතන්න',
    messageDriver: 'පණිවිඩය',
    deliveryStatus: 'බෙදාහැරීමේ තත්ත්වය',
    orderPlacedStatus: 'ඇණවුම ලබා ගන්නා ලදී',
    yourOrderConfirmed: 'ඔබේ ඇණවුම තහවුරු කර ඇත',
    preparingFoodStatus: 'ආහාර සකස් කරමින්',
    restaurantPreparing: 'ආපනශාලාව ඔබේ ඇණවුම සකස් කරයි',
    outForDelivery: 'බෙදාහැරීම සඳහා පිටත් විය',
    driverPickedUp: 'රියදුරු ඔබේ ඇණවුම රැගෙන ගියේය',
    nearbyStatus: 'ආසන්නයේ',
    driverMinAway: 'රියදුරු මිනිත්තු 2ක් දුරින්',
    deliveredStatus: 'භාර දී ඇත',
    enjoyMeal: 'ඔබේ ආහාරය භුක්ති විඳින්න!',
    expectedTime: 'අපේක්ෂිත',
    inProgress: 'ක්‍රියාත්මකයි',
    cancelOrderBtn: 'ඇණවුම අවලංගු කරන්න',
    shareTrackingBtn: 'ලුහුබැඳීම බෙදාගන්න',
    
    // Promo Codes Screen
    promoCodesTitle: 'ප්‍රවර්ධන කේත',
    saveMoreOnOrders: 'ඔබේ ඇණවුම් වලින් වැඩිපුර ඉතිරි කරන්න',
    activeCodes: 'ක්‍රියාකාරී කේත',
    totalSaved: 'මුළු ඉතිරි කළ මුදල',
    availableCodes: 'පවතින කේත',
    activeLabel: 'ක්‍රියාකාරී',
    firstOrderDiscount: 'පළමු ඇණවුම් විශේෂ වට්ටම',
    minOrder: 'අවම ඇණවුම',
    validUntilLabel: 'වලංගු දක්වා',
    copyCode: 'කේතය පිටපත් කරන්න',
    applyNow: 'දැන් යොදන්න',
    freeDelivery: 'නොමිලේ බෙදාහැරීම',
    freeDeliveryOnAll: 'සියලුම ඇණවුම් සඳහා නොමිලේ බෙදාහැරීම',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
