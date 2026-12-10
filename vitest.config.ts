import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['tests/**/*.test.ts', 'projects/*/tests/**/*.test.ts'],
    environment: 'node',
    passWithNoTests: true,
    isolate: false,
    maxWorkers: '50%',
  },
});
