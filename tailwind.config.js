/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'Monaco', 'monospace'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        // 赛博朋克配色
        cyber: {
          dark: '#0a0a0f',
          darker: '#050508',
          cyan: '#00fff7',
          magenta: '#ff00ff',
          green: '#00ff41',
          yellow: '#ffff00',
          gray: '#e0e0e0',
          'gray-dark': '#1a1a2e',
          'gray-darker': '#16161a',
        },
        primary: {
          50: '#e6ffff',
          100: '#b3ffff',
          200: '#80ffff',
          300: '#4dffff',
          400: '#1affff',
          500: '#00fff7',
          600: '#00ccc5',
          700: '#009993',
          800: '#006661',
          900: '#00332f',
        },
      },
      animation: {
        'glitch': 'glitch 1s linear infinite',
        'glitch-1': 'glitch-1 2s linear infinite',
        'glitch-2': 'glitch-2 2s linear infinite',
        'scan': 'scan 8s linear infinite',
        'flicker': 'flicker 0.15s infinite',
        'typing': 'typing 3.5s steps(40, end), blink-caret 0.75s step-end infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        glitch: {
          '0%, 100%': { transform: 'translate(0)' },
          '20%': { transform: 'translate(-2px, 2px)' },
          '40%': { transform: 'translate(-2px, -2px)' },
          '60%': { transform: 'translate(2px, 2px)' },
          '80%': { transform: 'translate(2px, -2px)' },
        },
        'glitch-1': {
          '0%, 100%': { clipPath: 'inset(40% 0 61% 0)' },
          '20%': { clipPath: 'inset(92% 0 1% 0)' },
          '40%': { clipPath: 'inset(43% 0 1% 0)' },
          '60%': { clipPath: 'inset(25% 0 58% 0)' },
          '80%': { clipPath: 'inset(54% 0 7% 0)' },
        },
        'glitch-2': {
          '0%, 100%': { clipPath: 'inset(25% 0 58% 0)' },
          '20%': { clipPath: 'inset(54% 0 7% 0)' },
          '40%': { clipPath: 'inset(40% 0 61% 0)' },
          '60%': { clipPath: 'inset(92% 0 1% 0)' },
          '80%': { clipPath: 'inset(43% 0 1% 0)' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        flicker: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
        typing: {
          'from': { width: '0' },
          'to': { width: '100%' },
        },
        'blink-caret': {
          'from, to': { borderColor: 'transparent' },
          '50%': { borderColor: '#00fff7' },
        },
        'pulse-glow': {
          '0%, 100%': { 
            boxShadow: '0 0 5px #00fff7, 0 0 10px #00fff7, 0 0 20px #00fff7',
            opacity: '1',
          },
          '50%': { 
            boxShadow: '0 0 10px #00fff7, 0 0 20px #00fff7, 0 0 40px #00fff7',
            opacity: '0.8',
          },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
      boxShadow: {
        'neon-cyan': '0 0 5px #00fff7, 0 0 10px #00fff7, 0 0 20px #00fff7, 0 0 40px #00fff7',
        'neon-magenta': '0 0 5px #ff00ff, 0 0 10px #ff00ff, 0 0 20px #ff00ff, 0 0 40px #ff00ff',
        'neon-green': '0 0 5px #00ff41, 0 0 10px #00ff41, 0 0 20px #00ff41',
        'card': '0 0 0 1px rgba(0, 255, 247, 0.1), 0 4px 20px rgba(0, 0, 0, 0.5)',
        'card-hover': '0 0 0 1px rgba(0, 255, 247, 0.3), 0 0 20px rgba(0, 255, 247, 0.2), 0 8px 40px rgba(0, 0, 0, 0.6)',
      },
      typography: (theme) => ({
        DEFAULT: {
          css: {
            color: theme('colors.cyber.gray'),
            a: {
              color: theme('colors.cyber.cyan'),
              '&:hover': {
                color: theme('colors.cyber.magenta'),
              },
            },
          },
        },
      }),
    },
  },
  plugins: [],
}
