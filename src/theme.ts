import type {Theme} from './types';

const lightTheme: Required<Theme> = {
  primaryColor: '#2563EB',
  secondaryColor: '#FFFFFF',
  accentColor: '#F59E0B',
  backgroundColor: '#F8FAFC',
  textColor: '#111827',
  mutedColor: '#64748B',
  gradientFrom: '#F8FAFC',
  gradientTo: '#E0F2FE',
  surfaceColor: 'rgba(255, 255, 255, 0.78)',
  gridColor: 'rgba(37, 99, 235, 0.18)',
  fontFamily: 'Inter, Arial, sans-serif',
  mode: 'light'
};

const darkTheme: Required<Theme> = {
  primaryColor: '#38BDF8',
  secondaryColor: '#0F172A',
  accentColor: '#FBBF24',
  backgroundColor: '#020617',
  textColor: '#F8FAFC',
  mutedColor: '#94A3B8',
  gradientFrom: '#020617',
  gradientTo: '#0F172A',
  surfaceColor: 'rgba(15, 23, 42, 0.72)',
  gridColor: 'rgba(56, 189, 248, 0.18)',
  fontFamily: 'Inter, Arial, sans-serif',
  mode: 'dark'
};

export const resolveTheme = (theme: Theme): Required<Theme> => {
  const base = theme.mode === 'dark' ? darkTheme : lightTheme;
  return {
    ...base,
    ...theme
  };
};
