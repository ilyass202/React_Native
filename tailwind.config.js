/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#161622",
        secondary: "#111111",
        tertiary: "#222222",
        quaternary: "#333333",
        quinary: "#444444",
      },
      black: {
        100: "#1A1A1A",
        200: "#2E2E2E",}
        ,white: {
          100: "#F5F5F5",
        200: "#E0E0E0",}
        ,
        gray: {
          100: "#B3B3B3",
          200: "#808080",}
    },
    fontFamily: {
      pblack: ['Poopins-Black'],
      pbold: ['Poopins-Bold'],
      pextrabold: ['Poopins-ExtraBold'],
      pextralight: ['Poopins-ExtraLight'],
      plight: ['Poopins-Light'],
      pmedium: ['Poopins-Medium'],
      pregular: ['Poopins-Regular'],
      psemibold: ['Poopins-SemiBold'],
      pthin: ['Poopins-Thin'],
    }, 
  },
  plugins: [],
}

