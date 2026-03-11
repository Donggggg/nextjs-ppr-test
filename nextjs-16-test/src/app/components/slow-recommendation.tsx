import { connection } from "next/server";

async function delay(ms: number): Promise<number> {
  return new Promise((resolve) =>
    setTimeout(() => resolve(Math.floor(Math.random() * 10) + 1), ms)
  );
}

export async function SlowRecommendation({ delayMs = 6000 }: { delayMs?: number }) {
  await connection();
  const randomNumber = await delay(delayMs);

  return (
    <div className="card">
      <h2>추천 글</h2>
      <p>이 컴포넌트는 {delayMs / 1000}초 후에 로드되었습니다. (랜덤 숫자: {randomNumber})</p>
      <div style={{ marginTop: 12, display: "flex", gap: 12 }}>
        {["Server Actions 활용법", "캐싱 전략 가이드"].map((title) => (
          <div
            key={title}
            style={{
              flex: 1,
              padding: 16,
              background: "#111",
              borderRadius: 8,
              border: "1px solid #333",
            }}
          >
            <strong>{title}</strong>
            <p style={{ color: "#aaa", fontSize: "0.85rem", marginTop: 4 }}>
              조회수 1.2k
            </p>
          </div>
        ))}
      </div>
      <div className="timestamp">
        로드 완료: {new Date().toLocaleTimeString("ko-KR")}
      </div>
    </div>
  );
}
