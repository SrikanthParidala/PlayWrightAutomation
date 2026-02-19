const {test, expect}=require('@playwright/test');


test('First Playwright test',async({browser})=>{
    const context= await browser.newContext();
    const page= await context.newPage();
    await page.goto("https://google.co.in");
   console.log(await page.title());
});
test ('Page Open',async({page})=>{
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
const username=page.locator('input#username');
const password = page.locator("[type='password']");
const checkRadio= page.locator ("[value='user']");
const selector = page.locator("select.form-control").nth(0);
const clickbtn= page.locator("#okayBtn");
const chkbks=page.locator("[type='checkbox']");
const signin=page.locator('#signInBtn');

const pagecontent =page.locator(".card-body a");
console.log(await page.title());
await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");
await page.locator('input#username').fill("srikanth");
await page.locator("[type='password']").fill("learning");
await page.locator('#signInBtn').click();
console.log(await page.locator("[style*='block']").textContent());
await expect(page.locator("[style*='block']")).toContainText('Incorrect username/password');
await username.fill("");
await username.fill("rahulshettyacademy");
await password.fill("Learning@830$3mK2");

await checkRadio.check();
await expect(checkRadio).toBeChecked();
//await page.pause();
await clickbtn.click();
await selector.selectOption("Consultant");
await chkbks.check();
expect (await chkbks.isChecked()).toBeTruthy();
await signin.click();
await pagecontent.first().waitFor();
//await page.waitForLoadState('networkidle');
const allTitles=await pagecontent.allTextContents();
console.log(allTitles);

});

test.only('Child Window',async({browser})=>{
    const context = await browser.newContext();
    const page= await context.newPage();
    const username=page.locator('input#username');
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
const documentLink = page.locator("[href*='documents-request']");

const [newPage]= await Promise.all([
    context.waitForEvent('page'),
    documentLink.click()
])
const text=await newPage.locator(".red").textContent();
console.log(text);
const arrayText=text.split('@');
const domain=arrayText[1].split(" ")[0];
await page.pause();
//console.log(domain);
await username.fill(domain);

console.log(await username.inputValue());

});