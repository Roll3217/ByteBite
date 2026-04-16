const { spawn } = require('child_process');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');

const createNpmProcess = (name, npmArgs, cwd) => {
  if (process.platform === 'win32') {
    return {
      name,
      command: 'cmd.exe',
      args: ['/d', '/s', '/c', ['npm', ...npmArgs].join(' ')],
      cwd
    };
  }

  return {
    name,
    command: 'npm',
    args: npmArgs,
    cwd
  };
};

const processes = [
  createNpmProcess('backend', ['run', 'dev'], path.join(rootDir, 'backend')),
  createNpmProcess('frontend', ['run', 'dev', '--', '--host', '0.0.0.0'], path.join(rootDir, 'frontend'))
];

const children = processes.map(({ name, command, args, cwd }) => {
  const child = spawn(command, args, {
    cwd,
    stdio: ['ignore', 'pipe', 'pipe'],
    shell: false
  });

  child.stdout.on('data', (data) => {
    process.stdout.write(`[${name}] ${data}`);
  });

  child.stderr.on('data', (data) => {
    process.stderr.write(`[${name}] ${data}`);
  });

  child.on('exit', (code) => {
    if (code !== 0 && code !== null) {
      console.error(`${name} exited with code ${code}`);
    }
  });

  return child;
});

const stopAll = () => {
  children.forEach((child) => {
    if (!child.killed) {
      child.kill();
    }
  });
};

process.on('SIGINT', () => {
  stopAll();
  process.exit();
});

process.on('SIGTERM', () => {
  stopAll();
  process.exit();
});
