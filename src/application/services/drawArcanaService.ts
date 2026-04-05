import { getArcanaById } from '@/data/majorArcana';
import { DrawResult, RandomByteProvider } from '@/domain/types';
import { historyRepository } from '@/infrastructure/repositories/historyRepository';
import { env } from '@/lib/env';

const TARGET_RANGE = 22;
const UINT8_SPACE = 256;
const ACCEPT_LIMIT = Math.floor(UINT8_SPACE / TARGET_RANGE) * TARGET_RANGE; // 242

interface DrawServiceDeps {
  quantumProvider: RandomByteProvider;
  fallbackProvider: RandomByteProvider;
}

export class DrawArcanaService {
  constructor(private readonly deps: DrawServiceDeps) {}

  async draw(): Promise<DrawResult> {
    const started = performance.now();

    try {
      const result = await this.drawFromProvider(this.deps.quantumProvider, 'quantum', 'ok');
      this.log('info', 'quantum success', result);
      historyRepository.add(result);
      return result;
    } catch (error) {
      this.log('error', 'quantum failed; trying fallback', {
        error: error instanceof Error ? error.message : 'unknown error'
      });

      if (!env.FALLBACK_CRYPTO_ENABLED) {
        throw new Error('Fallback desabilitado e QRNG indisponível');
      }

      const fallback = await this.drawFromProvider(
        this.deps.fallbackProvider,
        'fallback_crypto',
        'fallback'
      );
      fallback.metadata.latencyMs = performance.now() - started;
      this.log('warn', 'fallback activated', fallback);
      historyRepository.add(fallback);
      return fallback;
    }
  }

  private async drawFromProvider(
    provider: RandomByteProvider,
    randomSource: DrawResult['metadata']['randomSource'],
    providerStatus: DrawResult['metadata']['providerStatus']
  ): Promise<DrawResult> {
    let rejectionCount = 0;

    while (true) {
      const { value, latencyMs } = await provider.getUint8();

      if (value >= ACCEPT_LIMIT) {
        rejectionCount += 1;
        this.log('info', 'rejected sample', {
          provider: provider.name,
          value,
          acceptanceLimit: ACCEPT_LIMIT
        });
        continue;
      }

      const number = value % TARGET_RANGE;
      const timestamp = new Date().toISOString();

      return {
        number,
        arcana: getArcanaById(number),
        timestamp,
        metadata: {
          randomSource,
          provider: provider.name,
          providerStatus,
          unbiased: true,
          rawValue: value,
          rejectionCount,
          latencyMs
        }
      };
    }
  }

  private log(level: 'info' | 'warn' | 'error', message: string, data: unknown): void {
    console[level](`[draw-service] ${message}`, data);
  }
}

export const ACCEPTANCE_LIMIT_UINT8 = ACCEPT_LIMIT;
