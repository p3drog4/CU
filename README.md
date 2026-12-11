# Chat Unificado para OBS

Uma única fonte de chat no OBS Studio para reunir mensagens da Twitch e do YouTube, com painel de controle, filtros e personalização visual.

**Distribuição:** código aberto no GitHub. A instalação é feita diretamente do repositório com `npx`; não é necessário publicar o projeto no npm, criar conta npm ou configurar 2FA.

## Recursos

- Captura da Twitch pelo HTML, usando conexão WebSocket/IRC.
- Captura do YouTube pelo servidor local, usando `youtube-chat-next`.
- Uma única saída visual para a fonte Navegador do OBS.
- Painel de configuração para conectar os canais e personalizar o chat.
- Filtros para bots conhecidos e mensagens que começam com `!`.
- Presets visuais, bordas animadas, cores, efeitos e CSS personalizado.
- Destaques para membros, subs e moderadores conforme os dados fornecidos pela plataforma.
- Servidor restrito a `127.0.0.1`.

A distribuição não recria o sistema nem substitui os adaptadores de captura. O servidor continua em `src/server.mjs` e a interface continua em `public/chat-unificado.html`.

## Requisitos

- Windows 10/11, macOS ou Linux.
- Node.js 22 ou superior (recomendado: versão LTS em [nodejs.org](https://nodejs.org/)).
- Git instalado, porque o `npx` busca o código diretamente do repositório GitHub. No Windows: [Git for Windows](https://git-scm.com/download/win).
- Conexão com a internet.
- OBS Studio.

> Não é necessário instalar o projeto manualmente, extrair ZIP, executar BAT, criar conta npm ou habilitar 2FA no npm.

## Instalação rápida

Guia detalhado: [INSTALACAO_GITHUB.md](INSTALACAO_GITHUB.md).

Abra o PowerShell ou terminal e execute:

```powershell
npx --yes --prefer-online github:p3drog4/CU
```

O `npx` usa o Git para obter o repositório público, instala as dependências declaradas, executa o comando `chat-unificado-obs`, inicia o servidor local e abre o painel no navegador padrão. Mantenha a janela do terminal aberta enquanto estiver usando o chat.

Opções:

```powershell
npx --yes --prefer-online github:p3drog4/CU --help
npx --yes --prefer-online github:p3drog4/CU --no-open
npx --yes --prefer-online github:p3drog4/CU --port 8001
```

Para encerrar, volte à janela do terminal e pressione `CTRL+C`.

## Configuração do OBS

Depois que o comando iniciar o servidor, use os endereços:

| Uso | Endereço |
|---|---|
| Painel / doca personalizada | `http://127.0.0.1:8000/?painel` |
| Fonte Navegador / overlay | `http://127.0.0.1:8000/?obs` |

No OBS:

1. Abra **Exibir → Docas → Docas personalizáveis com URL** (o nome pode variar conforme a versão) e adicione o endereço do painel.
2. Em **Fontes → + → Navegador**, adicione a fonte do overlay e use o endereço `?obs`.
3. Ajuste a largura e altura da fonte conforme a composição da transmissão.
4. Conecte os canais pelo painel.

Não é necessário manter um navegador externo aberto depois que o painel estiver adicionado como doca no OBS. A janela do terminal que executa o servidor deve permanecer aberta.

## Atualizações

O comando sempre busca o branch padrão `main` do repositório público. Para atualizar, encerre o servidor com `CTRL+C` e execute novamente:

```powershell
npx --yes --prefer-online github:p3drog4/CU
```

Para versões fixas, é possível acrescentar uma tag GitHub ao especificador, por exemplo `github:p3drog4/CU#v2.0.1` depois que a tag existir.

## Desenvolvimento local

```bash
git clone https://github.com/p3drog4/CU.git
cd CU
npm install
npm run check
npm start
```

O servidor mostra os endereços locais no terminal. `npm start` executa o mesmo comando CLI usado pela instalação via GitHub.

## Estrutura

```text
CU/
├─ bin/
│  └─ chat-unificado.js       # CLI chamada pelo npx
├─ src/
│  └─ server.mjs              # HTTP, WebSocket e captura do YouTube
├─ public/
│  └─ chat-unificado.html     # Painel e overlay do OBS
├─ website/
│  └─ index.html              # Site/apresentação horizontal
├─ .github/workflows/         # Verificações e GitHub Pages
├─ package.json
├─ README.md
├─ LICENSE
├─ SECURITY.md
├─ CONTRIBUTING.md
└─ CHANGELOG.md
```

## Publicação e manutenção

O GitHub é a única fonte de distribuição. Não existe workflow de publicação npm e não é necessário configurar `NPM_TOKEN`.

Para atualizar o projeto:

1. Faça as alterações e execute `npm run check`.
2. Atualize `version` no `package.json`, `VERSION` em `bin/chat-unificado.js` e o `CHANGELOG.md`.
3. Envie as alterações para `main`.
4. Opcionalmente, crie uma tag/release no GitHub para marcar uma versão estável.

O GitHub Actions executa as verificações e publica o site em GitHub Pages.

## Limitações conhecidas

- A captura do YouTube utiliza `youtube-chat-next`, que depende de interfaces internas/não oficiais do YouTube. Mudanças na plataforma podem interromper temporariamente a captura.
- A captura da Twitch é realizada no navegador do painel/fonte.
- O servidor escuta em `127.0.0.1`; não o altere para `0.0.0.0` sem implementar autenticação e controles adicionais.
- O servidor precisa permanecer aberto durante a transmissão.
- A instalação via `npx` requer Node.js/npm e Git instalado.

## Privacidade e segurança

O servidor é local. Não inclua credenciais, tokens, URLs privadas ou dados pessoais em commits, issues ou logs públicos. Revise `SECURITY.md` antes de reportar vulnerabilidades.
