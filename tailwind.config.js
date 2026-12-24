/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#0A0A0A',
        surface: '#121212',
        'surface-elevated': '#18181B',
        border: '#262626',
        'text-primary': '#F5F5F5',
        'text-muted': '#A1A1AA',
        accent: {
          DEFAULT: '#10B981',
          hover: '#34D399',
          muted: 'rgba(16, 185, 129, 0.12)',
          indigo: '#6366F1',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 32px -8px rgba(16, 185, 129, 0.28)',
        'glow-indigo': '0 0 32px -8px rgba(99, 102, 241, 0.25)',
      },
      backgroundImage: {
        'grid-pattern':
          'linear-gradient(to right, rgba(38, 38, 38, 0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(38, 38, 38, 0.35) 1px, transparent 1px)',
      },
      backgroundSize: {
        grid: '48px 48px',
      },
    },
  },
  plugins: [],
};
