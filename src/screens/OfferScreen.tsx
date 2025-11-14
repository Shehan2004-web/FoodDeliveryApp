import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

interface Offer {
  id: string;
  title: string;
  discount: string;
  description: string;
  image: any | null;
  backgroundColor: string;
  category: string;
}

const OfferScreen = ({navigation}: any) => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Food', 'Laundry', 'Shopping', 'Services'];

  const offers: Offer[] = [
    {
      id: '1',
      title: "Today's Special!",
      discount: '35%',
      description: 'Get discount for every order, only valid for today',
      image: null,
      backgroundColor: '#9B7EDE',
      category: 'Food',
    },
    {
      id: '2',
      title: 'Friday Special!',
      discount: '25%',
      description: 'Get discount for every order, only valid for today',
      image: null,
      backgroundColor: '#FF8A9B',
      category: 'Food',
    },
    {
      id: '3',
      title: 'New promo!',
      discount: '30%',
      description: 'Get discount for every order, only valid for today',
      image: null,
      backgroundColor: '#5DCCB8',
      category: 'Food',
    },
    {
      id: '4',
      title: 'Weekend Special',
      discount: '45%',
      description: 'Get discount for every order, only valid for today',
      image: null,
      backgroundColor: '#FF9A76',
      category: 'Laundry',
    },
    {
      id: '5',
      title: 'Now Promo!',
      discount: '40%',
      description: 'Get discount for every order, only valid for today',
      image: null,
      backgroundColor: '#6B8AFF',
      category: 'Food',
    },
  ];

  const filteredOffers =
    selectedCategory === 'All'
      ? offers
      : offers.filter(offer => offer.category === selectedCategory);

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
        <Text style={styles.headerTitle}>Special Offers</Text>
        <TouchableOpacity style={styles.favoriteButton}>
          <Icon name="favorite-border" size={24} color="#2D2D2D" />
        </TouchableOpacity>
      </View>

      {/* Categories */}
      <View style={styles.categoriesContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesList}>
          {categories.map(category => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryChip,
                selectedCategory === category && styles.categoryChipActive,
              ]}
              onPress={() => setSelectedCategory(category)}>
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === category && styles.categoryTextActive,
                ]}>
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Offers List */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.offersContainer}
        showsVerticalScrollIndicator={false}>
        {filteredOffers.map(offer => (
          <TouchableOpacity
            key={offer.id}
            style={[
              styles.offerCard,
              {backgroundColor: offer.backgroundColor},
            ]}
            activeOpacity={0.9}>
            <View style={styles.offerBackground}>
              {/* Decorative Icon */}
              <View style={styles.decorativeIconContainer}>
                <Icon 
                  name={offer.category === 'Laundry' ? 'local-laundry-service' : 'restaurant'} 
                  size={80} 
                  color="rgba(255, 255, 255, 0.15)" 
                />
              </View>

              {/* Content */}
              <View style={styles.offerContent}>
                <View style={styles.offerTextContainer}>
                  <Text style={styles.offerDiscount}>{offer.discount}</Text>
                  <Text style={styles.offerTitle}>{offer.title}</Text>
                  <Text style={styles.offerDescription}>
                    {offer.description}
                  </Text>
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
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
    backgroundColor: '#FFFFFF',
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
  favoriteButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoriesContainer: {
    paddingVertical: 15,
    backgroundColor: '#FFFFFF',
  },
  categoriesList: {
    paddingHorizontal: 20,
  },
  categoryChip: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
    marginRight: 12,
  },
  categoryChipActive: {
    backgroundColor: '#FF6B35',
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666666',
  },
  categoryTextActive: {
    color: '#FFFFFF',
  },
  scrollView: {
    flex: 1,
  },
  offersContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  offerCard: {
    width: '100%',
    height: 180,
    borderRadius: 20,
    marginBottom: 20,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  offerBackground: {
    flex: 1,
    width: '100%',
    height: '100%',
    overflow: 'hidden',
  },
  decorativeIconContainer: {
    position: 'absolute',
    right: -20,
    bottom: -20,
    opacity: 1,
  },
  offerContent: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  offerTextContainer: {
    maxWidth: '60%',
  },
  offerDiscount: {
    fontSize: 52,
    fontWeight: '900',
    color: '#FFFFFF',
    marginBottom: 8,
    letterSpacing: -2,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: {width: 0, height: 2},
    textShadowRadius: 6,
  },
  offerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 8,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: {width: 0, height: 1},
    textShadowRadius: 4,
  },
  offerDescription: {
    fontSize: 13,
    color: '#FFFFFF',
    lineHeight: 18,
    fontWeight: '500',
    opacity: 0.95,
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: {width: 0, height: 1},
    textShadowRadius: 3,
  },
});

export default OfferScreen;
