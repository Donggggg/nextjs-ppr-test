import { connection } from "next/server";

async function delay(ms: number): Promise<number> {
  return new Promise((resolve) =>
    setTimeout(() => resolve(Math.floor(Math.random() * 1000)), ms)
  );
}

export async function DynamicUser() {
  await connection();

  const randomId = await delay(1000);
  console.log(`[DynamicUser] rendered dynamically after 1s (user #${randomId})`);

  return (
    <div className="card" style={{ borderColor: "#ef4444" }}>
      <span className="badge" style={{ background: "#7f1d1d", color: "#fca5a5" }}>
        DYNAMIC (매 요청)
      </span>
      <h2>사용자 정보</h2>
      <p>사용자 #{randomId}</p>
      <p>이 컴포넌트는 매 요청마다 1초 후 렌더링됩니다.</p>
      <div className="timestamp">렌더링 시점: {new Date().toLocaleTimeString("ko-KR")}</div>
    </div>
  );
}
