module.exports = {
  dependency: {
    platforms: {
      // The library has no native iOS code: src/index.tsx answers iOS calls in
      // JavaScript. Skipping iOS autolinking lets the library work with both
      // Swift Package Manager and CocoaPods. Android autolinks as usual.
      ios: null,
    },
  },
};
