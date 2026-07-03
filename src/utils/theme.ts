export const COLORS = {
  // Primary - Deep Ocean
  primary: '#0A3D62',
  primaryLight: '#1A5276',
  primaryDark: '#05203B',
  
  // Secondary - Aqua
  secondary: '#00B4D8',
  secondaryLight: '#48CAE4',
  
  // Background
  background: '#F0F8FF',
  backgroundDark: '#E3F0FA',
  cardBackground: '#FFFFFF',
  
  // Text
  textPrimary: '#05203B',
  textSecondary: '#1A5276',
  textLight: '#6B8BA8',
  
  // Status
  success: '#00C853',
  warning: '#F59E0B',
  error: '#EF4444',
  info: '#00B4D8',
  
  // Misc
  white: '#FFFFFF',
  black: '#05203B',
  border: '#D5E8F0',
  shadow: 'rgba(10, 61, 98, 0.12)',
};

export const FONTS = {
  title: { fontSize: 32, fontWeight: '700' as const, color: '#05203B' },
  subtitle: { fontSize: 16, color: '#1A5276' },
  heading: { fontSize: 20, fontWeight: '600' as const, color: '#05203B' },
  body: { fontSize: 14, color: '#1A5276' },
  small: { fontSize: 12, color: '#6B8BA8' },
};

export const SHADOWS = {
  small: { shadowColor: 'rgba(10,61,98,0.08)', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 1, shadowRadius: 8, elevation: 2 },
  medium: { shadowColor: 'rgba(10,61,98,0.12)', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 1, shadowRadius: 12, elevation: 4 },
  large: { shadowColor: 'rgba(10,61,98,0.16)', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 1, shadowRadius: 20, elevation: 8 },
};