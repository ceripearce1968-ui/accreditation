/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#0F2235',
        'navy-2': '#16314a',
        teal: '#01696F',
        'teal-soft': '#0a8089',
        amber: '#D97706',
        danger: '#DC2626',
        success: '#16A34A',
        muted: '#64748B',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
