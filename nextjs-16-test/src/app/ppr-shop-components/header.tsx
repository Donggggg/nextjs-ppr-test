"use cache";

export async function Header() {
  console.log("[Header] rendered at build/cache time");

  return (
    <div className="card" style={{ borderColor: "#22c55e" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2 style={{ margin: 0 }}>🛍️ PPR Shop</h2>
        <nav style={{ display: "flex", gap: 16 }}>
          <span>홈</span>
          <span>카테고리</span>
          <span>이벤트</span>
        </nav>
      </div>
      <span
        className="badge"
        style={{ background: "#14532d", color: "#4ade80", marginTop: 12 }}
      >
        STATIC — 빌드 시점에 확정
      </span>
      <div className="timestamp">
        빌드 시점: {new Date().toLocaleTimeString("ko-KR")}
      </div>
    </div>
  );
}
