const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

async function captureSellerJourneyScreenshots() {
  console.log('🎭 Starting Playwright Visual Testing for Seller Registration Journey');
  
  // Define viewport sizes for testing
  const viewports = {
    mobile: { width: 375, height: 667 },
    tablet: { width: 768, height: 1024 },
    desktop: { width: 1200, height: 800 }
  };
  
  // Pages to test in the seller journey
  const testPages = [
    { path: '/', name: 'homepage', description: 'Homepage with seller CTA' },
    { path: '/sell', name: 'seller-landing', description: 'Seller Landing Page' },
    { path: '/sell/register', name: 'seller-registration', description: 'Seller Registration Form' }
  ];
  
  // Ensure screenshots directory exists
  const screenshotsDir = path.join(__dirname, 'visual-tests', 'screenshots');
  if (!fs.existsSync(screenshotsDir)) {
    fs.mkdirSync(screenshotsDir, { recursive: true });
  }
  
  const browser = await chromium.launch({ headless: true });
  let allResults = [];
  
  try {
    for (const [viewportName, viewportSize] of Object.entries(viewports)) {
      console.log(`\n=== Testing ${viewportName.toUpperCase()} (${viewportSize.width}x${viewportSize.height}) ===`);
      
      const context = await browser.newContext({
        viewport: viewportSize,
        userAgent: `Mozilla/5.0 (compatible; Visual-Testing-${viewportName})`
      });
      
      const page = await context.newPage();
      
      for (const testPage of testPages) {
        try {
          const url = `http://localhost:3000${testPage.path}`;
          console.log(`📱 ${viewportName}: Navigating to ${testPage.description} - ${url}`);
          
          // Navigate to page with timeout
          await page.goto(url, { waitUntil: 'networkidle', timeout: 15000 });
          
          // Wait for page to be ready and any animations to complete
          await page.waitForTimeout(3000);
          
          // Screenshot filename
          const screenshotPath = path.join(screenshotsDir, `${testPage.name}-${viewportName}.png`);
          
          // Capture full page screenshot
          await page.screenshot({
            path: screenshotPath,
            fullPage: true,
            type: 'png'
          });
          
          // Check page dimensions and potential issues
          const pageMetrics = await page.evaluate(() => {
            return {
              bodyScrollWidth: document.body.scrollWidth,
              bodyClientWidth: document.body.clientWidth,
              documentScrollWidth: document.documentElement.scrollWidth,
              documentClientWidth: document.documentElement.clientWidth,
              windowInnerWidth: window.innerWidth,
              windowOuterWidth: window.outerWidth,
              hasHorizontalScroll: document.body.scrollWidth > document.body.clientWidth,
              viewportHeight: window.innerHeight,
              pageHeight: Math.max(
                document.body.scrollHeight,
                document.body.offsetHeight,
                document.documentElement.clientHeight,
                document.documentElement.scrollHeight,
                document.documentElement.offsetHeight
              )
            };
          });
          
          // Check for potential full-screen image issues
          const imageAnalysis = await page.evaluate(() => {
            const images = Array.from(document.querySelectorAll('img'));
            const fullScreenElements = Array.from(document.querySelectorAll('[class*="hero"], [class*="banner"], [class*="full"], [style*="100vh"], [style*="100vw"]'));
            
            return {
              totalImages: images.length,
              imagesWithLargeWidth: images.filter(img => img.width > window.innerWidth).length,
              fullScreenElements: fullScreenElements.length,
              largeImages: images
                .filter(img => img.width > window.innerWidth * 0.8)
                .map(img => ({
                  src: img.src,
                  width: img.width,
                  height: img.height,
                  className: img.className
                }))
            };
          });
          
          const fileStats = fs.statSync(screenshotPath);
          const fileSizeKB = (fileStats.size / 1024).toFixed(1);
          
          const result = {
            page: testPage.name,
            viewport: viewportName,
            url,
            screenshot: screenshotPath,
            fileSizeKB,
            metrics: pageMetrics,
            imageAnalysis,
            issues: []
          };
          
          // Identify potential issues
          if (pageMetrics.hasHorizontalScroll) {
            result.issues.push('⚠️  HORIZONTAL SCROLL DETECTED');
          }
          
          if (imageAnalysis.imagesWithLargeWidth > 0) {
            result.issues.push(`⚠️  ${imageAnalysis.imagesWithLargeWidth} IMAGES WIDER THAN VIEWPORT`);
          }
          
          if (imageAnalysis.fullScreenElements > 0) {
            result.issues.push(`⚠️  ${imageAnalysis.fullScreenElements} FULL-SCREEN ELEMENTS DETECTED`);
          }
          
          // Mobile-specific checks
          if (viewportName === 'mobile') {
            if (pageMetrics.bodyScrollWidth > 390) { // Allow some buffer for mobile
              result.issues.push('⚠️  MOBILE: Content wider than expected');
            }
          }
          
          allResults.push(result);
          
          console.log(`✅ ${testPage.name}-${viewportName}.png (${fileSizeKB} KB)${result.issues.length > 0 ? ' - ' + result.issues.join(', ') : ''}`);
          
        } catch (error) {
          console.log(`❌ Error capturing ${testPage.name} on ${viewportName}: ${error.message}`);
          allResults.push({
            page: testPage.name,
            viewport: viewportName,
            error: error.message
          });
        }
      }
      
      await context.close();
    }
  } catch (error) {
    console.error('Browser error:', error);
  } finally {
    await browser.close();
  }
  
  // Generate comprehensive report
  console.log('\n' + '='.repeat(80));
  console.log('📊 VISUAL TESTING REPORT - SELLER REGISTRATION JOURNEY');
  console.log('='.repeat(80));
  
  // Group by page for easier analysis
  const pageGroups = {};
  allResults.forEach(result => {
    if (!result.error) {
      if (!pageGroups[result.page]) pageGroups[result.page] = [];
      pageGroups[result.page].push(result);
    }
  });
  
  Object.entries(pageGroups).forEach(([pageName, results]) => {
    console.log(`\n📄 ${pageName.toUpperCase()}:`);
    
    results.forEach(result => {
      console.log(`  ${result.viewport.padEnd(8)} │ ${result.fileSizeKB.padEnd(8)} KB │ ${result.issues.length > 0 ? result.issues.join(' | ') : '✅ No issues detected'}`);
      
      if (result.imageAnalysis && result.imageAnalysis.largeImages.length > 0) {
        console.log(`    Large images found:`);
        result.imageAnalysis.largeImages.forEach(img => {
          console.log(`      - ${img.width}x${img.height} px: ${img.src.substring(img.src.lastIndexOf('/') + 1)}`);
        });
      }
    });
  });
  
  // Summary of critical issues
  const criticalIssues = allResults.filter(r => r.issues && r.issues.length > 0);
  if (criticalIssues.length > 0) {
    console.log('\n🚨 CRITICAL ISSUES REQUIRING ATTENTION:');
    criticalIssues.forEach(issue => {
      console.log(`  ${issue.page} (${issue.viewport}): ${issue.issues.join(', ')}`);
    });
  } else {
    console.log('\n✅ No critical UI issues detected across all tested viewports');
  }
  
  // List all captured screenshots
  console.log('\n📸 CAPTURED SCREENSHOTS:');
  const screenshots = fs.readdirSync(screenshotsDir)
    .filter(file => file.endsWith('.png'))
    .sort();
    
  screenshots.forEach(filename => {
    const filepath = path.join(screenshotsDir, filename);
    const stats = fs.statSync(filepath);
    const sizeKB = (stats.size / 1024).toFixed(1);
    console.log(`  📋 ${filename} (${sizeKB} KB)`);
  });
  
  console.log('\n✨ Visual testing complete! Check the screenshots in visual-tests/screenshots/');
  
  return allResults;
}

// Run the screenshot capture
if (require.main === module) {
  captureSellerJourneyScreenshots()
    .then(() => process.exit(0))
    .catch(error => {
      console.error('Testing failed:', error);
      process.exit(1);
    });
}

module.exports = { captureSellerJourneyScreenshots };