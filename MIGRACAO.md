# Migração e publicação — repositório p3drog4/CU

Este pacote reúne o código da aplicação e a configuração para distribuir o comando `chat-unificado-obs` pelo npm. O repositório GitHub já existe: https://github.com/p3drog4/CU. **O pacote npm ainda não está publicado**, portanto o comando `npx` só funcionará depois da publicação.

## 1. Identidades oficiais

- Repositório GitHub: https://github.com/p3drog4/CU
- URL Git: https://github.com/p3drog4/CU.git
- Nome de pacote npm pretendido: `chat-unificado-obs` (disponibilidade ainda precisa ser conferida no npm).
- Comando pretendido: `npx --yes chat-unificado-obs@latest`

O nome do repositório (`CU`) e o nome do pacote npm (`chat-unificado-obs`) são independentes.

## 2. Enviar os arquivos para o repositório existente

1. Extraia este pacote ZIP em uma pasta.
2. Clone o repositório existente: `git clone https://github.com/p3drog4/CU.git`.
3. Copie **todo o conteúdo** desta pasta extraída para dentro da pasta `CU` clonada, incluindo a pasta oculta `.github`. Substitua os arquivos de documentação/configuração que já existirem. Preserve a pasta `.git` criada pelo `git clone`; não copie nem apague uma pasta `.git` da distribuição.
4. Abra um terminal na pasta clonada e execute:

```powershell
npm install
npm run check
npm pack --dry-run
git status
git add .
git commit -m "Adicionar aplicação Chat Unificado"
git push origin main
```

O `npm install` cria o `package-lock.json` com as resoluções reais do registry no seu ambiente. Inclua esse arquivo no commit. Não gere lockfile manualmente.

## 3. Confirmar o nome no npm e publicar

Antes de publicar, verifique se `chat-unificado-obs` está disponível no npm. Se estiver ocupado, escolha outro nome e atualize `package.json`, README, website e comando de instalação.

Depois, crie/autentique sua conta npm e publique a primeira versão:

```powershell
npm login
npm publish --access public
```

A publicação só deve ser considerada concluída quando a página `https://www.npmjs.com/package/chat-unificado-obs` estiver acessível e o teste abaixo funcionar em uma pasta limpa:

```powershell
npx --yes chat-unificado-obs@latest
```

## 4. Configurar publicações futuras pelo GitHub Actions

O workflow `.github/workflows/publish-npm.yml` está preparado para publicar quando uma GitHub Release for criada. Configure o segredo `NPM_TOKEN` no repositório `p3drog4/CU` com uma credencial de publicação npm apropriada. Teste o workflow antes de depender dele para releases públicas.

Para cada versão: atualize `version` no `package.json`, registre mudanças no `CHANGELOG.md`, faça push, crie uma tag correspondente (por exemplo `v2.0.1`) e publique a release.

## 5. Publicar o site pelo GitHub Pages

Em `Settings → Pages`, selecione publicação por GitHub Actions. O workflow `pages.yml` publica o conteúdo de `website/`. O botão GitHub do site já aponta para `https://github.com/p3drog4/CU`.

## 6. Testes obrigatórios antes de divulgar

- [ ] Instalação via `npx` em um Windows limpo com Node.js 22 ou superior.
- [ ] Painel abre automaticamente.
- [ ] Painel e fonte Navegador do OBS carregam o HTML local.
- [ ] Twitch recebe mensagens.
- [ ] YouTube conecta e recebe mensagens em uma live pública.
- [ ] Filtros de bots/comandos funcionam.
- [ ] Estilos, membros, presets, CSS e efeitos continuam funcionando.
- [ ] `CTRL+C` encerra o servidor.
- [ ] O pacote npm pode ser executado em uma pasta limpa.

## 7. Avisos

- Não publique `.env`, tokens, credenciais, logs privados, `node_modules` ou dados locais.
- A captura do YouTube usa `youtube-chat-next`, que depende de interfaces internas não oficiais do YouTube e pode exigir manutenção quando a plataforma mudar.
- O servidor deve permanecer vinculado a `127.0.0.1`; não o exponha à rede sem controles adicionais.
- O nome npm ainda não foi confirmado como disponível.
