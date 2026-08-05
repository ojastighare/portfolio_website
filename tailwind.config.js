/** @type {import('tailwindcss').Config} */

module.exports = {
    content: [
      "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    ],
  
    theme: {
      extend: {
        colors: {
          yellow: "#FFC83D",
          blue: "#4AB7F8",
          green: "#63E6BE",
          pink: "#FF74B1",
          purple: "#D8B4FE",
        },
  
        boxShadow: {
          brutal: "8px 8px 0px #111",
        },
  
        borderRadius: {
          brutal: "28px",
        },
      },
    },
  
    plugins: [],
  };