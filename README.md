# Quantum Oracle

Aplicação full-stack em **Next.js + TypeScript** que sorteia um número uniforme entre **0 e 21** com **rejection sampling** sobre bytes de um provedor de aleatoriedade quântica (ANU QRNG), mapeando para os **22 Arcanos Maiores do Tarot**.

## Visão geral

- Frontend moderno com estética mística premium (dark + dourado + violeta)
- API interna com endpoints `GET /api/draw`, `GET /api/history`, `GET /api/health`
- Prioridade de sorteio: `quantum` → `fallback_crypto`
- Histórico em memória com metadados de origem e status
- Observabilidade por logs (sucesso, rejeição, fallback, latência)

## Stack

- **Frontend/Backend:** Next.js (App Router)
- **Linguagem:** TypeScript
- **UI:** Tailwind CSS
- **Validação de env:** Zod
- **Testes:** Vitest + Testing Library

## Arquitetura

```text
src/
  app/
    api/
      draw/route.ts
      health/route.ts
      history/route.ts
    globals.css
    layout.tsx
    page.tsx
  application/services/
    drawArcanaService.ts
    serviceFactory.ts
  components/
    ArcanaCard.tsx
    HistoryList.tsx
    SourceBadge.tsx
  data/
    majorArcana.ts
  domain/
    types.ts
  infrastructure/
    providers/
      anuQrngProvider.ts
      cryptoFallbackProvider.ts
    repositories/
      historyRepository.ts
  lib/
    env.ts
tests/
```

## Lógica sem viés (unbiased)

A API quântica retorna `uint8` (`0..255`). Para manter distribuição perfeitamente uniforme em `0..21`:

1. Define-se `acceptanceLimit = floor(256 / 22) * 22 = 242`
2. Aceita-se apenas valores em `0..241`
3. Rejeita-se `242..255`
4. Resultado final: `value % 22`

Esse método é **rejection sampling**, evitando viés estrutural de `% 22` aplicado diretamente sobre `0..255`.

## Mapeamento dos Arcanos

A tabela completa dos 22 Arcanos Maiores (`0..21`) está em:

- `src/data/majorArcana.ts`

Cada entrada inclui:

- id
- nome
- subtítulo
- descrição
- simbolismo
- palavras-chave
- imagem local (`/public/images/arcana-placeholder.svg`)

## Configuração

Copie e ajuste variáveis:

```bash
cp .env.example .env.local
```

| Variável | Descrição |
|---|---|
| `QRNG_API_URL` | URL do provedor quântico |
| `QRNG_DATA_LENGTH` | Quantidade de bytes por request |
| `QRNG_DATA_TYPE` | Tipo do dado bruto (`uint8`) |
| `QRNG_TIMEOUT_MS` | Timeout de chamada externa |
| `FALLBACK_CRYPTO_ENABLED` | Habilita fallback local criptográfico |
| `HISTORY_LIMIT` | Tamanho máximo do histórico |

## Execução local

```bash
npm install
npm run dev
```

Abra `http://localhost:3000`.

## Testes

```bash
npm run test
```

Cobertura principal:

- mapeamento `0..21 -> arcano`
- rejection sampling (aceitação/rejeição)
- fallback quando provedor quântico falha
- endpoint `/api/draw`
- renderização básica da homepage

## Deploy

### Vercel (recomendado)

1. Importar repositório na Vercel
2. Definir variáveis de ambiente
3. Deploy automático

### Docker

```bash
docker build -t quantum-oracle .
docker run -p 3000:3000 --env-file .env.local quantum-oracle
```

## Segurança e observabilidade

- Chave/URL de provedor nunca expostas no cliente
- Chamada ao QRNG apenas no backend
- Timeout via `AbortController`
- Fallback explícito sem `Math.random()`
- Logs estruturados para sucesso, rejeição, fallback e erro

## Produção

- `npm run build`
- `npm run start`

Para ambientes serverless, o histórico em memória será efêmero. Para persistência real, substitua `historyRepository` por Redis/Postgres sem alterar o domínio.
