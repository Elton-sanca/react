/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"], // <- aqui diz onde procurar classes Tailwind
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Century Gothic"', 'CenturyGothic', 'AppleGothic', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
