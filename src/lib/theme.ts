import { useColorScheme } from 'react-native';

const light = {
  background: '#F5F7F4',
  card: '#FFFFFF',
  border: '#DFE6DE',
  pressed: '#EDF3EC',
  text: '#13231A',
  muted: '#56665C',
  accent: '#1B7A43',
  accentSoft: '#E1F1E6',
  onAccent: '#FFFFFF',
  danger: '#B3261E',
  hero: '#0F2A1D',
  heroAccent: '#6EE7A0',
};

const dark: typeof light = {
  background: '#0B1510',
  card: '#14221A',
  border: '#2B3E32',
  pressed: '#1D2F24',
  text: '#EDF4EF',
  muted: '#A0B2A6',
  accent: '#4FCB80',
  accentSoft: '#1A3525',
  onAccent: '#07130C',
  danger: '#FF8A80',
  hero: '#16402A',
  heroAccent: '#6EE7A0',
};

export function useTheme() {
  return useColorScheme() === 'dark' ? dark : light;
}
