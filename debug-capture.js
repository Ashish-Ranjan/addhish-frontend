const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

// Create screenshots directory if it doesn't exist
const screenshotsDir = path.join(__dirname, 'screenshots');
if (!fs.existsSync(screenshotsDir)) {
  fs.mkdirSync(screenshotsDir, { recursive: true });
}

async function debugPageCapture() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1200, height: 800 }
  });
  const page = await context.newPage();
  
  // Enable console logging
  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  page.on('pageerror', error => console.log('PAGE ERROR:', error.message));
  
  try {
    console.log('🔍 Debugging seller landing page...');
    
    // Navigate to seller landing page
    await page.goto('http://localhost:3000/sell', { 
      waitUntil: 'networkidle',
      timeout: 10000 
    });
    
    // Wait for content to load
    await page.waitForTimeout(3000);
    
    // Get page title and URL
    const title = await page.title();
    const url = await page.url();
    console.log(`Title: ${title}`);
    console.log(`URL: ${url}`);
    
    // Check if page has content
    const bodyText = await page.textContent('body');
    console.log(`Body text length: ${bodyText.length}`);
    console.log(`Body preview: ${bodyText.substring(0, 200)}...`);
    
    // Check for specific elements
    const hasNavigation = await page.locator('nav').count() > 0;
    const hasMainContent = await page.locator('main').count() > 0;
    const hasSellContent = await page.locator('text="Start Selling"').count() > 0;
    
    console.log(`Has navigation: ${hasNavigation}`);
    console.log(`Has main content: ${hasMainContent}`);
    console.log(`Has "Start Selling" text: ${hasSellContent}`);
    
    // Get viewport and content dimensions
    const viewport = page.viewportSize();
    const bodyBox = await page.locator('body').boundingBox();
    
    console.log(`Viewport: ${viewport.width}x${viewport.height}`);
    console.log(`Body dimensions: ${bodyBox?.width}x${bodyBox?.height}`);
    
    // Capture screenshot
    const screenshotPath = path.join(screenshotsDir, 'debug-seller-landing.png');
    await page.screenshot({ 
      path: screenshotPath,
      fullPage: true
    });
    
    console.log(`Screenshot saved: ${screenshotPath}`);
    
    // Try to find what's actually rendering
    const allElements = await page.$$eval('*', elements => 
      elements.slice(0, 10).map(el => ({
        tag: el.tagName,
        text: el.textContent?.substring(0, 50) || '',
        visible: el.offsetWidth > 0 && el.offsetHeight > 0
      }))
    );
    
    console.log('First 10 elements:');
    allElements.forEach((el, i) => {
      console.log(`  ${i + 1}. ${el.tag}: "${el.text}" (visible: ${el.visible})`);
    });
    
  } catch (error) {
    console.error('Debug error:', error.message);
  }
  
  await context.close();
  await browser.close();
}

// Also test registration page for comparison
async function comparePages() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1200, height: 800 }
  });
  const page = await context.newPage();
  
  try {
    console.log('\n🔍 Comparing with registration page...');
    
    await page.goto('http://localhost:3000/sell/register', { 
      waitUntil: 'networkidle',
      timeout: 10000 
    });
    
    await page.waitForTimeout(2000);
    
    const title = await page.title();
    const bodyText = await page.textContent('body');
    
    console.log(`Registration Title: ${title}`);
    console.log(`Registration Body length: ${bodyText.length}`);
    console.log(`Has "Start Selling": ${bodyText.includes('Start Selling')}`);
    console.log(`Has "Choose Your": ${bodyText.includes('Choose Your')}`);
    
    const screenshotPath = path.join(screenshotsDir, 'debug-seller-registration.png');
    await page.screenshot({ 
      path: screenshotPath,
      fullPage: true
    });
    
    console.log(`Registration screenshot saved: ${screenshotPath}`);
    
  } catch (error) {
    console.error('Registration debug error:', error.message);
  }
  
  await context.close();
  await browser.close();
}

// Run both debugs
async function runDebug() {
  await debugPageCapture();
  await comparePages();
  console.log('\n✅ Debug complete!');
}

runDebug().catch(console.error);