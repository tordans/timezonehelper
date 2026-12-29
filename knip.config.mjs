/** @type {import('knip').KnipConfig} */
const strict = process.env.KNIP_STRICT === '1'

export default {
  entry: ['src/main.tsx', 'src/router.tsx', 'tests/**/*.ts', 'vite.config.ts'],
  ignore: [
    '.cursor/**',
    '.tailwind-plus/**',
    '.tailwind-plus-catalyst-ui-library_copy_what_you_need/**',
    'src/components/catalyst/**',
  ],
  ignoreBinaries: ['code', 'gh', 'rg'],
  ignoreDependencies: [
    // Tests import `vitest` from Bun itself, so it is not in `package.json`
    'vitest',
    // `bun lint` loads it, see `plugins` in `bunfig.toml`
    'eslint-plugin-compat',
  ],
  rules: {
    files: 'error',
    dependencies: 'error',
    devDependencies: 'error',
    unlisted: 'error',
    binaries: 'error',
    exports: strict ? 'error' : 'warn',
    types: strict ? 'error' : 'warn',
    enumMembers: strict ? 'error' : 'warn',
    duplicates: 'warn',
  },
}
