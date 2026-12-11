# Chat Unificado para OBS

Uma única fonte de chat no OBS Studio para reunir mensagens da Twitch e do YouTube, com painel de controle, filtros e personalização visual.

## Recursos preservados

- Captura da Twitch pelo HTML, usando conexão WebSocket/IRC.
- Captura do YouTube pelo servidor local, usando `youtube-chat-next`.
- Uma única saída visual para a fonte Navegador do OBS.
- Painel de configuração para conectar canais e personalizar o chat.
- Filtros para bots conhecidos e mensagens que começam com `!`.
- Presets visuais, bordas animadas, cores, efeitos e CSS personalizado.
- Destaques para membros, subs e moderadores conforme os dados fornecidos pela plataforma.
- Servidor local restrito a `127.0.0.1`.

A migração de instalação não recria o sistema nem substitui os adaptadores de captura. O servidor continua em `src/server.mjs` e a interface em `public/chat-unificado.html`.

## Instalação rápida — Windows 10/11

### Requisito

- Node.js 22 ou superior. Recomendado: versão LTS disponível em [nodejs.org](https://nodejs.org/).
- Conexão com a internet.
- OBS Studio para exibir o chat.

**Git não é necessário.** O instalador baixa o código-fonte diretamente do GitHub por HTTPS. Também não é necessário criar conta npm ou configurar 2FA.

Depois de instalar o Node.js, abra o PowerShell e cole: 

```powershell
irm https://raw.githubusercontent.com/p3drog4/CU/main/install.ps1 | iex
```

O instalador baixa o projeto, verifica os arquivos, instala as dependências, cria o atalho **Chat Unificado** na Área de Trabalho e no Menu Iniciar e abre o servidor em uma nova janela do PowerShell. Mantenha a janela do servidor aberta durante a transmissão.

Para conferir o instalador antes de executar, leia [`install.ps1`](https://github.com/p3drog4/CU/blob/main/install.ps1).

Para iniciar em transmissões futuras, dê dois cliques no atalho **Chat Unificado**. Para encerrar o servidor, volte à janela dele e pressione `CTRL+C`.

## Configuração do OBS

Depois que o instalador iniciar o servidor, use estes endereços:

| Uso | Endereço |
|---|---|
| Painel / doca personalizada | `http://127.0.0.1:8000/?painel` |
| Fonte Navegador / overlay | `http://127.0.0.1:8000/?obs` |

No OBS:
1. Abra **Exibir → Docas → Docas personalizáveis com URL** (o nome pode variar conforme a versão do OBS) e adicione o endereço do painel.
2. Em **Fontes → + → Navegador**, adicione a fonte do overlay e use o endereço `?obs`.
3. Ajuste largura e altura conforme sua composição.
4. Conecte os canais pelo painel.

## Opções do servidor

Para desenvolvimento ou diagnóstico, o servidor também pode ser iniciado manualmente, dentro da pasta do projeto:

```powershell
npm install
node ./bin/chat-unificado.js --help
node ./bin/chat-unificado.js --no-open
node ./bin/chat-unificado.js --port 8001
```

## Estrutura

```text
CU/
├─ bin/chat-unificado.js
├─ src/server.mjs
├─ public/chat-unificado.html
├─ website/index.html
├─ install.ps1
├─ scripts/smoke-test.mjs
├─ package.json
├─ README.md
└─ .github/workflows/
```

## Distribuição e atualizações

- Código-fonte: [GitHub p3drog4/CU](https://github.com/p3drog4/CU).
- Site: [https://p3drog4.github.io/CU/](https://p3drog4.github.io/CU/).
- O instalador usa sempre a branch `main`; para atualizar uma instalação, feche o servidor e execute novamente o comando de instalação.
- O repositório não publica o pacote no npm e não requer `NPM_TOKEN`.

## Limitações

A captura do YouTube usa `youtube-chat-next`, que depende de interfaces internas não oficiais do YouTube e pode exigir manutenção quando a plataforma mudar.

## Licença

MIT. Consulte [`LICENSE`](LICENSE).
