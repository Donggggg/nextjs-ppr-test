import Link from "next/link";
import { SlowPost } from "../components/slow-post";
import { SlowComments } from "../components/slow-comments";
import { SlowRecommendation } from "../components/slow-recommendation";

export default async function StreamingLoadingPage() {
  return (
    <div className="container">
      <Link href="/">← 홈으로</Link>
      <div style={{ marginTop: 20 }}>
        <span className="badge badge-blue">방식 1: loading.tsx</span>
        <h1>loading.tsx를 이용한 Streaming</h1>
        <p style={{ marginBottom: 24 }}>
          이 페이지는 loading.tsx가 페이지 전체의 fallback으로 동작합니다.
          <br />
          모든 비동기 컴포넌트가 완료될 때까지 loading.tsx의 skeleton UI가 표시됩니다.
          <br />
          → 가장 느린 컴포넌트(6초)가 완료되어야 전체 페이지가 한번에 나타납니다.
        </p>
      </div>

      <SlowPost delayMs={2000} />
      <SlowComments delayMs={4000} />
      <SlowRecommendation delayMs={6000} />
    </div>
  );
}
