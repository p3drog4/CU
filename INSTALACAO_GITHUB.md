# Instalação pelo GitHub — Windows 10/11

## Requisito

Instale Node.js 22 ou superior, preferencialmente a versão LTS: <https://nodejs.org/>.

Não é necessário Git, conta npm ou 2FA.

## Instalar

Abra o PowerShell e execute:

```powershell
irm https://raw.githubusercontent.com/p3drog4/CU/main/install.ps1 | iex
```

O script baixa o código pela API de arquivo ZIP do GitHub, instala as dependências, cria atalhos e inicia o servidor.

## Usar

Abra o atalho **Chat Unificado**. Mantenha a janela do servidor aberta.

- Painel: `http://127.0.0.1:8000/?painel`
- Fonte OBS: `http://127.0.0.1:8000/?obs`

Para parar o servidor, pressione `CTRL+C` na janela dele.

## Atualizar

Feche o servidor e execute novamente o comando de instalação. O instalador baixa a branch `main` e substitui a instalação existente.
