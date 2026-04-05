import { fallbackProvider, quantumProvider } from '@/application/services/serviceFactory';

export async function GET(): Promise<Response> {
  const [quantum, fallback] = await Promise.all([
    quantumProvider.healthCheck(),
    fallbackProvider.healthCheck()
  ]);

  return Response.json(
    {
      success: true,
      status: quantum.ok ? 'healthy' : 'degraded',
      providers: {
        quantum,
        fallback
      },
      timestamp: new Date().toISOString()
    },
    { status: 200 }
  );
}
