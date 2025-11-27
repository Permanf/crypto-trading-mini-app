module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          bg: '#0F0F0F',
          card: '#1A1A1A',
          lighter: '#252525',
        },
        green: {
          primary: '#00D68F',
          dark: '#00A86B',
        },
        red: {
          primary: '#FF6B6B',
          dark: '#CC5555',
        },
        orange: {
          primary: '#FF9500',
        }
      },
    },
  },
  plugins: [],
}

