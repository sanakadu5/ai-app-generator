import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
    './app/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      boxShadow: {
        soft: '0 20px 50px rgba(15, 23, 42, 0.08)',
      },
      backgroundImage: {
        'soft-radial': 'radial-gradient(circle at top, rgba(99, 102, 241, 0.15), transparent 45%)',
      },
    },
  },
  plugins: [],
};

export default config;
