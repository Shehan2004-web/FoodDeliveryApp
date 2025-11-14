import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  ImageBackground,
  SafeAreaView,
  StatusBar,
  Dimensions,
  Animated,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useLanguage} from '../context/LanguageContext';

const { width } = Dimensions.get('window');

interface FoodItem {
  id: string;
  name: string;
  restaurant: string;
  price: number;
  rating: number;
  orders?: number;
  reviews?: number;
  category: string;
  deliveryTime: string;
  image: any;
  badge?: string;
  isFavorite?: boolean;
}

const AdvancedSearchScreen = ({ navigation, route }: any) => {
  const {t} = useLanguage();
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedPriceRange, setSelectedPriceRange] = useState('All');
  const [selectedRating, setSelectedRating] = useState('All');
  const [sortBy, setSortBy] = useState('Popular');
  const [showFilters, setShowFilters] = useState(false);

  const categories = ['All', 'Burger', 'Pizza', 'Asian', 'Desserts', 'Healthy', 'Drinks'];
  const priceRanges = ['All', '₦0-1000', '₦1000-2000', '₦2000-3000', '₦3000+'];
  const ratings = ['All', '4.5+', '4.0+', '3.5+'];
  const sortOptions = ['Popular', 'Rating', 'Price: Low to High', 'Price: High to Low', 'Delivery Time'];

  const allFoodItems: FoodItem[] = [
    {
      id: '1',
      name: 'Crispy Chicken Wings',
      restaurant: 'KFC',
      price: 2500,
      rating: 4.9,
      orders: 1250,
      category: 'Burger',
      deliveryTime: '15-20 min',
      image: require('../../assets/images/splash.png'),
      badge: '🔥 Hot',
    },
    {
      id: '2',
      name: 'Margherita Pizza',
      restaurant: 'Pizza Hut',
      price: 3200,
      rating: 4.8,
      orders: 980,
      category: 'Pizza',
      deliveryTime: '20-25 min',
      image: require('../../assets/images/splash.png'),
      badge: '⭐ Top',
    },
    {
      id: '3',
      name: 'Beef Burger Deluxe',
      restaurant: "McDonald's",
      price: 2800,
      rating: 4.7,
      orders: 856,
      category: 'Burger',
      deliveryTime: '15-20 min',
      image: require('../../assets/images/splash.png'),
    },
    {
      id: '4',
      name: 'Dragon Roll Sushi',
      restaurant: 'Tokyo Sushi Bar',
      price: 3500,
      rating: 4.6,
      orders: 124,
      category: 'Asian',
      deliveryTime: '30-35 min',
      image: require('../../assets/images/splash.png'),
      badge: '🆕 New',
    },
    {
      id: '5',
      name: 'Truffle Pasta',
      restaurant: 'Italian Corner',
      price: 4200,
      rating: 4.5,
      orders: 89,
      category: 'Asian',
      deliveryTime: '25-30 min',
      image: require('../../assets/images/splash.png'),
      badge: '🆕 New',
    },
    {
      id: '6',
      name: 'Vegan Buddha Bowl',
      restaurant: 'Green Life',
      price: 2200,
      rating: 4.4,
      orders: 67,
      category: 'Healthy',
      deliveryTime: '20-25 min',
      image: require('../../assets/images/splash.png'),
      badge: '🆕 New',
    },
    {
      id: '7',
      name: 'Spicy Noodles',
      restaurant: 'Asian Fusion',
      price: 1500,
      rating: 4.3,
      orders: 234,
      category: 'Asian',
      deliveryTime: '20-25 min',
      image: require('../../assets/images/splash.png'),
    },
    {
      id: '8',
      name: 'Shrimp Pasta',
      restaurant: 'Italian Corner',
      price: 1800,
      rating: 4.6,
      orders: 345,
      category: 'Asian',
      deliveryTime: '25-30 min',
      image: require('../../assets/images/splash.png'),
    },
    {
      id: '9',
      name: 'Vegetable Curry',
      restaurant: 'Indian Spice',
      price: 1200,
      rating: 4.5,
      orders: 456,
      category: 'Healthy',
      deliveryTime: '20-25 min',
      image: require('../../assets/images/splash.png'),
      isFavorite: true,
    },
    {
      id: '10',
      name: 'Mixed Salad',
      restaurant: 'Green Life',
      price: 1500,
      rating: 4.2,
      orders: 178,
      category: 'Healthy',
      deliveryTime: '15-20 min',
      image: require('../../assets/images/splash.png'),
    },
    {
      id: '11',
      name: 'Chocolate Lava Cake',
      restaurant: 'Sweet Treats',
      price: 800,
      rating: 4.9,
      orders: 567,
      category: 'Desserts',
      deliveryTime: '15-20 min',
      image: require('../../assets/images/splash.png'),
    },
    {
      id: '12',
      name: 'Fresh Orange Juice',
      restaurant: 'Juice Bar',
      price: 500,
      rating: 4.7,
      orders: 890,
      category: 'Drinks',
      deliveryTime: '10-15 min',
      image: require('../../assets/images/splash.png'),
    },
  ];

  const filteredItems = allFoodItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchText.toLowerCase()) ||
                         item.restaurant.toLowerCase().includes(searchText.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    
    let matchesPrice = true;
    if (selectedPriceRange !== 'All') {
      if (selectedPriceRange === '₦0-1000') matchesPrice = item.price <= 1000;
      else if (selectedPriceRange === '₦1000-2000') matchesPrice = item.price > 1000 && item.price <= 2000;
      else if (selectedPriceRange === '₦2000-3000') matchesPrice = item.price > 2000 && item.price <= 3000;
      else if (selectedPriceRange === '₦3000+') matchesPrice = item.price > 3000;
    }
    
    let matchesRating = true;
    if (selectedRating !== 'All') {
      const minRating = parseFloat(selectedRating);
      matchesRating = item.rating >= minRating;
    }
    
    return matchesSearch && matchesCategory && matchesPrice && matchesRating;
  });

  const sortedItems = [...filteredItems].sort((a, b) => {
    switch (sortBy) {
      case 'Rating':
        return b.rating - a.rating;
      case 'Price: Low to High':
        return a.price - b.price;
      case 'Price: High to Low':
        return b.price - a.price;
      case 'Delivery Time':
        return parseInt(a.deliveryTime) - parseInt(b.deliveryTime);
      default: // Popular
        return (b.orders || 0) - (a.orders || 0);
    }
  });

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation && navigation.goBack && navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Discover Food</Text>
        <TouchableOpacity
          style={styles.filterToggleButton}
          onPress={() => setShowFilters(!showFilters)}>
          <MaterialIcons name={showFilters ? "close" : "tune"} size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* Search Bar with Gradient */}
      <View style={styles.searchSection}>
        <View style={styles.searchBarContainer}>
          <View style={styles.searchBar}>
            <MaterialIcons name="search" size={22} color="#FF6B35" />
            <TextInput
              style={styles.searchInput}
              placeholder="Search food, restaurant..."
              placeholderTextColor="#999"
              value={searchText}
              onChangeText={setSearchText}
            />
            {searchText.length > 0 && (
              <TouchableOpacity onPress={() => setSearchText('')}>
                <MaterialIcons name="close" size={20} color="#999" />
              </TouchableOpacity>
            )}
          </View>
          <TouchableOpacity style={styles.voiceButton}>
            <MaterialIcons name="mic" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Advanced Filters Panel */}
        {showFilters && (
          <View style={styles.filtersPanel}>
            {/* Categories */}
            <View style={styles.filterSection}>
              <Text style={styles.filterLabel}>Category</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <View style={styles.filterChips}>
                  {categories.map(cat => (
                    <TouchableOpacity
                      key={cat}
                      style={[
                        styles.filterChip,
                        selectedCategory === cat && styles.filterChipActive
                      ]}
                      onPress={() => setSelectedCategory(cat)}>
                      <Text style={[
                        styles.filterChipText,
                        selectedCategory === cat && styles.filterChipTextActive
                      ]}>
                        {cat}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </ScrollView>
            </View>

            {/* Price Range */}
            <View style={styles.filterSection}>
              <Text style={styles.filterLabel}>Price Range</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <View style={styles.filterChips}>
                  {priceRanges.map(range => (
                    <TouchableOpacity
                      key={range}
                      style={[
                        styles.filterChip,
                        selectedPriceRange === range && styles.filterChipActive
                      ]}
                      onPress={() => setSelectedPriceRange(range)}>
                      <Text style={[
                        styles.filterChipText,
                        selectedPriceRange === range && styles.filterChipTextActive
                      ]}>
                        {range}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </ScrollView>
            </View>

            {/* Rating */}
            <View style={styles.filterSection}>
              <Text style={styles.filterLabel}>Rating</Text>
              <View style={styles.filterChips}>
                {ratings.map(rating => (
                  <TouchableOpacity
                    key={rating}
                    style={[
                      styles.filterChip,
                      selectedRating === rating && styles.filterChipActive
                    ]}
                    onPress={() => setSelectedRating(rating)}>
                    <MaterialIcons name="star" size={14} color={selectedRating === rating ? "#FFFFFF" : "#FFD700"} />
                    <Text style={[
                      styles.filterChipText,
                      selectedRating === rating && styles.filterChipTextActive
                    ]}>
                      {rating}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Reset Filters Button */}
            <TouchableOpacity
              style={styles.resetButton}
              onPress={() => {
                setSelectedCategory('All');
                setSelectedPriceRange('All');
                setSelectedRating('All');
                setSortBy('Popular');
              }}>
              <MaterialIcons name="refresh" size={18} color="#FF6B35" />
              <Text style={styles.resetButtonText}>Reset All Filters</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Sort Options */}
        <View style={styles.sortSection}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.sortList}>
            {sortOptions.map(option => (
              <TouchableOpacity
                key={option}
                style={[
                  styles.sortChip,
                  sortBy === option && styles.sortChipActive
                ]}
                onPress={() => setSortBy(option)}>
                <MaterialCommunityIcons 
                  name={
                    option === 'Popular' ? 'fire' :
                    option === 'Rating' ? 'star' :
                    option.includes('Price') ? 'currency-usd' :
                    'clock-fast'
                  } 
                  size={16} 
                  color={sortBy === option ? "#FFFFFF" : "#FF6B35"} 
                />
                <Text style={[
                  styles.sortChipText,
                  sortBy === option && styles.sortChipTextActive
                ]}>
                  {option}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Results Count */}
        <View style={styles.resultsHeader}>
          <Text style={styles.resultsCount}>
            {sortedItems.length} items found
          </Text>
          <View style={styles.activeFiltersContainer}>
            {selectedCategory !== 'All' && (
              <View style={styles.activeFilterBadge}>
                <Text style={styles.activeFilterText}>{selectedCategory}</Text>
              </View>
            )}
            {selectedPriceRange !== 'All' && (
              <View style={styles.activeFilterBadge}>
                <Text style={styles.activeFilterText}>{selectedPriceRange}</Text>
              </View>
            )}
            {selectedRating !== 'All' && (
              <View style={styles.activeFilterBadge}>
                <Text style={styles.activeFilterText}>{selectedRating}⭐</Text>
              </View>
            )}
          </View>
        </View>

        {/* Food Items Grid */}
        <View style={styles.foodGrid}>
          {sortedItems.map(item => (
            <TouchableOpacity 
              key={item.id} 
              style={styles.foodCard}
              onPress={() => {
                if (navigation && navigation.navigate) {
                  navigation.navigate('ProductDetails', { product: item });
                }
              }}>
              <ImageBackground
                source={item.image}
                style={styles.foodImage}
                imageStyle={styles.foodImageStyle}>
                {item.badge && (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{item.badge}</Text>
                  </View>
                )}
                <TouchableOpacity style={styles.favoriteButton}>
                  <MaterialIcons 
                    name={item.isFavorite ? "favorite" : "favorite-border"} 
                    size={18} 
                    color="#FF6B35" 
                  />
                </TouchableOpacity>
              </ImageBackground>

              <View style={styles.foodInfo}>
                <Text style={styles.foodName} numberOfLines={2}>{item.name}</Text>
                <View style={styles.restaurantRow}>
                  <MaterialIcons name="store" size={11} color="#666" />
                  <Text style={styles.restaurantName} numberOfLines={1}>{item.restaurant}</Text>
                </View>

                <View style={styles.foodMeta}>
                  <View style={styles.ratingContainer}>
                    <MaterialIcons name="star" size={13} color="#FF6B35" />
                    <Text style={styles.rating}>{item.rating}</Text>
                  </View>
                  {item.orders && (
                    <Text style={styles.orders}>({item.orders})</Text>
                  )}
                </View>

                <View style={styles.footerRow}>
                  <Text style={styles.price}>₦{item.price.toLocaleString()}</Text>
                  <View style={styles.deliveryTimeContainer}>
                    <MaterialIcons name="access-time" size={11} color="#666" />
                    <Text style={styles.deliveryTime}>{item.deliveryTime}</Text>
                  </View>
                </View>

                <TouchableOpacity style={styles.addButton}>
                  <MaterialIcons name="add" size={20} color="#FFFFFF" />
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {sortedItems.length === 0 && (
          <View style={styles.emptyState}>
            <MaterialCommunityIcons name="food-off" size={80} color="#DDD" />
            <Text style={styles.emptyTitle}>No items found</Text>
            <Text style={styles.emptySubtitle}>Try adjusting your filters or search</Text>
          </View>
        )}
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
    paddingTop: 50,
    paddingBottom: 24,
    backgroundColor: '#FF6B35',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    shadowColor: '#FF6B35',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  filterToggleButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchSection: {
    backgroundColor: '#FF6B35',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 36,
    marginTop: -18,
    borderBottomLeftRadius: 36,
    borderBottomRightRadius: 36,
  },
  searchBarContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
    marginBottom: 4,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 25,
    paddingHorizontal: 18,
    paddingVertical: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#333',
    marginLeft: 10,
    paddingVertical: 0,
  },
  voiceButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollView: {
    flex: 1,
  },
  filtersPanel: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 12,
    borderRadius: 24,
    padding: 20,
    shadowColor: '#FF6B35',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 6,
    borderWidth: 1,
    borderColor: '#FFE8D6',
  },
  filterSection: {
    marginBottom: 16,
  },
  filterLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#333',
    marginBottom: 12,
  },
  filterChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
    borderWidth: 1,
    borderColor: '#E8E8E8',
    gap: 4,
  },
  filterChipActive: {
    backgroundColor: '#FF6B35',
    borderColor: '#FF6B35',
  },
  filterChipText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#666',
  },
  filterChipTextActive: {
    color: '#FFFFFF',
  },
  resetButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#FFF5F0',
    borderWidth: 1,
    borderColor: '#FF6B35',
    marginTop: 8,
    gap: 8,
  },
  resetButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FF6B35',
  },
  sortSection: {
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 2,
    borderBottomColor: '#FFE8D6',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  sortList: {
    paddingHorizontal: 20,
    gap: 10,
  },
  sortChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 25,
    backgroundColor: '#FFF5F0',
    borderWidth: 1.5,
    borderColor: '#FF6B35',
    gap: 6,
  },
  sortChipActive: {
    backgroundColor: '#FF6B35',
  },
  sortChipText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FF6B35',
  },
  sortChipTextActive: {
    color: '#FFFFFF',
  },
  resultsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    flexWrap: 'wrap',
    gap: 8,
  },
  resultsCount: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
  },
  activeFiltersContainer: {
    flexDirection: 'row',
    gap: 6,
    flexWrap: 'wrap',
  },
  activeFilterBadge: {
    backgroundColor: '#FFE8D6',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  activeFilterText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#FF6B35',
  },
  foodGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 8,
    paddingBottom: 20,
    justifyContent: 'space-between',
  },
  foodCard: {
    width: (width - 32) / 2,
    marginBottom: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#FF6B35',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
  foodImage: {
    width: '100%',
    height: 160,
    justifyContent: 'space-between',
    padding: 12,
  },
  foodImageStyle: {
    resizeMode: 'cover',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#FF6B35',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
    shadowColor: '#FF6B35',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 4,
    elevation: 4,
  },
  badgeText: {
    fontSize: 11,
    color: '#FFFFFF',
    fontWeight: '800',
  },
  favoriteButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  foodInfo: {
    padding: 14,
    paddingBottom: 16,
  },
  foodName: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1A1A1A',
    marginBottom: 6,
    lineHeight: 20,
  },
  restaurantRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 8,
    backgroundColor: '#F8F9FA',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  restaurantName: {
    fontSize: 11,
    color: '#666',
    fontWeight: '600',
  },
  foodMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 10,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: '#FFF5F0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  rating: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FF6B35',
  },
  orders: {
    fontSize: 11,
    color: '#999',
    marginLeft: 2,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  price: {
    fontSize: 18,
    fontWeight: '900',
    color: '#FF6B35',
  },
  deliveryTimeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: '#F0F0F0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },
  deliveryTime: {
    fontSize: 10,
    color: '#666',
    fontWeight: '600',
  },
  addButton: {
    position: 'absolute',
    bottom: 14,
    right: 14,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FF6B35',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#FF6B35',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#999',
    marginTop: 16,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#BBB',
    marginTop: 8,
  },
});

export default AdvancedSearchScreen;
