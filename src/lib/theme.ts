import { useColorScheme } from 'react-native';

const light = {
  background: '#F5F7F4',
  card: '#FFFFFF',
  border: '#DDE4DC',
  text: '#13231A',
  muted: '#56665C',
  accent: '#1B7A43',
  accentSoft: '#E1F1E6',
  onAccent: '#FFFFFF',
  danger: '#B3261E',
};

const dark: typeof light = {
  background: '#0B1510',
  card: '#14221A',
  border: '#26382D',
  text: '#EDF4EF',
  muted: '#A0B2A6',
  accent: '#4FCB80',
  accentSoft: '#1A3525',
  onAccent: '#07130C',
  danger: '#FF8A80',
};

export function useTheme() {
  return useColorScheme() === 'dark' ? dark : light;
}
