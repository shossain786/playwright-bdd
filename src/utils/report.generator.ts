// eslint-disable-next-line @typescript-eslint/no-require-imports
const reporter = require('multiple-cucumber-html-reporter')
import * as fs from 'fs'

const jsonPath = 'reports/json/cucumber-report.json'

if (fs.existsSync(jsonPath)) {
  reporter.generate({
    jsonDir: 'reports/json',
    reportPath: 'reports/html/multi-report',
    metadata: {
      browser: { name: process.env.BROWSER || 'chromium', version: 'latest' },
      device: 'CI / Local',
      platform: { name: process.platform, version: process.version }
    },
    customData: {
      title: 'Panjatan Practice Hub — Test Execution Report',
      data: [
        { label: 'Project', value: 'Panjatan Practice Hub' },
        { label: 'Environment', value: 'Production' },
        { label: 'Base URL', value: process.env.BASE_URL || 'https://panjatan.netlify.app' },
        { label: 'Execution Date', value: new Date().toISOString() }
      ]
    }
  })
  console.log('HTML report generated at reports/html/multi-report')
} else {
  console.warn('No JSON report found — skipping HTML report generation')
}
