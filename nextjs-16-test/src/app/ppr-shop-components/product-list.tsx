import { cacheLife } from "next/cache";

const PRODUCTS = [
  { id: 1, name: "무선 키보드", price: 89000, emoji: "⌨️" },
  { id: 2, name: "노이즈캔슬링 헤드폰", price: 249000, emoji: "🎧" },
  { id: 3, name: "USB-C 허브", price: 45000, emoji: "🔌" },
  { id: 4, name: "모니터 암", price: 67000, emoji: "🖥️" },
];

export async function ProductList() {
  "use cache";
  cacheLife("hours");

  console.log("[ProductList] rendered and cached for 1 hour");

  // 상품 목록을 가져오는 데 1초 걸린다고 가정
  await new Promise((resolve) => setTimeout(resolve, 1000));

  return (
    <div className="card" style={{ borderColor: "#eab308" }}>
      <span
        className="badge"
        style={{ background: "#422006", color: "#facc15" }}
      >
        CACHED — 1시간마다 갱신
      </span>
      <h2>상품 목록</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 12,
          marginTop: 12,
        }}
      >
        {PRODUCTS.map((product) => (
          <div
            key={product.id}
            style={{
              padding: 16,
              background: "#111",
              borderRadius: 8,
              border: "1px solid #333",
            }}
          >
            <div style={{ fontSize: "1.5rem" }}>{product.emoji}</div>
            <strong>{product.name}</strong>
            <p style={{ color: "#facc15", marginTop: 4 }}>
              ₩{product.price.toLocaleString()}
            </p>
          </div>
        ))}
      </div>
      <div className="timestamp">
        캐싱 시점: {new Date().toLocaleTimeString("ko-KR")}
      </div>
    </div>
  );
}
