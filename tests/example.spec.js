import {expect, test} from "@playwright/test";

test('Login', async ({page}) => {
  // Go to homepage of sauce demo app
  await page.goto('https://www.saucedemo.com')

  // Verify sauce demo title web
  await expect(page).toHaveTitle(/Swag Labs/)

  // Login to app
  await page.getByPlaceholder('Username').fill('standard_user')
  await page.getByPlaceholder('Password').fill('secret_sauce')
  await page.getByText('Login').click()

  // Verify product page
  await expect(page.getByText('Products')).toBeVisible()

   // Tambahkan produk pertama ke keranjang
    await page.click('.btn_primary.btn_inventory'); // tombol "Add to cart" pertama

    // Klik ikon keranjang
    await page.click('.shopping_cart_link');

    // Verifikasi produk muncul di keranjang
    const itemName = await page.locator('.inventory_item_name').textContent();
    console.log('Produk di keranjang:', itemName);
    await expect(page.locator('.inventory_item_name')).toBeVisible();
})
test('Tambah produk', async({page})=>{
  
    // Tambahkan produk pertama ke keranjang
    await page.click('.btn_primary.btn_inventory'); // tombol "Add to cart" pertama

    // Klik ikon keranjang
    await page.click('.shopping_cart_link');

    // Verifikasi produk muncul di keranjang
    const itemName = await page.locator('.inventory_item_name').textContent();
    console.log('Produk di keranjang:', itemName);
    await expect(page.locator('.inventory_item_name')).toBeVisible();

    // (Opsional) Logout
    await page.click('#react-burger-menu-btn');
    await page.click('#logout_sidebar_link');
    await expect(page).toHaveURL('https://www.saucedemo.com/v1/');
})
