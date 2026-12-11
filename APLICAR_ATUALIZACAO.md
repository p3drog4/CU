# Aplicar esta atualização no GitHub

1. Extraia este ZIP.
2. Copie todo o conteúdo para a pasta local clonada do repositório `CU`, substituindo os arquivos.
3. Preserve a pasta oculta `.git`.
4. Confirme que `install.ps1` está diretamente na raiz da pasta `CU` (ao lado de `package.json`).
5. Confirme que `website/index.html` contém o comando `irm https://raw.githubusercontent.com/p3drog4/CU/main/install.ps1 | iex`.
6. Se existir, remova `.github/workflows/publish-npm.yml`; a distribuição oficial não usa npm publish.
7. Faça commit e **Push origin** pelo GitHub Desktop.
8. Confira os workflows **Verificações** e **Publicar site no GitHub Pages**. O workflow Pages usa dois jobs (`build` e `deploy`) para evitar a corrida de disponibilidade do artefato.

## Teste do instalador

Só depois que o commit estiver na branch `main`, abra o PowerShell no Windows e execute:

```powershell
irm https://raw.githubusercontent.com/p3drog4/CU/main/install.ps1 | iex
```

O arquivo remoto precisa responder HTTP 200. Para inspecioná-lo antes de executar:

```powershell
irm https://raw.githubusercontent.com/p3drog4/CU/main/install.ps1
```
