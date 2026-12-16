import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json-summary'],
      include: ['src/lib/**'],
      thresholds: { statements: 97, branches: 93, functions: 100, lines: 98 },
    },
    
    include: ['tests/**/*.test.js'],
    environment: 'node',
  },
});
