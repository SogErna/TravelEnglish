/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        neon: '0 0 30px rgba(34, 211, 238, 0.18)',
        sunset: '0 18px 60px rgba(251, 146, 60, 0.25)',
      },
    },
  },
  plugins: [],
}
