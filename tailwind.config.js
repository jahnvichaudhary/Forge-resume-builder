/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        ink: '#11131a',
        paper: '#f7f4ec',
        accent: '#ff5a36',
        moss: '#1f3d2b',
      },
      boxShadow: {
        hard: '6px 6px 0 0 #11131a',
        softhard: '3px 3px 0 0 #11131a',
      },
    },
  },
  plugins: [],
};
