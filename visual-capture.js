const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

// Create screenshots directory if it doesn't exist
const screenshotsDir = path.join(__dirname, 'screenshots');
if (!fs.existsSync(screenshotsDir)) {
  fs.mkdirSync(screenshotsDir, { recursive: true });
}

// Test configurations
const viewports = [
  { name: 'mobile', width: 375, height: 667 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'desktop', width: 1200, height: 800 }
];

const urls = [
  { path: '/sell', name: 'seller-landing' },
  { path: '/sell/register', name: 'seller-registration' }
];

async function captureScreenshots() {
  const browser = await chromium.launch({ headless: true });
  
  for (const viewport of viewports) {
    console.log(`\n📱 Testing ${viewport.name} viewport (${viewport.width}x${viewport.height})`);
    
    const context = await browser.newContext({
      viewport: { width: viewport.width, height: viewport.height }
    });
    const page = await context.newPage();
    
    // Wait for network to be idle
    page.setDefaultTimeout(10000);
    page.setDefaultNavigationTimeout(10000);
    
    for (const url of urls) {
      try {
        console.log(`  📸 Capturing ${url.name} at ${url.path}`);
        
        // Navigate to the page
        await page.goto(`http://localhost:3000${url.path}`, { 
          waitUntil: 'networkidle',
          timeout: 10000 
        });
        
        // Wait a moment for any animations or dynamic content
        await page.waitForTimeout(2000);
        
        // Capture screenshot
        const screenshotPath = path.join(screenshotsDir, `${url.name}-${viewport.name}.png`);
        await page.screenshot({ 
          path: screenshotPath,
          fullPage: true
        });
        
        console.log(`    ✅ Screenshot saved: ${screenshotPath}`);
        
        // Check for 404 or error content
        const bodyText = await page.textContent('body');
        if (bodyText.includes('404') || bodyText.includes('Page Not Found')) {
          console.log(`    ❌ WARNING: Page shows 404 error`);
        } else {
          console.log(`    ✅ Page loaded successfully`);
        }
        
      } catch (error) {
        console.log(`    ❌ Error capturing ${url.name}: ${error.message}`);
      }
    }
    
    await context.close();
  }
  
  await browser.close();
  console.log('\n✅ Screenshot capture complete! Check the screenshots directory.');
}

// Run the capture
captureScreenshots().catch(console.error);