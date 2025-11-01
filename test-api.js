import fetch from 'node-fetch';

const BASE_URL = 'http://localhost:3000';
let authToken = '';
let resetToken = '';

const testEmail = `test${Date.now()}@example.com`;
const testPassword = 'testPassword123';
const newPassword = 'newPassword456';

async function testSignup() {
  console.log('\n=== Testing Signup ===');
  const response = await fetch(`${BASE_URL}/api/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      firstName: 'Test',
      lastName: 'User',
      email: testEmail,
      password: testPassword
    })
  });

  const data = await response.json();
  console.log('Status:', response.status);
  console.log('Response:', data);
  return response.status === 201;
}

async function testLogin() {
  console.log('\n=== Testing Login ===');
  const response = await fetch(`${BASE_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: testEmail,
      password: testPassword
    })
  });

  const data = await response.json();
  console.log('Status:', response.status);
  console.log('Response:', data);

  if (response.status === 200 && data.token) {
    authToken = data.token;
    return true;
  }
  return false;
}

async function testGetUserDetails() {
  console.log('\n=== Testing Get User Details ===');
  const response = await fetch(`${BASE_URL}/api/auth/me`, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${authToken}`
    }
  });

  const data = await response.json();
  console.log('Status:', response.status);
  console.log('Response:', data);
  return response.status === 200;
}

async function testForgotPassword() {
  console.log('\n=== Testing Forgot Password ===');
  const response = await fetch(`${BASE_URL}/api/auth/forgot-password`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: testEmail
    })
  });

  const data = await response.json();
  console.log('Status:', response.status);
  console.log('Response:', data);
  return response.status === 200;
}

async function runTests() {
  console.log('Starting API Tests...');
  console.log(`Test email: ${testEmail}`);

  try {
    const signupSuccess = await testSignup();
    if (!signupSuccess) {
      console.error('❌ Signup test failed');
      return;
    }
    console.log('✅ Signup test passed');

    const loginSuccess = await testLogin();
    if (!loginSuccess) {
      console.error('❌ Login test failed');
      return;
    }
    console.log('✅ Login test passed');

    const getUserSuccess = await testGetUserDetails();
    if (!getUserSuccess) {
      console.error('❌ Get user details test failed');
      return;
    }
    console.log('✅ Get user details test passed');

    const forgotPasswordSuccess = await testForgotPassword();
    if (!forgotPasswordSuccess) {
      console.error('❌ Forgot password test failed');
      return;
    }
    console.log('✅ Forgot password test passed');

    console.log('\n=== All Tests Passed ===');
    console.log('Note: Check server console for reset password link');
    console.log('To test password reset, copy the token from the link and use the reset-password endpoint');

  } catch (error) {
    console.error('Test error:', error);
  }
}

runTests();
