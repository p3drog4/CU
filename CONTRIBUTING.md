# Como contribuir

Obrigado pelo interesse em contribuir com o Chat Unificado.

## Antes de abrir uma issue

- Verifique se já existe uma issue semelhante.
- Informe a versão do Chat Unificado, Node.js, sistema operacional e versão do OBS.
- Remova nomes de usuário, URLs privadas e qualquer dado pessoal de capturas de tela e logs.

## Pull requests

1. Crie uma branch a partir de `main`.
2. Faça alterações pequenas e objetivas.
3. Execute `npm run check`.
4. Execute `npm pack --dry-run` e confira se o pacote contém apenas os arquivos necessários para a instalação via GitHub.
5. Descreva o comportamento anterior, o comportamento esperado e como testou. Não adicione tokens, credenciais ou dependências de publicação npm.

Não inclua `node_modules`, arquivos `.runtime`, tokens, credenciais ou configurações locais.

## Compatibilidade

Preserve o formato normalizado de mensagens usado pela interface e evite mudanças que quebrem os modos `?painel` e `?obs`.
