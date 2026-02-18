const { getDefaultConfig } = require('expo/metro-config');

// Fix Windows ESM URL scheme issue
const path = require('path');
const config = getDefaultConfig(path.resolve(__dirname));

module.exports = config;
