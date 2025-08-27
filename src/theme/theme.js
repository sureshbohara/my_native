export const COLORS = {
  primary: '#059669',
  secondary: '#047857',
  background: '#f9fafb',
  text: '#1f2937',
  muted: '#6b7280',
  error: '#e53935',
  white: '#fff',
  shadow: '#000',
};

export const SIZES = {
  padding: 10,
  margin: 10,
  borderRadius: 12,
  icon: 24,
  shadowRadius: 6,
  fontLarge: 24,
  fontMedium: 15,
  fontSmall: 14,
};

export const SHADOWS = {
  small: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  medium: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
};