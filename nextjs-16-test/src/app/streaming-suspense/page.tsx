import { Suspense } from "react";
import Link from "next/link";
import { SlowPost } from "../components/slow-post";
import { SlowComments } from "../components/slow-comments";
import { SlowRecommendation } from "../components/slow-recommendation";
import {
  PostSkeleton,
  CommentSkeleton,
  RecommendationSkeleton,
} from "../components/skeletons";

export default async function StreamingSuspensePage() {
  return (
    <div className="container">
      <Link href="/">← 홈으로</Link>
      <div style={{ marginTop: 20 }}>
        <span className="badge badge-purple">방식 2: Suspense</span>
        <h1>Suspense를 이용한 Streaming</h1>
        <p style={{ marginBottom: 24 }}>
          각 비동기 컴포넌트를 개별 {'<Suspense>'}로 감싸서 독립적으로 스트리밍합니다.
          <br />
          → 게시글(2초), 댓글(4초), 추천(6초)이 각각 준비되는 대로 순차적으로 나타납니다.
        </p>
      </div>

      <Suspense fallback={<PostSkeleton />}>
        <SlowPost delayMs={2000} />
      </Suspense>

      <Suspense fallback={<CommentSkeleton />}>
        <SlowComments delayMs={4000} />
      </Suspense>

      <Suspense fallback={<RecommendationSkeleton />}>
        <SlowRecommendation delayMs={6000} />
      </Suspense>
    </div>
  );
}
