import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  Modal,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

interface ReviewsScreenProps {
  onBack: () => void;
  productName: string;
  productImage?: string;
}

const ReviewsScreen: React.FC<ReviewsScreenProps> = ({
  onBack,
  productName,
  productImage,
}) => {
  const [sortBy, setSortBy] = useState<'recent' | 'helpful' | 'rating'>('recent');
  const [filterRating, setFilterRating] = useState<number | null>(null);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [rating, setRating] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [reviewImages, setReviewImages] = useState<any[]>([]);

  // Sample reviews data
  const allReviews = [
    {
      id: '1',
      userName: 'John Doe',
      userAvatar: require('../../assets/images/splash.png'),
      rating: 5,
      date: '2 days ago',
      comment:
        'Absolutely delicious! The flavors were amazing and the portion size was perfect. Will definitely order again!',
      images: [require('../../assets/images/splash.png'), require('../../assets/images/splash.png')],
      helpful: 24,
      verified: true,
    },
    {
      id: '2',
      userName: 'Sarah Smith',
      userAvatar: require('../../assets/images/splash.png'),
      rating: 4,
      date: '1 week ago',
      comment:
        'Really good quality food. Only reason for 4 stars is that it took a bit longer than expected to arrive.',
      images: [],
      helpful: 18,
      verified: true,
    },
    {
      id: '3',
      userName: 'Mike Johnson',
      userAvatar: require('../../assets/images/splash.png'),
      rating: 5,
      date: '2 weeks ago',
      comment:
        'Best food delivery experience! Fresh ingredients, beautifully presented, and arrived hot.',
      images: [require('../../assets/images/splash.png')],
      helpful: 32,
      verified: true,
    },
    {
      id: '4',
      userName: 'Emily Davis',
      userAvatar: require('../../assets/images/splash.png'),
      rating: 4,
      date: '3 weeks ago',
      comment:
        'Great taste and value for money. The packaging was excellent and kept everything fresh.',
      images: [],
      helpful: 15,
      verified: false,
    },
    {
      id: '5',
      userName: 'David Wilson',
      userAvatar: require('../../assets/images/splash.png'),
      rating: 5,
      date: '1 month ago',
      comment:
        'Outstanding! Every single item was cooked to perfection. The spices were well-balanced and the presentation was top-notch.',
      images: [require('../../assets/images/splash.png'), require('../../assets/images/splash.png'), require('../../assets/images/splash.png')],
      helpful: 41,
      verified: true,
    },
    {
      id: '6',
      userName: 'Lisa Anderson',
      userAvatar: require('../../assets/images/splash.png'),
      rating: 3,
      date: '1 month ago',
      comment:
        'Food was okay, but not as good as I expected based on the reviews. Maybe I ordered the wrong items.',
      images: [],
      helpful: 8,
      verified: true,
    },
    {
      id: '7',
      userName: 'Robert Brown',
      userAvatar: require('../../assets/images/splash.png'),
      rating: 5,
      date: '2 months ago',
      comment:
        'Consistently excellent quality! I have ordered multiple times and it never disappoints.',
      images: [require('../../assets/images/splash.png')],
      helpful: 28,
      verified: true,
    },
    {
      id: '8',
      userName: 'Jennifer Lee',
      userAvatar: require('../../assets/images/splash.png'),
      rating: 4,
      date: '2 months ago',
      comment:
        'Very satisfied with the quality and quantity. Would recommend to friends and family.',
      images: [],
      helpful: 12,
      verified: true,
    },
  ];

  const averageRating = 4.8;
  const totalReviews = 156;

  const ratingDistribution = [
    {stars: 5, count: 124, percentage: 0.79},
    {stars: 4, count: 20, percentage: 0.13},
    {stars: 3, count: 8, percentage: 0.05},
    {stars: 2, count: 3, percentage: 0.02},
    {stars: 1, count: 1, percentage: 0.01},
  ];

  const handleAddImage = () => {
    if (reviewImages.length < 5) {
      // Simulate image picker - in production, use react-native-image-picker
      setReviewImages([...reviewImages, require('../../assets/images/splash.png')]);
    }
  };

  const handleRemoveImage = (index: number) => {
    setReviewImages(reviewImages.filter((_, i) => i !== index));
  };

  const handleSubmitReview = () => {
    if (rating > 0 && reviewText.trim().length >= 10) {
      console.log('Submitting review:', {rating, reviewText, reviewImages});
      setShowReviewModal(false);
      setRating(0);
      setReviewText('');
      setReviewImages([]);
    }
  };

  const getFilteredReviews = () => {
    let filtered = [...allReviews];

    // Filter by rating
    if (filterRating !== null) {
      filtered = filtered.filter(review => review.rating === filterRating);
    }

    // Sort
    if (sortBy === 'helpful') {
      filtered.sort((a, b) => b.helpful - a.helpful);
    } else if (sortBy === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    }
    // 'recent' is already the default order

    return filtered;
  };

  const filteredReviews = getFilteredReviews();

  const renderStars = (starRating: number) => {
    return (
      <View style={styles.starsRow}>
        {[1, 2, 3, 4, 5].map(star => (
          <MaterialIcons
            key={star}
            name="star"
            size={16}
            color={star <= starRating ? '#FFD700' : '#E0E0E0'}
          />
        ))}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <MaterialIcons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Reviews</Text>
          <Text style={styles.headerSubtitle}>{productName}</Text>
        </View>
        <TouchableOpacity
          onPress={() => setShowReviewModal(true)}
          style={styles.writeReviewButton}>
          <MaterialIcons name="edit" size={20} color="#FF6B35" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Product Info */}
        <View style={styles.productInfo}>
          <Image
            source={require('../../assets/images/splash.png')}
            style={styles.productImage}
          />
          <View style={styles.productDetails}>
            <Text style={styles.productName}>{productName}</Text>
            <View style={styles.ratingRow}>
              <MaterialIcons name="star" size={20} color="#FFD700" />
              <Text style={styles.averageRatingText}>{averageRating}</Text>
              <Text style={styles.totalReviewsText}>({totalReviews} reviews)</Text>
            </View>
          </View>
        </View>

        {/* Rating Summary */}
        <View style={styles.ratingSummary}>
          <View style={styles.averageRatingBox}>
            <Text style={styles.averageRatingNumber}>{averageRating}</Text>
            {renderStars(5)}
            <Text style={styles.totalReviewsText}>{totalReviews} reviews</Text>
          </View>

          <View style={styles.ratingBars}>
            {ratingDistribution.map(item => (
              <View key={item.stars} style={styles.ratingBarRow}>
                <Text style={styles.starLabel}>{item.stars}★</Text>
                <View style={styles.barBackground}>
                  <View
                    style={[styles.barFill, {width: `${item.percentage * 100}%`}]}
                  />
                </View>
                <Text style={styles.countText}>{item.count}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Filters and Sort */}
        <View style={styles.filtersSection}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.filtersScroll}>
            <TouchableOpacity
              onPress={() => setFilterRating(null)}
              style={[
                styles.filterChip,
                filterRating === null && styles.filterChipActive,
              ]}>
              <Text
                style={[
                  styles.filterChipText,
                  filterRating === null && styles.filterChipTextActive,
                ]}>
                All
              </Text>
            </TouchableOpacity>

            {[5, 4, 3, 2, 1].map(stars => (
              <TouchableOpacity
                key={stars}
                onPress={() => setFilterRating(stars)}
                style={[
                  styles.filterChip,
                  filterRating === stars && styles.filterChipActive,
                ]}>
                <MaterialIcons
                  name="star"
                  size={14}
                  color={filterRating === stars ? '#FF6B35' : '#666'}
                />
                <Text
                  style={[
                    styles.filterChipText,
                    filterRating === stars && styles.filterChipTextActive,
                  ]}>
                  {stars}
                </Text>
              </TouchableOpacity>
            ))}

            <View style={styles.divider} />

            <TouchableOpacity
              onPress={() => setSortBy('recent')}
              style={[
                styles.filterChip,
                sortBy === 'recent' && styles.filterChipActive,
              ]}>
              <MaterialIcons
                name="schedule"
                size={14}
                color={sortBy === 'recent' ? '#FF6B35' : '#666'}
              />
              <Text
                style={[
                  styles.filterChipText,
                  sortBy === 'recent' && styles.filterChipTextActive,
                ]}>
                Recent
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setSortBy('helpful')}
              style={[
                styles.filterChip,
                sortBy === 'helpful' && styles.filterChipActive,
              ]}>
              <MaterialIcons
                name="thumb-up"
                size={14}
                color={sortBy === 'helpful' ? '#FF6B35' : '#666'}
              />
              <Text
                style={[
                  styles.filterChipText,
                  sortBy === 'helpful' && styles.filterChipTextActive,
                ]}>
                Helpful
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setSortBy('rating')}
              style={[
                styles.filterChip,
                sortBy === 'rating' && styles.filterChipActive,
              ]}>
              <MaterialIcons
                name="star"
                size={14}
                color={sortBy === 'rating' ? '#FF6B35' : '#666'}
              />
              <Text
                style={[
                  styles.filterChipText,
                  sortBy === 'rating' && styles.filterChipTextActive,
                ]}>
                Rating
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </View>

        {/* Reviews List */}
        <View style={styles.reviewsList}>
          <Text style={styles.resultsText}>
            Showing {filteredReviews.length} reviews
          </Text>

          {filteredReviews.map(review => (
            <View key={review.id} style={styles.reviewCard}>
              <View style={styles.reviewHeader}>
                <Image
                  source={review.userAvatar}
                  style={styles.userAvatar}
                />
                <View style={styles.reviewHeaderInfo}>
                  <View style={styles.userNameRow}>
                    <Text style={styles.userName}>{review.userName}</Text>
                    {review.verified && (
                      <View style={styles.verifiedBadge}>
                        <MaterialIcons name="verified" size={14} color="#4CAF50" />
                        <Text style={styles.verifiedText}>Verified</Text>
                      </View>
                    )}
                  </View>
                  <View style={styles.reviewMetaRow}>
                    {renderStars(review.rating)}
                    <Text style={styles.reviewDate}>{review.date}</Text>
                  </View>
                </View>
              </View>

              <Text style={styles.reviewComment}>{review.comment}</Text>

              {review.images.length > 0 && (
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  style={styles.reviewImages}>
                  {review.images.map((image, index) => (
                    <Image
                      key={index}
                      source={image}
                      style={styles.reviewImage}
                    />
                  ))}
                </ScrollView>
              )}

              <View style={styles.reviewFooter}>
                <TouchableOpacity style={styles.helpfulButton}>
                  <MaterialIcons name="thumb-up" size={16} color="#999" />
                  <Text style={styles.helpfulText}>
                    Helpful ({review.helpful})
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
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

            <ScrollView style={styles.modalContent}>
              {/* Rating Selector */}
              <View style={styles.ratingSelector}>
                <Text style={styles.modalLabel}>Your Rating</Text>
                <View style={styles.starsSelector}>
                  {[1, 2, 3, 4, 5].map(star => (
                    <TouchableOpacity
                      key={star}
                      onPress={() => setRating(star)}
                      style={styles.starButton}>
                      <MaterialIcons
                        name="star"
                        size={40}
                        color={star <= rating ? '#FFD700' : '#E0E0E0'}
                      />
                    </TouchableOpacity>
                  ))}
                </View>
                {rating > 0 && (
                  <Text style={styles.ratingText}>
                    {rating === 1 && 'Poor'}
                    {rating === 2 && 'Fair'}
                    {rating === 3 && 'Good'}
                    {rating === 4 && 'Very Good'}
                    {rating === 5 && 'Excellent'}
                  </Text>
                )}
              </View>

              {/* Review Text */}
              <View style={styles.reviewInput}>
                <Text style={styles.modalLabel}>Your Review</Text>
                <TextInput
                  style={styles.textInput}
                  placeholder="Share your experience about this product..."
                  placeholderTextColor="#999"
                  multiline
                  value={reviewText}
                  onChangeText={setReviewText}
                  maxLength={500}
                  textAlignVertical="top"
                />
                <Text style={styles.charCount}>
                  {reviewText.length}/500 characters
                </Text>
              </View>

              {/* Image Upload */}
              <View style={styles.imageUploadSection}>
                <Text style={styles.modalLabel}>Add Photos (Optional)</Text>
                <Text style={styles.imageHelpText}>
                  Upload up to 5 photos to help others
                </Text>

                <View style={styles.imagesGrid}>
                  {reviewImages.map((image, index) => (
                    <View key={index} style={styles.uploadedImageContainer}>
                      <Image source={image} style={styles.uploadedImage} />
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
                      <MaterialIcons name="add-photo-alternate" size={32} color="#FF6B35" />
                      <Text style={styles.addImageText}>Add Photo</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>

              {/* Submit Button */}
              <TouchableOpacity
                style={[
                  styles.submitReviewButton,
                  (rating === 0 || reviewText.trim().length < 10) &&
                    styles.submitReviewButtonDisabled,
                ]}
                onPress={handleSubmitReview}
                disabled={rating === 0 || reviewText.trim().length < 10}>
                <MaterialIcons name="send" size={20} color="#FFF" />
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
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
    backgroundColor: '#FFFFFF',
  },
  backButton: {
    padding: 8,
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
  writeReviewButton: {
    padding: 8,
  },
  content: {
    flex: 1,
  },
  productInfo: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: '#F8F9FA',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  productImage: {
    width: 60,
    height: 60,
    borderRadius: 12,
    backgroundColor: '#E0E0E0',
  },
  productDetails: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  productName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 6,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  averageRatingText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 4,
  },
  totalReviewsText: {
    fontSize: 12,
    color: '#999',
    marginLeft: 4,
  },
  ratingSummary: {
    flexDirection: 'row',
    backgroundColor: '#F8F9FA',
    padding: 16,
    margin: 16,
    borderRadius: 16,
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
  filtersSection: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  filtersScroll: {
    paddingHorizontal: 16,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F0F0F0',
    marginRight: 8,
    gap: 4,
  },
  filterChipActive: {
    backgroundColor: '#FFE5CC',
  },
  filterChipText: {
    fontSize: 13,
    color: '#666',
    fontWeight: '500',
  },
  filterChipTextActive: {
    color: '#FF6B35',
    fontWeight: '600',
  },
  divider: {
    width: 1,
    height: 24,
    backgroundColor: '#E0E0E0',
    marginHorizontal: 8,
  },
  reviewsList: {
    padding: 16,
  },
  resultsText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
    fontWeight: '500',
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
  userNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
    gap: 8,
  },
  userName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333',
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
    gap: 4,
  },
  verifiedText: {
    fontSize: 10,
    color: '#4CAF50',
    fontWeight: '600',
  },
  reviewMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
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
    marginBottom: 12,
  },
  reviewImage: {
    width: 100,
    height: 100,
    borderRadius: 12,
    backgroundColor: '#F0F0F0',
    marginRight: 8,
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

export default ReviewsScreen;
