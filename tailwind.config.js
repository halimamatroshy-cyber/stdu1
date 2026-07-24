/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        tajawal: ['Tajawal', 'sans-serif'],
      },
      colors: {
        gov: {
          navy: '#0B1F3A',
          blue: '#0F3460',
          accent: '#00B4D8',
          gold: '#C9A24B',
        },
        status: {
          good: '#16A34A',
          weak: '#EAB308',
          down: '#DC2626',
        }
      },
      boxShadow: {
        glow: '0 0 20px rgba(0, 180, 216, 0.35)',
      }
    },
  },
  plugins: [],
}
