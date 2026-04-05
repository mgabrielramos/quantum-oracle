import { drawArcanaService } from '@/application/services/serviceFactory';

export async function GET(): Promise<Response> {
  try {
    const draw = await drawArcanaService.draw();
    return Response.json({ success: true, draw }, { status: 200 });
  } catch (error) {
    return Response.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Erro interno'
      },
      { status: 503 }
    );
  }
}
