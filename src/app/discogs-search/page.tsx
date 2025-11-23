"use client";

import React, { useState } from "react";

export default function DiscogsSearchPage() {
  const [q, setQ] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (!q.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/discogs?q=${encodeURIComponent(q)}`);
      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || `Status ${res.status}`);
      }
      const data = await res.json();
      setResults(data.results || []);
    } catch (err: any) {
      setError(err?.message || String(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Discogs vinyl search</h1>
      <form onSubmit={handleSearch} style={{ marginBottom: 16 }}>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search by album title"
          style={{ padding: 8, width: 300 }}
        />
        <button type="submit" style={{ marginLeft: 8, padding: "8px 12px" }}>
          Search
        </button>
      </form>

      {loading && <div>Loading...</div>}
      {error && <div style={{ color: "red" }}>Error: {error}</div>}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12 }}>
        {results.map((r) => (
          <div key={r.id || r.resource_url} style={{ border: "1px solid #ddd", padding: 12, borderRadius: 6 }}>
            <div style={{ height: 180, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 8 }}>
              {r.cover_image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={r.cover_image} alt={r.title} style={{ maxHeight: 170, maxWidth: "100%" }} />
              ) : r.thumb ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={r.thumb} alt={r.title} style={{ maxHeight: 170 }} />
              ) : (
                <div style={{ color: "#999" }}>No image</div>
              )}
            </div>
            <div style={{ fontWeight: 600 }}>{r.title}</div>
            <div style={{ fontSize: 12, color: "#555" }}>{r.year ? `Year: ${r.year}` : null}</div>
            <div style={{ fontSize: 12, color: "#555" }}>{r.country ? `Country: ${r.country}` : null}</div>
            {r.label && r.label.length > 0 && (
              <div style={{ fontSize: 12, color: "#555" }}>Label: {Array.isArray(r.label) ? r.label.join(", ") : r.label}</div>
            )}
            <div style={{ marginTop: 8 }}>
              <a href={r.resource_url} target="_blank" rel="noreferrer">Open on Discogs</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
