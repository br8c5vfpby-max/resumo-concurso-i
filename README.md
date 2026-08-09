# Resumo Concurso IA

## O que é
Site que recebe um PDF de edital/apostila de concurso e gera, via IA: resumo executivo, mapa mental e 10 questões com gabarito. Preview grátis, conteúdo completo liberado após pagamento via InfinitePay (R$ 19,90).

## Como publicar (sem PC, só com o celular)

Este código sozinho não fica no ar — ele precisa ser publicado em um serviço de hospedagem. O caminho mais simples pelo celular:

1. Crie uma conta gratuita em **github.com** e crie um repositório novo.
2. Suba todos esses arquivos nesse repositório (o GitHub permite fazer upload de arquivos direto pelo navegador do celular, em "Add file" → "Upload files").
3. Crie uma conta gratuita em **vercel.com** e conecte com o GitHub.
4. Na Vercel, escolha "Import Project" e selecione esse repositório.
5. Antes de publicar, em "Environment Variables", adicione:
   - `ANTHROPIC_API_KEY` — sua chave da API da Anthropic (console.anthropic.com)
   - `INFINITEPAY_HANDLE` — o handle da sua conta InfinitePay
6. Clique em "Deploy". Em poucos minutos o site estará no ar com um link público.

## Variáveis de ambiente
Veja `.env.example`.
