#!/usr/bin/env node
/**
 * Example: Connect to Browser Stack via Playwright
 * Usage: npx playwright install && node scripts/connect.js
 */

const { chromium } = require('playwright');

async function main() {
  console.log('🔗 Connecting to Browser Stack...');
  
  try {
    // Connect via CDP
    const browser = await chromium.connectOverCDP('http://localhost:9222');
    console.log('✅ Connected!');
    
    // Get existing context or create new
    const contexts = browser.contexts();
    const context = contexts[0] || await browser.newContext();
    
    // Get existing page or create new
    const pages = context.pages();
    const page = pages[0] || await context.newPage();
    
    // Example: Navigate
    await page.goto('https://example.com');
    console.log('📄 Page title:', await page.title());
    
    // Keep connection open for inspection
    console.log('🔍 Browser connected. Press Ctrl+C to exit.');
    
    // Handle graceful shutdown
    process.on('SIGINT', async () => {
      console.log('\n👋 Disconnecting...');
      await browser.close();
      process.exit(0);
    });
    
  } catch (error) {
    console.error('❌ Connection failed:', error.message);
    console.log('💡 Make sure the stack is running: docker compose up -d');
    process.exit(1);
  }
}

main();
