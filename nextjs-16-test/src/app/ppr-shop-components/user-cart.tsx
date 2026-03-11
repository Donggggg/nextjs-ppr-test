import { cookies } from 'next/headers';

const CART_ITEMS: Record<
  string,
  { name: string; qty: number; price: number }[]
> = {
  default: [
    { name: '무선 키보드', qty: 1, price: 89000 },
    { name: 'USB-C 허브', qty: 2, price: 45000 },
  ],
};

export async function UserCart() {
  // cookies()를 읽는 순간 이 컴포넌트는 동적
  const cookieStore = await cookies();
  const session = cookieStore.get('session')?.value ?? 'guest';

  // 장바구니 데이터를 가져오는 데 2초 걸린다고 가정
  await new Promise((resolve) => setTimeout(resolve, 2000));

  const items = CART_ITEMS.default;
  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  console.log(`[UserCart] rendered dynamically for session: ${session}`);

  return (
    <div className="card" style={{ borderColor: '#ef4444' }}>
      <span
        className="badge"
        style={{ background: '#7f1d1d', color: '#fca5a5' }}
      >
        DYNAMIC — 매 요청마다 렌더링 (session: {session})
      </span>
      <h2>장바구니</h2>
      <div style={{ marginTop: 12 }}>
        {items.map((item, i) => (
          <div
            key={i}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '8px 0',
              borderBottom: '1px solid #222',
            }}
          >
            <span>
              {item.name} × {item.qty}
            </span>
            <span style={{ color: '#fca5a5' }}>
              ₩{(item.price * item.qty).toLocaleString()}
            </span>
          </div>
        ))}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            padding: '12px 0',
            fontWeight: 'bold',
            fontSize: '1.1rem',
          }}
        >
          <span>합계</span>
          <span style={{ color: '#ef4444' }}>₩{total.toLocaleString()}</span>
        </div>
      </div>
      <div className="timestamp">
        렌더링 시점: {new Date().toLocaleTimeString('ko-KR')}
      </div>
    </div>
  );
}
