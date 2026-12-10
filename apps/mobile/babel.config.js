module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      ['babel-preset-expo', { jsxImportSource: 'nativewind' }],
      'nativewind/babel',
    ],
    // Reanimated 4 の worklet 変換は react-native-worklets のプラグインで行う（最後に置く）
    plugins: ['react-native-worklets/plugin'],
  };
};
