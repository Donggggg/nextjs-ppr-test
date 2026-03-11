"use cache";

export async function StaticHeader() {
  console.log("[StaticHeader] rendered at build/cache time");

  return (
    <div className="card" style={{ borderColor: "#22c55e" }}>
      <span className="badge" style={{ background: "#14532d", color: "#4ade80" }}>
        STATIC (cached)
      </span>
      <h2>사이트 헤더</h2>
      <p>이 컴포넌트는 빌드 시점에 캐싱됩니다.</p>
      <div className="timestamp">캐싱 시점: {new Date().toLocaleTimeString("ko-KR")}</div>
    </div>
  );
}
