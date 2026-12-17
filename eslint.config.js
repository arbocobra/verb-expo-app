// https://docs.expo.dev/guides/using-eslint/
import expoConfig from 'eslint-config-expo/flat.js';
import { defineConfig } from 'eslint/config';
// import { defineConfig } from 'eslint/config';

// const { defineConfig } = require('eslint/config');
// const expoConfig = require("eslint-config-expo/flat");

export default defineConfig([
   expoConfig,
   {
      // plugins: {
      //    'react-hooks': reactHooks,
      // },
      rules: {
         'react-hooks/exhaustive-deps': 'warn',
      },
      settings: {
         'import/resolver': {
            typescript: {
               alwaysTryTypes: true,
               project: './tsconfig.json',
            },
         },
      },
      ignores: ['dist/*'],
   },
]);
