/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Instrument Serif"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        obsidian: '#0A0D12',
        navy: '#0E1525',
        'light-cool': '#EEF1F7',
        'light-warm': '#F4F3EF',
        'accent-blue': '#6C9EFF',
        'accent-blue-soft': '#9BBDFD',
        champagne: '#E8DFC8',
      },
    },
  },
  plugins: [],
};
