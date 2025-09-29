'use client';

import { useState } from 'react';

export default function Home() {
  const [prompt, setPrompt] = useState('I need to print flyers urgently A4 size and adjust design');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string>('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setError(''); setResult(null);
    try {
      const res = await fetch('/api/match', { method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({ prompt }) });
      if (!res.ok) throw new Error(await res.text());
      setResult(await res.json());
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={{ maxWidth: 860, margin: "0 auto", padding: "40px 20px" }}>
      <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 36 }}>Build your dream team</h1>
          <p style={{ marginTop: 8, opacity: .8 }}>Get instant marketing solutions</p>
        </div>
        <a href="https://grithaus.example" style={{ textDecoration: "none", color: "#e6edf3", opacity: .7 }}>by Grithaus</a>
      </header>

      <form onSubmit={submit} style={{ display: "grid", gap: 12, background: "#111216", padding: 16, borderRadius: 12, border: "1px solid #1f2430" }}>
        <label style={{ fontWeight: 600 }}>Describe what you need</label>
        <textarea value={prompt} onChange={(e)=>setPrompt(e.target.value)} rows={4} style={{ width: "100%", borderRadius: 10, padding: 12, background: "#0f1115", color: "#e6edf3", border: "1px solid #2a2f3a" }}/>
        <button disabled={loading} style={{ background: "#4f46e5", color: "white", border: 0, borderRadius: 10, padding: "12px 16px", fontWeight: 700, cursor: "pointer" }}>
          {loading ? "Matching…" : "Get instant matches"}
        </button>
      </form>

      {error && <div style={{ marginTop: 16, color: "#ff6b6b" }}>{error}</div>}

      {result && (
        <section style={{ marginTop: 24, display: "grid", gap: 16 }}>
          <div style={{ background: "#111216", padding: 16, borderRadius: 12, border: "1px solid #1f2430" }}>
            <h3 style={{ marginTop: 0 }}>Summary</h3>
            <p><strong>Category:</strong> {result.summary.category}</p>
            <p><strong>Questions to confirm:</strong></p>
            <ul>
              {result.summary.questions.map((q:string, i:number)=>(<li key={i}>{q}</li>))}
            </ul>
            <p><strong>Estimated range:</strong> {result.estimate.currency} {result.estimate.min} – {result.estimate.max}</p>
            <p style={{ fontSize: 12, opacity: .65 }}>Ballpark only. Vendors will confirm after discovery.</p>
          </div>

          <div style={{ display: "grid", gap: 12 }}>
            <h3>Recommended vendors</h3>
            {result.matches.map((v:any)=> (
              <div key={v.id} style={{ background: "#111216", padding: 16, borderRadius: 12, border: "1px solid #1f2430" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <h4 style={{ margin: "0 0 4px" }}>{v.name}</h4>
                    <p style={{ margin: 0, opacity: .8 }}>{v.city} · {v.categories.join(', ')}</p>
                  </div>
                  <a href={`mailto:${v.email}?subject=Grithaus Match: ${result.summary.category}`} style={{ background: "#22c55e", color: "black", padding: "8px 12px", borderRadius: 8, fontWeight: 700, textDecoration: "none" }}>Connect</a>
                </div>
                <p style={{ marginTop: 12 }}>{v.bio}</p>
                <p style={{ marginTop: 8, fontSize: 12, opacity: .8 }}>Typical range: {result.estimate.currency} {v.price_min} – {v.price_max}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <footer style={{ marginTop: 48, opacity: .6, fontSize: 12 }}>
        © {new Date().getFullYear()} Grithaus FZCO · Prototype
      </footer>
    </main>
  );
}
