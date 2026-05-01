export const config = {
  baseUrl: process.env.BASE_URL || 'https://panjatan.netlify.app',
  headless: process.env.HEADLESS !== 'false',
  browser: process.env.BROWSER || 'chromium',
  timeout: parseInt(process.env.TIMEOUT || '30000'),
  slowMo: parseInt(process.env.SLOW_MO || '0'),
  viewport: {
    width: parseInt(process.env.VIEWPORT_WIDTH || '1280'),
    height: parseInt(process.env.VIEWPORT_HEIGHT || '720')
  }
}
