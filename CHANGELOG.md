# Changelog

## 2.0.3 — instalação direta por HTTPS (Windows)

- Adicionado `install.ps1` na raiz do repositório como instalador oficial.
- A instalação baixa o arquivo ZIP da branch `main` diretamente por HTTPS; Git não é necessário no computador do usuário final.
- O instalador confere Node.js 22+, instala dependências e cria atalhos na Área de Trabalho e no Menu Iniciar.
- Site, README e instruções passam a usar o mesmo comando PowerShell.
- Mantidos os adaptadores de captura, o servidor, os filtros e a interface do OBS.
- A distribuição não depende de publicação npm nem de conta npm/2FA.

## 2.0.2 — preparação do instalador GitHub

- Criado o instalador PowerShell que baixa o repositório por HTTPS.
- Adicionada verificação de sintaxe PowerShell no workflow do Windows.

## 2.0.1 — tentativa anterior de distribuição direta

- Introduzida uma instalação baseada em `npx github:` que exigia Git no computador do usuário.
- Essa abordagem foi substituída pela instalação por HTTPS em 2.0.3.

## 2.0.0 — preparação inicial da distribuição

- Adicionada CLI para iniciar o servidor e abrir o painel.
- Organizado o código em `bin/`, `src/`, `public/` e `website/`.
- Mantido o servidor e o HTML existentes como base funcional.
