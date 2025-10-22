export default {
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#7fb800",
        },
      },
      boxShadow: {
        soft: "0px 2px 4px rgba(0, 0, 0, 0.25)",
      },
    },
  },
    plugins: [
        require('tailwind-scrollbar-hide')
    ]
};
