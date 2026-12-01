const {devices} = require("@playwright/test");
const config = {
    testDir: './tests',
    testMatch: '**/*.spec.js',
    retries: 0,

    /* Maximum time one test can run for.*/
    //10
    retries : 1,
    workers : 3,
    timeout: 30 * 1000,
    expect: {
        timeout: 5 * 1000,
    },

    reporter: 'html',
    projects: [
        {
            name: 'firefox',

            use: {
                browserName: 'firefox',
                headless: false,
                actionTimeout: 10 * 1000,
                navigationTimeout: 30 * 1000,
                screenshot: 'off',
                // trace:'retain-on-failure'
                trace: 'on',
// channel: 'msedge'
// Browser	Playwright configuration
// Chromium	browserName: 'chromium'
// Google Chrome	channel: 'chrome'
// Microsoft Edge	channel: 'msedge'
// Firefox	browserName: 'firefox'
// WebKit	browserName: 'webkit'

            }
        },{
            name: 'chrome',

            use: {
                video:'retain-on-failure',
                browserName: 'chromium',
                headless: false,
                actionTimeout: 10 * 1000,
                navigationTimeout: 30 * 1000,
                screenshot: 'on',
                //ignoreHttpsError: true,
                //permissions:['geolocation'],
                // trace:'retain-on-failure'
                trace: 'on',
                // viewport : {width: 1280, height:720}
                //  ...devices['iPhone 11 Pro']


            }
        }

    ]

};

module.exports = config;