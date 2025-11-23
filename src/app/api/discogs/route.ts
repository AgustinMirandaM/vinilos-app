export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const q = url.searchParams.get("q") || "";
    if (!q) {
      return new Response(JSON.stringify({ error: "Missing query parameter 'q'" }), { status: 400 });
    }

    // Use local client (keeps imports simple for the API route)
    const { searchReleasesLocal } = await import("./client");
    const data = await searchReleasesLocal(q, 20);
    return new Response(JSON.stringify(data), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err?.message || String(err) }), { status: 500 });
  }
}