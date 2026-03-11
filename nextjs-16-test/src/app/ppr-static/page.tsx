import Link from "next/link";
import { StaticHeader } from "../ppr-components/static-header";
import { StaticSidebar } from "../ppr-components/static-sidebar";
import { StaticFooter } from "../ppr-components/static-footer";

export default async function PPRStaticPage() {
  return (
    <div className="container">
      <Link href="/">← 홈으로</Link>
      <div style={{ marginTop: 20 }}>
        <span className="badge badge-blue">케이스 1: 전체 정적</span>
        <h1>전체 정적 페이지</h1>
        <p style={{ marginBottom: 24 }}>
          모든 컴포넌트가 &quot;use cache&quot;를 사용합니다.
          <br />
          빌드 시 완전한 HTML이 생성되어, 요청 시 즉시 응답됩니다.
          <br />
          → 새로고침해도 타임스탬프가 변하지 않는 것을 확인하세요.
        </p>
      </div>

      <StaticHeader />
      <StaticSidebar />
      <StaticFooter />
    </div>
  );
}
