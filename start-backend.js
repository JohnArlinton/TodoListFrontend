const { spawn } = require('child_process');
const path = require('path');


const backendPath = path.join(__dirname, '..', 'TodoListBackend', 'src', 'TodoListBackend.API');

console.log('Starting backend server...');
console.log('Backend path:', backendPath);


const backend = spawn('dotnet', ['run'], {
  cwd: backendPath,
  stdio: 'inherit',
  shell: true
});

backend.on('error', (error) => {
  console.error('Failed to start backend server:', error);
  process.exit(1);
});

backend.on('close', (code) => {
  console.log(`Backend server exited with code ${code}`);
  process.exit(code);
});


process.on('SIGINT', () => {
  console.log('Terminating backend server...');
  backend.kill('SIGINT');
});

process.on('SIGTERM', () => {
  console.log('Terminating backend server...');
  backend.kill('SIGTERM');
});