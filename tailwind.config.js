/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primaryTreeViewCol: "#EFF4F6",
        selectedTreeItemCol: "#678793",
      },
    },
  },
  plugins: [],
};
