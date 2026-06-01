export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          50: "#eef6fb",
          100: "#d9eaf4",
          500: "#2d5c7a",
          600: "#234f6d",
          700: "#1b425d",
          900: "#0d2538",
          DEFAULT: "#12304a"
        },
        care: {
          50: "#f7fbfc",
          100: "#e8f0f3",
          200: "#d4e2e7",
          600: "#587083"
        },
        emeraldwarm: {
          50: "#eaf8f2",
          100: "#cef0e2",
          500: "#2f9e75",
          600: "#258461",
          700: "#1d6a50",
          DEFAULT: "#2f9e75"
        },
        linen: {
          50: "#fffaf3",
          100: "#fff4e5",
          DEFAULT: "#fff8ef"
        }
      },
      borderRadius: {
        soft: "0.625rem"
      },
      boxShadow: {
        soft: "0 18px 60px rgba(18,48,74,0.14)",
        lift: "0 14px 34px rgba(13,37,56,0.12)",
        inset: "inset 0 1px 0 rgba(255,255,255,0.72)"
      },
      backgroundImage: {
        "trust-gradient": "linear-gradient(135deg, #0d2538 0%, #1b425d 58%, #2f9e75 130%)",
        "calm-radial": "radial-gradient(circle at top left, rgba(47,158,117,0.18), transparent 32%), linear-gradient(180deg, #fffaf3 0%, #f7fbfc 100%)"
      }
    }
  },
  plugins: []
};
