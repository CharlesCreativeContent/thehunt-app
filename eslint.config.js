const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  { ignores: ['dist/*', 'supabase/functions/*'] },
  // TypeScript already checks this, and the rule misses compiled enums in expo-notifications.
  { files: ['**/*.ts', '**/*.tsx'], rules: { 'import/namespace': 'off' } },
]);
