export async function searchReleases(query: string, per_page = 10) {
  const token = process.env.DISCOGS_TOKEN;
  const params = new URLSearchParams({
    title: query,
    type: "release",
    format: "Vinyl",
    per_page: String(per_page),
  });

  if (token) {
    params.set("token", token);
  }

  const url = `https://api.discogs.com/database/search?${params.toString()}`;

  const res = await fetch(url, {
    headers: {
      // Discogs requires a User-Agent header. Adjust to a proper identifier for your app.
      "User-Agent": "vinilos-app/1.0 +https://example.com",
      "Accept": "application/json",
    },
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Discogs API error ${res.status}: ${text}`);
  }

  const data = await res.json();
  return data;
}

export default searchReleases;
