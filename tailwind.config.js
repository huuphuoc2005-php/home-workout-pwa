/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Barlow Condensed"', 'sans-serif'],
        brand: ['"Kanit"', 'sans-serif'],
        sans: ['"Be Vietnam Pro"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        mist: '#BAB9C5',
        espresso: '#3D322F',
        slatemist: '#A2A3AF',
        olive: '#727638',
        mahogany: '#4E2A1C',
        periwinkle: '#B6B5C8',
        moss: '#A2A363',
        plum: '#3F284A',
        violet: '#7F50DE',
        purple: '#653C8C',
      },
      boxShadow: {
        editorial: '0 12px 32px rgba(61, 50, 47, 0.14)',
        'violet-glow': '0 10px 28px rgba(127, 80, 222, 0.32)',
      },
    },
  },
  plugins: [],
};
