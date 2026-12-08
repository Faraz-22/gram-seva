import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        saffron: {
          50:  '#FFF3E0',
          100: '#FFE0B2',
          200: '#FFCC80',
          300: '#FFB74D',
          400: '#FFA726',
          500: '#E65100',
          600: '#D84A00',
          700: '#BF360C',
          800: '#A03000',
          900: '#7F2600',
        },
        leaf: {
          50:  '#E8F5E9',
          100: '#C8E6C9',
          200: '#A5D6A7',
          300: '#81C784',
          400: '#66BB6A',
          500: '#4CAF50',
          600: '#2E7D32',
          700: '#1B5E20',
          800: '#145218',
          900: '#0D3B10',
        },
        navy: {
          50:  '#E3F2FD',
          100: '#BBDEFB',
          200: '#90CAF9',
          300: '#64B5F6',
          400: '#42A5F5',
          500: '#1E88E5',
          600: '#1565C0',
          700: '#0D47A1',
          800: '#0A3A85',
          900: '#072D6A',
        },
        earth: {
          50:  '#FAFAF5',
          100: '#F0EDE8',
          200: '#D6D3CD',
          300: '#B8B4AD',
          400: '#9A958D',
          500: '#78746D',
          600: '#5C5850',
          700: '#3E3B36',
          800: '#2A2825',
          900: '#1A1816',
        },
        danger: {
          50:  '#FFEBEE',
          100: '#FFCDD2',
          500: '#EF5350',
          600: '#C62828',
          700: '#B71C1C',
        },
        amber: {
          50:  '#FFF8E1',
          100: '#FFECB3',
          500: '#FFC107',
          600: '#F9A825',
          700: '#F57F17',
        },
      },
      fontFamily: {
        sans: [
          '"Noto Sans"',
          '"Noto Sans Devanagari"',
          'system-ui',
          '-apple-system',
          'sans-serif',
        ],
        mono: [
          '"Noto Sans Mono"',
          'ui-monospace',
          'monospace',
        ],
      },
      borderRadius: {
        sm:   '8px',
        md:   '12px',
        lg:   '16px',
        xl:   '24px',
      },
      minHeight: {
        touch: '48px',
      },
      minWidth: {
        touch: '48px',
      },
      boxShadow: {
        card:       '0 1px 3px rgba(0,0,0,0.08)',
        'card-hover': '0 4px 12px rgba(0,0,0,0.12)',
        button:     '0 2px 8px rgba(0,0,0,0.15)',
        modal:      '0 8px 32px rgba(0,0,0,0.2)',
      },
      animation: {
        'count-up':    'countUp 1.5s ease-out forwards',
        'pulse-voice': 'pulseVoice 1s ease-in-out infinite',
        'slide-up':    'slideUp 300ms ease-out',
        'fade-in':     'fadeIn 400ms ease-out',
      },
      keyframes: {
        countUp: {
          '0%':   { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseVoice: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%':      { transform: 'scale(1.15)' },
        },
        slideUp: {
          '0%':   { opacity: '0', transform: 'translateY(100%)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;

