const { chromium } = require('playwright');

async function inspectSellerLanding() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1200, height: 800 }
  });
  const page = await context.newPage();
  
  try {
    console.log('🔍 Inspecting seller landing page DOM...');
    
    await page.goto('http://localhost:3000/sell', { 
      waitUntil: 'networkidle',
      timeout: 10000 
    });
    
    await page.waitForTimeout(3000);
    
    // Get the actual HTML structure
    const html = await page.innerHTML('body');
    console.log('HTML Structure:');
    console.log(html);
    
    // Check for CSS issues
    const styles = await page.evaluate(() => {
      const body = document.querySelector('body');
      const main = document.querySelector('main');
      const heroSection = document.querySelector('.bg-blue-600');
      
      return {
        bodyDisplay: window.getComputedStyle(body).display,
        bodyWidth: body.offsetWidth + 'px',
        bodyHeight: body.offsetHeight + 'px',
        mainDisplay: main ? window.getComputedStyle(main).display : 'not found',
        mainWidth: main ? main.offsetWidth + 'px' : 'not found',
        heroFound: !!heroSection,
        heroDisplay: heroSection ? window.getComputedStyle(heroSection).display : 'not found'
      };
    });
    
    console.log('CSS Debug Info:');
    console.log(styles);
    
  } catch (error) {
    console.error('Inspection error:', error.message);
  }
  
  await context.close();
  await browser.close();
}

inspectSellerLanding().catch(console.error);