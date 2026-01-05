/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './*.html',
    './dist/*.js',
    './ts/**/*.ts',
  ],
  theme: {
    extend: { colors: {
    appBg: 'rgba(67,163,224,1)',
  },},
  },
  plugins: [],
};
