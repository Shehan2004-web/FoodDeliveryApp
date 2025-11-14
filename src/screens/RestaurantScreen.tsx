import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  TextInput,
  ImageBackground,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

interface Restaurant {
  id: string;
  name: string;
  rating: number;
  reviews: number;
  category: string;
  deliveryTime: string;
  deliveryFee: string;
  discount?: string;
  isNew?: boolean;
  image: any;
}

const RestaurantScreen = ({navigation}: any) => {
  const [searchText, setSearchText] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('All');

  const filters = ['All', 'Fast Food', 'Pizza', 'Asian', 'Desserts', 'Healthy'];

  const restaurants: Restaurant[] = [
    {
      id: '1',
      name: "McDonald's",
      rating: 4.8,
      reviews: 1552,
      category: 'Fast Food',
      deliveryTime: '15-20 min',
      deliveryFee: 'Free',
      discount: '15% off: NEW15',
      image: require('../../assets/images/splash.png'),
    },
    {
      id: '2',
      name: 'New York Pizza',
      rating: 4.6,
      reviews: 891,
      category: 'Pizza',
      deliveryTime: '20-25 min',
      deliveryFee: '₦200',
      isNew: true,
      image: require('../../assets/images/splash.png'),
    },
    {
      id: '3',
      name: 'KFC',
      rating: 4.7,
      reviews: 2341,
      category: 'Fast Food',
      deliveryTime: '15-20 min',
      deliveryFee: 'Free',
      discount: '20% off',
      image: require('../../assets/images/splash.png'),
    },
    {
      id: '4',
      name: 'Pizza Hut',
      rating: 4.5,
      reviews: 1876,
      category: 'Pizza',
      deliveryTime: '25-30 min',
      deliveryFee: '₦150',
      image: require('../../assets/images/splash.png'),
    },
    {
      id: '5',
      name: 'Subway',
      rating: 4.4,
      reviews: 923,
      category: 'Healthy',
      deliveryTime: '20-25 min',
      deliveryFee: '₦100',
      discount: '10% off',
      image: require('../../assets/images/splash.png'),
    },
    {
      id: '6',
      name: 'Dominos Pizza',
      rating: 4.6,
      reviews: 1542,
      category: 'Pizza',
      deliveryTime: '20-30 min',
      deliveryFee: 'Free',
      isNew: true,
      image: require('../../assets/images/splash.png'),
    },
    {
      id: '7',
      name: 'Tokyo Sushi',
      rating: 4.9,
      reviews: 756,
      category: 'Asian',
      deliveryTime: '30-35 min',
      deliveryFee: '₦250',
      image: require('../../assets/images/splash.png'),
    },
    {
      id: '8',
      name: 'Burger King',
      rating: 4.3,
      reviews: 1234,
      category: 'Fast Food',
      deliveryTime: '15-20 min',
      deliveryFee: 'Free',
      discount: '25% off',
      image: require('../../assets/images/splash.png'),
    },
  ];

  const filteredRestaurants = restaurants.filter(restaurant => {
    const matchesFilter = selectedFilter === 'All' || restaurant.category === selectedFilter;
    const matchesSearch = restaurant.name.toLowerCase().includes(searchText.toLowerCase()) ||
                         restaurant.category.toLowerCase().includes(searchText.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#2D2D2D" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>All Restaurants</Text>
        <TouchableOpacity style={styles.filterIconButton}>
          <Icon name="sort" size={24} color="#2D2D2D" />
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Icon name="search" size={20} color="#999" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search restaurants..."
            placeholderTextColor="#999"
            value={searchText}
            onChangeText={setSearchText}
          />
          {searchText.length > 0 && (
            <TouchableOpacity onPress={() => setSearchText('')}>
              <Icon name="close" size={20} color="#999" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Filter Categories */}
      <View style={styles.filtersContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filtersList}>
          {filters.map(filter => (
            <TouchableOpacity
              key={filter}
              style={[
                styles.filterChip,
                selectedFilter === filter && styles.filterChipActive,
              ]}
              onPress={() => setSelectedFilter(filter)}>
              <Text
                style={[
                  styles.filterText,
                  selectedFilter === filter && styles.filterTextActive,
                ]}>
                {filter}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Results Count */}
      <View style={styles.resultsContainer}>
        <Text style={styles.resultsText}>
          {filteredRestaurants.length} restaurants found
        </Text>
      </View>

      {/* Restaurants List */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.restaurantsContainer}
        showsVerticalScrollIndicator={false}>
        {filteredRestaurants.map(restaurant => (
          <TouchableOpacity
            key={restaurant.id}
            style={styles.restaurantCard}
            activeOpacity={0.9}
            onPress={() => {
              if (navigation && navigation.navigate) {
                navigation.navigate('RestaurantDetails', { restaurant });
              }
            }}>
            <ImageBackground
              source={restaurant.image}
              style={styles.restaurantImage}
              imageStyle={styles.restaurantImageStyle}>
              {/* Badges */}
              <View style={styles.badgesContainer}>
                {restaurant.discount && (
                  <View style={styles.discountBadge}>
                    <Text style={styles.discountText}>{restaurant.discount}</Text>
                  </View>
                )}
                {restaurant.isNew && (
                  <View style={styles.newBadge}>
                    <Text style={styles.newText}>NEW</Text>
                  </View>
                )}
              </View>

              {/* Favorite Button */}
              <TouchableOpacity style={styles.favoriteButton}>
                <Icon name="favorite-border" size={22} color="#FF6B35" />
              </TouchableOpacity>
            </ImageBackground>

            {/* Restaurant Info */}
            <View style={styles.restaurantInfo}>
              <Text style={styles.restaurantName}>{restaurant.name}</Text>
              
              <View style={styles.ratingRow}>
                <View style={styles.ratingContainer}>
                  <Icon name="star" size={16} color="#FFD700" />
                  <Text style={styles.rating}>{restaurant.rating}</Text>
                  <Text style={styles.reviews}>({restaurant.reviews})</Text>
                </View>
                <View style={styles.categoryBadge}>
                  <Text style={styles.categoryText}>{restaurant.category}</Text>
                </View>
              </View>

              <View style={styles.deliveryRow}>
                <View style={styles.deliveryItem}>
                  <Icon name="access-time" size={14} color="#999" />
                  <Text style={styles.deliveryText}>{restaurant.deliveryTime}</Text>
                </View>
                <View style={styles.deliveryItem}>
                  <Icon name="delivery-dining" size={14} color="#999" />
                  <Text style={styles.deliveryText}>{restaurant.deliveryFee}</Text>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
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
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2D2D2D',
  },
  filterIconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchContainer: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#FFFFFF',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#333',
    marginLeft: 10,
    paddingVertical: 0,
  },
  filtersContainer: {
    paddingVertical: 15,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  filtersList: {
    paddingHorizontal: 20,
  },
  filterChip: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
    marginRight: 12,
  },
  filterChipActive: {
    backgroundColor: '#FF6B35',
  },
  filterText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666666',
  },
  filterTextActive: {
    color: '#FFFFFF',
  },
  resultsContainer: {
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  resultsText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  scrollView: {
    flex: 1,
  },
  restaurantsContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  restaurantCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  restaurantImage: {
    width: '100%',
    height: 180,
    justifyContent: 'space-between',
    padding: 12,
  },
  restaurantImageStyle: {
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  badgesContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  discountBadge: {
    backgroundColor: '#FF6B35',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  discountText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: 'bold',
  },
  newBadge: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  newText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: 'bold',
  },
  favoriteButton: {
    alignSelf: 'flex-end',
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
  },
  restaurantInfo: {
    padding: 16,
  },
  restaurantName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2D2D2D',
    marginBottom: 8,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    fontSize: 14,
    fontWeight: '700',
    color: '#333',
    marginLeft: 4,
  },
  reviews: {
    fontSize: 13,
    color: '#999',
    marginLeft: 4,
  },
  categoryBadge: {
    backgroundColor: '#FFF5F0',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  categoryText: {
    fontSize: 12,
    color: '#FF6B35',
    fontWeight: '600',
  },
  deliveryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  deliveryItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  deliveryText: {
    fontSize: 13,
    color: '#666',
    marginLeft: 6,
    fontWeight: '500',
  },
});

export default RestaurantScreen;
