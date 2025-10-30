const bcrypt = require('bcryptjs');

// Test login credentials
const email = 'ad9002500@gmail.com';
const password = 'As120340560';

console.log('Testing login with credentials:');
console.log('Email:', email);
console.log('Password:', password);

// Hash a test password to see what it looks like
bcrypt.hash(password, 10, (err, hashedPassword) => {
  if (err) {
    console.error('Error hashing password:', err);
    return;
  }
  
  console.log('Hashed password would look like:', hashedPassword);
});