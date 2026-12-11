# Distribuição direta pelo GitHub — p3drog4/CU

A distribuição oficial do Chat Unificado é feita diretamente pelo repositório público GitHub. Não é necessário publicar o pacote no npm, criar conta npm, configurar `NPM_TOKEN` ou usar 2FA no npm.

## Comando de instalação

Requisitos: Node.js 22 ou superior, Git instalado e conexão com a internet.

```powershell
npx --yes --prefer-online github:p3drog4/CU
```

No Windows, instale Git for Windows em https://git-scm.com/download/win caso o comando `git` não esteja disponível. O `npx` usa o Git para clonar o repositório público, preparar as dependências e executar o bin `chat-unificado-obs`.

## O que acontece

1. O `npx` obtém o repositório `p3drog4/CU` usando Git.
2. O npm instala as dependências descritas no `package.json`.
3. O comando `bin/chat-unificado.js` inicia `src/server.mjs`.
4. O painel abre em `http://127.0.0.1:8000/?painel`.
5. A fonte do OBS usa `http://127.0.0.1:8000/?obs`.
6. A janela do terminal deve permanecer aberta durante a transmissão. `CTRL+C` encerra o servidor.

## Opções

```powershell
npx --yes --prefer-online github:p3drog4/CU --help
npx --yes --prefer-online github:p3drog4/CU --no-open
npx --yes --prefer-online github:p3drog4/CU --port 8001
```

## Atualização

Encerre o servidor atual com `CTRL+C` e execute novamente `npx --yes --prefer-online github:p3drog4/CU`. Para uma instalação reprodutível em versão marcada, use `npx --yes --prefer-online github:p3drog4/CU#v2.0.1` depois que a tag correspondente for criada.

## Arquivos e fluxos

- `bin/chat-unificado.js`: comando CLI.
- `src/server.mjs`: servidor HTTP/WebSocket e captura do YouTube.
- `public/chat-unificado.html`: painel e overlay.
- `website/index.html`: apresentação e instruções de instalação.
- `.github/workflows/ci.yml`: verificações automáticas, incluindo teste do especificador GitHub.
- `.github/workflows/pages.yml`: publicação do site.

O workflow de publicação npm foi removido intencionalmente. Não configure segredo `NPM_TOKEN`.

## Testes antes de divulgar

- [ ] Workflow de verificações verde.
- [ ] Instalação via npx GitHub em Windows com Node.js 22+ e Git.
- [ ] Painel e fonte OBS carregam.
- [ ] Twitch recebe mensagens.
- [ ] YouTube conecta e recebe mensagens em live pública.
- [ ] Filtros, estilos, membros e CSS funcionam.
- [ ] `CTRL+C` encerra o servidor.
- [ ] Site GitHub Pages apresenta o comando correto.

## Avisos

- A captura do YouTube depende de uma biblioteca não oficial e pode exigir manutenção se o YouTube mudar sua interface interna.
- O servidor permanece restrito a `127.0.0.1`.
- Não publique tokens, credenciais, logs privados ou arquivos de configuração locais.
