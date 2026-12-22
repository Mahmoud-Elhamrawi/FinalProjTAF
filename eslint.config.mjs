import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([


  { files: ["**/.ts"],
    plugins: {playwright}, // use the playwright plugin
      rules: {
        'semi': ['warn', 'always'], // always require semicolons
        'no-unused-vars': ['warn'], // disallow unused variables
        'no-console': ['warn'], // disallow console statements
        'playwright/no-only-tests': ['error'], // disallow only tests

      }
    
    
    
    },
]);
