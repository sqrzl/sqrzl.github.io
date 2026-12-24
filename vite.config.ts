import { defineConfig } from 'vite-plus';
import { askrLint } from '@askrjs/lint';
import { askr } from '@askrjs/vite';

export default defineConfig({
  base: '/',
  plugins: [
    askr({
      images: {
        widths: [32, 64, 128],
        quality: { avif: 70, webp: 85 },
      },
    }),
  ],
  lint: {
    ...askrLint,
    categories: { correctness: 'error', pedantic: 'error' },
    options: { typeAware: true },
    overrides: [
      {
        // The parser and test runner supply mutable objects to JavaScript callbacks.
        files: ['scripts/*.mjs', 'tests/*.mjs'],
        rules: {
          'typescript/prefer-readonly-parameter-types': [
            'error',
            {
              ignoreInferredTypes: true,
              allow: [
                {
                  from: 'package',
                  package: 'parse5',
                  name: ['Element', 'Node'],
                },
                {
                  from: 'package',
                  package: '@types/node',
                  name: ['TestContext', 'URL'],
                },
              ],
            },
          ],
        },
      },
      {
        // Each guide contains the full page of prose and code examples.
        files: ['src/features/docs/*-feature.tsx'],
        rules: {
          'max-lines': ['error', 400],
          'max-lines-per-function': ['error', 400],
        },
      },
    ],
  },
  fmt: {
    semi: true,
    singleQuote: true,
    trailingComma: 'es5',
    printWidth: 80,
    tabWidth: 2,
  },
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
    open: true,
  },
  preview: {
    host: '127.0.0.1',
    port: 4173,
    strictPort: true,
    open: true,
  },
  build: {
    outDir: 'dist/client',
    sourcemap: true,
  },
});
