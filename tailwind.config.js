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
          card: '#121212',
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
          '65%': { transform: 'scale(1.18)', opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        'card-in': {
          '0%': { opacity: '0', transform: 'translateY(12px) scale(0.98)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        'tab-glide': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'drawer-in': {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        'drawer-out': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(100%)' },
        },
        'modal-pop': {
          '0%': { opacity: '0', transform: 'translateY(20px) scale(0.96)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        'modal-out': {
          '0%': { opacity: '1', transform: 'translateY(0) scale(1)' },
          '100%': { opacity: '0', transform: 'translateY(16px) scale(0.96)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'fade-out': {
          '0%': { opacity: '1' },
          '100%': { opacity: '0' },
        },
        'cart-bounce': {
          '0%': { transform: 'scale(1) rotate(0deg)' },
          '25%': { transform: 'scale(1.22) rotate(-8deg)' },
          '50%': { transform: 'scale(0.94) rotate(5deg)' },
          '75%': { transform: 'scale(1.1) rotate(-2deg)' },
          '100%': { transform: 'scale(1) rotate(0deg)' },
        },
        'badge-pop': {
          '0%': { transform: 'scale(1)' },
          '35%': { transform: 'scale(1.42)' },
          '70%': { transform: 'scale(0.92)' },
          '100%': { transform: 'scale(1)' },
        },
        'toast-in': {
          '0%': { opacity: '0', transform: 'translate(-50%, 22px) scale(0.94)' },
          '100%': { opacity: '1', transform: 'translate(-50%, 0) scale(1)' },
        },
        'toast-out': {
          '0%': { opacity: '1', transform: 'translate(-50%, 0) scale(1)' },
          '100%': { opacity: '0', transform: 'translate(-50%, 16px) scale(0.95)' },
        },
        'slide-progress': {
          '0%': { width: '0%' },
          '100%': { width: '100%' },
        },
        'shimmer': {
          '0%': { transform: 'translateX(-160%) skewX(-20deg)' },
          '100%': { transform: 'translateX(260%) skewX(-20deg)' },
        },
      },
      animation: {
        'pulse-glow': 'pulse-glow 4s ease-in-out infinite',
        'float-3d': 'float-3d 4.5s ease-in-out infinite',
        'check-pop': 'check-pop 0.42s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'card-in': 'card-in 0.38s cubic-bezier(0.22, 1, 0.36, 1) both',
        'tab-glide': 'tab-glide 0.34s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'drawer-in': 'drawer-in 0.34s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'drawer-out': 'drawer-out 0.24s cubic-bezier(0.4, 0, 1, 1) forwards',
        'modal-pop': 'modal-pop 0.32s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'modal-out': 'modal-out 0.2s ease-in forwards',
        'fade-in': 'fade-in 0.22s ease-out forwards',
        'fade-out': 'fade-out 0.2s ease-in forwards',
        'cart-bounce': 'cart-bounce 0.52s cubic-bezier(0.22, 1, 0.36, 1)',
        'badge-pop': 'badge-pop 0.48s cubic-bezier(0.22, 1, 0.36, 1)',
        'toast-in': 'toast-in 0.34s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'toast-out': 'toast-out 0.22s ease-in forwards',
        'slide-progress': 'slide-progress 4.8s linear forwards',
        'shimmer': 'shimmer 3.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
