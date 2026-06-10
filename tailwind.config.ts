const config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream:         "#fff7ec",
        cream2:        "#fdf2e1",
        card:          "#fffaf2",
        ink:           "#4a1a08",
        ink2:          "#5a2e1c",
        muted:         "#8b5e3c",
        muted2:        "#a87d59",
        line:          "#ecd9bf",
        "line-strong": "#e0c39a",
        "gold-lt":     "#ffc881",
        gold:          "#c89247",
        amber:         "#b4690e",
        "amber-br":    "#e59a2e",
        hero1:         "#3a1306",
        hero2:         "#5a2e1c",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body:    ["var(--font-body)",    "serif"],
      },
      boxShadow: {
        sm: "0 4px 16px rgba(90,46,28,0.06)",
        md: "0 18px 40px rgba(90,46,28,0.14)",
        lg: "0 30px 70px rgba(58,19,6,0.28)",
      },
      borderRadius: {
        card:  "8px",
        panel: "12px",
        hero:  "14px",
        btn:   "3px",
        input: "6px",
        pill:  "20px",
      },
      animation: {
        "infinite-scroll": "infinite-scroll 22s linear infinite",
      },
      keyframes: {
        "infinite-scroll": {
          from: { transform: "translateX(0)" },
          to:   { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
