module.exports = {
  transformer: {
    getTransformOptions: async () => ({
      transform: {
        experimentalImportSupport: false,
        inlineRequires: true,
      },
    }),
  },
  resolver: {
    assetExts: [
      'bmp', 'gif', 'jpg', 'jpeg', 'png', 'psd', 'webp', 
      'm4v', 'mov', 'mp4', 'mpeg', 'mpg', 'webm', 
      'aac', 'aiff', 'caf', 'm4a', 'mp3', 'wav', 
      'html', 'pdf', 'json'
    ],
    sourceExts: ['js', 'jsx', 'ts', 'tsx', 'json'],
  },
};