const fs = require('fs');

// Read the main.js file
let content = fs.readFileSync('client/assets/main.js', 'utf8');

// Fix the duplicate CONFIG lines
content = content.replace(
  /(\s+PAGE_TRANSITION_DELAY: 2000,\s+\/\/ Increased from 1500ms to 2000ms \(2 seconds\)\s+SUCCESS_MESSAGE_DURATION: 3500\s+\/\/ Increased from 2500ms to 3500ms \(3\.5 seconds\)\s*\};\s*)\s*PAGE_TRANSITION_DELAY: 1500,\s*SUCCESS_MESSAGE_DURATION: 2500\s*\};/,
  '$1'
);

// Write the fixed content back to the file
fs.writeFileSync('client/assets/main.js', content);

console.log('Fixed duplicate CONFIG lines in main.js');