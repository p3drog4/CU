# Migração de distribuição — GitHub direto

A distribuição do Chat Unificado é feita diretamente pelo GitHub, sem publicação no npm.

Comando público de instalação (Windows 10/11, Node.js 22+):

```powershell
irm https://raw.githubusercontent.com/p3drog4/CU/main/install.ps1 | iex
```

O `install.ps1` baixa o ZIP de `main` via HTTPS, valida arquivos, instala dependências com o npm fornecido pelo Node.js, cria atalhos e inicia o servidor. O usuário final não precisa de Git, conta npm ou 2FA.

O workflow `publish-npm.yml` deve ser removido do repositório. O workflow `pages.yml` deve permanecer na versão de dois jobs já validada.
