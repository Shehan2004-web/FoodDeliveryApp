import React, { createContext, useContext, useState, ReactNode } from 'react';

// Define color palette for both themes
export const lightColors = {
  // Background colors
  background: '#FFFFFF',
  backgroundSecondary: '#F5F5F5',
  backgroundTertiary: '#FAFAFA',
  
  // Card colors
  cardBackground: '#FFFFFF',
  cardBorder: '#E0E0E0',
  
  // Text colors
  textPrimary: '#212121',
  textSecondary: '#757575',
  textTertiary: '#9E9E9E',
  
  // Primary brand color
  primary: '#FF6B35',
  primaryLight: '#FF8555',
  primaryDark: '#E55525',
  
  // Accent colors
  accent: '#4CAF50',
  accentLight: '#6CC070',
  accentDark: '#3C9F40',
  
  // Status colors
  success: '#4CAF50',
  warning: '#FFC107',
  error: '#F44336',
  info: '#2196F3',
  
  // UI element colors
  border: '#E0E0E0',
  divider: '#EEEEEE',
  shadow: 'rgba(0, 0, 0, 0.1)',
  overlay: 'rgba(0, 0, 0, 0.5)',
  
  // Input colors
  inputBackground: '#F5F5F5',
  inputBorder: '#E0E0E0',
  inputPlaceholder: '#9E9E9E',
  
  // Icon colors
  iconPrimary: '#333333',
  iconSecondary: '#757575',
  iconInactive: '#9E9E9E',
  
  // Special colors
  white: '#FFFFFF',
  black: '#000000',
  rating: '#FFC107',
  discount: '#FF3B30',
};

export const darkColors = {
  // Background colors
  background: '#121212',
  backgroundSecondary: '#1E1E1E',
  backgroundTertiary: '#2C2C2C',
  
  // Card colors
  cardBackground: '#1E1E1E',
  cardBorder: '#333333',
  
  // Text colors
  textPrimary: '#FFFFFF',
  textSecondary: '#B0B0B0',
  textTertiary: '#808080',
  
  // Primary brand color (slightly adjusted for dark mode)
  primary: '#FF6B35',
  primaryLight: '#FF8555',
  primaryDark: '#E55525',
  
  // Accent colors
  accent: '#5FBF63',
  accentLight: '#7FCF83',
  accentDark: '#4FAF53',
  
  // Status colors
  success: '#5FBF63',
  warning: '#FFD54F',
  error: '#EF5350',
  info: '#42A5F5',
  
  // UI element colors
  border: '#333333',
  divider: '#2C2C2C',
  shadow: 'rgba(0, 0, 0, 0.3)',
  overlay: 'rgba(0, 0, 0, 0.7)',
  
  // Input colors
  inputBackground: '#2C2C2C',
  inputBorder: '#404040',
  inputPlaceholder: '#808080',
  
  // Icon colors
  iconPrimary: '#FFFFFF',
  iconSecondary: '#B0B0B0',
  iconInactive: '#808080',
  
  // Special colors
  white: '#FFFFFF',
  black: '#000000',
  rating: '#FFD54F',
  discount: '#FF5252',
};

export type ThemeColors = typeof lightColors;

interface ThemeContextType {
  isDarkMode: boolean;
  toggleTheme: () => void;
  colors: ThemeColors;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleTheme = () => {
    setIsDarkMode(prev => !prev);
  };

  const colors = isDarkMode ? darkColors : lightColors;

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleTheme, colors }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
