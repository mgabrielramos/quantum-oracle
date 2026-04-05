import type { Config } from 'tailwindcss';

export default {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        night: '#080a16',
        violet: '#5b3b88',
        gold: '#d8b36a'
      },
      boxShadow: {
        mystic: '0 12px 40px rgba(20, 18, 42, 0.45)'
      }
    }
  },
  plugins: []
} satisfies Config;
