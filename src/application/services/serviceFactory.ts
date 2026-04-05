import { DrawArcanaService } from '@/application/services/drawArcanaService';
import { CryptoFallbackProvider } from '@/infrastructure/providers/cryptoFallbackProvider';
import { AnuQrngProvider } from '@/infrastructure/providers/anuQrngProvider';

const quantumProvider = new AnuQrngProvider();
const fallbackProvider = new CryptoFallbackProvider();

export const drawArcanaService = new DrawArcanaService({
  quantumProvider,
  fallbackProvider
});

export { quantumProvider, fallbackProvider };
