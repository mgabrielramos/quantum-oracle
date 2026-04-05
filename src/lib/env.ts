import { z } from 'zod';

const envSchema = z.object({
  QRNG_API_URL: z.string().url().default('https://qrng.anu.edu.au/API/jsonI.php'),
  QRNG_DATA_LENGTH: z.coerce.number().int().positive().max(1024).default(1),
  QRNG_DATA_TYPE: z.enum(['uint8']).default('uint8'),
  QRNG_TIMEOUT_MS: z.coerce.number().int().positive().default(3000),
  QRNG_ALLOW_INSECURE: z.coerce.boolean().default(false),
  FALLBACK_CRYPTO_ENABLED: z.coerce.boolean().default(true),
  HISTORY_LIMIT: z.coerce.number().int().positive().max(200).default(25),
  NODE_ENV: z.string().optional()
});

export const env = envSchema.parse({
  QRNG_API_URL: process.env.QRNG_API_URL,
  QRNG_DATA_LENGTH: process.env.QRNG_DATA_LENGTH,
  QRNG_DATA_TYPE: process.env.QRNG_DATA_TYPE,
  QRNG_TIMEOUT_MS: process.env.QRNG_TIMEOUT_MS,
  QRNG_ALLOW_INSECURE: process.env.QRNG_ALLOW_INSECURE,
  FALLBACK_CRYPTO_ENABLED: process.env.FALLBACK_CRYPTO_ENABLED,
  HISTORY_LIMIT: process.env.HISTORY_LIMIT,
  NODE_ENV: process.env.NODE_ENV
});
