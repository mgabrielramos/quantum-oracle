import { DrawResult } from '@/domain/types';
import { env } from '@/lib/env';

class InMemoryHistoryRepository {
  private entries: DrawResult[] = [];

  add(entry: DrawResult): void {
    this.entries.unshift(entry);
    if (this.entries.length > env.HISTORY_LIMIT) {
      this.entries.length = env.HISTORY_LIMIT;
    }
  }

  list(): DrawResult[] {
    return [...this.entries];
  }
}

export const historyRepository = new InMemoryHistoryRepository();
