import { Given, When, Then, setDefaultTimeout } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { pageFixture } from '../../hooks/pageFixture';

setDefaultTimeout(60 * 10000 * 2);

Given('User navigates to the application', async () => {
  await pageFixture.page.goto('');
   // Wait for 2 seconds
   await pageFixture.page.waitForTimeout(3000);
   await pageFixture.page.click("//div[p[text()='Sign In']]");
   await pageFixture.page.waitForTimeout(3000);
   //div[p[text()='Sign In']]

  

});
Then('User enter the email as {string}', async function (email) {
  await pageFixture.page
    .locator("//input[@id='signin-email-input']")
    .fill(email); // fills the input immediately
});

Then('User enter the password {string}', async function (password) {
  await pageFixture.page
    .locator('//input[@id="signin-password-input"]')
    .type(password, { delay: 1000 }); 
});

Given('Click on the Signin button', async function () {
    
    // Click the login button
    await pageFixture.page.click("//button[text()='Sign In']");
    
  });

When('User clicks on locate me', async function () {
 await pageFixture.page.waitForTimeout(3000);
  await pageFixture.page.isVisible("//p[text()='Locate me']");
  await pageFixture.page.waitForTimeout(3000);
  

   
   
     
});
Then ('User Picks location from Pick from map',async function () {
  await pageFixture.page.click("#«r0»-Locate-me");
   await pageFixture.page.waitForTimeout(3000);
   await pageFixture.page.click("//p[text()='Pick from map']");
    await pageFixture.page.waitForTimeout(3000);
    await pageFixture.page.click("//button[text()='Pick Locations']")
     await pageFixture.page.waitForTimeout(3000);
})

Then ('User selects preferable "module" for orders',async function () {
   await pageFixture.page.waitForTimeout(3000);
     await pageFixture.page.click("//p[text()='Grocery']")
    await pageFixture.page.waitForTimeout(3000);
})

Then ('User scroll down for "most Popular Food"',async function () {
   await pageFixture.page.click ("//h2[text()='Most Popular Items']")
     await pageFixture.page.waitForTimeout(3000);})
Then ('User Click on product for modal view',async function () {

     await pageFixture.page.click ("svg[data-testid='ShoppingBagIcon']")
     await pageFixture.page.waitForTimeout(3000);
    
    })
Then ('User added Product on cart',async function () {

     await pageFixture.page.click ("//button[text()='Add to Cart']")
     await pageFixture.page.waitForTimeout(3000);
    
    })
  Then ('User clicks on cart to proceed',async function () {

    
       await pageFixture.page.click ('span[aria-label="Cart"]')
     await pageFixture.page.waitForTimeout(3000); 
    
    })  
      Then ('User clicks on proceed to Checkout',async function () {

    
       
      await pageFixture.page.click ("//button[text()='Proceed To Checkout']")
     await pageFixture.page.waitForTimeout(3000);
    
    })  



    Then ('User click on "privacy policy" & "terms & condition" Cehckbox',async function () {
    await pageFixture.page.click ("(//input[@type='checkbox'])[4]")
    await pageFixture.page.waitForTimeout(3000);
    
    }) 

When('User placed the order successfully', async function () {

  

     
        await pageFixture.page.click ("//button[text()='Place Order']")
     await pageFixture.page.waitForTimeout(3000);
      await pageFixture.page.click ("//button[text()='Ok']")
     //button[text()='Ok']
       await pageFixture.page.waitForTimeout(3000);
    

});




  