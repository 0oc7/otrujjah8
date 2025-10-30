const fs = require('fs');
const path = require('path');

// Simply copy files without minification for debugging
console.log('🔧 Creating debug builds (unminified for troubleshooting)...\n');

try {
    // Copy client files
    const clientJsSource = path.join(__dirname, '../client/assets/main.js');
    const clientJsDest = path.join(__dirname, '../client/assets/main.min.js');
    const clientCssSource = path.join(__dirname, '../client/assets/style.css');
    const clientCssDest = path.join(__dirname, '../client/assets/style.min.css');
    
    fs.copyFileSync(clientJsSource, clientJsDest);
    fs.copyFileSync(clientCssSource, clientCssDest);
    console.log('✅ Client files copied (unminified)');
    console.log(`   - ${clientJsSource} → ${clientJsDest}`);
    console.log(`   - ${clientCssSource} → ${clientCssDest}`);

    // Copy admin files
    const adminJsSource = path.join(__dirname, '../admin/assets/main.js');
    const adminJsDest = path.join(__dirname, '../admin/assets/main.min.js');
    const adminCssSource = path.join(__dirname, '../admin/assets/style.css');
    const adminCssDest = path.join(__dirname, '../admin/assets/style.min.css');
    
    fs.copyFileSync(adminJsSource, adminJsDest);
    fs.copyFileSync(adminCssSource, adminCssDest);
    console.log('✅ Admin files copied (unminified)');
    console.log(`   - ${adminJsSource} → ${adminJsDest}`);
    console.log(`   - ${adminCssSource} → ${adminCssDest}`);

    console.log('\n✅ Debug build complete!');
    console.log('📝 All .min files are now unminified copies with console.log statements intact.');
    console.log('🔍 This will help you debug issues in the browser console.');
    console.log('\n💡 To use production minified files, run: node build.js');
} catch (error) {
    console.error('❌ Error during debug build:', error.message);
    process.exit(1);
}

