# Instalação pelo GitHub

## Requisitos (uma única vez)

1. Instale Node.js 22 ou superior: https://nodejs.org/
2. Instale Git for Windows: https://git-scm.com/download/win
3. Reinicie o PowerShell depois da instalação do Git, para atualizar o PATH.

## Executar

Abra o PowerShell e cole:

```powershell
npx --yes --prefer-online github:p3drog4/CU
```

O comando baixa o repositório público com Git, instala as dependências do projeto e inicia o Chat Unificado. Mantenha a janela do PowerShell aberta durante o uso.

## Endereços do OBS

- Painel / doca personalizada: `http://127.0.0.1:8000/?painel`
- Fonte Navegador / overlay: `http://127.0.0.1:8000/?obs`

## Encerrar e atualizar

- Para encerrar: `CTRL+C` no PowerShell.
- Para atualizar: encerre a instância em execução e rode novamente o mesmo comando.

Não é necessário ZIP, extração manual, arquivo BAT, conta npm ou 2FA no npm.
