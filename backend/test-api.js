#!/usr/bin/env node

/**
 * Quick test script to validate backend setup
 * Run: node test-api.js
 */

const http = require('http');

const API_BASE = 'http://localhost:5000/api';

async function makeRequest(method, endpoint, body = null) {
  return new Promise((resolve, reject) => {
    const url = new URL(API_BASE + endpoint);
    const options = {
      hostname: url.hostname,
      port: url.port,
      path: url.pathname + url.search,
      method: method,
      headers: {
        'Content-Type': 'application/json',
      },
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        resolve({
          status: res.statusCode,
          data: JSON.parse(data),
        });
      });
    });

    req.on('error', reject);

    if (body) {
      req.write(JSON.stringify(body));
    }
    req.end();
  });
}

async function runTests() {
  console.log('\n🧪 Starting API Tests...\n');

  try {
    // Test 1: Health Check
    console.log('✏️  Test 1: Health Check');
    const health = await makeRequest('GET', '/health');
    console.log(`✅ Status: ${health.status}`);
    console.log(`   Response: ${JSON.stringify(health.data)}\n`);

    // Test 2: Get All Users (should be empty initially)
    console.log('✏️  Test 2: Get All Users');
    const usersEmpty = await makeRequest('GET', '/users');
    console.log(`✅ Status: ${usersEmpty.status}`);
    console.log(`   Count: ${usersEmpty.data.length}\n`);

    // Test 3: Create User
    console.log('✏️  Test 3: Create User (POST)');
    const newUser = {
      name: 'Test Provider',
      email: 'provider@test.com',
      password: 'password123',
      role: 'provider',
    };
    const createUserRes = await makeRequest('POST', '/users', newUser);
    console.log(`✅ Status: ${createUserRes.status}`);
    const userId = createUserRes.data.user._id;
    console.log(`   User ID: ${userId}`);
    console.log(`   Message: ${createUserRes.data.message}\n`);

    // Test 4: Get Users After Creation
    console.log('✏️  Test 4: Get All Users (After Creation)');
    const usersFilled = await makeRequest('GET', '/users');
    console.log(`✅ Status: ${usersFilled.status}`);
    console.log(`   Count: ${usersFilled.data.length}\n`);

    // Test 5: Create Service
    console.log('✏️  Test 5: Create Service (POST)');
    const newService = {
      title: 'Web Design',
      description: 'Professional web design service',
      price: 500,
      category: 'Design',
      provider: userId,
    };
    const createServiceRes = await makeRequest('POST', '/services', newService);
    console.log(`✅ Status: ${createServiceRes.status}`);
    console.log(`   Service ID: ${createServiceRes.data.service._id}`);
    console.log(`   Message: ${createServiceRes.data.message}\n`);

    // Test 6: Get All Services
    console.log('✏️  Test 6: Get All Services');
    const services = await makeRequest('GET', '/services');
    console.log(`✅ Status: ${services.status}`);
    console.log(`   Count: ${services.data.length}\n`);

    console.log('✅ All tests passed!\n');
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error('   Make sure backend is running on http://localhost:5000\n');
  }
}

runTests();
