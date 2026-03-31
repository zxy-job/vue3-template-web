module.exports = {
  collectCoverage: true,
  coverageDirectory: 'coverage',     // 报告输出目录
  coverageReporters: ['lcov', 'text'], // 报告格式
  
  testEnvironment: 'jsdom',
  preset: 'ts-jest',
  transform: {
    '^.+\\.vue$': '@vue/vue3-jest',
    '^.+\\.(ts|tsx)$': 'ts-jest',
    '^.+\\.(js|jsx)$': 'babel-jest',
  },
  transformIgnorePatterns: [
    '/node_modules/(?!element-plus|@babel|@vue)',
  ],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
    '\\.(css|scss|svg|png)$': '<rootDir>/__mocks__/styleMock.js',
  },
  moduleFileExtensions: ['vue', 'js', 'ts', 'json', 'mjs'],
  collectCoverageFrom: [
    'src/**/*.{js,ts,vue}',
    '!src/**/*.d.ts',
    '!src/types/**/*',
    '!src/assets/**/*',
    '!src/**/index.ts',
    
    'src/**/*.{js,jsx,ts,tsx,vue}',  // 覆盖所有源码文件
    '!src/main.ts',                  // 排除不可测试的入口文件
    '!**/node_modules/**'            // 排除第三方库
  ],
  setupFilesAfterEnv: ['<rootDir>/tests/setup.js'],
  testMatch: ['**/__tests__/**/*.[jt]s?(x)', '**/?(*.)+(spec|test).[jt]s?(x)'],
};