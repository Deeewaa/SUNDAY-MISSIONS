/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#ea580c', // Orange 600 - Vibrant terracotta
          secondary: '#78350f', // Amber 900 - Deep Warm Earth
          bg: '#fff7ed', // Orange 50 - Very warm linen light bg
        },
        stone: {
          850: '#1c1917', // Warm Black / Obsidian
        },
        canvas: '#f2ede9', // Muted paper beige background from reference
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      letterSpacing: {
        'wide-arch': '0.25em',
        'wider-arch': '0.35em',
        'widest-arch': '0.5em',
        'monograph': '0.6em',
      },
      boxShadow: {
        'editorial': '0 25px 50px -12px rgba(28, 25, 23, 0.12)',
        'card': '0 20px 40px -15px rgba(0, 0, 0, 0.08)',
      },
    },
  },
  plugins: [],
}
