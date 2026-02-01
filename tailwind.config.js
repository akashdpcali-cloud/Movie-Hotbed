export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#9333ea',
        'primary-dark': '#7e22ce',
        accent: '#ec4899',
        'dark-bg': '#0f172a',
        'dark-card': '#1e293b',
        'dark-hover': '#334155',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #9333ea 0%, #ec4899 100%)',
      },
    },
  },
  plugins: [],
}
