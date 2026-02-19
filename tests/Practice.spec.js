const {test, expect} = require('@playwright/test');

test('SignUp and Login',async({page})=>
    {
    await page.goto("https://rahulshettyacademy.com/client/auth/login");
    const signuplink=page.locator(".text-reset");
    const firstName = page.locator('#firstName');
    const lastName= page.locator('#lastName');
    const eMail=page.locator('#userEmail');
    const phonenumber=page.locator('#userMobile');
    const occupation=page.locator("[formcontrolname='occupation']");
    const gender= page.locator("[formcontrolname='gender']").nth(0);
    const password= page.locator("#userPassword");
    const confirmpassword=page.locator('#confirmPassword');
    const chkbks=page.locator("[type='checkbox']");
    const register=page.locator("#login");

    await signuplink.click();
    await firstName.fill("srikanth");
    await lastName.fill("Pari");
    await eMail.fill("srikanth.p@mailinator.com");
    await phonenumber.fill("9441730200");
    //await page.pause();
    await occupation.first().waitFor();
    await occupation.selectOption("3: Engineer");
     //    await page.pause();
    await gender.check();
    await expect(gender).toBeChecked();

    await password.fill('Eeshan@1');
    await confirmpassword.fill('Eeshan@1');
    await page.pause();
    await chkbks.check();
   expect(await chkbks.isChecked()).toBeTruthy();
   await register.click();
   const successmsg= await page.locator(".headcolor").textContent()
 console.log(successmsg);
 //expect successmsg.toContainText(("")
});

test('E2Etesting',async({browser})=>
{
    const itemName="iphone 13 pro";
    const context = await browser.newContext();
    const page =await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    const userName= page.locator("[formcontrolname='userEmail']");
    const usrPwd= page.locator("[formcontrolname='userPassword']");
    const  login=page.locator("#login");
    const products = page.locator(".card-body");
    await userName.fill("srikanth.p@mailinator.com");
    await usrPwd.fill("Eeshan@1");
    await login.click();
    await products.first().waitFor();
    console.log(await products.allTextContents());
    const count =await products.count();
    for (let i=0;i<count;i++){
        if (await products.nth(i).locator("b").textContent()==itemName){
            
            await products.nth(i).locator("text= Add To Cart").click();
            break;

        }
    }

await page.locator("[routerlink*='cart']").click();
 await page.locator("div li").first().waitFor();  
const bool= await page.locator("h3:has-text('iphone 13 pro')").isVisible();
expect(bool).toBeTruthy();

await page.locator("[type='button']").last().click();
const country=page.locator("[placeholder='Select Country']");
await country.pressSequentially("ind",{delay:150});
const dropdown= page.locator(".ta-results");
await dropdown.first().waitFor();
const optionscount= await dropdown.locator(".ta-item").count();
console.log(optionscount)

for (let i=0; i<optionscount;i++)
{
    
    if (await dropdown.locator(".ta-item").nth(i).textContent()==" India"){
        await dropdown.locator(".ta-item").nth(i).click();
        break;
    }
}

console.log(await page.locator(".mt-5 [type='text']").first().textContent());
await expect(page.locator(".mt-5 [type='text']").first()).toHaveText("srikanth.p@mailinator.com");

await page.locator(".action__submit").click();
await expect (page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
const orderID= await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
console.log(orderID);
await page.locator("button[routerlink*=myorders]").click();
await page.locator("tbody").waitFor();
const rows= page.locator("tbody tr");
   await page.pause();
for (let i=0; i<await rows.count();i++)
{
    const rowOrderIDs=await rows.nth(i).locator("th").textContent();
    if (orderID.includes(rowOrderIDs)){
        console.log(rowOrderIDs);
        await rows.nth(i).locator(".btn").first().click();
        break;
    }
 
}
const orderIdDetails = await page.locator(".col-text").textContent();
console.log (orderIdDetails);

});

test.only('PlayWright Special Locators',async({page})=>{
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Employed").check();
    await page.getByLabel("Gender").selectOption("Female");
    await page.getByPlaceholder("Password").fill("Srikanth");
    await page.getByRole("button",{name:'Submit'}).click();
    await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
    await page.getByRole("link",{name:"Shop"}).click();
    await page.locator("app-card").filter({hasText:'Nokia Edge'}).getByRole("button").click();

});