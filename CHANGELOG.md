# Histórico de alterações

## 2.0.1 — distribuição direta pelo GitHub

- Substituída a instalação via pacote npm publicado por instalação direta com `npx github:p3drog4/CU`.
- Removidas as instruções e o workflow de publicação npm; não é necessário conta npm, NPM_TOKEN ou 2FA npm.
- Atualizados site, README, guia de migração e ajuda da CLI para informar Node.js e Git como requisitos.
- Mantidos o servidor, os adaptadores de captura e o HTML do painel/overlay.

## 2.0.0 — preparação inicial da distribuição

- Adicionada CLI para iniciar o servidor e abrir o painel.
- Organizado o código em `bin/`, `src/`, `public/` e `website/`.
- Mantido o servidor e o HTML existentes como base funcional.
