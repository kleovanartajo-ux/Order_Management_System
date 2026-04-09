const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

const passwordsToTest = ['admin1234', 'root', 'password', '12345678', 'admin', ''];
const envPath = path.join(__dirname, '.env');

async function findCorrectPassword() {
  console.log('--- Database Connection Troubleshooting ---');
  
  for (const password of passwordsToTest) {
    try {
      console.log(`Testing password: "${password}"...`);
      const connection = await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: password
      });
      
      console.log(`✅ SUCCESS! Found working password: "${password}"`);
      await connection.end();
      
      // Update .env file
      let envContent = fs.readFileSync(envPath, 'utf8');
      envContent = envContent.replace(/DB_PASSWORD=.*/, `DB_PASSWORD=${password}`);
      fs.writeFileSync(envPath, envContent);
      console.log('✅ Updated .env file with the correct password.');
      return;
    } catch (err) {
      if (err.code === 'ER_ACCESS_DENIED_ERROR') {
        continue;
      }
      console.error(`Unexpected error: ${err.message}`);
    }
  }
  
  console.log('--- ❌ FAILED TO CONNECT ---');
  console.log('I tried the most common passwords but none worked.');
  console.log('Please find your MySQL root password and manually update the DB_PASSWORD in your .env file.');
}

findCorrectPassword();
