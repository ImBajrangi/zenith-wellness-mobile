const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

config.resolver.blacklistRE = /node_modules\/.*\/node_modules\/.*/;
config.watchFolders = [__dirname];

module.exports = config;
