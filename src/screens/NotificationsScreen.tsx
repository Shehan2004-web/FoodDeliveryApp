import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {useLanguage} from '../context/LanguageContext';

interface Notification {
  id: string;
  type: 'order' | 'promo' | 'system' | 'delivery';
  title: string;
  message: string;
  time: string;
  isRead: boolean;
  icon: string;
  iconColor: string;
  iconBg: string;
}

const NotificationsScreen = ({navigation}: any) => {
  const {t} = useLanguage();
  const [selectedTab, setSelectedTab] = useState('all');
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'order',
      title: 'Order Delivered! 🎉',
      message: 'Your order #12345 has been delivered successfully. Enjoy your meal!',
      time: '5 min ago',
      isRead: false,
      icon: 'check-circle',
      iconColor: '#4CAF50',
      iconBg: '#E8F5E9',
    },
    {
      id: '2',
      type: 'promo',
      title: 'Special Weekend Offer! 🔥',
      message: 'Get 25% OFF on all orders this weekend. Use code: WEEKEND25',
      time: '1 hour ago',
      isRead: false,
      icon: 'local-offer',
      iconColor: '#FF6B35',
      iconBg: '#FFE8D6',
    },
    {
      id: '3',
      type: 'delivery',
      title: 'Driver is nearby',
      message: 'Your delivery driver is 2 minutes away from your location.',
      time: '2 hours ago',
      isRead: true,
      icon: 'delivery-dining',
      iconColor: '#2196F3',
      iconBg: '#E3F2FD',
    },
    {
      id: '4',
      type: 'order',
      title: 'Order Confirmed',
      message: 'Your order #12344 has been confirmed. Preparing your food now.',
      time: '3 hours ago',
      isRead: true,
      icon: 'restaurant',
      iconColor: '#FF9800',
      iconBg: '#FFF3E0',
    },
    {
      id: '5',
      type: 'promo',
      title: 'New Restaurant Alert! 🍕',
      message: 'Pizza Paradise is now delivering in your area. Order now!',
      time: '1 day ago',
      isRead: true,
      icon: 'store',
      iconColor: '#9C27B0',
      iconBg: '#F3E5F5',
    },
    {
      id: '6',
      type: 'system',
      title: 'Payment Successful',
      message: 'Payment of ₦2,500 was successful for order #12343',
      time: '2 days ago',
      isRead: true,
      icon: 'payment',
      iconColor: '#00BCD4',
      iconBg: '#E0F7FA',
    },
  ]);

  const [showActions, setShowActions] = useState(false);

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({...n, isRead: true})));
    setShowActions(false);
  };

  const markAllAsUnread = () => {
    setNotifications(notifications.map(n => ({...n, isRead: false})));
    setShowActions(false);
  };

  const deleteAllRead = () => {
    setNotifications(notifications.filter(n => !n.isRead));
    setShowActions(false);
  };

  const deleteNotification = (id: string) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const toggleRead = (id: string) => {
    setNotifications(
      notifications.map(n => (n.id === id ? {...n, isRead: !n.isRead} : n))
    );
  };

  const filteredNotifications = notifications.filter(n => {
    if (selectedTab === 'all') return true;
    if (selectedTab === 'unread') return !n.isRead;
    return n.type === selectedTab;
  });

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}>
            <MaterialIcons name="arrow-back" size={24} color="#333" />
          </TouchableOpacity>
          <View>
            <Text style={styles.headerTitle}>{t('notificationsTitle')}</Text>
            {unreadCount > 0 && (
              <Text style={styles.headerSubtitle}>{unreadCount} {t('unreadLabel')}</Text>
            )}
          </View>
        </View>
        <TouchableOpacity
          style={styles.moreButton}
          onPress={() => setShowActions(!showActions)}>
          <MaterialIcons name="more-vert" size={24} color="#333" />
        </TouchableOpacity>
      </View>

      {/* Action Menu */}
      {showActions && (
        <View style={styles.actionsMenu}>
          <TouchableOpacity style={styles.actionItem} onPress={markAllAsRead}>
            <MaterialIcons name="done-all" size={20} color="#4CAF50" />
            <Text style={styles.actionText}>{t('markAllAsReadLabel')}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionItem} onPress={markAllAsUnread}>
            <MaterialIcons name="markunread" size={20} color="#FF6B35" />
            <Text style={styles.actionText}>{t('markAllAsUnreadLabel')}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionItem} onPress={deleteAllRead}>
            <MaterialIcons name="delete-sweep" size={20} color="#F44336" />
            <Text style={styles.actionText}>{t('deleteAllReadLabel')}</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Tabs */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.tabsContainer}
        contentContainerStyle={styles.tabsContent}>
        <TouchableOpacity
          style={[styles.tab, selectedTab === 'all' && styles.tabActive]}
          onPress={() => setSelectedTab('all')}>
          <Text style={[styles.tabText, selectedTab === 'all' && styles.tabTextActive]}>
            {t('allTab')}
          </Text>
          {notifications.length > 0 && (
            <View style={[styles.tabBadge, selectedTab === 'all' && styles.tabBadgeActive]}>
              <Text style={[styles.tabBadgeText, selectedTab === 'all' && styles.tabBadgeTextActive]}>
                {notifications.length}
              </Text>
            </View>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, selectedTab === 'unread' && styles.tabActive]}
          onPress={() => setSelectedTab('unread')}>
          <Text style={[styles.tabText, selectedTab === 'unread' && styles.tabTextActive]}>
            {t('unreadTab')}
          </Text>
          {unreadCount > 0 && (
            <View style={[styles.tabBadge, selectedTab === 'unread' && styles.tabBadgeActive]}>
              <Text style={[styles.tabBadgeText, selectedTab === 'unread' && styles.tabBadgeTextActive]}>
                {unreadCount}
              </Text>
            </View>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, selectedTab === 'order' && styles.tabActive]}
          onPress={() => setSelectedTab('order')}>
          <Text style={[styles.tabText, selectedTab === 'order' && styles.tabTextActive]}>
            {t('ordersTab')}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, selectedTab === 'promo' && styles.tabActive]}
          onPress={() => setSelectedTab('promo')}>
          <Text style={[styles.tabText, selectedTab === 'promo' && styles.tabTextActive]}>
            {t('promotionsTab')}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, selectedTab === 'delivery' && styles.tabActive]}
          onPress={() => setSelectedTab('delivery')}>
          <Text style={[styles.tabText, selectedTab === 'delivery' && styles.tabTextActive]}>
            {t('deliveryTab')}
          </Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Notifications List */}
      <ScrollView
        style={styles.notificationsList}
        showsVerticalScrollIndicator={false}>
        {filteredNotifications.length === 0 ? (
          <View style={styles.emptyState}>
            <View style={styles.emptyIconContainer}>
              <MaterialIcons name="notifications-none" size={80} color="#E0E0E0" />
            </View>
            <Text style={styles.emptyTitle}>{t('noNotificationsYet')}</Text>
            <Text style={styles.emptyText}>
              {t('weWillNotify')}
            </Text>
          </View>
        ) : (
          filteredNotifications.map((notification) => (
            <View
              key={notification.id}
              style={[
                styles.notificationCard,
                !notification.isRead && styles.notificationCardUnread,
              ]}>
              {/* Left: Icon */}
              <View style={[styles.iconContainer, {backgroundColor: notification.iconBg}]}>
                <MaterialIcons
                  name={notification.icon}
                  size={24}
                  color={notification.iconColor}
                />
              </View>

              {/* Center: Content */}
              <TouchableOpacity
                style={styles.notificationContent}
                onPress={() => toggleRead(notification.id)}>
                <Text style={styles.notificationTitle}>{notification.title}</Text>
                <Text style={styles.notificationMessage} numberOfLines={2}>
                  {notification.message}
                </Text>
                <View style={styles.notificationFooter}>
                  <MaterialIcons name="access-time" size={12} color="#999" />
                  <Text style={styles.notificationTime}>{notification.time}</Text>
                  {!notification.isRead && <View style={styles.unreadDot} />}
                </View>
              </TouchableOpacity>

              {/* Right: Actions */}
              <View style={styles.notificationActions}>
                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={() => toggleRead(notification.id)}>
                  <MaterialIcons
                    name={notification.isRead ? 'markunread' : 'done'}
                    size={20}
                    color="#999"
                  />
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={() => deleteNotification(notification.id)}>
                  <MaterialIcons name="delete-outline" size={20} color="#F44336" />
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}
      </ScrollView>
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
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#FF6B35',
    marginTop: 2,
    fontWeight: '600',
  },
  moreButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionsMenu: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginTop: 8,
    borderRadius: 12,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 8,
    paddingVertical: 8,
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  actionText: {
    fontSize: 15,
    color: '#333',
    marginLeft: 12,
    fontWeight: '500',
  },
  tabsContainer: {
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
    maxHeight: 70,
  },
  tabsContent: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    alignItems: 'center',
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginRight: 8,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
    height: 40,
  },
  tabActive: {
    backgroundColor: '#FF6B35',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  tabTextActive: {
    color: '#FFFFFF',
  },
  tabBadge: {
    backgroundColor: '#E0E0E0',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
    marginLeft: 8,
    minWidth: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabBadgeActive: {
    backgroundColor: '#FFFFFF',
  },
  tabBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#666',
  },
  tabBadgeTextActive: {
    color: '#FF6B35',
  },
  notificationsList: {
    flex: 1,
    paddingTop: 8,
  },
  notificationCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 16,
    padding: 14,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  notificationCardUnread: {
    borderLeftWidth: 4,
    borderLeftColor: '#FF6B35',
    backgroundColor: '#FFFBF5',
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  notificationContent: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    marginBottom: 4,
  },
  notificationMessage: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 8,
  },
  notificationFooter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  notificationTime: {
    fontSize: 12,
    color: '#999',
    marginLeft: 4,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FF6B35',
    marginLeft: 8,
  },
  notificationActions: {
    justifyContent: 'center',
    marginLeft: 8,
  },
  actionButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 100,
    paddingHorizontal: 40,
  },
  emptyIconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
});

export default NotificationsScreen;
