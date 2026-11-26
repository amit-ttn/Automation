// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { trace } from 'node:console';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
// const config = ({
//   testDir: './tests',
// timeout : 40*1000,
//   expect : {
//     timeout:40*1000,
//   },
//   reporters: 'html',
//    use: {
//     browserName: 'chromium',
//   }
// });
//
// module.exports =config
const config = {
    testDir: './tests',
    testMatch: '**/*.spec.js',
    retries: 0,


    timeout: 40 * 1000,

    expect: {
        timeout: 5 * 1000,
    },

    reporter: 'html',

    use: {
        browserName: 'chromium',
        headless: false,
        actionTimeout: 10*1000,
        navigationTimeout: 30*1000,
        screenshot: 'on',
        // trace:'retain-on-failure'
        trace:'on',
// channel: 'msedge'
// Browser	Playwright configuration
// Chromium	browserName: 'chromium'
// Google Chrome	channel: 'chrome'
// Microsoft Edge	channel: 'msedge'
// Firefox	browserName: 'firefox'
// WebKit	browserName: 'webkit'

    },
};

module.exports = config;