module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      ['babel-preset-expo', { jsxImportSource: 'nativewind' }],
      'nativewind/babel',
    ],
    // Reanimated 4 の worklet 変換（react-native-worklets/plugin）は babel-preset-expo が
    // 自動で追加する。ここに書いても変換結果は同じなので書かない
  };
};
