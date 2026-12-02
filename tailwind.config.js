/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bharti: {
          50: '#f0f7ff',
          100: '#e0effe',
          200: '#bae0fd',
          300: '#7cc7fb',
          400: '#36a9f7',
          500: '#0c8ce9',
          600: '#016ec7',
          700: '#0258a2',
          800: '#064b85',
          900: '#0b3d6f',
          950: '#07274a',
        },
        navy: {
          800: '#0d2137',
          900: '#0a1728',
          950: '#060f1b',
        },
        tealAccent: {
          500: '#00a896',
          600: '#0284c7',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
        heading: ['"Plus Jakarta Sans"', 'sans-serif'],
        serif: ['"Plus Jakarta Sans"', 'sans-serif'], // Redirect any serif calls to Plus Jakarta Sans
      },
    },
  },
  plugins: [],
};
