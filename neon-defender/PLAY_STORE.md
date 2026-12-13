# Neon Defender — preparação pra Google Play Store

Documento de trabalho do desenvolvedor (Juan / Wesley-XR). Não é exibido no jogo.
Atualizado em 13/12/2026.

## O que já está pronto
- [x] Jogo completo jogável no navegador (PWA instalável, offline via service worker)
- [x] Ícones do app em `assets/` (192, 512, maskable, apple-touch)
- [x] Manifesto PWA (`assets/manifest.webmanifest`)
- [x] Política de privacidade pública: `privacidade.html` (linkar na ficha da loja)
- [x] Loja simulada estruturada (produtos e preços definidos, checkout de protótipo)
- [x] Tutorial guiado de 5 passos + botão "Rever tutorial" na pausa
- [x] Qualidade adaptativa (resolução + partículas) pra celular fraco

## Ficha da loja (textos prontos pra colar)
- **Nome do app:** Neon Defender
- **Descrição curta (80 caracteres):** Defenda o Sol dos Veyra! Arcade espacial com 8 naves, campanha e duo.
- **Categoria:** Jogos → Arcade
- **Tags:** arcade, nave espacial, shooter, campanha, cooperativo

**Descrição completa:**
> Os Veyra interceptaram o sinal de paz da Terra, entenderam "estamos chegando" — e vieram apagar o nosso Sol.
>
> 🛡️ **Neon Defender** é um arcade espacial rápido e brilhante: arraste o dedo, atire sem parar e defenda a luz da humanidade.
>
> 🚀 **8 naves jogáveis**, cada uma com arma e habilidade própria: Interceptor, Titã, Phantom, Nova, Vespa, Eclipse, Aurora e a lendária Mensageira.
> ⭐ **Skins lendárias** com efeitos, rastros e animações únicas.
> 🌌 **Campanha com história** em 37 fases e 6 galáxias — enfrente o Imperador Dourado e salve o Sol.
> ♾️ **Modo Principal** de ondas infinitas pelo Sistema Solar.
> 👥 **Modo Duo**: jogue com um amigo usando um código de sala de 4 letras.
> 📅 **Desafio do Dia**: uma galáxia nova todo dia, igual pra todo mundo.
> 🎟️ **Passe de Batalha** com missões diárias e recompensas.
> 🛠️ **Hangar** com melhorias permanentes, drone companheiro e backup do progresso.
>
> Sem conta, sem cadastro: seu progresso fica salvo no seu aparelho.

## Produtos de compra no app (criar no Play Console com estes IDs)
| ID do produto | Nome | Preço sugerido | Tipo |
|---|---|---|---|
| `cristais_80` | 80 Cristais Neon | R$ 4,90 | Consumível |
| `cristais_220` | 220 Cristais Neon | R$ 9,90 | Consumível |
| `cristais_600` | 600 Cristais Neon | R$ 19,90 | Consumível |
| `cristais_1500` | 1.500 Cristais Neon | R$ 39,90 | Consumível |
| `pacote_iniciante` | Pacote Iniciante | R$ 7,90 | Não consumível (único) |
| `passe_premium_t1` | Passe de Batalha Premium — Temporada 1 | R$ 19,90 | Não consumível |

## Segurança de dados (respostas pro formulário do Play Console)
- Coleta de dados: apelido + pontuação do ranking global (opcional, enviado pelo jogador);
  dados de partida no modo Duo (ponto a ponto, durante o jogo).
- Sem coleta de: localização, contatos, e-mail, telefone, identificadores de publicidade.
- Dados criptografados em trânsito: sim (HTTPS).
- Usuário pode pedir exclusão: sim, pelo contato do desenvolvedor (ver privacidade.html).
- Compras: processadas pelo Google Play; o app não recebe dados de pagamento.

## Classificação etária (questionário)
- Violência fantasiosa contra naves alienígenas, sem sangue → tende a **Livre / 7 anos**.
- Compras no app: sim (declarar).
- Interação entre usuários: modo Duo por código de sala (declarar; apelidos no ranking).

## O que falta (depende do Juan)
1. **Conta de desenvolvedor Google Play** (taxa única de US$ 25) — só o Juan pode criar, com os dados dele.
2. **Empacotar o jogo como app Android**: caminho mais simples é TWA (Trusted Web Activity)
   a partir da versão web publicada (ex.: ferramenta Bubblewrap/PWABuilder), gerando o `.aab`.
3. **Ligar as compras reais**: trocar o checkout simulado pela Play Billing Library
   (no TWA, via Digital Goods API) usando os IDs da tabela acima.
4. **Capturas de tela da loja**: tirar do celular (menu, partida, campanha, hangar, skins)
   nos tamanhos que o Play Console pede; ícone 512 já existe em `assets/icon-512.png`.
5. **Teste fechado** com pelo menos 12 testadores por 14 dias (exigência atual do Google
   pra contas pessoais novas) antes de publicar pra todo mundo.

## Avisos honestos
- Enquanto a conta e o empacotamento não existirem, a Loja continua **simulada**
  (nenhum pagamento real) — o aviso já aparece dentro do jogo.
- As skins lendárias estão em **teste liberadas**; antes de lançar, decidir o preço
  oficial de cada uma (cristais) e travar no código.
