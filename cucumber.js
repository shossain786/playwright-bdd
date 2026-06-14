const path = require('path')

const common = {
  requireModule: [path.join(__dirname, 'src/support/register.js')],
  require: ['src/support/**/*.ts', 'src/step-definitions/**/*.ts'],
  format: [
    'progress-bar',
    'html:reports/html/cucumber-report.html',
    'json:reports/json/cucumber-report.json',
    'summary'
  ],
  formatOptions: { snippetInterface: 'async-await' },
  publishQuiet: true,
  parallel: 4,
  retry: 1
}

module.exports = {
  default: {
    ...common,
    paths: ['src/features/**/*.feature']
  },
  smoke: {
    ...common,
    paths: ['src/features/**/*.feature'],
    tags: '@smoke'
  },
  sanity: {
    ...common,
    paths: ['src/features/**/*.feature'],
    tags: '@sanity'
  },
  regression: {
    ...common,
    paths: ['src/features/**/*.feature'],
    tags: '@regression'
  }
}
