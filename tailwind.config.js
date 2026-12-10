/** @type {import('tailwindcss').Config} */
// Design tokens live as CSS variables in src/index.css (four monochrome themes).
// Tailwind is used only for the occasional layout utility.
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)',
        fg: 'var(--fg)',
        line: 'var(--line)',
      },
    },
  },
  plugins: [],
};
