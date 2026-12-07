/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#171717",
        cloud: "#f7f7f5",
        lime: "#d9ff43",
      },
    },
  },
  plugins: [],
};
