const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
const defaultConfig = getDefaultConfig(__dirname);

const config = {
  resolver: {
    // Some packages use `.cjs` files
    sourceExts: [...defaultConfig.resolver.sourceExts, 'cjs'],
  },
  transformer: {
    ...defaultConfig.transformer,
    // Remove the babelTransformerPath override entirely
    // babelTransformerPath: require.resolve('react-native-reanimated/plugin'), <-- REMOVE THIS
  },
};

module.exports = mergeConfig(defaultConfig, config);
