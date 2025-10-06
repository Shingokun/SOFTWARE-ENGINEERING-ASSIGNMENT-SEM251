#!/usr/bin/env node

const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

// Read .env file
const envPath = path.join(__dirname, '.env');
const envVars = {};

if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  envContent.split('\n').forEach(line => {
    const [key, value] = line.split('=');
    if (key && value) {
      envVars[key.trim()] = value.trim();
    }
  });
}

// Get PORT from .env or default to 3000
const port = envVars.PORT || 3000;

console.log(`🚀 Starting live-server on port ${port}...`);

// Spawn live-server with dynamic port
const args = [
  'src/views',
  `--port=${port}`,
  '--mount=/public:src/public'
];

const liveServer = spawn('live-server', args, {
  stdio: 'inherit',
  shell: true
});

liveServer.on('error', (err) => {
  console.error('Failed to start live-server:', err);
});

liveServer.on('close', (code) => {
  console.log(`Live-server exited with code ${code}`);
});