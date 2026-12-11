# Changelog

## 2.0.3 — 2026-12-11

- Corrigida a página de instalação para usar o instalador PowerShell hospedado no GitHub.
- Removida a dependência de Git para usuários finais.
- Corrigidos os metadados do repositório e bloqueada publicação npm acidental.
- Reforçada a validação da porta padrão no instalador.
- Atualizadas as instruções de primeira instalação, uso diário e atualização.

## 2.0.2 — 2026-12-11

- Substitui a instalação `npx github:` por instalador PowerShell que baixa o ZIP público via HTTPS.
- Remove a necessidade de Git no computador do usuário final.
- Cria atalhos na Área de Trabalho e no Menu Iniciar.
- Atualiza as instruções do site e da documentação.
- Marca o pacote como privado para evitar publicação npm acidental.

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
