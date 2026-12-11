# Como atualizar o repositório

1. Extraia o pacote de atualização.
2. Copie o conteúdo para a pasta local clonada do repositório `CU`, substituindo os arquivos.
3. Preserve a pasta oculta `.git`.
4. Faça commit e Push origin pelo GitHub Desktop.
5. Confira os workflows **Verificações** e **Publicar site no GitHub Pages**.

O instalador público agora é `install.ps1`, executado com:

```powershell
irm https://raw.githubusercontent.com/p3drog4/CU/main/install.ps1 | iex
```

O instalador baixa o ZIP da branch `main` por HTTPS e não requer Git no computador do usuário final.


## Remoção de arquivos antigos

Ao aplicar esta atualização sobre uma cópia local existente, exclua também o arquivo antigo `.github/workflows/publish-npm.yml`, pois ele não faz mais parte do projeto. Preserve `.git`.
