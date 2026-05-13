export const COLORS = {

  primary: '#C2185B',
  primaryDark: '#880E4F',
  primaryLight: '#FCE4EC',
  accent: '#F48FB1',

  food: '#E91E63',
  foodDark: '#AD1457',

  white: '#FFFFFF',
  background: '#F5F5F5',
  card: '#FFFFFF',
  border: '#F0F0F0',
  textPrimary: '#212121',
  textSecondary: '#757575',
  textMuted: '#BDBDBD',

  success: '#4CAF50',
  warning: '#FF9800',
  danger: '#F44336',
  info: '#2196F3',
};

export const FONTS = {
  regular: { fontFamily: 'System', fontWeight: '400' },
  medium: { fontFamily: 'System', fontWeight: '500' },
  bold: { fontFamily: 'System', fontWeight: '700' },
  heavy: { fontFamily: 'System', fontWeight: '800' },
};

export const SPACING = {
  xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32,
};

export const RADIUS = {
  sm: 8, md: 12, lg: 16, xl: 24, full: 999,
};

export const SOS_TYPES = [
  {
    id: 'domestic',
    label: 'Violência Doméstica',
    subtitle: 'Em casa ou residência',
    icon: '🏠',
    color: '#D32F2F',
    destination: 'Delegacia da Mulher',
  },
  {
    id: 'street',
    label: 'Assédio na Rua',
    subtitle: 'Em espaço público',
    icon: '🚶‍♀️',
    color: '#E65100',
    destination: 'PM da Região',
  },
  {
    id: 'transport',
    label: 'Assédio no Transporte',
    subtitle: 'Ônibus, metrô, trem',
    icon: '🚌',
    color: '#1565C0',
    destination: 'PM + Transporte Público',
  },
  {
    id: 'imminent',
    label: 'Risco Iminente',
    subtitle: 'Perigo imediato — aciona tudo',
    icon: '🚨',
    color: '#880E4F',
    destination: 'Todos os contatos',
  },
];
