import { Suspense } from 'react';
import Link from 'next/link';
import { StaticHeader } from '../ppr-components/static-header';
import { StaticFooter } from '../ppr-components/static-footer';
import { DynamicUser } from '../ppr-components/dynamic-user';
import { DynamicFeed } from '../ppr-components/dynamic-feed';
import { UserSkeleton, FeedSkeleton } from '../ppr-components/skeletons';

async function DynamicSection() {
  return (
    <>
      <DynamicUser />
      <DynamicFeed />
    </>
  );
}

function DynamicSectionSkeleton() {
  return (
    <>
      <UserSkeleton />
      <FeedSkeleton />
    </>
  );
}

export default async function PPRMixedPage() {
  return (
    <div className="container">
      <Link href="/">← 홈으로</Link>
      <div style={{ marginTop: 20 }}>
        <span className="badge badge-blue">
          케이스 2: 정적 + 동적 (단일 Suspense)
        </span>
        <h1>정적 + 동적 혼합 페이지</h1>
        <p style={{ marginBottom: 24 }}>
          헤더/푸터는 &quot;use cache&quot;로 캐싱, 동적 컴포넌트들은 하나의
          Suspense로 묶음.
          <br />
          → 정적 shell은 즉시 전달되지만, 동적 영역은 가장 느린 컴포넌트(3초)가
          완료되어야 한번에 표시됩니다.
          <br />→ 케이스 3과 비교: 여기서는 사용자 정보와 피드가 동시에 나타남.
        </p>
      </div>

      <StaticHeader />

      <Suspense fallback={<DynamicSectionSkeleton />}>
        <DynamicSection />
      </Suspense>

      <StaticFooter />
    </div>
  );
}
