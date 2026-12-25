// The /api middleware has already reserved this one browser REST operation.
// Never pass student work or session credentials to the usage service.
export const dynamic = "force-dynamic";
export function POST(request: Request) {
  if (request.headers.get("sec-fetch-site") === "cross-site") return new Response(null, { status: 403 });
  return new Response(null, { status: 204, headers: { "Cache-Control": "no-store" } });
}
