import 'dotenv/config';
import { test, expect } from '@playwright/test';


// Change this to however many tree entries you want to add
const TREE_COUNT = 10;

// Uniformly distributed random float between min and max (rounded to decimals)
function randomUniformFloat(min: number, max: number, decimals = 2): string {
  const value = min + Math.random() * (max - min);
  return value.toFixed(decimals);
}

// Uniformly distributed random integer between min and max (inclusive)
function randomUniformInt(min: number, max: number): number {
  return Math.floor(min + Math.random() * (max - min + 1));
}

// Automatically adds a 0.5-second delay after every action
test.use({
  launchOptions: {
    slowMo: 500,
  },
});

test('test', async ({ page }) => {

  const username = process.env.TIMBER_USERNAME;
  const password = process.env.TIMBER_PASSWORD;
  test.setTimeout(0); // prevents 30s cutoff during multi-entry loops
  await page.goto('https://etimber.aranya.gov.in/fellingtransit2/ApplicantLogin.aspx');

  await page.locator('#ctl00_PanelContent_txtUserName').click();
  await page.locator('#ctl00_PanelContent_txtUserName').fill(username!);
  await page.locator('#ctl00_PanelContent_txtUserName').press('Tab');
  await page.locator('#ctl00_PanelContent_txtPassword').fill(password!);
  await page.locator('#ctl00_PanelContent_txtPassword').press('Tab');
  await page.getByRole('button', { name: 'Login' }).click();

  await page.getByRole('button', { name: 'Menu' }).click();
  await page.waitForTimeout(200);

  await page.getByRole('link', { name: ' Add tree details for' }).click();
  await page.waitForTimeout(200);

  await page.locator('#ctl00_ContentPlaceHolder1_gvResults_ctl04_Image1').click();

  for (let i = 1; i <= TREE_COUNT; i++) {
    const length = randomUniformFloat(5, 7, 1); // 5.0 - 7.0
    const girth = String(randomUniformInt(180, 200)); // 150 - 180

    await page.locator('#ctl00_ContentPlaceHolder1_GridView1_ctl02_ddlSpeciesId').selectOption('37');

    await page.locator('#ctl00_ContentPlaceHolder1_GridView1_ctl02_txtTreeLength').click();
    await page.locator('#ctl00_ContentPlaceHolder1_GridView1_ctl02_txtTreeLength').fill(length);

    await page.locator('#ctl00_ContentPlaceHolder1_GridView1_ctl02_txtTreeGirth').click();
    await page.locator('#ctl00_ContentPlaceHolder1_GridView1_ctl02_txtTreeGirth').fill(girth);

    await page.getByRole('button', { name: 'Add Tree Details' }).click();
    await page.waitForTimeout(500);

    console.log(`Added tree ${i}/${TREE_COUNT}: length=${length}, girth=${girth}`);
  }

  // closing the page
  await page.getByRole('button', { name: 'Close' }).click();
});