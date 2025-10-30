const fs = require('fs');
const path = require('path');
const { minify } = require('terser');
const CleanCSS = require('clean-css');

// Function to minify JavaScript files with advanced obfuscation
async function minifyJS(inputPath, outputPath) {
  try {
    const code = fs.readFileSync(inputPath, 'utf8');
    const result = await minify(code, {
      compress: {
        drop_console: true, // Remove console.log statements
        drop_debugger: true, // Remove debugger statements
        pure_funcs: ['console.info', 'console.debug'], // Remove specific console functions
        booleans: true,
        collapse_vars: true,
        comparisons: true,
        conditionals: true,
        dead_code: true,
        evaluate: true,
        hoist_funs: true,
        hoist_vars: true,
        if_return: true,
        join_vars: true,
        loops: true,
        properties: true,
        reduce_vars: true,
        sequences: true,
        side_effects: true,
        switches: true,
        toplevel: true,
        typeofs: true,
        unsafe: true,
        unsafe_comps: true,
        unsafe_math: true,
        unsafe_proto: true,
        unsafe_regexp: true,
        unused: true,
        warnings: true
      },
      mangle: {
        properties: {
          regex: /^_/,
        },
        reserved: ['$', 'jQuery', 'angular'] // Reserve common library names
      },
      output: {
        comments: false, // Remove comments
        beautify: false, // Minify the output
        preamble: '// Copyright (c) Otrujjah Perfume Store. All rights reserved.'
      },
      toplevel: true,
      nameCache: {}
    });
    
    fs.writeFileSync(outputPath, result.code);
    console.log(`Minified and obfuscated ${inputPath} -> ${outputPath}`);
  } catch (error) {
    console.error(`Error minifying ${inputPath}:`, error);
  }
}

// Function to minify CSS files
function minifyCSS(inputPath, outputPath) {
  try {
    const source = fs.readFileSync(inputPath, 'utf8');
    const result = new CleanCSS({
      level: 2,
      compatibility: '*',
      advanced: true
    }).minify(source);
    
    fs.writeFileSync(outputPath, result.styles);
    console.log(`Minified ${inputPath} -> ${outputPath}`);
  } catch (error) {
    console.error(`Error minifying ${inputPath}:`, error);
  }
}

// Function to update HTML files to use minified assets
function updateHTMLFiles() {
  try {
    // Update client index.html
    let clientIndex = fs.readFileSync('../client/index.html', 'utf8');
    clientIndex = clientIndex.replace('assets/style.css', 'assets/style.min.css');
    clientIndex = clientIndex.replace('assets/main.js', 'assets/main.min.js');
    fs.writeFileSync('../client/index.html', clientIndex);
    
    // Update all client HTML files
    const clientHtmlFiles = [
      'aris.html', 'arosa.html', 'auth-diagnostic.html', 'car.html', 
      'checkout.html', 'favoret.html', 'gifts.html', 'index.html', 
      'login.html', 'mens.html', 'monaspa.html', 'occasions.html', 
      'orders.html', 'product.html', 'profile.html', 'register.html', 
      'summer.html', 'winter.html', 'women.html'
    ];
    
    clientHtmlFiles.forEach(file => {
      const filePath = `../client/${file}`;
      if (fs.existsSync(filePath)) {
        let content = fs.readFileSync(filePath, 'utf8');
        if (content.includes('assets/style.css')) {
          content = content.replace('assets/style.css', 'assets/style.min.css');
        }
        if (content.includes('assets/main.js')) {
          content = content.replace('assets/main.js', 'assets/main.min.js');
        }
        fs.writeFileSync(filePath, content);
      }
    });
    
    // Update admin HTML files
    const adminHtmlFiles = [
      'index.html', 'products.html', 'orders.html', 'customers.html', 'login.html'
    ];
    
    adminHtmlFiles.forEach(file => {
      const filePath = `../admin/${file}`;
      if (fs.existsSync(filePath)) {
        let content = fs.readFileSync(filePath, 'utf8');
        if (content.includes('assets/style.css')) {
          content = content.replace('assets/style.css', 'assets/style.min.css');
        }
        if (content.includes('assets/main.js')) {
          content = content.replace('assets/main.js', 'assets/main.min.js');
        }
        fs.writeFileSync(filePath, content);
      }
    });
    
    console.log('Updated HTML files to use minified assets');
  } catch (error) {
    console.error('Error updating HTML files:', error);
  }
}

// Minify client assets
console.log('Minifying client assets...');
minifyJS('../client/assets/main.js', '../client/assets/main.min.js');
minifyCSS('../client/assets/style.css', '../client/assets/style.min.css');

// Minify admin assets
console.log('Minifying admin assets...');
minifyJS('../admin/assets/main.js', '../admin/assets/main.min.js');
minifyCSS('../admin/assets/style.css', '../admin/assets/style.min.css');

// Update HTML files to use minified assets
console.log('Updating HTML files...');
updateHTMLFiles();

console.log('Build process completed!');