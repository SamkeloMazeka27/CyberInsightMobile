const {getDefaultConfig, mergeConfig} = require('@react-native/metro-config');

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('metro-config').MetroConfig}
 */
const config = {
  watchFolders: [],
  resolver: {
    sourceExts: ['jsx', 'js', 'ts', 'tsx', 'json'],
  },
  // Use 'watcher' instead of 'watch'
  watcher: {
    // Additional ignore patterns for the watcher
    additionalIgnorePatterns: [
      '**/node_modules/**/android/**',
      '**/node_modules/**/ios/**',
      '**/build/**',
      '**/generated/**',
    ],
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);