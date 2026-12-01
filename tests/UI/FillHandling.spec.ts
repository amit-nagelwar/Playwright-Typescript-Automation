import {test, expect } from "@playwright/test"

test('File upload',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/');
    await page.waitForLoadState();
    await expect(page.getByText('Automation Testing Practice')).toBeVisible();
    await page.locator('#singleFileInput').scrollIntoViewIfNeeded();
    await page.locator('#singleFileInput').setInputFiles('C:/Users/Amitn/Downloads/menu.pdf');
    
})
