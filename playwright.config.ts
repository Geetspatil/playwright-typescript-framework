import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv'

dotenv.config({
    path:process.env.ENV_NAME? `./env-files/.env.${process.env.ENV_NAME}`:`./env-files/.env.demo`
})
 
export default defineConfig({
  // Directory where test files are located
  testDir: './tests',
 
  // Maximum time one test can run
  timeout: 60 * 1000,
 
  // Fail the build on CI if you accidentally left test.only in the source code
  forbidOnly: !!process.env.CI,
 
  // Retry on CI only
  retries: process.env.CI ? 2 : 0,
 
  // Run tests in parallel
  fullyParallel: false,
 
  // Number of workers (set to 1 if you face test conflicts)
  workers: process.env.CI ? 1 : undefined,
 
  // Reporters (HTML + List)
  reporter: [
    ['list', {open:'never'}],
    ['html', { open: 'always'}],
  ],
  
 expect:{
  timeout:30000
 },
  // Shared settings for all tests
  use: {
    // Run browser in headed mode
    headless: false,
 
    // Base URL (optional)
    baseURL: 'https://demowebshop.tricentis.com/',
 
    // Viewport size
    viewport: { width: 1280, height: 720 },
 
    // Ignore HTTPS errors
    ignoreHTTPSErrors: true,
 
    // Action timeout (e.g., click, fill, etc.)
    actionTimeout: 15 * 1000,
 
    // Capture screenshot only on failure
    screenshot: 'only-on-failure',
 
    // Record video only on failure
    video: 'retain-on-failure',
 
    // Collect trace on first retry
    trace: 'on',
 
    // Record console logs (optional)
    launchOptions: {
      slowMo: 200, // slows down execution for debugging
      args: ['--start-maximized'],
    },
  },
 
  // Configure multiple browser projects
  projects: [{
    name:'Setup',
    testMatch:'global-setup.ts'
  },
    {
      name: 'chromium',
      dependencies:['Setup'],
      use: { ...devices['Desktop Chrome'],
        storageState:'./playwright/.auth/auth.json'
      }
    },
    {
      name: 'firefox',
      dependencies:['Setup'],
      use: { ...devices['Desktop Firefox'],
        storageState:'./playwright/.auth/auth.json'
      }
    },
    {
      name: 'webkit',
      dependencies:['Setup'],
      use: { ...devices['Desktop Safari'],
        storageState:'./playwright/.auth/auth.json'
      }
    }
  ],      
 
  // Output directory for test artifacts (screenshots, videos, traces)
  outputDir: 'test-results/',
 
  // Global setup and teardown files (optional)
  // globalSetup: './global-setup.ts',
  // globalTeardown: './global-teardown.ts',
})

