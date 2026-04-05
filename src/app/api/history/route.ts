import { historyRepository } from '@/infrastructure/repositories/historyRepository';

export async function GET(): Promise<Response> {
  return Response.json({ success: true, history: historyRepository.list() }, { status: 200 });
}
