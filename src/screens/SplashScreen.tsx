import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Animated,
  Image,
  TouchableOpacity,
  ImageBackground,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import SignInScreen from './SignInScreen';
import SignUpScreen from './SignUpScreen';
// import {BlurView} from '@react-native-community/blur';

const {width} = Dimensions.get('window');

interface SplashScreenProps {
  onFinish: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const buttonScale = useRef(new Animated.Value(1)).current;
  const [showSignIn, setShowSignIn] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);
  const [showHome, setShowHome] = useState(false);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, slideAnim]);

  const handleGetStarted = () => {
    // Button press animation
    Animated.sequence([
      Animated.timing(buttonScale, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(buttonScale, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
    
    // Delay to show animation before navigation
    setTimeout(() => {
      setShowSignIn(true);
    }, 200);
  };

  const handleBackFromSignIn = () => {
    setShowSignIn(false);
  };

  const handleSignUpPress = () => {
    setShowSignIn(false);
    setShowSignUp(true);
  };

  const handleBackFromSignUp = () => {
    setShowSignUp(false);
  };

  const handleSignInFromSignUp = () => {
    setShowSignUp(false);
    setShowSignIn(true);
  };

  const handleSignInSuccess = () => {
    setShowSignIn(false);
    setShowSignUp(false);
    setShowHome(true);
  };

  useEffect(() => {
    if (showHome) {
      onFinish();
    }
  }, [showHome, onFinish]);

  if (showHome) {
    return null;
  }

  if (showSignIn) {
    return <SignInScreen onBack={handleBackFromSignIn} onSignUpPress={handleSignUpPress} onSignInSuccess={handleSignInSuccess} />;
  }

  if (showSignUp) {
    return <SignUpScreen onBack={handleBackFromSignUp} onSignInPress={handleSignInFromSignUp} />;
  }

  return (
    <View style={styles.container}>
      {/* Background Image with Blur Effect */}
      <ImageBackground
        source={require('../../assets/images/splash.png')}
        style={styles.backgroundImage}
        resizeMode="cover"
        blurRadius={1}>
        
        {/* Dark overlay for better text readability */}
        <View style={styles.darkOverlay} />
      </ImageBackground>

      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{translateY: slideAnim}],
          },
        ]}>
        
        {/* Logo with icon */}
        <View style={styles.logoContainer}>
          <View style={styles.logoIconContainer}>
            <MaterialIcons name="star" size={32} color="#FFD700" />
          </View>
          <Text style={styles.logo}>SoftGen</Text>
        </View>

        {/* Welcome Message */}
        <View style={styles.messageContainer}>
          <Text style={styles.welcomeText}>Welcome to mbadok</Text>
          <Text style={styles.descriptionText}>
            Your favourite foods delivered fast at your door.
          </Text>
        </View>

        {/* Get Started Button - Modern Animated */}
        <Animated.View style={[styles.buttonContainer, { transform: [{ scale: buttonScale }] }]}>
          <TouchableOpacity 
            style={styles.getStartedButton}
            onPress={handleGetStarted}
            activeOpacity={0.8}
          >
            <View style={styles.buttonContent}>
              <Text style={styles.getStartedText}>🍽️ Get Started</Text>
              <Text style={styles.buttonSubtext}>Order your favorite food</Text>
            </View>
            <View style={styles.buttonIcon}>
              <Text style={styles.arrowIcon}>→</Text>
            </View>
          </TouchableOpacity>
        </Animated.View>

        {/* Divider line */}
        <View style={styles.divider} />

        {/* Sign in Section */}
        <View style={styles.signInSection}>
          {/* <Text style={styles.signInText}>Sign in with</Text> */}
          
          {/* Social Media Icons - cleaner design */}
          <View style={styles.socialContainer}>
            {/* <TouchableOpacity style={styles.socialButtonClean}>
              <Text style={styles.facebookIcon}>f</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.socialButtonClean}>
              <Text style={styles.googleIcon}>G</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.socialButtonClean}>
              <Text style={styles.twitterIcon}>🐦</Text>
            </TouchableOpacity> */}
          </View>
        </View>

        {/* Bottom Sign Up */}
        <View style={styles.bottomContainer}>
          <Text style={styles.bottomText}>Don't have an account? </Text>
          <TouchableOpacity onPress={handleSignUpPress}>
            <Text style={styles.signUpLink}>Sign up</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  // Background image with blur effect
  backgroundImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
  },
  // Dark overlay for better text readability
  darkOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 60,
    paddingHorizontal: 30,
    width: '100%',
  },
  logoContainer: {
    alignItems: 'center',
    marginTop: 50,
  },
  logoIconContainer: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#FF6B35',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    shadowColor: '#FF6B35',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    borderWidth: 3,
    borderColor: '#FF8A65',
  },
  logoIcon: {
    fontSize: 32,
  },
  logo: {
    fontSize: 38,
    fontWeight: '900',
    color: '#6fdb0bff', // Orange color to match theme
    letterSpacing: 1,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  messageContainer: {
    alignItems: 'center',
    flex: 1,
    // justifyContent: 'center',
    paddingHorizontal: 20,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffffff',
    textAlign: 'center',
    marginBottom: 12,
  },
  descriptionText: {
    fontSize: 16,
    color: '#e7e7e7ff',
    textAlign: 'center',
    lineHeight: 22,
  },
  buttonContainer: {
    marginBottom: 20,
  },
  getStartedButton: {
    backgroundColor: '#FF6B35',
    paddingVertical: 18,
    paddingHorizontal: 30,
    borderRadius: 30,
    width: width * 0.85,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#FF6B35',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
    borderWidth: 2,
    borderColor: '#FF8A65',
  },
  buttonContent: {
    flex: 1,
    alignItems: 'flex-start',
  },
  getStartedText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  buttonSubtext: {
    color: '#FFE0B2',
    fontSize: 12,
    fontWeight: '500',
  },
  buttonIcon: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrowIcon: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  divider: {
    width: 40,
    height: 1,
    backgroundColor: '#CCCCCC',
    marginBottom: 20,
  },
  signInSection: {
    alignItems: 'center',
    marginBottom: 30,
  },
  signInText: {
    color: '#666666',
    fontSize: 14,
    marginBottom: 15,
  },
  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
  },
  socialButtonClean: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  facebookIcon: {
    color: '#1877F2',
    fontSize: 24,
    fontWeight: 'bold',
  },
  googleIcon: {
    color: '#DB4437',
    fontSize: 20,
    fontWeight: 'bold',
  },
  twitterIcon: {
    fontSize: 20,
  },
  bottomContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
  },
  bottomText: {
    color: '#d3d2d2ff',
    fontSize: 14,
  },
  signUpLink: {
    color: '#4CAF50',
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default SplashScreen;
