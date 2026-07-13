/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        baker: {
          green: '#004030',
          'green-dark': '#003025',
          'green-light': '#005a45',
          yellow: '#FEE500',
          'yellow-dark': '#e6cf00',
          footer: '#1a3a4a',
        },
      },
      fontFamily: {
        sans: ['"Noto Sans KR"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
