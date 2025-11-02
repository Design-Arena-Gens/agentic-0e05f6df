import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        monarch: {
          dark: '#0a0e1a',
          blue: '#1e3a8a',
          'blue-light': '#2563eb',
          purple: '#6d28d9',
          pink: '#ec4899',
          'pink-light': '#f472b6',
          glow: '#fb7185',
        }
      },
      boxShadow: {
        'monarch': '0 0 20px rgba(236, 72, 153, 0.3)',
        'monarch-lg': '0 0 40px rgba(236, 72, 153, 0.4)',
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(236, 72, 153, 0.3)' },
          '100%': { boxShadow: '0 0 30px rgba(236, 72, 153, 0.6)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
export default config
