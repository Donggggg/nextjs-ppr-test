import { connection } from "next/server";

async function delay(ms: number): Promise<number> {
  return new Promise((resolve) =>
    setTimeout(() => resolve(Math.floor(Math.random() * 10) + 1), ms)
  );
}

export async function DynamicFeed() {
  await connection();
  const randomNumber = await delay(3000);

  console.log(`[DynamicFeed] rendered dynamically after 3s delay`);

  return (
    <div className="card" style={{ borderColor: "#ef4444" }}>
      <span className="badge" style={{ background: "#7f1d1d", color: "#fca5a5" }}>
        DYNAMIC (매 요청, 3초 지연)
      </span>
      <h2>실시간 피드</h2>
      <p>3초 후 로드됨 (랜덤 숫자: {randomNumber})</p>
      <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ padding: 12, background: "#111", borderRadius: 8 }}>
          📌 새 글이 등록되었습니다 — {new Date().toLocaleTimeString("ko-KR")}
        </div>
        <div style={{ padding: 12, background: "#111", borderRadius: 8 }}>
          💬 댓글 {randomNumber}개가 달렸습니다
        </div>
      </div>
      <div className="timestamp">렌더링 시점: {new Date().toLocaleTimeString("ko-KR")}</div>
    </div>
  );
}
