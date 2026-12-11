# Aplicar esta atualização ao repositório p3drog4/CU

1. Extraia este ZIP.
2. Copie o conteúdo mantendo a estrutura de pastas para a cópia local do repositório `CU`.
3. Substitua os arquivos quando solicitado. Preserve a pasta oculta `.git`.
4. **Apague manualmente** `.github/workflows/publish-npm.yml` se ele ainda existir. A instalação agora é feita pelo `install.ps1`; não haverá publicação no npm.
5. Não substitua `.github/workflows/pages.yml`: mantenha a versão de dois jobs que já publicou o GitHub Pages corretamente.
6. No GitHub Desktop, revise as alterações, faça um commit e clique em **Push origin**.
7. Aguarde os workflows **Verificações** e **Publicar site no GitHub Pages**.
8. Confirme que o site e o instalador estão publicados:
   - Site: <https://p3drog4.github.io/CU/>
   - Instalador: <https://raw.githubusercontent.com/p3drog4/CU/main/install.ps1>

## O que foi corrigido

- A página não utiliza mais `npx github:...` e não exige Git.
- O único comando de instalação é o script PowerShell publicado na raiz do GitHub.
- README e instruções deixam explícito o requisito de Node.js e a ausência de Git/npm/2FA.
- `package.json` tem os endereços corretos do repositório e `private: true` para impedir publicação acidental no npm.
- `install.ps1` valida dependências e evita conflito com a porta 8000 já ocupada.
- O workflow de verificações valida o comando do site e a sintaxe do PowerShell.

## Importante

O comando divulgado no site só funcionará depois que `install.ps1` estiver na raiz da branch `main`. Não execute o comando antes de confirmar que a URL acima mostra o código PowerShell, e não uma página 404.
