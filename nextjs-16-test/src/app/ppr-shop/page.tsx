import { Suspense } from 'react';
import Link from 'next/link';
import { Header } from '../ppr-shop-components/header';
import { ProductList } from '../ppr-shop-components/product-list';
import { UserCart } from '../ppr-shop-components/user-cart';
import { CartSkeleton } from '../ppr-shop-components/cart-skeleton';

export default async function PPRShopPage() {
  return (
    <div className="container">
      <Link href="/">← 홈으로</Link>
      <div style={{ marginTop: 20, marginBottom: 24 }}>
        <h1>PPR 쇼핑몰 예제</h1>
        <p>
          한 페이지 안에서 정적(빌드) + 캐시(1시간) + 동적(매 요청) 영역이
          공존합니다.
        </p>
      </div>

      {/* 정적: 빌드 시점에 HTML에 포함 */}
      <Header />

      {/* 캐시: use cache + cacheLife('hours')로 1시간 캐싱 */}
      <ProductList />

      {/* 동적: cookies()를 읽으므로 매 요청마다 렌더링 → Suspense로 스트리밍 */}
      <Suspense fallback={<CartSkeleton />}>
        <UserCart />
      </Suspense>

      <div
        className="card"
        style={{ background: '#0d1117', borderColor: '#333', marginTop: 8 }}
      >
        <h2 style={{ fontSize: '1rem', marginBottom: 8 }}>동작 순서</h2>
        <ol style={{ paddingLeft: 20, lineHeight: 1.8 }}>
          <li>
            <span style={{ color: '#4ade80' }}>빌드 시점</span> — Header와
            ProductList가 정적 HTML 셸에 포함. 장바구니 자리에는 skeleton이
            들어감.
          </li>
          <li>
            <span style={{ color: '#4ade80' }}>요청 도착</span> — 브라우저는
            정적 셸을 즉시 받음. 헤더와 상품 목록이 바로 보임.
          </li>
          <li>
            <span style={{ color: '#c084fc' }}>스트리밍</span> — 서버가
            UserCart를 렌더링 완료하면, skeleton을 실제 장바구니로 교체하는 HTML
            청크를 보냄.
          </li>
        </ol>
      </div>
    </div>
  );
}
