import Link from "next/link";

export default function Home() {
  return (
    <div className="container">
      <h1>Next.js Streaming & PPR Demo</h1>
      <p>Streaming과 PPR(Partial Prerendering)을 테스트합니다.</p>

      <h2 style={{ marginTop: 32 }}>Streaming</h2>
      <div className="nav">
        <Link href="/streaming-loading">
          <span className="badge badge-blue">방식 1</span>
          <br />
          loading.tsx
        </Link>
        <Link href="/streaming-suspense">
          <span className="badge badge-purple">방식 2</span>
          <br />
          Suspense
        </Link>
      </div>

      <h2 style={{ marginTop: 32 }}>PPR (Partial Prerendering)</h2>
      <div className="nav">
        <Link href="/ppr-static">
          <span className="badge badge-blue">케이스 1</span>
          <br />
          전체 정적
        </Link>
        <Link href="/ppr-mixed">
          <span className="badge badge-blue">케이스 2</span>
          <br />
          정적 + 동적
        </Link>
        <Link href="/ppr-streaming">
          <span className="badge badge-purple">케이스 3</span>
          <br />
          정적 + 동적 (Streaming)
        </Link>
      </div>

      <h2 style={{ marginTop: 32 }}>PPR 쇼핑몰 예제</h2>
      <div className="nav">
        <Link href="/ppr-shop">
          <span className="badge badge-purple">실전 예제</span>
          <br />
          정적 + 캐시 + 동적
        </Link>
      </div>

      <div className="card">
        <h2>케이스별 비교</h2>
        <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 12 }}>
          <thead>
            <tr style={{ borderBottom: "1px solid #333", textAlign: "left" }}>
              <th style={{ padding: 8 }}>케이스</th>
              <th style={{ padding: 8 }}>TTFB</th>
              <th style={{ padding: 8 }}>동적 부분</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: "1px solid #222" }}>
              <td style={{ padding: 8 }}>1. 전체 정적</td>
              <td style={{ padding: 8, color: "#4ade80" }}>즉시</td>
              <td style={{ padding: 8 }}>없음</td>
            </tr>
            <tr style={{ borderBottom: "1px solid #222" }}>
              <td style={{ padding: 8 }}>2. 정적 + 동적</td>
              <td style={{ padding: 8, color: "#4ade80" }}>즉시 (정적 shell)</td>
              <td style={{ padding: 8, color: "#fca5a5" }}>동적 완료까지 블로킹</td>
            </tr>
            <tr>
              <td style={{ padding: 8 }}>3. 정적 + 동적 (Streaming)</td>
              <td style={{ padding: 8, color: "#4ade80" }}>즉시 (정적 shell)</td>
              <td style={{ padding: 8, color: "#c084fc" }}>Streaming으로 점진적 표시</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
