export default [
  {
    ignores: [
      ".generated/**",
      "dist/**",
      "playwright-report/**",
      "test-results/**",
    ],
  },
  {
    rules: {
      "no-debugger": "error",
      "no-unused-vars": "error",
      "no-unreachable": "error",
    },
  },
];
