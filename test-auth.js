// Simple script to test authentication
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

async function testRegisterAndLogin() {
  const baseUrl = 'http://localhost:3010';
  
  try {
    console.log('Testing user registration...');
    const registerResponse = await fetch(`${baseUrl}/api/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123'
      })
    });
    
    const registerResult = await registerResponse.json();
    console.log('Registration result:', registerResult);
    
    if (registerResponse.ok) {
      console.log('\nTesting user login...');
      const loginResponse = await fetch(`${baseUrl}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: 'test@example.com',
          password: 'password123'
        })
      });
      
      const loginResult = await loginResponse.json();
      console.log('Login result:', loginResult);
    }
    
  } catch (error) {
    console.error('Test error:', error);
  }
}

testRegisterAndLogin();