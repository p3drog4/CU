# Chat Unificado para OBS

Uma única fonte de chat no OBS Studio para reunir mensagens da Twitch e do YouTube, com painel de controle, filtros e personalização visual.

## Recursos

- Captura da Twitch pelo HTML, usando WebSocket/IRC.
- Captura do YouTube pelo servidor local, usando `youtube-chat-next`.
- Uma única saída visual para a fonte Navegador do OBS.
- Painel de configuração para conectar os canais e personalizar o chat.
- Filtros para bots conhecidos e mensagens que começam com `!`.
- Presets visuais, bordas animadas, cores, efeitos e CSS personalizado.
- Destaques para membros, subs e moderadores conforme os dados fornecidos pela plataforma.
- Servidor local restrito a `127.0.0.1`.

## Requisitos

- Windows 10 ou Windows 11.
- Node.js 22 ou superior (recomendado: versão LTS): <https://nodejs.org/>
- Conexão com a internet.
- OBS Studio.

**Não é necessário instalar Git, criar uma conta npm ou configurar 2FA.** O instalador baixa o código-fonte diretamente do GitHub por HTTPS.

## Instalação rápida

1. Instale o Node.js LTS (22 ou superior) e conclua a instalação.
2. Abra uma nova janela do PowerShell pelo menu Iniciar. Não é necessário executar como administrador.
3. Cole e execute:

```powershell
irm https://raw.githubusercontent.com/p3drog4/CU/main/install.ps1 | iex
```

O instalador:

- verifica o Node.js e o npm;
- baixa o ZIP da branch `main` diretamente do GitHub por HTTPS;
- valida a presença dos arquivos obrigatórios;
- instala as dependências em `%LOCALAPPDATA%\Programs\ChatUnificado`;
- cria o atalho **Chat Unificado** na Área de Trabalho e no Menu Iniciar;
- inicia o servidor numa nova janela do PowerShell e abre o painel.

O código do instalador pode ser revisado antes da execução: <https://github.com/p3drog4/CU/blob/main/install.ps1>.

Mantenha aberta a nova janela do servidor durante a transmissão. A janela usada para colar o comando pode ser fechada após a instalação.

## Uso diário

Depois da primeira instalação, dê dois cliques no atalho **Chat Unificado** na Área de Trabalho ou no Menu Iniciar. Mantenha a janela do servidor aberta. Para encerrar, volte à janela do servidor e pressione `CTRL+C`.

Para atualizar para a versão mais recente, feche o servidor e execute novamente o mesmo comando de instalação. O instalador substitui a versão anterior de forma controlada.

## Configuração do OBS

Depois que o servidor iniciar, use estes endereços:

| Uso | Endereço |
|---|---|
| Painel / doca personalizada | `http://127.0.0.1:8000/?painel` |
| Fonte Navegador / overlay | `http://127.0.0.1:8000/?obs` |

No OBS:

1. Abra **Exibir → Docas → Docas personalizáveis com URL** (o nome pode variar conforme a versão do OBS) e adicione o endereço do painel.
2. Em **Fontes → + → Navegador**, adicione a fonte do overlay e use o endereço `?obs`.
3. Ajuste largura e altura conforme sua composição.
4. Conecte Twitch e YouTube pelo painel.

Não é necessário manter um navegador externo aberto depois de adicionar o painel como doca. A janela do servidor precisa permanecer aberta.

## Instalação manual para desenvolvimento

Para desenvolvimento, clone o repositório, instale as dependências e inicie o servidor:

```powershell
git clone https://github.com/p3drog4/CU.git
cd CU
npm install
npm run check
npm start
```

Esta seção é somente para desenvolvedores. O usuário comum deve usar o instalador PowerShell acima.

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
└─ .github/workflows/
```

## Distribuição e licença

- Código-fonte: <https://github.com/p3drog4/CU>
- Site: <https://p3drog4.github.io/CU/>
- Licença: MIT. Consulte `LICENSE`.
- O projeto não depende de publicação no npm.

## Limitações conhecidas

A captura do YouTube utiliza `youtube-chat-next`, que depende de interfaces internas não oficiais do YouTube. Mudanças na plataforma podem interromper temporariamente a captura ou exigir atualização da biblioteca. A captura da Twitch é realizada pelo HTML. O servidor permanece restrito a `127.0.0.1`; não altere esse endereço para `0.0.0.0` sem adicionar autenticação e controles de segurança.

## Privacidade

A aplicação usa um servidor local. Não é necessária uma chave da API do YouTube no método de captura integrado. Não publique credenciais, tokens, URLs privadas ou dados pessoais em commits, issues ou logs públicos.
