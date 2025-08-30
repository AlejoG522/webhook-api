import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/Index.ts'],
  format: ['cjs', 'esm'],
  bundle: true,
  minify: true,
  dts: true,
  keepNames: true,
  noExternal: [/^(?!@serenityjs\/)/],
  external: [/^@serenityjs\//]
});
