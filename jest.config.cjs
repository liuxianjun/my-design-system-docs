module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
    '^@components/(.*)$': '<rootDir>/src/components/$1'
  },
  transform: {
    '^.+\\.tsx?$': 'ts-jest'
  },
  // 移除无效的 types 字段
  setupFilesAfterEnv: [
    // 确保文件存在或移除这行
  ],
  testPathIgnorePatterns: [
    '/node_modules/',
    '/.dumi/'
  ]
};