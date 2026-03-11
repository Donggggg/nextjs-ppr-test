"use cache";

export async function StaticSidebar() {
  console.log("[StaticSidebar] rendered at build/cache time");

  return (
    <div className="card" style={{ borderColor: "#22c55e" }}>
      <span className="badge" style={{ background: "#14532d", color: "#4ade80" }}>
        STATIC (cached)
      </span>
      <h2>사이드바 메뉴</h2>
      <ul style={{ marginTop: 12, paddingLeft: 20 }}>
        <li>홈</li>
        <li>인기글</li>
        <li>카테고리</li>
        <li>설정</li>
      </ul>
      <div className="timestamp">캐싱 시점: {new Date().toLocaleTimeString("ko-KR")}</div>
    </div>
  );
}
