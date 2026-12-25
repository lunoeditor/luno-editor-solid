import solid from '@solidjs/vite-plugin';
import { defineConfig } from 'vite';

// `vite` serves the demo; `--mode lib` builds the package; vitest runs from this folder.
export default defineConfig(({ mode }) => ({
  plugins: [solid()],
  root: mode === 'lib' || mode === 'test' ? '.' : 'demo',
  build:
    mode === 'lib'
      ? {
          lib: { entry: 'src/index.tsx', formats: ['es'] as const, fileName: 'index' },
          rolldownOptions: { external: [/^solid-js/, /^@solidjs\//, 'luno-editor'] },
        }
      : { outDir: '../dist-demo', emptyOutDir: true },
  // The sibling packages are linked from the parent folder.
  server: { port: 5173, fs: { allow: ['..'] } },
  test: { environment: 'jsdom' },
}));
