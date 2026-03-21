export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        background: '#0a0a0d',
        accent: '#f5c842',
        muted: '#b8b8c1',
        card: '#131318',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body: ['"Manrope"', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 24px 70px rgba(0,0,0,0.55)',
        card: '0 16px 42px rgba(0,0,0,0.4)',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-10px) rotate(3deg)' },
        },
        pulseSoft: {
          '0%,100%': { opacity: 0.35 },
          '50%': { opacity: 0.65 },
        },
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        floatDelay: 'float 8s ease-in-out infinite 1.6s',
        pulseSoft: 'pulseSoft 7s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
