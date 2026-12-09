# Contexto para IA — GLPI (Central de Suporte)

Mapa de todos os sistemas: `C:\GitHub\Desenvolvimento\MAPA_SISTEMAS.md`.

## Onde paramos

- **09/12/2026:** capa Modelo B aprovada pelo Erycles, com identidade Treèle, foto oficial da fachada do Jockey Residencial e cartões informativos de TI e Qualidade. Os links Microsoft, Google, login direto e recuperação de senha permanecem iguais. O conteúdo ganhou espaçamento responsivo; o link discreto Relato anônimo para a Qualidade no rodapé direciona para o formulário público, validado sem login. A rota Vercel lê o destino de QUALITY_ANON_FORM_URL (somente produção); não colocar o identificador de acesso no Git.
- **Próximo passo:** verificar a capa no domínio oficial após deploy e testar SSO Microsoft e Google com contas autorizadas. A validação funcional de SSO depende dessas contas.
- **Com a TI:** se o GLPI gerar outro link público para o formulário, atualizar QUALITY_ANON_FORM_URL no Vercel e fazer novo deploy. Se o formulário mudar de ID, conferir também a validação de destino da rota.

## O que é
Página de entrada da **Central de Suporte da Treèle** ("Central de Suporte | Treèle"). O GLPI em si roda na nuvem
do fornecedor: **https://treele.us5.glpi-network.cloud** (login SSO Microsoft — aplicação 1 — e Google — aplicação 2 — pelo plugin
`oauthsso`; recuperação de senha da Microsoft e do GLPI). Este repositório só tem a página que leva até lá.

## Onde está
- Produção: **https://glpi.treele.com.br** (Vercel `glpi`, time `treele2`). GitHub `Treele-S-A/GLPI`, branch `main`.
- Conteúdo: `index.html` (página única) e `assets/`.

## Cuidados
- Chamados, usuários e configurações ficam no GLPI na nuvem, não aqui.
- O Portal Treèle e o Supram apontam para `glpi.treele.com.br` como "Ajuda / abrir chamado".

## Histórico

Uma linha por trabalho, a mais recente no fim: `AAAA-MM-DD · pessoa · IA usada · o que mudou · commit`.

- 2026-10-28 · TI (titreele) · Claude Code · criado este `CONTEXTO_IA.md`, `CLAUDE.md` e `AGENTS.md` com as regras obrigatórias de registro · (este commit)
- 2026-10-30 · TI · Codex · capa local, imagem de TI/obras e logo animada; links GLPI preservados · sem commit a pedido do usuário
- 2026-10-30 · TI · Codex · login local ajustado ao cartão central sobre foto integral do RH · sem commit a pedido do usuário
- 2026-10-30 · TI · Codex · favicon do GLPI e CHANGELOG.md local · sem commit a pedido do usuário
- 2026-10-30 · TI · Codex · favicon do GLPI recolorido em laranja e ícone do Portal alinhado · sem commit a pedido do usuário
- 2026-10-30 · TI · Codex · capa e favicon do GLPI publicados após autorização · (este commit)
- 2026-11-11 · Erycles · Claude Code · botão "Entrar com Google" (OAuth SSO aplicação 2) abaixo do Microsoft; texto do passo 1 · (este commit)
- 2026-12-09 · Erycles · ChatGPT · capa Modelo B com ativos oficiais e links mantidos; publicação autorizada · (este commit)
- 2026-12-09 — Erycles — ChatGPT — trocada somente a foto do banner por [fachada do Jockey Residencial](https://treele.com.br/empreendimento/jockey-residencial/) ([imagem original](https://treele.com.br/wp-content/uploads/2020/11/fotos-jockey-2-1536x864.jpg)); links mantidos — (este commit)
- 2026-12-09 — Erycles — ChatGPT — mais respiro na capa e aviso discreto do canal de relato anônimo da Qualidade no rodapé, sem envio nem link — (este commit)
- 2026-12-09 — Erycles — ChatGPT — atalho discreto para o relato anônimo da Qualidade; destino mantido na configuração do Vercel — (este commit)
