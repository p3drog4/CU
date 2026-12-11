# Como aplicar esta atualização no repositório p3drog4/CU

1. Extraia o ZIP desta distribuição.
2. Abra a pasta local `CU` que foi clonada pelo GitHub Desktop.
3. Copie o conteúdo inteiro desta pasta para dentro de `CU`, mantendo a pasta `.git` existente.
4. Substitua os arquivos quando o Windows perguntar.
5. **Apague manualmente** `CU/.github/workflows/publish-npm.yml`, se ele ainda existir. A distribuição agora é feita exclusivamente pelo GitHub e esse workflow não é mais utilizado.
6. No GitHub Desktop, confira as alterações e faça um commit com a mensagem `Migrar instalação para GitHub direto`.
7. Clique em `Push origin`.
8. Em Actions, confirme que `Verificações` e `Publicar site no GitHub Pages` terminaram em verde.

Depois do push, o site deverá mostrar o comando:

```powershell
npx --yes --prefer-online github:p3drog4/CU
```

Requisitos no computador de quem instalar: Node.js 22+ e Git instalado. Não há publicação npm nem configuração de NPM_TOKEN.
