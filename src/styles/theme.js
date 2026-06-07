import colors from './colors';
import spacing from './spacing';

export default {
  colors,
  spacing,

  borderRadius: {
    sm: 8,
    md: 14,
    lg: 20,
  },

  text: {
    title: {
      fontSize: 28,
      fontWeight: '800',
      color: colors.text,
    },

    subtitle: {
      fontSize: 16,
      color: colors.muted,
    },

    body: {
      fontSize: 14,
      color: colors.text,
    },
  },
};
