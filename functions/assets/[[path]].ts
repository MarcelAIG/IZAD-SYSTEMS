interface AssetsFetcher {
  fetch(request: Request): Promise<Response>;
}

interface AssetsPagesContext {
  request: Request;
  env: {
    ASSETS: AssetsFetcher;
  };
}

/**
 * Guards hashed static bundles under /assets/* on Cloudflare Pages.
 * Prevents SPA fallback from ever returning HTTP 200 text/html for a missing
 * or unpropagated .css/.js asset, which otherwise gets cached for 4 hours and
 * causes unstyled page renders when x-content-type-options: nosniff blocks it.
 */
export async function onRequest(context: AssetsPagesContext): Promise<Response> {
  const response = await context.env.ASSETS.fetch(context.request);
  const contentType = response.headers.get('content-type') || '';

  if (response.status === 200 && contentType.toLowerCase().includes('text/html')) {
    return new Response('Asset not found', {
      status: 404,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-store, no-cache, must-revalidate',
      },
    });
  }

  return response;
}
