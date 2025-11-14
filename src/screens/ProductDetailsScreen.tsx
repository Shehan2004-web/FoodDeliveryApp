import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ImageBackground,
  StatusBar,
  Dimensions,
  Modal,
  TextInput,
  Image,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const { width, height } = Dimensions.get('window');

interface ProductDetailsProps {
  navigation: any;
  route: any;
}

const ProductDetailsScreen = ({ navigation, route }: ProductDetailsProps) => {
  const { product } = route.params || {};
  const [quantity, setQuantity] = useState(1);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [rating, setRating] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [reviewImages, setReviewImages] = useState<string[]>([]);

  const reviews = [
    {
      id: '1',
      userName: 'John Doe',
      userAvatar: require('../../assets/images/splash.png'),
      rating: 5,
      date: '2 days ago',
      comment: 'Absolutely delicious! Best burger I have ever had. The ingredients are fresh and the taste is amazing!',
      images: [
        require('../../assets/images/splash.png'),
        require('../../assets/images/splash.png'),
      ],
      helpful: 24,
    },
    {
      id: '2',
      userName: 'Sarah Smith',
      userAvatar: require('../../assets/images/splash.png'),
      rating: 4,
      date: '5 days ago',
      comment: 'Great taste but delivery was a bit slow. Overall satisfied with the quality.',
      images: [],
      helpful: 12,
    },
    {
      id: '3',
      userName: 'Mike Johnson',
      userAvatar: require('../../assets/images/splash.png'),
      rating: 5,
      date: '1 week ago',
      comment: 'Perfect! Highly recommended 👌',
      images: [require('../../assets/images/splash.png')],
      helpful: 18,
    },
  ];

  const averageRating = 4.8;
  const totalReviews = 156;
  const ratingDistribution = [
    { stars: 5, count: 120, percentage: 77 },
    { stars: 4, count: 25, percentage: 16 },
    { stars: 3, count: 8, percentage: 5 },
    { stars: 2, count: 2, percentage: 1 },
    { stars: 1, count: 1, percentage: 1 },
  ];

  const similarProducts = [
    {
      id: 's1',
      name: 'Cheese Burger',
      price: 2200,
      rating: 4.6,
      image: require('../../assets/images/splash.png'),
    },
    {
      id: 's2',
      name: 'Chicken Burger',
      price: 2400,
      rating: 4.8,
      image: require('../../assets/images/splash.png'),
    },
    {
      id: 's3',
      name: 'Veggie Burger',
      price: 1800,
      rating: 4.5,
      image: require('../../assets/images/splash.png'),
    },
    {
      id: 's4',
      name: 'Double Burger',
      price: 3200,
      rating: 4.9,
      image: require('../../assets/images/splash.png'),
    },
  ];

  const increaseQuantity = () => setQuantity(quantity + 1);
  const decreaseQuantity = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const handleAddImage = () => {
    // Simulated image picker
    const dummyImage = 'https://via.placeholder.com/150';
    setReviewImages([...reviewImages, dummyImage]);
  };

  const handleRemoveImage = (index: number) => {
    const updatedImages = reviewImages.filter((_, i) => i !== index);
    setReviewImages(updatedImages);
  };

  const handleSubmitReview = () => {
    // TODO: Submit review to backend
    console.log('Review submitted:', { rating, reviewText, reviewImages });
    setShowReviewModal(false);
    setRating(0);
    setReviewText('');
    setReviewImages([]);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF8F0" />

      {/* Header Buttons */}
      <View style={styles.headerButtons}>
        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => navigation && navigation.goBack && navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.headerButton}>
          <MaterialIcons name="more-vert" size={24} color="#333" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Product Image Section with Cream Background */}
        <View style={styles.imageSection}>
          {/* Decorative Elements */}
          <View style={styles.decorativeCircle1} />
          <View style={styles.decorativeCircle2} />
          <View style={styles.decorativePattern} />
          
          {/* Floating Product Image */}
          <View style={styles.floatingImageContainer}>
            <ImageBackground
              source={product?.image || require('../../assets/images/splash.png')}
              style={styles.productImage}
              imageStyle={styles.productImageStyle}>
              {/* Ingredient particles */}
              <View style={styles.particle1} />
              <View style={styles.particle2} />
              <View style={styles.particle3} />
              <View style={styles.particle4} />
            </ImageBackground>
          </View>

          {/* Quantity Selector - Positioned on Image */}
          <View style={styles.floatingQuantityContainer}>
            <TouchableOpacity
              style={styles.quantityButtonRound}
              onPress={decreaseQuantity}>
              <MaterialIcons name="remove" size={22} color="#FFFFFF" />
            </TouchableOpacity>
            <Text style={styles.quantityTextLarge}>{quantity}</Text>
            <TouchableOpacity
              style={styles.quantityButtonRound}
              onPress={increaseQuantity}>
              <MaterialIcons name="add" size={22} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>

        {/* White Card Section */}
        <View style={styles.whiteCard}>
          {/* Product Name & Price */}
          <View style={styles.nameRow}>
            <View style={styles.nameContainer}>
              <Text style={styles.productName}>{product?.name || 'Beef Burger'}</Text>
              <Text style={styles.subtitle}>{product?.restaurant || 'Cheesy Mozzarella'} 🍔</Text>
            </View>
            <Text style={styles.price}>₦{(product?.price || 6.59).toFixed(2)}</Text>
          </View>

          {/* Meta Info Row */}
          <View style={styles.metaRow}>
            <View style={styles.metaItem}>
              <MaterialIcons name="star" size={16} color="#FFD700" />
              <Text style={styles.metaText}>{product?.rating || '4.8'}</Text>
            </View>
            <View style={styles.metaItem}>
              <MaterialCommunityIcons name="fire" size={16} color="#FF6B35" />
              <Text style={styles.metaText}>{product?.orders || '150'} kcal</Text>
            </View>
            <View style={styles.metaItem}>
              <MaterialIcons name="access-time" size={16} color="#FF6B35" />
              <Text style={styles.metaText}>{product?.deliveryTime || '5-10 Min'}</Text>
            </View>
          </View>

          {/* Description */}
          <Text style={styles.descriptionText}>
            This beef burger uses 100% quality beef with sliced tomatoes, cucumbers, vegetables and onions...{' '}
            <Text style={styles.readMore}>Read More</Text>
          </Text>

          {/* Add to Cart Button */}
          <TouchableOpacity style={styles.addToCartButton}>
            <Text style={styles.addToCartText}>Add to Cart</Text>
          </TouchableOpacity>

          {/* Buy Now Button */}
          <TouchableOpacity style={styles.buyNowButton}>
            <Text style={styles.buyNowText}>Buy Now</Text>
          </TouchableOpacity>

          {/* Reviews Section */}
          <View style={styles.reviewsSection}>
            <View style={styles.reviewsHeader}>
              <View>
                <Text style={styles.reviewsTitle}>Customer Reviews</Text>
                <Text style={styles.reviewsSubtitle}>{totalReviews} reviews</Text>
              </View>
              <TouchableOpacity 
                style={styles.addReviewButton}
                onPress={() => setShowReviewModal(true)}>
                <MaterialIcons name="rate-review" size={18} color="#FFFFFF" />
                <Text style={styles.addReviewText}>Add Review</Text>
              </TouchableOpacity>
            </View>

            {/* Rating Summary */}
            <View style={styles.ratingSummary}>
              <View style={styles.averageRatingBox}>
                <Text style={styles.averageRatingNumber}>{averageRating}</Text>
                <View style={styles.starsRow}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <MaterialIcons 
                      key={star} 
                      name="star" 
                      size={16} 
                      color="#FFD700" 
                    />
                  ))}
                </View>
                <Text style={styles.totalReviewsText}>{totalReviews} reviews</Text>
              </View>

              <View style={styles.ratingBars}>
                {ratingDistribution.map((item) => (
                  <View key={item.stars} style={styles.ratingBarRow}>
                    <Text style={styles.starLabel}>{item.stars}★</Text>
                    <View style={styles.barBackground}>
                      <View 
                        style={[
                          styles.barFill, 
                          { width: `${item.percentage}%` }
                        ]} 
                      />
                    </View>
                    <Text style={styles.countText}>{item.count}</Text>
                  </View>
                ))}
              </View>
            </View>

            {/* Reviews List */}
            <View style={styles.reviewsList}>
              {reviews.map((review) => (
                <View key={review.id} style={styles.reviewCard}>
                  <View style={styles.reviewHeader}>
                    <Image source={review.userAvatar} style={styles.userAvatar} />
                    <View style={styles.reviewHeaderInfo}>
                      <Text style={styles.userName}>{review.userName}</Text>
                      <View style={styles.reviewMetaRow}>
                        <View style={styles.reviewStars}>
                          {[1, 2, 3, 4, 5].map((star) => (
                            <MaterialIcons 
                              key={star} 
                              name="star" 
                              size={14} 
                              color={star <= review.rating ? '#FFD700' : '#E0E0E0'} 
                            />
                          ))}
                        </View>
                        <Text style={styles.reviewDate}>{review.date}</Text>
                      </View>
                    </View>
                  </View>

                  <Text style={styles.reviewComment}>{review.comment}</Text>

                  {review.images.length > 0 && (
                    <View style={styles.reviewImages}>
                      {review.images.map((image, index) => (
                        <Image 
                          key={index} 
                          source={image} 
                          style={styles.reviewImage} 
                        />
                      ))}
                    </View>
                  )}

                  <View style={styles.reviewFooter}>
                    <TouchableOpacity style={styles.helpfulButton}>
                      <MaterialIcons name="thumb-up-outline" size={16} color="#999" />
                      <Text style={styles.helpfulText}>Helpful ({review.helpful})</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
            </View>

            <TouchableOpacity 
              style={styles.seeAllReviewsButton}
              onPress={() => navigation.navigate('Reviews', {
                productName: product?.name || 'Cheese Burger Deluxe'
              })}>
              <Text style={styles.seeAllReviewsText}>See All {totalReviews} Reviews</Text>
              <MaterialIcons name="arrow-forward" size={18} color="#FF6B35" />
            </TouchableOpacity>
          </View>

          {/* Similar Products Section */}
          <View style={styles.similarSection}>
            <Text style={styles.similarTitle}>Similar Products</Text>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.similarList}>
              {similarProducts.map(item => (
                <TouchableOpacity key={item.id} style={styles.similarCard}>
                  <ImageBackground
                    source={item.image}
                    style={styles.similarImage}
                    imageStyle={styles.similarImageStyle}
                  />
                  <Text style={styles.similarName} numberOfLines={1}>
                    {item.name}
                  </Text>
                  <View style={styles.similarFooter}>
                    <Text style={styles.similarPrice}>₦{item.price.toLocaleString()}</Text>
                    <View style={styles.similarRating}>
                      <MaterialIcons name="star" size={10} color="#FFD700" />
                      <Text style={styles.similarRatingText}>{item.rating}</Text>
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </ScrollView>

      {/* Add Review Modal */}
      <Modal
        visible={showReviewModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowReviewModal(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Write a Review</Text>
              <TouchableOpacity onPress={() => setShowReviewModal(false)}>
                <MaterialIcons name="close" size={24} color="#333" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalContent} showsVerticalScrollIndicator={false}>
              {/* Rating Selector */}
              <View style={styles.ratingSelector}>
                <Text style={styles.modalLabel}>Your Rating</Text>
                <View style={styles.starsSelector}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <TouchableOpacity 
                      key={star}
                      onPress={() => setRating(star)}
                      style={styles.starButton}>
                      <MaterialIcons 
                        name={star <= rating ? 'star' : 'star-border'} 
                        size={40} 
                        color={star <= rating ? '#FFD700' : '#E0E0E0'} 
                      />
                    </TouchableOpacity>
                  ))}
                </View>
                {rating > 0 && (
                  <Text style={styles.ratingText}>
                    {rating === 5 ? 'Excellent!' : 
                     rating === 4 ? 'Very Good!' : 
                     rating === 3 ? 'Good!' : 
                     rating === 2 ? 'Fair' : 'Poor'}
                  </Text>
                )}
              </View>

              {/* Review Text */}
              <View style={styles.reviewInput}>
                <Text style={styles.modalLabel}>Your Review</Text>
                <TextInput
                  style={styles.textInput}
                  placeholder="Share your experience with this product..."
                  placeholderTextColor="#999"
                  multiline
                  numberOfLines={6}
                  value={reviewText}
                  onChangeText={setReviewText}
                  textAlignVertical="top"
                />
                <Text style={styles.charCount}>{reviewText.length}/500</Text>
              </View>

              {/* Image Upload */}
              <View style={styles.imageUploadSection}>
                <Text style={styles.modalLabel}>Add Photos (Optional)</Text>
                <Text style={styles.imageHelpText}>
                  Help others by showing how the product looks
                </Text>
                
                <View style={styles.imagesGrid}>
                  {reviewImages.map((image, index) => (
                    <View key={index} style={styles.uploadedImageContainer}>
                      <Image source={{ uri: image }} style={styles.uploadedImage} />
                      <TouchableOpacity 
                        style={styles.removeImageButton}
                        onPress={() => handleRemoveImage(index)}>
                        <MaterialIcons name="close" size={16} color="#FFF" />
                      </TouchableOpacity>
                    </View>
                  ))}
                  
                  {reviewImages.length < 5 && (
                    <TouchableOpacity 
                      style={styles.addImageButton}
                      onPress={handleAddImage}>
                      <MaterialIcons name="add-a-photo" size={32} color="#FF6B35" />
                      <Text style={styles.addImageText}>Add Photo</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>

              {/* Submit Button */}
              <TouchableOpacity 
                style={[
                  styles.submitReviewButton,
                  (rating === 0 || reviewText.trim() === '') && styles.submitReviewButtonDisabled
                ]}
                onPress={handleSubmitReview}
                disabled={rating === 0 || reviewText.trim() === ''}>
                <MaterialIcons name="send" size={20} color="#FFFFFF" />
                <Text style={styles.submitReviewText}>Submit Review</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F0',
  },
  headerButtons: {
    position: 'absolute',
    top: 50,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    zIndex: 10,
  },
  headerButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  scrollView: {
    flex: 1,
  },
  imageSection: {
    height: height * 0.5,
    backgroundColor: '#FFF8F0',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    paddingTop: 100,
  },
  decorativeCircle1: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#FFE8D6',
    opacity: 0.3,
    top: 20,
    right: -50,
  },
  decorativeCircle2: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: '#FFD4B3',
    opacity: 0.2,
    bottom: 50,
    left: -40,
  },
  decorativePattern: {
    position: 'absolute',
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#FFF0E5',
    opacity: 0.4,
    top: 150,
    left: 30,
  },
  floatingImageContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  productImage: {
    width: width * 0.85,
    height: height * 0.35,
  },
  productImageStyle: {
    resizeMode: 'contain',
  },
  particle1: {
    position: 'absolute',
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#FFD4B3',
    opacity: 0.6,
    top: 50,
    left: 20,
  },
  particle2: {
    position: 'absolute',
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#FFD4B3',
    opacity: 0.6,
    top: 100,
    right: 30,
  },
  particle3: {
    position: 'absolute',
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#FFD4B3',
    opacity: 0.6,
    bottom: 80,
    left: 40,
  },
  particle4: {
    position: 'absolute',
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#FFD4B3',
    opacity: 0.6,
    bottom: 120,
    right: 20,
  },
  floatingQuantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FF6B35',
    borderRadius: 30,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 20,
    marginTop: 20,
    shadowColor: '#FF6B35',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 8,
    zIndex: 5,
  },
  quantityButtonRound: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityTextLarge: {
    fontSize: 22,
    fontWeight: '900',
    color: '#FFFFFF',
    minWidth: 30,
    textAlign: 'center',
  },
  whiteCard: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 40,
    marginTop: 20,
  },
  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  nameContainer: {
    flex: 1,
    marginRight: 12,
  },
  productName: {
    fontSize: 24,
    fontWeight: '900',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#999',
  },
  price: {
    fontSize: 26,
    fontWeight: '900',
    color: '#1A1A1A',
  },
  metaRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 14,
    gap: 4,
  },
  metaText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#333',
  },
  descriptionText: {
    fontSize: 14,
    lineHeight: 22,
    color: '#999',
    fontWeight: '500',
    marginBottom: 24,
  },
  readMore: {
    color: '#FF6B35',
    fontWeight: '700',
  },
  addToCartButton: {
    backgroundColor: '#FF6B35',
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#FF6B35',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  addToCartText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  buyNowButton: {
    backgroundColor: '#34C759',
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: 'center',
    marginBottom: 32,
    shadowColor: '#34C759',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  buyNowText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  similarSection: {
    marginTop: 8,
  },
  similarTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1A1A1A',
    marginBottom: 16,
  },
  similarList: {
    gap: 12,
    paddingBottom: 8,
  },
  similarCard: {
    width: 130,
    backgroundColor: '#F8F9FA',
    borderRadius: 18,
    overflow: 'hidden',
    padding: 10,
  },
  similarImage: {
    width: '100%',
    height: 100,
    borderRadius: 14,
    marginBottom: 8,
  },
  similarImageStyle: {
    resizeMode: 'cover',
  },
  similarName: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 6,
  },
  similarFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  similarPrice: {
    fontSize: 14,
    fontWeight: '900',
    color: '#FF6B35',
  },
  similarRating: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF0E5',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 10,
    gap: 2,
  },
  similarRatingText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#333',
  },
  // Reviews Section Styles
  reviewsSection: {
    marginBottom: 20,
  },
  reviewsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  reviewsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  reviewsSubtitle: {
    fontSize: 13,
    color: '#999',
    marginTop: 2,
  },
  addReviewButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FF6B35',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    gap: 6,
  },
  addReviewText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  ratingSummary: {
    flexDirection: 'row',
    backgroundColor: '#F8F9FA',
    padding: 16,
    borderRadius: 16,
    marginBottom: 20,
    gap: 16,
  },
  averageRatingBox: {
    alignItems: 'center',
    paddingRight: 16,
    borderRightWidth: 1,
    borderRightColor: '#E0E0E0',
  },
  averageRatingNumber: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#333',
  },
  starsRow: {
    flexDirection: 'row',
    marginVertical: 4,
  },
  totalReviewsText: {
    fontSize: 12,
    color: '#999',
  },
  ratingBars: {
    flex: 1,
    justifyContent: 'center',
  },
  ratingBarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  starLabel: {
    fontSize: 12,
    color: '#666',
    width: 30,
  },
  barBackground: {
    flex: 1,
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    marginHorizontal: 8,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    backgroundColor: '#FFD700',
    borderRadius: 4,
  },
  countText: {
    fontSize: 11,
    color: '#999',
    width: 30,
    textAlign: 'right',
  },
  reviewsList: {
    marginBottom: 16,
  },
  reviewCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  reviewHeader: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  userAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#E0E0E0',
    marginRight: 12,
  },
  reviewHeaderInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  reviewMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  reviewStars: {
    flexDirection: 'row',
  },
  reviewDate: {
    fontSize: 12,
    color: '#999',
  },
  reviewComment: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 12,
  },
  reviewImages: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  reviewImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
    backgroundColor: '#F0F0F0',
  },
  reviewFooter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  helpfulButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  helpfulText: {
    fontSize: 13,
    color: '#999',
  },
  seeAllReviewsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF8F0',
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
  },
  seeAllReviewsText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FF6B35',
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '90%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  modalContent: {
    padding: 20,
  },
  ratingSelector: {
    marginBottom: 24,
  },
  modalLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  starsSelector: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 8,
  },
  starButton: {
    padding: 4,
  },
  ratingText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FF6B35',
    textAlign: 'center',
  },
  reviewInput: {
    marginBottom: 24,
  },
  textInput: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 16,
    fontSize: 15,
    color: '#333',
    height: 120,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  charCount: {
    fontSize: 12,
    color: '#999',
    textAlign: 'right',
    marginTop: 8,
  },
  imageUploadSection: {
    marginBottom: 24,
  },
  imageHelpText: {
    fontSize: 13,
    color: '#999',
    marginBottom: 12,
  },
  imagesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  uploadedImageContainer: {
    position: 'relative',
    width: 100,
    height: 100,
  },
  uploadedImage: {
    width: '100%',
    height: '100%',
    borderRadius: 12,
    backgroundColor: '#F0F0F0',
  },
  removeImageButton: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: '#FF3B30',
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addImageButton: {
    width: 100,
    height: 100,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#FFE5CC',
    borderStyle: 'dashed',
    backgroundColor: '#FFF8F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addImageText: {
    fontSize: 12,
    color: '#FF6B35',
    marginTop: 6,
    fontWeight: '500',
  },
  submitReviewButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FF6B35',
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
    marginBottom: 20,
  },
  submitReviewButtonDisabled: {
    backgroundColor: '#CCC',
  },
  submitReviewText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
});

export default ProductDetailsScreen;
