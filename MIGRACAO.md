# Checklist de publicação GitHub + npm

Este pacote está preparado para ser publicado, mas ainda não está publicado. Não divulgue o comando `npx` como funcional até concluir o checklist abaixo.

## 1. Identidade do repositório

- [ ] Criar um repositório público `chat-unificado-obs` no GitHub.
- [ ] Substituir `SEU_USUARIO` em `package.json` e `README.md`.
- [ ] Substituir `SEU_USUARIO` no botão GitHub de `website/index.html`.
- [ ] Confirmar a titularidade/direito de distribuição do código e manter/ajustar a licença MIT.
- [ ] Verificar disponibilidade do nome `chat-unificado-obs` no npm. Se estiver ocupado, alterar o nome em `package.json`, no README e no site.

## 2. Primeiro envio ao GitHub

Na pasta raiz deste projeto:

```bash
git init
git add .
git commit -m "Preparar primeira versão pública"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/chat-unificado-obs.git
git push -u origin main
```

## 3. Testar e publicar no npm

Instale Node.js 22 ou superior, depois execute:

```bash
npm install
npm run check
npm pack --dry-run
npm login
npm publish --access public
```

O `npm install` gera o `package-lock.json` local, que deve ser adicionado ao Git antes de uma release estável. O ambiente de construção deste ZIP não teve acesso ao registry npm; por isso, não foi criado um lockfile inventado ou incompleto.

Depois de confirmar que o pacote aparece no npm, teste em uma pasta limpa:

```powershell
npx --yes chat-unificado-obs@latest
```

## 4. Automatizar publicações futuras

1. Nas configurações do repositório GitHub, crie o segredo Actions `NPM_TOKEN` usando um token npm com permissão de publicação para este pacote.
2. Atualize `version` em `package.json` e registre a mudança no `CHANGELOG.md`.
3. Faça commit e push.
4. Crie uma tag de versão (ex.: `v2.0.1`) e publique uma GitHub Release.
5. O workflow `.github/workflows/publish-npm.yml` valida o código e publica a versão no npm.

## 5. Publicar a página com GitHub Pages

1. Em Settings → Pages do repositório, selecione publicação por GitHub Actions.
2. Faça push de alterações em `website/` para `main` ou execute manualmente o workflow `pages.yml`.
3. O endereço do site será exibido no ambiente `github-pages` da aba Actions.

## 6. Conferência antes de divulgar

- [ ] Instalação via `npx` em um Windows limpo com Node.js 22+.
- [ ] Painel abre no navegador automaticamente.
- [ ] Painel e fonte Navegador do OBS carregam o HTML local.
- [ ] Twitch recebe mensagens.
- [ ] YouTube conecta e recebe mensagens em uma live pública.
- [ ] Filtros de bots/comandos funcionam.
- [ ] Estilos, membros, presets, CSS e efeitos continuam funcionando.
- [ ] `CTRL+C` encerra o servidor sem deixar processo preso.
- [ ] A nova versão npm pode ser executada de uma pasta limpa.
