module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    // Reanimated 4 uses react-native-worklets; this plugin MUST be listed last.
    'react-native-worklets/plugin',
  ],
};
