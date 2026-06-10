export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        'navy-900': '#061226',
        'navy-800': '#071432',
        'navy-700': '#0b1b34',
        'accent-orange': '#ff6a00',
        'accent-deep': '#ff7a20',
        'panel': '#0b1220',
      },
      boxShadow: {
        'glow-orange': '0 6px 18px rgba(255,106,0,0.12)',
      }
    },
  },
  plugins: [],
}