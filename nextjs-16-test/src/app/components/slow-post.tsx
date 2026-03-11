import { connection } from "next/server";

async function delay(ms: number): Promise<number> {
  return new Promise((resolve) =>
    setTimeout(() => resolve(Math.floor(Math.random() * 10) + 1), ms)
  );
}

export async function SlowPost({ delayMs = 2000 }: { delayMs?: number }) {
  await connection();
  const randomNumber = await delay(delayMs);

  return (
    <div className="card">
      <h2>게시글 목록</h2>
      <p>
        이 컴포넌트는 {delayMs / 1000}초 후에 로드되었습니다. (랜덤 숫자:{' '}
        {randomNumber})
      </p>
      <ul style={{ marginTop: 12, paddingLeft: 20 }}>
        <li>Next.js App Router 시작하기</li>
        <li>React Server Components 이해하기</li>
        <li>Streaming SSR의 원리</li>
      </ul>
      <div className="timestamp">
        로드 완료: {new Date().toLocaleTimeString('ko-KR')}
      </div>
    </div>
  );
}
