export default {
  plugins: {
    autoprefixer: {},
    "postcss-pxtorem": {
      rootValue: 16,
      propList: ["*", "!border*"],
      mediaQuery: true,
      minPixelValue: 2,
    },
  },
};
