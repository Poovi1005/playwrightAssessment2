import {expect, test} from "@playwright/test"

test ("amazonCart",async({page})=>{

    await page.goto("https://www.amazon.in/")
    await page.locator('[id="twotabsearchtextbox"]').fill("Rc Cars")


    for (let i=0;i<10;i++){
        await page.keyboard.press("ArrowDown")
       let a= await page.locator('[id="twotabsearchtextbox"]').inputValue();


        if(a=="rc cars drift"){
            await page.keyboard.press("Enter")
            // await page.waitForTimeout(2000);

        }
        await page.waitForTimeout(1000);

    }
    await page.waitForTimeout(1000);

    await page.locator(' //span[text()="Formula 1 Inspired Remote Control Drift Car Toy – High Speed Rechargeable RC Sports Racing Car with 2.4GHz Wireless System and Durable Rubber Tires for Boys"]').click();

    // await page.keyboard.press("Enter")
     await page.waitForTimeout(1000);
     let[page1]=await Promise.all([page.waitForEvent("popup")], page.locator('//span[text()="Formula 1 Inspired Remote Control Drift Car Toy – High Speed Rechargeable RC Sports Racing Car with 2.4GHz Wireless System and Durable Rubber Tires for Boys"]').click())
    await page1.locator('[id="a-autoid-0-announce"]').click();
    await page1.waitForTimeout(1000);
    await page1.locator('[id="quantity_4"]').click();
    await page1.waitForTimeout(1000);
    await page1.locator('[name="submit.add-to-cart"]').click();
    await page1.waitForTimeout(1000);

    await page1.locator('[data-a-selector="decrement"]').click();
    // await page.keyboard.press("Enter")
    await page1.waitForTimeout(1000);
    await page1.locator('[id="nav-cart-count-container"]').click();
    await page1.waitForTimeout(1000);
   let a= await page1.locator('(//span[@class="a-size-medium a-color-base sc-price sc-white-space-nowrap"])[1]').textContent();
   await page1.waitForTimeout(1000);
   console.log(a);
   

})


test("task2",async({page})=>{

    await page.goto('https://demoapps.qspiders.com/ui?scenario=1');
    await page.getByText("Popups").click();
    await page.waitForTimeout(1000);
    await page.getByText("Browser Windows").click();
        await page.waitForTimeout(1000);

    // await page.locator('(//button[text()="view more"])[2]').click();
    let[page1]=await Promise.all([page.waitForEvent("popup")], page.locator('(//button[text()="view more"])[2]').click())
        await page1.waitForTimeout(1000);

     


        for(let i=0;i<3;i++){
            await page1.locator('//button[text()="Add to Cart"]').click();
        await page1.waitForTimeout(1000);
        }
        

let cartCount = page1.locator('//*[@id="root"]/section/section/article'); 

let count = await cartCount.textContent();

console.log("Cart Count:", count);

expect(count).toBe("3");

          



      


})

 



   

   
