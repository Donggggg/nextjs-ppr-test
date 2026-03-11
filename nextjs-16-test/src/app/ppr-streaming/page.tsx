import { Suspense } from "react";
import Link from "next/link";
import { StaticHeader } from "../ppr-components/static-header";
import { StaticFooter } from "../ppr-components/static-footer";
import { DynamicUser } from "../ppr-components/dynamic-user";
import { DynamicFeed } from "../ppr-components/dynamic-feed";
import { UserSkeleton, FeedSkeleton } from "../ppr-components/skeletons";

export default async function PPRStreamingPage() {
  return (
    <div className="container">
      <Link href="/">← 홈으로</Link>
      <div style={{ marginTop: 20 }}>
        <span className="badge badge-purple">케이스 3: 정적 + 동적 (Streaming)</span>
        <h1>정적 + 동적 Streaming 페이지</h1>
        <p style={{ marginBottom: 24 }}>
          정적 shell(헤더/푸터)은 즉시 전달되고, 동적 컴포넌트는 Suspense로 감싸서 스트리밍합니다.
          <br />
          → 정적 부분이 먼저 보이고, 동적 컴포넌트가 준비되는 대로 skeleton을 교체합니다.
          <br />
          → 이것이 PPR의 핵심: 정적 shell 즉시 응답 + 동적 부분 streaming.
        </p>
      </div>

      <StaticHeader />

      <Suspense fallback={<UserSkeleton />}>
        <DynamicUser />
      </Suspense>

      <Suspense fallback={<FeedSkeleton />}>
        <DynamicFeed />
      </Suspense>

      <StaticFooter />
    </div>
  );
}
