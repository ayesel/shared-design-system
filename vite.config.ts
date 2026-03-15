import { defineConfig } from 'vite';
import path from 'path';

export default defineConfig({
  resolve: {
    alias: {
      'react-native': 'react-native-web',
    },
    extensions: ['.web.tsx', '.web.ts', '.web.js', '.tsx', '.ts', '.js'],
  },
  optimizeDeps: {
    include: [
      'react-native-web',
      'inline-style-prefixer/lib/createPrefixer',
      'inline-style-prefixer/lib/plugins/cursor',
      'inline-style-prefixer/lib/plugins/backgroundClip',
      'inline-style-prefixer/lib/plugins/crossFade',
      'inline-style-prefixer/lib/plugins/filter',
      'inline-style-prefixer/lib/plugins/imageSet',
      'inline-style-prefixer/lib/plugins/position',
      'inline-style-prefixer/lib/plugins/logical',
      'inline-style-prefixer/lib/plugins/sizing',
      'inline-style-prefixer/lib/plugins/transition',
    ],
    esbuildOptions: {
      resolveExtensions: ['.web.tsx', '.web.ts', '.web.js', '.tsx', '.ts', '.js'],
    },
  },
});
