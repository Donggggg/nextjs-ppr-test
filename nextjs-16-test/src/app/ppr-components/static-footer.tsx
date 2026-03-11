"use cache";

export async function StaticFooter() {
  console.log("[StaticFooter] rendered at build/cache time");

  return (
    <div className="card" style={{ borderColor: "#22c55e" }}>
      <span className="badge" style={{ background: "#14532d", color: "#4ade80" }}>
        STATIC (cached)
      </span>
      <h2>푸터</h2>
      <p>&copy; 2026 Next.js Streaming & PPR Demo. All rights reserved.</p>
      <div className="timestamp">캐싱 시점: {new Date().toLocaleTimeString("ko-KR")}</div>
    </div>
  );
}
