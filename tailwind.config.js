/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#f1f7f4',
          100: '#dcece4',
          200: '#b9d9c8',
          300: '#8cc0a7',
          400: '#5da182',
          500: '#3d8568',
          600: '#2e6a53',
          700: '#285544',
          800: '#234539',
          900: '#173f35',
        },
        coral: {
          50: '#fff5f1',
          100: '#ffe8df',
          200: '#ffd0bf',
          300: '#ffad91',
          400: '#f78563',
          500: '#ec6542',
          600: '#d94a28',
          700: '#b63a20',
        },
        cream: '#fbfaf6',
        ink: '#17302a',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Manrope', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 18px 50px rgba(23, 63, 53, 0.10)',
      },
      backgroundImage: {
        grain:
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.025'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
}
