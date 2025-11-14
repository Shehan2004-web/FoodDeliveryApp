import React, {useState, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Animated,
  TouchableOpacity,
  ImageBackground,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Modal,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const {width, height} = Dimensions.get('window');

interface SignInScreenProps {
  onBack: () => void;
  onSignUpPress: () => void;
  onSignInSuccess: () => void;
}

const SignInScreen: React.FC<SignInScreenProps> = ({ onBack, onSignUpPress, onSignInSuccess }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showForgotPasswordModal, setShowForgotPasswordModal] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetStep, setResetStep] = useState<'email' | 'verification' | 'newPassword'>('email');
  const [verificationCode, setVerificationCode] = useState(['', '', '', '', '', '']);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const codeInputRefs = useRef<Array<TextInput | null>>([]);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleSignIn = () => {
    // Handle sign in logic here
    console.log('Sign in with:', username, password);
    // Navigate to home screen after successful sign in
    onSignInSuccess();
  };

  const handleSendResetLink = () => {
    // Send verification code to email
    console.log('Sending reset code to:', resetEmail);
    setResetStep('verification');
  };

  const handleVerifyCode = () => {
    // Verify the code
    const code = verificationCode.join('');
    console.log('Verifying code:', code);
    setResetStep('newPassword');
  };

  const handleResetPassword = () => {
    // Reset password
    console.log('New password:', newPassword);
    // Close modal and reset states
    setShowForgotPasswordModal(false);
    setResetStep('email');
    setResetEmail('');
    setVerificationCode(['', '', '', '', '', '']);
    setNewPassword('');
    setConfirmPassword('');
  };

  const handleCodeChange = (index: number, value: string) => {
    if (value.length <= 1 && /^\d*$/.test(value)) {
      const newCode = [...verificationCode];
      newCode[index] = value;
      setVerificationCode(newCode);

      // Auto-focus next input
      if (value && index < 5) {
        codeInputRefs.current[index + 1]?.focus();
      }
    }
  };

  const handleCodeKeyPress = (index: number, key: string) => {
    if (key === 'Backspace' && !verificationCode[index] && index > 0) {
      codeInputRefs.current[index - 1]?.focus();
    }
  };

  const handleFacebookSignIn = () => {
    // Handle Facebook sign in
    console.log('Facebook sign in');
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ImageBackground
        source={require('../../assets/images/splash.png')}
        style={styles.backgroundImage}
        resizeMode="cover"
        blurRadius={3}>
        
        {/* Dark overlay for better text readability */}
        <View style={styles.darkOverlay} />
      </ImageBackground>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
          
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity style={styles.backButton} onPress={onBack}>
              <Text style={styles.backIcon}>←</Text>
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Welcome Back</Text>
            <Text style={styles.headerSubtitle}>Sign into your account</Text>
          </View>

          {/* Sign In Form */}
          <View style={styles.formContainer}>
            
            {/* Username Input */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Username</Text>
              <TextInput
                style={styles.textInput}
                value={username}
                onChangeText={setUsername}
                placeholder="Enter your username"
                placeholderTextColor="#999"
                autoCapitalize="none"
              />
            </View>

            {/* Password Input */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Password</Text>
              <TextInput
                style={styles.textInput}
                value={password}
                onChangeText={setPassword}
                placeholder="Enter your password"
                placeholderTextColor="#999"
                secureTextEntry
              />
            </View>

            {/* Sign In Button */}
            <TouchableOpacity style={styles.signInButton} onPress={handleSignIn}>
              <Text style={styles.signInButtonText}>SIGN IN</Text>
            </TouchableOpacity>

            {/* Facebook Sign In */}
            {/* <TouchableOpacity style={styles.facebookButton} onPress={handleFacebookSignIn}>
              <Text style={styles.facebookIcon}>f</Text>
              <Text style={styles.facebookButtonText}>Connect with facebook</Text>
            </TouchableOpacity> */}

            {/* Forgot Password */}
            <TouchableOpacity 
              style={styles.forgotPasswordContainer}
              onPress={() => setShowForgotPasswordModal(true)}>
              <Text style={styles.forgotPasswordText}>Forgot your password? </Text>
              <Text style={styles.clickHereText}>Click here</Text>
            </TouchableOpacity>

            {/* Sign Up Link */}
            <View style={styles.signUpContainer}>
              <Text style={styles.signUpText}>Don't have an account? </Text>
              <TouchableOpacity onPress={onSignUpPress}>
                <Text style={styles.signUpLink}>Sign Up</Text>
              </TouchableOpacity>
            </View>

          </View>
        </Animated.View>
      </ScrollView>

      {/* Forgot Password Modal */}
      <Modal
        visible={showForgotPasswordModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowForgotPasswordModal(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            {/* Modal Header */}
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {resetStep === 'email' && 'Reset Password'}
                {resetStep === 'verification' && 'Verify Code'}
                {resetStep === 'newPassword' && 'New Password'}
              </Text>
              <TouchableOpacity
                style={styles.modalCloseButton}
                onPress={() => {
                  setShowForgotPasswordModal(false);
                  setResetStep('email');
                  setResetEmail('');
                  setVerificationCode(['', '', '', '', '', '']);
                  setNewPassword('');
                  setConfirmPassword('');
                }}>
                <MaterialIcons name="close" size={24} color="#333" />
              </TouchableOpacity>
            </View>

            {/* Modal Content */}
            <View style={styles.modalContent}>
              {/* Step 1: Email Input */}
              {resetStep === 'email' && (
                <>
                  <MaterialIcons name="lock-reset" size={60} color="#FF6B35" style={styles.modalIcon} />
                  <Text style={styles.modalDescription}>
                    Enter your email address and we'll send you a verification code to reset your password.
                  </Text>

                  <View style={styles.modalInputContainer}>
                    <Text style={styles.modalInputLabel}>Email Address</Text>
                    <TextInput
                      style={styles.modalTextInput}
                      value={resetEmail}
                      onChangeText={setResetEmail}
                      placeholder="Enter your email"
                      placeholderTextColor="#999"
                      keyboardType="email-address"
                      autoCapitalize="none"
                    />
                  </View>

                  <TouchableOpacity 
                    style={styles.modalSubmitButton}
                    onPress={handleSendResetLink}>
                    <Text style={styles.modalSubmitButtonText}>Send Reset Link</Text>
                  </TouchableOpacity>

                  <TouchableOpacity 
                    style={styles.modalCancelButton}
                    onPress={() => setShowForgotPasswordModal(false)}>
                    <Text style={styles.modalCancelButtonText}>Cancel</Text>
                  </TouchableOpacity>
                </>
              )}

              {/* Step 2: Verification Code */}
              {resetStep === 'verification' && (
                <>
                  <MaterialIcons name="verified-user" size={60} color="#FF6B35" style={styles.modalIcon} />
                  <Text style={styles.modalDescription}>
                    Enter the 6-digit verification code sent to {resetEmail}
                  </Text>

                  <View style={styles.codeContainer}>
                    {verificationCode.map((digit, index) => (
                      <TextInput
                        key={index}
                        ref={(ref) => {
                          codeInputRefs.current[index] = ref;
                        }}
                        style={styles.codeInput}
                        value={digit}
                        onChangeText={(value) => handleCodeChange(index, value)}
                        onKeyPress={({ nativeEvent: { key } }) => handleCodeKeyPress(index, key)}
                        keyboardType="number-pad"
                        maxLength={1}
                        selectTextOnFocus
                      />
                    ))}
                  </View>

                  <TouchableOpacity 
                    style={styles.modalSubmitButton}
                    onPress={handleVerifyCode}>
                    <Text style={styles.modalSubmitButtonText}>Verify Code</Text>
                  </TouchableOpacity>

                  <TouchableOpacity 
                    style={styles.modalCancelButton}
                    onPress={() => setResetStep('email')}>
                    <Text style={styles.modalCancelButtonText}>Back</Text>
                  </TouchableOpacity>
                </>
              )}

              {/* Step 3: New Password */}
              {resetStep === 'newPassword' && (
                <>
                  <MaterialIcons name="lock-outline" size={60} color="#FF6B35" style={styles.modalIcon} />
                  <Text style={styles.modalDescription}>
                    Create a new password for your account
                  </Text>

                  <View style={styles.modalInputContainer}>
                    <Text style={styles.modalInputLabel}>New Password</Text>
                    <TextInput
                      style={styles.modalTextInput}
                      value={newPassword}
                      onChangeText={setNewPassword}
                      placeholder="Enter new password"
                      placeholderTextColor="#999"
                      secureTextEntry
                    />
                  </View>

                  <View style={styles.modalInputContainer}>
                    <Text style={styles.modalInputLabel}>Confirm Password</Text>
                    <TextInput
                      style={styles.modalTextInput}
                      value={confirmPassword}
                      onChangeText={setConfirmPassword}
                      placeholder="Confirm new password"
                      placeholderTextColor="#999"
                      secureTextEntry
                    />
                  </View>

                  <TouchableOpacity 
                    style={styles.modalSubmitButton}
                    onPress={handleResetPassword}>
                    <Text style={styles.modalSubmitButtonText}>Reset Password</Text>
                  </TouchableOpacity>

                  <TouchableOpacity 
                    style={styles.modalCancelButton}
                    onPress={() => setResetStep('verification')}>
                    <Text style={styles.modalCancelButtonText}>Back</Text>
                  </TouchableOpacity>
                </>
              )}
            </View>
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
  },
  darkOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    paddingHorizontal: 30,
    paddingVertical: 50,
  },
  header: {
    alignItems: 'center',
    marginBottom: 50,
    marginTop: 50,
  },
  backButton: {
    position: 'absolute',
    left: 0,
    top: 0,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#E0E0E0',
    textAlign: 'center',
  },
  formContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  inputContainer: {
    marginBottom: 25,
  },
  inputLabel: {
    fontSize: 14,
    color: '#FFFFFF',
    marginBottom: 8,
    fontWeight: '500',
  },
  textInput: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 15,
    fontSize: 16,
    color: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  signInButton: {
    backgroundColor: '#FF6B35',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 20,
    shadowColor: '#FF6B35',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  signInButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  facebookButton: {
    backgroundColor: '#1877F2',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 30,
  },
  facebookIcon: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    marginRight: 10,
  },
  facebookButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
  },
  forgotPasswordContainer: {
    alignItems: 'center',
    marginBottom: 20,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  forgotPasswordText: {
    color: '#E0E0E0',
    fontSize: 14,
  },
  clickHereText: {
    color: '#FF6B35',
    fontSize: 14,
    fontWeight: 'bold',
  },
  signUpContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  signUpText: {
    color: '#E0E0E0',
    fontSize: 14,
  },
  signUpLink: {
    color: '#FF6B35',
    fontSize: 14,
    fontWeight: 'bold',
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    width: '100%',
    maxWidth: 400,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 10,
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
    fontSize: 22,
    fontWeight: '700',
    color: '#333',
  },
  modalCloseButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F8F9FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalContent: {
    padding: 20,
  },
  modalIcon: {
    alignSelf: 'center',
    marginBottom: 20,
  },
  modalDescription: {
    fontSize: 15,
    color: '#666',
    textAlign: 'center',
    marginBottom: 25,
    lineHeight: 22,
  },
  modalInputContainer: {
    marginBottom: 20,
  },
  modalInputLabel: {
    fontSize: 14,
    color: '#333',
    marginBottom: 8,
    fontWeight: '600',
  },
  modalTextInput: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 14,
    fontSize: 15,
    color: '#333',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  modalSubmitButton: {
    backgroundColor: '#FF6B35',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#FF6B35',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  modalSubmitButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  modalCancelButton: {
    backgroundColor: '#F8F9FA',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  modalCancelButtonText: {
    color: '#666',
    fontSize: 15,
    fontWeight: '600',
  },
  codeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
    paddingHorizontal: 10,
  },
  codeInput: {
    width: 50,
    height: 60,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    borderRadius: 12,
    textAlign: 'center',
    fontSize: 24,
    fontWeight: '700',
    color: '#333',
    backgroundColor: '#F8F9FA',
  },
});

export default SignInScreen;
