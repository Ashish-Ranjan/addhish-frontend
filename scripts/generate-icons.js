#!/usr/bin/env node

/**
 * Icon Generation Script for Addhish
 * 
 * This script helps generate various sized icons from the SVG logo.
 * 
 * Requirements:
 * - Install sharp: npm install sharp
 * - Have the SVG logo file available
 * 
 * Usage:
 * node scripts/generate-icons.js
 */

const fs = require('fs');
const path = require('path');

console.log('🎨 Addhish Icon Generation Script');
console.log('=====================================');

const publicDir = path.join(__dirname, '../public');
const logoPath = path.join(__dirname, '../src/assets/logo/addhishPictorialLogo.svg');

// Icon sizes to generate
const iconSizes = [
  { size: 16, name: 'favicon-16x16.png' },
  { size: 32, name: 'favicon-32x32.png' },
  { size: 180, name: 'apple-touch-icon.png' },
  { size: 192, name: 'icon-192.png' },
  { size: 512, name: 'icon-512.png' }
];

async function generateIcons() {
  try {
    // Check if Sharp is available
    let sharp;
    try {
      sharp = require('sharp');
    } catch (e) {
      console.log('❌ Sharp not found. Please install it:');
      console.log('   npm install sharp');
      console.log('\n📝 Manual steps required:');
      console.log('   1. Open SVG logo in design tool (Figma, Sketch, etc.)');
      console.log('   2. Export as PNG in these sizes:');
      iconSizes.forEach(({ size, name }) => {
        console.log(`      - ${size}x${size}px → public/${name}`);
      });
      return;
    }

    // Check if logo file exists
    if (!fs.existsSync(logoPath)) {
      console.log('❌ Logo SVG not found at:', logoPath);
      return;
    }

    console.log('✅ Found logo SVG');
    console.log('🔄 Generating icons...');

    // Generate each icon size
    for (const { size, name } of iconSizes) {
      const outputPath = path.join(publicDir, name);
      
      await sharp(logoPath)
        .resize(size, size, {
          fit: 'contain',
          background: { r: 255, g: 255, b: 255, alpha: 0 }
        })
        .png({ quality: 90 })
        .toFile(outputPath);
        
      console.log(`✅ Generated ${name} (${size}x${size})`);
    }

    // Generate ICO file (16x16 and 32x32 combined)
    const icoBuffer = await sharp(logoPath)
      .resize(32, 32, {
        fit: 'contain',
        background: { r: 255, g: 255, b: 255, alpha: 0 }
      })
      .png()
      .toBuffer();
      
    fs.writeFileSync(path.join(publicDir, 'favicon.ico'), icoBuffer);
    console.log('✅ Generated favicon.ico');

    console.log('\n🎉 All icons generated successfully!');
    console.log('\n📋 Generated files:');
    iconSizes.forEach(({ name }) => console.log(`   - public/${name}`));
    console.log('   - public/favicon.ico');

  } catch (error) {
    console.error('❌ Error generating icons:', error);
  }
}

// Check if this is run directly
if (require.main === module) {
  generateIcons();
}

module.exports = { generateIcons };