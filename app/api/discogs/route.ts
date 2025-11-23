export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const q = url.searchParams.get("q") || "";
    if (!q) {
      return new Response(JSON.stringify({ error: "Missing query parameter 'q'" }), { status: 400 });
    }

    const token = process.env.DISCOGS_TOKEN;
    const params = new URLSearchParams({
      title: q,
      type: "release",
      format: "Vinyl",
      per_page: String(20),
    });
    if (token) params.set("token", token);

    const apiUrl = `https://api.discogs.com/database/search?${params.toString()}`;
    const res = await fetch(apiUrl, {
      headers: {
        "User-Agent": "vinilos-app/1.0 +https://example.com",
        "Accept": "application/json",
      },
    });

    if (!res.ok) {
      const txt = await res.text();
      return new Response(JSON.stringify({ error: `Discogs error ${res.status}: ${txt}` }), { status: res.status });
    }

    const data = await res.json();
    return new Response(JSON.stringify(data), { headers: { "Content-Type": "application/json" } });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err?.message || String(err) }), { status: 500 });
  }
}
