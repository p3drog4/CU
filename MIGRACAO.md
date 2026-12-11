# Migração da instalação — GitHub HTTPS (sem Git e sem npm publish)

A instalação oficial para Windows usa `install.ps1` hospedado na raiz do repositório. O script é chamado por `irm ... | iex` e baixa o arquivo ZIP da branch `main` por HTTPS, sem executar `git`, sem publicar pacote no npm e sem exigir conta npm/2FA.

## Comando público

```powershell
irm https://raw.githubusercontent.com/p3drog4/CU/main/install.ps1 | iex
```

## Requisitos

- Windows 10/11.
- Node.js 22 ou superior, com npm.
- Acesso HTTPS a `raw.githubusercontent.com` e `codeload.github.com`.

## O que o instalador faz

1. Confere Windows e versão do Node.js.
2. Baixa `https://codeload.github.com/p3drog4/CU/zip/refs/heads/main`.
3. Valida os arquivos essenciais.
4. Instala dependências com `npm install --omit=dev`.
5. Copia a aplicação para `%LOCALAPPDATA%\Programs\ChatUnificado`.
6. Cria atalhos na Área de Trabalho e no Menu Iniciar.
7. Abre uma nova janela PowerShell com o servidor e o painel.

## Testes antes de cada atualização

- `npm install --no-audit --no-fund`
- `npm run check`
- `node ./bin/chat-unificado.js --help`
- Conferir o parser PowerShell de `install.ps1` em Windows CI.
- Testar manualmente em Windows 10/11 com Node.js LTS.
- Confirmar as URLs `/?painel` e `/?obs`.

O projeto não publica no npm. O workflow de publicação npm deve permanecer removido.
