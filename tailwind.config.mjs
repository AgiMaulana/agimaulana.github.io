/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Familjen Grotesk', 'system-ui', 'sans-serif'],
        display: ['Archivo Black', 'system-ui', 'sans-serif'],
        hand: ['Architects Daughter', 'cursive'],
      },
      maxWidth: {
        sheet: '1180px',
        prose: '68ch',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};
