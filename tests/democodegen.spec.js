import { test, expect, devices } from '@playwright/test';

test.use({
  ...devices['iPhone 13'],
});

test('test', async ({ page }) => {
  await page.goto('https://demoblaze.com/');
});

/*
npx playwright codegen -o tests/recorded.spec.js https://www.demoblaze.com/
# emulate a device
npx playwright codegen --device="iPhone 13" https://www.demoblaze.com/

# use a specific browser
npx playwright codegen -b firefox https://www.demoblaze.com/

# set viewport size
npx playwright codegen --viewport-size=1280,720 https://www.demoblaze.com/

# save and reuse a login session
npx playwright codegen --save-storage=auth.json https://www.demoblaze.com/
npx playwright codegen --load-storage=auth.json https://www.demoblaze.com/ 

*/