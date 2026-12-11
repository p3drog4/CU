#!/usr/bin/env node

import { spawn } from 'node:child_process';
import process from 'node:process';

const VERSION = '2.0.3';
const args = process.argv.slice(2);

function printHelp() {
  console.log(`\nChat Unificado para OBS v${VERSION}\n\nUso:\n  node ./bin/chat-unificado.js [opções]\n\nInstalação no Windows:\n  irm https://raw.githubusercontent.com/p3drog4/CU/main/install.ps1 | iex\n\nOpções:\n  --port <número>  Usa outra porta (padrão: 8000)\n  --no-open        Não abre o painel automaticamente\n  --help           Mostra esta ajuda\n  --version        Mostra a versão\n\nDurante a execução, pressione CTRL+C para encerrar o servidor.\n`);
}

if (args.includes('--help') || args.includes('-h')) {
  printHelp();
  process.exit(0);
}
if (args.includes('--version') || args.includes('-v')) {
  console.log(VERSION);
  process.exit(0);
}

const [major] = process.versions.node.split('.').map(Number);
if (major < 22) {
  console.error('\nO Chat Unificado requer Node.js 22 ou superior.');
  console.error('Instale Node.js LTS; Git não é necessário para o instalador oficial.\n');
  process.exit(1);
}

const portIndex = args.indexOf('--port');
if (portIndex !== -1) {
  const port = Number(args[portIndex + 1]);
  if (!Number.isInteger(port) || port < 1024 || port > 65535) {
    console.error('Porta inválida. Informe um número entre 1024 e 65535.');
    process.exit(1);
  }
  process.env.PORT = String(port);
}

const port = Number(process.env.PORT || 8000);
const panelUrl = `http://127.0.0.1:${port}/?painel`;
const obsUrl = `http://127.0.0.1:${port}/?obs`;

function openBrowser(url) {
  let command;
  let commandArgs;
  if (process.platform === 'win32') {
    command = 'cmd.exe';
    commandArgs = ['/d', '/s', '/c', `start "" "${url}"`];
  } else if (process.platform === 'darwin') {
    command = 'open';
    commandArgs = [url];
  } else {
    command = 'xdg-open';
    commandArgs = [url];
  }

  try {
    const child = spawn(command, commandArgs, {
      detached: true,
      stdio: 'ignore',
      windowsHide: true,
    });
    child.unref();
    child.on('error', () => {
      console.log(`\nNão foi possível abrir o navegador automaticamente. Acesse: ${panelUrl}`);
    });
  } catch {
    console.log(`\nAbra manualmente: ${panelUrl}`);
  }
}

console.log('\n==============================================');
console.log('          CHAT UNIFICADO PARA OBS');
console.log('==============================================');
console.log('Iniciando o servidor local...');

try {
  // O servidor existente continua sendo o responsável pela captura e distribuição.
  const { server } = await import('../src/server.mjs');

  await new Promise((resolve, reject) => {
    if (server.listening) return resolve();

    const timeout = setTimeout(() => {
      cleanup();
      reject(new Error('O servidor não confirmou a inicialização dentro do tempo esperado.'));
    }, 12000);

    const onListening = () => {
      cleanup();
      resolve();
    };
    const onError = (error) => {
      cleanup();
      reject(error);
    };
    function cleanup() {
      clearTimeout(timeout);
      server.off('listening', onListening);
      server.off('error', onError);
    }

    server.once('listening', onListening);
    server.once('error', onError);
  });

  console.log('\nChat Unificado iniciado com sucesso.');
  console.log(`Painel: ${panelUrl}`);
  console.log(`Fonte OBS: ${obsUrl}`);
  console.log('\nNo OBS, use a doca personalizada para controlar o painel e uma fonte Navegador para exibir o chat.');
  console.log('Mantenha esta janela aberta durante a transmissão.');
  console.log('Pressione CTRL+C para encerrar.\n');

  if (!args.includes('--no-open')) {
    setTimeout(() => openBrowser(panelUrl), 450);
  }
} catch (error) {
  console.error('\nNão foi possível iniciar o Chat Unificado.');
  if (error?.code === 'EADDRINUSE') {
    console.error(`A porta ${port} já está em uso. Feche outra instância ou tente: node ./bin/chat-unificado.js --port 8001`);
  } else {
    console.error(error?.message || error);
  }
  process.exitCode = 1;
}
