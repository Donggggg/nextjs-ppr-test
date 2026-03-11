import { connection } from "next/server";

async function delay(ms: number): Promise<number> {
  return new Promise((resolve) =>
    setTimeout(() => resolve(Math.floor(Math.random() * 10) + 1), ms)
  );
}

export async function SlowComments({ delayMs = 4000 }: { delayMs?: number }) {
  await connection();
  const randomNumber = await delay(delayMs);

  return (
    <div className="card">
      <h2>댓글</h2>
      <p>이 컴포넌트는 {delayMs / 1000}초 후에 로드되었습니다. (랜덤 숫자: {randomNumber})</p>
      <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ padding: 12, background: "#111", borderRadius: 8 }}>
          <strong>김개발</strong>
          <p style={{ color: "#aaa", fontSize: "0.9rem" }}>Streaming 정말 유용하네요!</p>
        </div>
        <div style={{ padding: 12, background: "#111", borderRadius: 8 }}>
          <strong>이프론트</strong>
          <p style={{ color: "#aaa", fontSize: "0.9rem" }}>loading.tsx와 Suspense 차이를 이제 알겠어요.</p>
        </div>
      </div>
      <div className="timestamp">
        로드 완료: {new Date().toLocaleTimeString("ko-KR")}
      </div>
    </div>
  );
}
