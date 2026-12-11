import { server, HOST, PORT } from '../src/server.mjs';

const waitListening = () => server.listening
  ? Promise.resolve()
  : new Promise((resolve, reject) => {
      server.once('listening', resolve);
      server.once('error', reject);
    });

try {
  await waitListening();
  const base = `http://${HOST}:${PORT}`;

  const stateResponse = await fetch(`${base}/api/state`);
  if (!stateResponse.ok) throw new Error(`/api/state retornou HTTP ${stateResponse.status}`);
  const state = await stateResponse.json();
  if (!state.youtube || typeof state.youtube.connected !== 'boolean') {
    throw new Error('Resposta de /api/state fora do formato esperado.');
  }

  const panelResponse = await fetch(`${base}/?painel`);
  if (!panelResponse.ok) throw new Error(`Painel retornou HTTP ${panelResponse.status}`);
  const panelHtml = await panelResponse.text();
  if (!panelHtml.toLowerCase().includes('<!doctype html')) {
    throw new Error('O painel não retornou um documento HTML válido.');
  }

  const overlayResponse = await fetch(`${base}/?obs`);
  if (!overlayResponse.ok) throw new Error(`Fonte OBS retornou HTTP ${overlayResponse.status}`);

  console.log('Smoke test aprovado: servidor, /api/state, painel e fonte OBS responderam.');
} finally {
  await new Promise((resolve) => server.close(resolve));
}
