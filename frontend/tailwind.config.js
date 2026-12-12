/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Palette TowelGuard — noir charbon & beige, touche dorée
        forest: {
          50: '#f5f4f2',
          100: '#e7e4de',
          200: '#cac5ba',
          300: '#a39c8c',
          400: '#726a5a',
          500: '#443d33',
          600: '#2b2620', // primaire — charbon
          700: '#1e1a15',
          800: '#141210',
          900: '#0c0a08',
        },
        sand: {
          50: '#fdfbf7',
          100: '#faf5ea', // fond principal beige
          200: '#f2e8d4',
          300: '#e8dab8',
          400: '#dcc797',
          500: '#c9ab6e',
        },
        gold: {
          400: '#c8a45f',
          500: '#b8935a', // accent doré
          600: '#9c7844',
        },
        ink: '#211d18',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['"Jost"', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(30, 26, 21, 0.3)',
      },
    },
  },
  plugins: [],
}
