import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';

/**
 * Thème PrimeNG aligné sur le design system "School Management Solution"
 * (voir src/styles/tokens.css). Bouton principal = couleur "action" (foncée),
 * focus et champ actif = "accent" (sarcelle), cartes sans ombre.
 */
export const SmsPreset = definePreset(Aura, {
  semantic: {
    primary: {
      50: '#eef7f6',
      100: '#d5ebe9',
      200: '#acd7d4',
      300: '#7cc4bd',
      400: '#4fa3a0',
      500: '#2c7a7b',
      600: '#23696a',
      700: '#1d4f52',
      800: '#183e41',
      900: '#12262a',
      950: '#0b181a',
    },
    focusRing: { width: '2px', style: 'solid', color: 'var(--sms-accent)', offset: '2px' },
    formField: { borderRadius: '14px' },
    colorScheme: {
      light: {
        surface: {
          0: '#ffffff',
          50: '#f4f5f4',
          100: '#eef1f0',
          200: '#e1e5e3',
          300: '#c9cfcc',
          400: '#a9b2af',
          500: '#8a9491',
          600: '#56635f',
          700: '#3b4744',
          800: '#263438',
          900: '#15201f',
          950: '#0e1719',
        },
        primary: {
          color: '#12262a',
          contrastColor: '#ffffff',
          hoverColor: '#1d4f52',
          activeColor: '#1d4f52',
        },
        text: { color: '#15201f', mutedColor: '#56635f' },
        formField: { borderColor: '#e1e5e3', focusBorderColor: '#2c7a7b' },
        content: { background: '#ffffff', borderColor: '#e1e5e3', color: '#15201f' },
      },
      dark: {
        surface: {
          0: '#ffffff',
          50: '#e6ecea',
          100: '#c9d3d0',
          200: '#93a39f',
          300: '#7a8a86',
          400: '#5d6d69',
          500: '#3b4c4f',
          600: '#263438',
          700: '#22323a',
          800: '#1f2f33',
          900: '#172427',
          950: '#0e1719',
        },
        primary: {
          color: '#e6ecea',
          contrastColor: '#12262a',
          hoverColor: '#ffffff',
          activeColor: '#ffffff',
        },
        text: { color: '#e6ecea', mutedColor: '#93a39f' },
        formField: { borderColor: '#263438', focusBorderColor: '#7cc4bd' },
        content: { background: '#172427', borderColor: '#263438', color: '#e6ecea' },
      },
    },
  },
  components: {
    // Bouton principal en pilule (radius-pill)
    button: { root: { borderRadius: '999px' } },
  },
});
