/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        bg: '#faf6ff',
        ink: '#2c2540',
        muted: '#7a7290',
        border: '#ece4ff',
        skill: { bg: '#f3edff', text: '#5a3fb3' },
        tech: { bg: '#e6f8f1', text: '#1f7a5a' },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 6px 20px rgba(120, 80, 200, 0.08)',
        cardHover: '0 10px 28px rgba(120, 80, 200, 0.14)',
      },
    },
  },
  plugins: [],
};
