/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#0f4c5c',
        'primary-deep': '#092f38',
        'primary-light': '#1a6b80',
        secondary: '#C9B79C',
        'secondary-light': '#ddd0bc',
        'secondary-dark': '#a8926e',
        dark: '#121212',
        cream: '#F5F1EA',
        slate: '#7A8A91',
        'body-text': '#B8C2C7',
        glass: 'rgba(255,255,255,0.06)',
        'glass-border': 'rgba(255,255,255,0.10)',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['"DM Sans"', 'sans-serif'],
        mono: ['"DM Mono"', 'monospace'],
      },
      fontSize: {
        'hero': 'clamp(3rem, 7vw, 5.5rem)',
        'section': 'clamp(2rem, 4vw, 3.5rem)',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease forwards',
        'fade-left': 'fadeLeft 0.6s ease forwards',
        'marquee': 'marquee 20s linear infinite',
        'float': 'float 3s ease-in-out infinite',
        'pulse-dot': 'pulseDot 2s ease-in-out infinite',
        'scroll-line': 'scrollLine 1.5s ease-in-out infinite',
        'gradient': 'gradientShift 6s ease infinite',
        'spin-slow': 'spin 15s linear infinite',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeLeft: {
          from: { opacity: '0', transform: 'translateX(30px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseDot: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(34,197,94,0.4)' },
          '50%': { boxShadow: '0 0 0 8px rgba(34,197,94,0)' },
        },
        scrollLine: {
          '0%': { opacity: '1', transform: 'scaleY(1)' },
          '50%': { opacity: '0.3', transform: 'scaleY(0.5)' },
          '100%': { opacity: '1', transform: 'scaleY(1)' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(ellipse 80% 60% at 70% 40%, rgba(15,76,92,0.4) 0%, transparent 60%), radial-gradient(ellipse 50% 50% at 20% 80%, rgba(201,183,156,0.08) 0%, transparent 50%)',
        'card-gradient': 'linear-gradient(135deg, rgba(15,76,92,0.1), rgba(201,183,156,0.05))',
        'teal-sand': 'linear-gradient(135deg, #0f4c5c 0%, #C9B79C 100%)',
        'teal-deep': 'linear-gradient(135deg, #0f4c5c, #092f38)',
        'section-gradient': 'radial-gradient(ellipse 80% 80% at 50% 50%, rgba(15,76,92,0.12), #121212)',
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'glow-teal': '0 0 30px rgba(15,76,92,0.4)',
        'glow-sand': '0 0 30px rgba(201,183,156,0.2)',
        'card': '0 4px 40px rgba(0,0,0,0.3)',
      },
    },
  },
  plugins: [],
}
