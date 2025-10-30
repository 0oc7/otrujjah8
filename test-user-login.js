const axios = require('axios');

async function testLogin() {
  try {
    console.log('Testing login with test user credentials...');
    
    const response = await axios.post('http://localhost:3000/api/auth/login', {
      email: 'test@example.com',
      password: 'password123'
    });
    
    console.log('Login response:', response.data);
    
    if (response.data.token) {
      console.log('✅ Login successful!');
      console.log('Token:', response.data.token);
      console.log('User ID:', response.data.userId);
      console.log('Username:', response.data.username);
      console.log('Email:', response.data.email);
      console.log('Role:', response.data.role);
      
      // Test creating an order with the token
      console.log('\nTesting order creation...');
      const orderResponse = await axios.post('http://localhost:3000/api/orders', {
        user_id: response.data.userId,
        products: [{id: 1, name: 'Test Perfume', price: 100, quantity: 1}],
        total_amount: 150.00,
        shipping_address: {
          first_name: 'Test',
          last_name: 'User',
          phone: '01234567890',
          governorate: 'Cairo',
          city: 'Cairo',
          address: 'Test Address'
        },
        payment_method: 'cod'
      }, {
        headers: {
          'Authorization': `Bearer ${response.data.token}`
        }
      });
      
      console.log('Order creation response:', orderResponse.data);
    }
  } catch (error) {
    console.error('❌ Error:', error.response ? error.response.data : error.message);
  }
}

testLogin();