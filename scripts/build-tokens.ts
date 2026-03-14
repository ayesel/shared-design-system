/**
 * Build script for design tokens using Style Dictionary.
 *
 * Reads W3C DTCG tokens from src/tokens/ and generates:
 * - CSS custom properties (for web)
 * - TypeScript constants (for native)
 * - JSON (for tooling)
 *
 * Usage: npx tsx scripts/build-tokens.ts
 */

import StyleDictionary from 'style-dictionary';

const sd = new StyleDictionary({
  source: ['src/tokens/**/*.json'],
  platforms: {
    css: {
      transformGroup: 'css',
      buildPath: 'dist/tokens/',
      files: [
        {
          destination: 'tokens.css',
          format: 'css/variables',
        },
      ],
    },
    js: {
      transformGroup: 'js',
      buildPath: 'dist/tokens/',
      files: [
        {
          destination: 'tokens.js',
          format: 'javascript/es6',
        },
      ],
    },
    json: {
      transformGroup: 'js',
      buildPath: 'dist/tokens/',
      files: [
        {
          destination: 'tokens.json',
          format: 'json/flat',
        },
      ],
    },
  },
});

sd.buildAllPlatforms();
console.log('Design tokens built successfully.');
