# Segurança

## Reportar vulnerabilidades

Não publique detalhes de uma vulnerabilidade ainda não corrigida em uma issue pública. Entre em contato com o mantenedor do repositório por um canal privado configurado na página do GitHub.

## Boas práticas

- O servidor deve continuar escutando somente em `127.0.0.1` por padrão.
- Não publique `.env`, tokens, cookies, credenciais ou arquivos de configuração pessoal.
- Não compartilhe logs que contenham dados de canais privados ou identificadores sensíveis.
- Revise atualizações de dependências antes de publicar uma nova versão.
- Não exponha a porta do servidor diretamente à rede local ou à internet sem autenticação e proteção adicionais.
