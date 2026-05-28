/** @type {import("eslint").Linter.Config} */
module.exports = {
  extends: ['@laa/eslint-config/nestjs'],
  parserOptions: {
    project: 'tsconfig.json',
    tsconfigRootDir: __dirname,
    sourceType: 'module',
  },
};
