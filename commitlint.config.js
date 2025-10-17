// commit校验注释类型
module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      [
        'feat',
        'fix',
        'docs',
        'style',
        'refactor',
        'perf',
        'test',
        'chore',
        'revert',
        'build'
      ]
    ],
    'header-max-length': [0], // 取消header长度限制
    'body-max-line-length': [0], // 取消body行长度限制
    'footer-max-line-length': [0] // 取消footer行长度限制
  }
}
