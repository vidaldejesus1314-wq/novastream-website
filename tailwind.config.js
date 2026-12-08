/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        nova: {
          bg: '#0A0A0A',
          card: '#121214',
          cyan: '#00D4FF',
          blue: '#0088FF',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { opacity: '0.55', transform: 'scale(1)' },
          '50%': { opacity: '0.95', transform: 'scale(1.06)' },
        },
        'float-3d': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-6px) rotate(1.5deg)' },
        },
        'check-pop': {
          '0%': { transform: 'scale(0.4)', opacity: '0' },
          '65%': { transform: 'scale(1.14)', opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        'card-in': {
          '0%': { opacity: '0', transform: 'translateY(14px) scale(0.97)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        'drawer-in': {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        'modal-pop': {
          '0%': { opacity: '0', transform: 'translateY(18px) scale(0.95)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'badge-pop': {
          '0%': { transform: 'scale(1)' },
          '40%': { transform: 'scale(1.35)' },
          '100%': { transform: 'scale(1)' },
        },
        'slide-progress': {
          '0%': { width: '0%' },
          '100%': { width: '100%' },
        },
        'shimmer': {
          '0%': { transform: 'translateX(-150%) skewX(-20deg)' },
          '100%': { transform: 'translateX(250%) skewX(-20deg)' },
        },
      },
      animation: {
        'pulse-glow': 'pulse-glow 4s ease-in-out infinite',
        'float-3d': 'float-3d 4.5s ease-in-out infinite',
        'check-pop': 'check-pop 0.5s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'card-in': 'card-in 0.42s cubic-bezier(0.22, 1, 0.36, 1) both',
        'drawer-in': 'drawer-in 0.36s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'modal-pop': 'modal-pop 0.34s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'fade-in': 'fade-in 0.24s ease-out forwards',
        'badge-pop': 'badge-pop 0.38s cubic-bezier(0.22, 1, 0.36, 1)',
        'slide-progress': 'slide-progress 4.8s linear forwards',
        'shimmer': 'shimmer 3.2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
