# Situação do roteiro aprovado em 25/12 — levantamento de 27/12/2026

Levantamento rápido por busca no código (core `main` 011c24d6, app-store, ui).
Legenda: **pronto**, **pela metade**, **falta**.

## Já entregue depois de 25/12 (declarado)
Chat com provedores, WhatsApp (Twilio/Evolution/WAHA), reputação e disputa
públicas, entregador multi-loja, IA (foto, resposta, busca), assinaturas e Pix
Automático, alertas de preço/estoque, SEO, retirada, atributos por categoria,
campanha da cidade e frete grátis, "também comprou", PWA e web push, Bling e
Tiny, PDV, buy box, provador virtual (este último em `wip/virtual-try-on`).

## Itens restantes

| # | Item | Situação | Evidência |
|---|------|----------|-----------|
| 1 | Selo "chega hoje" | pela metade | `shipping.ArrivesToday` + política `shipping.same_day_cutoff`; aparece só na cotação de frete (DsShippingOptions). Não aparece na busca, nos cards nem no app-store (Nuxt) |
| 2 | Compra garantida com regra pública | falta | só regras de disputa (`returns/application/rules.go`); nenhuma página/política de garantia |
| 3 | Loja verificada com selo | falta | só verificação de contato em identity |
| 4 | Avaliação com foto/vídeo, nota da entrega, ocultação de dados | pela metade | nota da entrega pronta, inclusive no formulário da vitrine (`storefront.reviewForm.get`, core 3e7775c5); falta foto/vídeo com ocultação automática |
| 5 | Aviso antes de punir | falta | sem fluxo de advertência prévia |
| 6 | Vale-presente e saldo | pronto | `loyalty.gift_cards` (core 0c20d610): loja emite, comprador resgata e usa no checkout; tela no admin, no painel da loja e na vitrine |
| 7 | Comprar pelo WhatsApp | pela metade | provedores e carrinho abandonado; sem catálogo/carrinho/Pix na conversa |
| 8 | Entrega agendada e pagar na entrega | pela metade | entrega agendada pronta (`shipping.scheduled_delivery`, core 0c20d610); pagar na entrega falta: exige pedido colocado antes do pagamento no checkout |
| 9 | Lista de desejos compartilhável | pela metade | favoritos com link; sem lista nomeada/presente |
| 10 | ROI no painel de anúncios e "por que apareceu" | pronto | `ads.roi_report` e `listings.sponsored_reasons` (core 3e7775c5) |
| 11 | Relatório "a cidade procura e não encontra" | pronto | `listings.search_misses` (core 3e7775c5), relatório no admin |
| 12 | Omie | falta | citado só em comentário de `integrations/ports/erp.go` |
| 13 | Canais com estoque único | pela metade | módulo channels só com conector sandbox |
| 14 | Atacado B2B | pela metade | só `min_quantity` de promoção |
| 15 | Usados e troca | falta | |
| 16 | Serviços com agendamento | falta | |
| 17 | Compra em grupo | falta | |
| 18 | Vídeo e live (YouTube) | falta | |
| 19 | 21 rotas sem tela + telas do lojista em /stores/:id | falta | lista em memória do roteiro (25/12) |

Fora de escopo agora: cashback ActionPay e repasse rápido/crediário (2027), HAD (04/01/2027).
