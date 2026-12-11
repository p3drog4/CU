import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { WebSocketServer, WebSocket } from 'ws';
import { LiveChat } from 'youtube-chat-next';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const HOST = '127.0.0.1';
export const PORT = Number(process.env.PORT || 8000);
const HTML_FILE = path.join(__dirname, '..', 'public', 'chat-unificado.html');

let liveChat = null;
let activeTarget = '';
let connected = false;
let connecting = false;
const clients = new Set();

function sendJson(res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(JSON.stringify(data));
}

function broadcast(data) {
  const payload = JSON.stringify(data);
  for (const client of clients) {
    if (client.readyState === WebSocket.OPEN) client.send(payload);
  }
}

function status(message, state = 'info') {
  const data = { kind: 'status', platform: 'youtube', state, message };
  console.log(`[YouTube] ${message}`);
  broadcast(data);
}

async function readBody(req) {
  let raw = '';
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > 32_768) throw new Error('Corpo da requisição muito grande.');
  }
  return raw ? JSON.parse(raw) : {};
}

function parseTarget(input) {
  const raw = String(input || '').trim();
  if (!raw) throw new Error('Informe o link ou ID de uma live do YouTube.');

  // Aceita URL de live/vídeo, youtu.be, handle, ID de vídeo ou ID de canal.
  try {
    const url = new URL(raw);
    const host = url.hostname.replace(/^www\./, '').toLowerCase();
    if (host === 'youtu.be') {
      const id = url.pathname.split('/').filter(Boolean)[0];
      if (id) return { liveId: id };
    }
    if (host.endsWith('youtube.com') || host === 'youtube-nocookie.com') {
      const handleMatch = url.pathname.match(/^\/@[^/]+/);
      if (handleMatch) return { handle: handleMatch[0] };
      const videoId = url.searchParams.get('v');
      if (videoId) return { liveId: videoId };
      const pathMatch = url.pathname.match(/^\/(?:live|shorts|embed)\/([^/?]+)/);
      if (pathMatch) return { liveId: pathMatch[1] };
      const channelMatch = url.pathname.match(/^\/channel\/(UC[^/]+)/);
      if (channelMatch) return { channelId: channelMatch[1] };
    }
  } catch {
    // Não é URL: o valor abaixo será tratado como identificador.
  }

  if (raw.startsWith('@')) return { handle: raw };
  if (/^UC[A-Za-z0-9_-]+$/.test(raw)) return { channelId: raw };
  return { liveId: raw };
}

function stopYouTube(reason = 'Captura interrompida.') {
  const previous = liveChat;
  liveChat = null;
  activeTarget = '';
  connected = false;
  connecting = false;
  if (previous) {
    try { previous.stop(reason); } catch (error) {
      console.warn('[YouTube] Erro ao parar captura:', error?.message || error);
    }
  }
}

function startYouTube(input) {
  const target = parseTarget(input);
  const targetKey = JSON.stringify(target);

  if (targetKey === activeTarget && (connected || connecting)) {
    status(connected ? 'Captura do YouTube já está conectada.' : 'Conexão do YouTube em andamento.');
    return;
  }

  stopYouTube('Trocando a transmissão monitorada.');
  const instance = new LiveChat(target, 1000, 'live');
  liveChat = instance;
  activeTarget = targetKey;
  connecting = true;
  connected = false;
  status('Conectando ao chat do YouTube…', 'connecting');

  instance.on('start', (liveId) => {
    if (liveChat !== instance) return;
    connected = true;
    connecting = false;
    status(`Chat do YouTube conectado (live ${liveId}).`, 'connected');
  });

  instance.on('chat', (item) => {
    if (liveChat !== instance) return;
    const author = item.author || {};
    const message = Array.isArray(item.message)
      ? item.message.map((part) => ('text' in part ? part.text : (part.emojiText || part.alt || ''))).join('')
      : String(item.message || '');
    const stamp = item.timestamp instanceof Date
      ? item.timestamp.toISOString()
      : (item.timestamp ? new Date(item.timestamp).toISOString() : new Date().toISOString());

    broadcast({
      kind: 'chat',
      platform: 'youtube',
      user: String(author.name || 'YouTube'),
      text: message,
      time: stamp,
      color: '',
      badges: {
        isMod: !!item.isModerator,
        isSub: !!item.isMembership,
        // O HTML atual usa isVerified para desenhar o selo de proprietário/Streamer.
        isVerified: !!item.isOwner,
      },
    });
  });

  instance.on('end', (reason) => {
    if (liveChat !== instance) return;
    connected = false;
    connecting = false;
    status(`A captura do YouTube foi encerrada${reason ? `: ${reason}` : '.'}`, 'disconnected');
  });

  instance.on('error', (error) => {
    if (liveChat !== instance) return;
    connected = false;
    connecting = false;
    status(`Erro no YouTube: ${error?.message || error}`, 'error');
  });

  // A API HTTP responde sem esperar a inicialização terminar; o resultado chega pelo WebSocket.
  void instance.start().then((ok) => {
    if (liveChat !== instance) return;
    if (!ok) {
      connecting = false;
      connected = false;
      status('Não foi possível iniciar o chat. Confira se a transmissão está ao vivo e tem chat habilitado.', 'error');
    }
  }).catch((error) => {
    if (liveChat !== instance) return;
    connecting = false;
    connected = false;
    status(`Falha ao iniciar o YouTube: ${error?.message || error}`, 'error');
  });
}

export const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://${HOST}:${PORT}`);

  if (req.method === 'GET' && (url.pathname === '/' || url.pathname === '/chat-unificado.html')) {
    try {
      const html = await fs.readFile(HTML_FILE);
      res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-store',
      });
      res.end(html);
    } catch (error) {
      sendJson(res, 500, { ok: false, error: `Não foi possível abrir o HTML: ${error.message}` });
    }
    return;
  }

  if (req.method === 'GET' && url.pathname === '/api/state') {
    sendJson(res, 200, {
      youtube: {
        channel: activeTarget,
        connected,
        connecting,
      },
    });
    return;
  }

  if (req.method === 'POST' && url.pathname === '/api/connect') {
    try {
      const body = await readBody(req);
      if (String(body.platform || 'youtube') !== 'youtube') {
        sendJson(res, 400, { ok: false, error: 'Este servidor integrado recebe somente o YouTube. A Twitch continua sendo capturada pelo HTML.' });
        return;
      }
      startYouTube(body.channel);
      sendJson(res, 200, { ok: true, platform: 'youtube', state: 'connecting' });
    } catch (error) {
      sendJson(res, 400, { ok: false, error: error?.message || String(error) });
    }
    return;
  }

  if (req.method === 'POST' && url.pathname === '/api/disconnect') {
    stopYouTube('Desconectado pelo painel.');
    status('YouTube desconectado.', 'disconnected');
    sendJson(res, 200, { ok: true, platform: 'youtube' });
    return;
  }

  sendJson(res, 404, { ok: false, error: 'Rota não encontrada.' });
});

const wss = new WebSocketServer({ noServer: true });
wss.on('connection', (socket) => {
  clients.add(socket);
  socket.send(JSON.stringify({
    kind: 'status',
    platform: 'youtube',
    state: connected ? 'connected' : (connecting ? 'connecting' : 'idle'),
    message: connected ? 'Chat do YouTube conectado.' : (connecting ? 'Conexão do YouTube em andamento.' : 'Aguardando conexão do YouTube.'),
  }));
  socket.on('close', () => clients.delete(socket));
  socket.on('error', (error) => console.warn('[WebSocket] Cliente:', error.message));
});

server.on('upgrade', (req, socket, head) => {
  const pathname = new URL(req.url || '/', `http://${HOST}:${PORT}`).pathname;
  if (pathname !== '/chat') {
    socket.destroy();
    return;
  }
  wss.handleUpgrade(req, socket, head, (client) => wss.emit('connection', client, req));
});

server.on('error', (error) => {
  if (error?.code === 'EADDRINUSE') {
    console.error(`
A porta ${PORT} já está sendo usada por outro programa.`);
    console.error('Feche outra janela do Chat Unificado e tente abrir novamente.');
  } else {
    console.error('Não foi possível iniciar o servidor:', error?.message || error);
  }
  process.exitCode = 1;
});

server.listen(PORT, HOST, () => {
  console.log('================================================');
  console.log(' CHAT UNIFICADO — SERVIDOR LOCAL');
  console.log(` Painel: http://${HOST}:${PORT}/?painel`);
  console.log(` OBS:    http://${HOST}:${PORT}/?obs`);
  console.log(' Twitch: captura direta pelo HTML');
  console.log(' YouTube: captura local via youtube-chat-next');
  console.log(' Mantenha esta janela aberta durante a live.');
  console.log('================================================');
});

function shutdown() {
  stopYouTube('Servidor encerrado.');
  for (const client of clients) client.close();
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(0), 1500).unref();
}
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
