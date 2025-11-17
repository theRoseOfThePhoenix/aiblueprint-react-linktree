/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx,html}"],
  theme: {
    extend: {
      colors: {
        brand: {
          light: "#ffd1e2",
          accent: "#ff5938",
          blue: "#134d80",
          dark: "#082026",
          cyan: "#97dde8",
          green: "#004a4a",
        },
      },
      fontFamily: {
        sans: ["Poppins", "ui-sans-serif", "system-ui", "sans-serif"],
        body: ["Open Sans", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      borderRadius: {
        xl: "20px",
        lg: "14px",
      },
      boxShadow: {
        "brand-glow": "0 12px 40px rgba(8,32,38,0.3)",
        "brand-soft": "0 4px 20px rgba(8,32,38,0.2)",
      },
      blur: {
        15: "15px",
        20: "20px",
      },
    },
  },
  plugins: [],
};
