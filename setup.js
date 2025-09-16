#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🚀 Setting up Portfolio Website...\n');

// Create necessary directories
const dirs = ['dist', 'src/assets', 'public'];
dirs.forEach(dir => {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
        console.log(`✅ Created directory: ${dir}`);
    }
});

// Copy assets to src directory
const assetsDir = path.join(__dirname, 'assets');
const srcAssetsDir = path.join(__dirname, 'src/assets');

if (fs.existsSync(assetsDir)) {
    if (!fs.existsSync(srcAssetsDir)) {
        fs.mkdirSync(srcAssetsDir, { recursive: true });
    }
    
    const files = fs.readdirSync(assetsDir);
    files.forEach(file => {
        const srcPath = path.join(assetsDir, file);
        const destPath = path.join(srcAssetsDir, file);
        
        if (fs.statSync(srcPath).isFile()) {
            fs.copyFileSync(srcPath, destPath);
            console.log(`✅ Copied asset: ${file}`);
        }
    });
}

// Create favicon files (placeholder)
const faviconSvg = `<svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="32" height="32" rx="8" fill="#667eea"/>
<path d="M8 12h16v2H8v-2zm0 4h16v2H8v-2zm0 4h12v2H8v-2z" fill="white"/>
</svg>`;

fs.writeFileSync(path.join(__dirname, 'src/assets/favicon.svg'), faviconSvg);
console.log('✅ Created favicon.svg');

console.log('\n🎉 Setup complete!');
console.log('\nNext steps:');
console.log('1. Run: npm install');
console.log('2. Run: npm run dev');
console.log('3. Customize your information in src/main.js and src/index.html');
console.log('4. Add your profile image to src/assets/');
console.log('\nHappy coding! 🚀');
