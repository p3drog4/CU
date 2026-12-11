# Instalação do Chat Unificado no Windows

1. Instale Node.js 22 ou superior: https://nodejs.org/
2. Abra o PowerShell (não precisa executar como administrador).
3. Cole o comando:

```powershell
irm https://raw.githubusercontent.com/p3drog4/CU/main/install.ps1 | iex
```

O script baixa o ZIP da branch `main` através de HTTPS, valida os arquivos, instala as dependências em `%LOCALAPPDATA%\Programs\ChatUnificado`, cria atalhos na Área de Trabalho e no Menu Iniciar e inicia o servidor. Não é necessário Git, npm account ou 2FA.

Para revisar o instalador antes de executá-lo: https://github.com/p3drog4/CU/blob/main/install.ps1

Para atualizar, feche a janela do servidor com `CTRL+C` e execute novamente o mesmo comando.

Para usar posteriormente, clique no atalho **Chat Unificado**. Mantenha a janela de servidor aberta.
