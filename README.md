# Chat Unificado para OBS

Una única fonte de chat no OBS Studio para reunir mensagens da Twitch e do YouTube, com painel de controle, filtros e personalização visual.

> **Estado deste pacote:** preparado para publicação no GitHub e no npm. Ainda não foi publicado. Antes do primeiro lançamento, substitua `SEU_USUARIO` pelos dados reais do repositório e confirme que o nome `chat-unificado-obs` está disponível no npm.

## Recursos preservados

- Captura da Twitch pelo HTML, usando conexão WebSocket/IRC.
- Captura do YouTube pelo servidor local, usando `youtube-chat-next`.
- Uma única saída visual para a fonte Navegador do OBS.
- Painel de configuração para conectar os canais e personalizar o chat.
- Filtros para bots conhecidos e mensagens que começam com `!`.
- Presets visuais, bordas animadas, cores, efeitos e CSS personalizado.
- Destaques para membros, subs e moderadores conforme os dados fornecidos pela plataforma.
- Configuração local do servidor, vinculada a `127.0.0.1`.

A migração de distribuição não pretende recriar o sistema nem substituir os adaptadores de captura. O servidor continua em `src/server.mjs` e a interface continua em `public/chat-unificado.html`.

## Requisitos

- Windows 10/11, macOS ou Linux.
- Node.js 22 ou superior (recomendado: versão LTS disponível em [nodejs.org](https://nodejs.org/)).
- Conexão com a internet para baixar o pacote e receber mensagens das plataformas.
- OBS Studio para exibir o chat na transmissão.

## Instalação rápida

Depois que o pacote for publicado no npm, abra o PowerShell ou terminal e execute:

```powershell
npx --yes chat-unificado-obs@latest
```

O comando instala/resolve o pacote pelo npm, inicia o servidor local e abre o painel no navegador padrão. Mantenha a janela do terminal aberta enquanto estiver usando o chat.

Opções:

```powershell
npx --yes chat-unificado-obs@latest --help
npx --yes chat-unificado-obs@latest --no-open
npx --yes chat-unificado-obs@latest --port 8001
```

Para encerrar, volte à janela do terminal e pressione `CTRL+C`.

> A primeira execução exige Node.js instalado, pois `npx` é fornecido pelo npm. O instalador antigo que baixava Node.js portátil e utilizava BAT/PowerShell não faz parte desta distribuição.

## Configuração do OBS

Depois que o comando iniciar o servidor, use os seguintes endereços:

| Uso | Endereço |
|---|---|
| Painel / doca personalizada | `http://127.0.0.1:8000/?painel` |
| Fonte Navegador / overlay | `http://127.0.0.1:8000/?obs` |

No OBS:

1. Abra **Exibir → Docas → Docas personalizáveis com URL** (o nome pode variar ligeiramente conforme a versão do OBS) e adicione o endereço do painel.
2. Em **Fontes → + → Navegador**, adicione a fonte do overlay e use o endereço `?obs`.
3. Ajuste a largura e a altura da fonte conforme a composição da transmissão.
4. Conecte os canais pelo painel.

Não é necessário manter um navegador externo aberto depois que o painel estiver adicionado como doca no OBS. A janela do terminal que executa o servidor deve permanecer aberta.

## Desenvolvimento local

Clone o repositório e instale as dependências:

```bash
git clone https://github.com/SEU_USUARIO/chat-unificado-obs.git
cd chat-unificado-obs
npm install
npm run check
npm start
```

O servidor mostra os endereços locais no terminal. Para desenvolvimento, `npm start` executa o mesmo comando CLI usado pelo pacote.

## Estrutura

```text
chat-unificado-obs/
├─ bin/
│  └─ chat-unificado.js       # Comando npx e abertura do painel
├─ src/
│  └─ server.mjs              # HTTP, WebSocket e captura do YouTube
├─ public/
│  └─ chat-unificado.html     # Painel e overlay do OBS
├─ website/
│  └─ index.html              # Site/apresentação horizontal
├─ .github/workflows/         # Verificação automatizada e publicação
├─ package.json
├─ README.md
├─ LICENSE
├─ SECURITY.md
├─ CONTRIBUTING.md
└─ CHANGELOG.md
```

## Publicação inicial no GitHub

1. Crie um repositório público chamado `chat-unificado-obs` no GitHub.
2. Substitua `SEU_USUARIO` em `package.json` e neste README pelo seu usuário/organização.
3. Revise a licença MIT e confirme que você tem direito de publicar o código original.
4. Na pasta do projeto, execute:

```bash
git init
git add .
git commit -m "Preparar primeira versão pública"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/chat-unificado-obs.git
git push -u origin main
```

5. Crie uma conta no npm, verifique se o nome `chat-unificado-obs` está disponível e faça login:

```bash
npm login
```

6. Faça a verificação de empacotamento e publique:

```bash
npm run check
npm pack --dry-run
npm publish --access public
```

Depois da primeira publicação, o comando `npx --yes chat-unificado-obs@latest` ficará disponível. **Não divulgue o comando como funcional antes de confirmar a publicação no npm.**

## Releases e atualizações

- Atualize o campo `version` do `package.json` seguindo versionamento semântico.
- Registre a mudança em `CHANGELOG.md`.
- Envie as alterações para `main`.
- Crie uma tag, por exemplo `v2.0.1`, e publique uma GitHub Release.
- O workflow `publish-npm.yml` pode publicar no npm quando a release for publicada, depois de configurar o segredo `NPM_TOKEN` no repositório GitHub.

Para a primeira publicação, você também pode executar `npm publish --access public` localmente. Para releases futuras, prefira a automação após validar o fluxo.

## Limitações conhecidas

- A captura do YouTube utiliza `youtube-chat-next`, que depende de interfaces internas/não oficiais do YouTube. Mudanças na plataforma podem interromper temporariamente a captura. O método não oferece a mesma garantia de estabilidade de uma API oficial.
- A captura da Twitch é realizada no navegador do painel/fonte.
- O servidor escuta em `127.0.0.1` e não deve ser alterado para `0.0.0.0` sem implementar autenticação e controles adicionais.
- O servidor precisa permanecer aberto durante a transmissão.

## Privacidade

O programa usa um servidor local. O projeto não precisa de chave da API do YouTube para o método de captura integrado atual. Não inclua credenciais, tokens, URLs privadas ou dados pessoais em commits, issues ou logs públicos.
