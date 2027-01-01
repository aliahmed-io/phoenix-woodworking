import { expect, test } from '@playwright/test';

test.describe('Phoenix Woodworking Replica E2E', () => {
  test('homepage renders exact copy with zero console or page errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });

    await page.goto('/');
    await expect(page.getByText('Enjoy complimentary standard shipping on all orders over $100.00.')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'BEAUTIFUL, CLASSIC AND UNIQUE PEN TURNING!' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Welcome to Phoenix Woodworking' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Examples of the Fine Quality You Will Receive' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Photo Gallery' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Gift Cards' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Questions or Concerns?' })).toBeVisible();

    // Test carousel arrow interaction
    await page.getByRole('button', { name: 'Next gallery photo' }).click();
    await expect(page.getByText('2 / 12')).toBeVisible();

    // Test contact form submission
    await page.getByRole('button', { name: 'Drop us a line!' }).click();
    await page.locator('#contact-name').fill('Alex Tester');
    await page.locator('#contact-email').fill('alex@example.com');
    await page.locator('#contact-message').fill('Looking for a custom Classic Elite pen in Padauk.');
    await page.getByRole('button', { name: 'Send' }).click();
    await expect(page.getByText(/Thank you for your inquiry/i)).toBeVisible();

    expect(errors).toEqual([]);
  });

  test('gallery filters, expands Show More, and opens lightbox', async ({ page }) => {
    await page.goto('/gallery');
    await expect(page.getByRole('heading', { name: 'Photo Gallery' })).toBeVisible();
    await page.getByRole('button', { name: 'Show More' }).click();
    await page.getByRole('button', { name: 'Bolt Action', exact: true }).click();
    await page.getByRole('button', { name: /Antler & Brass Study/i }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.getByRole('button', { name: 'Close lightbox' }).click();
    await expect(page.getByRole('dialog')).not.toBeVisible();
  });

  test('shop add-to-cart and checkout persist an order receipt', async ({ page }) => {
    await page.goto('/shop/ols/products/antique-gold-dragon-pen-zebrawood');
    await expect(page.getByRole('heading', { name: 'Antique Gold Dragon Pen in Zebrawood' })).toBeVisible();
    await page.getByRole('button', { name: /Add to Cart/i }).click();
    await expect(page.getByRole('dialog', { name: 'Shopping cart' })).toBeVisible();
    await page.getByRole('link', { name: /View Cart & Checkout/i }).click();

    await expect(page).toHaveURL(/\/cart/);
    await page.locator('#chk-name').fill('Jamie Wood');
    await page.locator('#chk-email').fill('jamie@example.com');
    await page.locator('#chk-addr1').fill('113 Periwinkle St');
    await page.locator('#chk-city').fill('Burgaw');
    await page.locator('#chk-state').fill('NC');
    await page.locator('#chk-zip').fill('28425');
    await page.getByRole('button', { name: 'Place Order' }).click();

    await expect(page.getByRole('heading', { name: 'Thank You for Your Order!' })).toBeVisible();
    await expect(page.getByText(/PW-\d{6}/)).toBeVisible();
  });

  test('member registration, account view, gift cards, and privacy policy load cleanly', async ({ page }) => {
    const email = `member-${Date.now()}@example.com`;
    await page.goto('/m/create-account');
    await page.locator('#reg-first').fill('Sam');
    await page.locator('#reg-last').fill('Turner');
    await page.locator('#reg-email').fill(email);
    await page.locator('#reg-password').fill('Woodworking#2026');
    await page.getByRole('button', { name: 'Create Account' }).click();

    await expect(page).toHaveURL(/\/m\/account/);
    await expect(page.getByText(`Signed in as ${email}`)).toBeVisible();

    await page.goto('/gift-cards');
    await expect(page.getByRole('heading', { name: 'Gift Cards', exact: true })).toBeVisible();

    await page.goto('/privacy-policy');
    await expect(page.getByRole('heading', { name: 'Privacy Policy for Phoenix Woodworking' })).toBeVisible();
  });

  test('custom pen inquiry builder supports wood, finish, gift engraving warning, and persists submission', async ({ page }) => {
    await page.goto('/custom-order');
    await expect(page.getByRole('heading', { name: 'Custom Pen Inquiry' })).toBeVisible();

    // Select heavily figured wood (Zebrawood)
    await page.getByRole('button', { name: /Zebrawood/i }).click();
    // Select Satin CA finish
    await page.getByRole('button', { name: /CA Glue — Satin \/ Matte/i }).click();
    // Enable laser engraving & switch placement to pen barrel to verify smart warning
    await page.getByLabel(/Add Custom Laser Engraving/i).check();
    await page.locator('#eng-placement').selectOption('pen-barrel');
    await expect(page.getByRole('note')).toContainText(/Heavily figured materials like Zebrawood/i);

    await page.locator('#eng-line1').fill('Taylor Wood');
    await page.getByLabel(/Gift Wrap & Card/i).check();
    await page.locator('#custom-qty').fill('5');
    await expect(page.getByText(/Bulk \/ Event Order Detected/i)).toBeVisible();

    await page.locator('#cust-name').fill('Taylor Tester');
    await page.locator('#cust-email').fill('taylor@example.com');
    await page.locator('#cust-ref-upload').setInputFiles('public/images/20200925_093601.jpg');
    await expect(page.getByText('1 / 3 attached')).toBeVisible();
    await page.getByRole('button', { name: /Submit Custom Pen Inquiry/i }).click();

    await expect(page.getByRole('heading', { name: /Custom Pen Inquiry Received!/i })).toBeVisible();
    await expect(page.getByText(/PW-CUST-\d{6}/)).toBeVisible();
    await expect(page.getByText('Attached Reference Images')).toBeVisible();
  });
});
