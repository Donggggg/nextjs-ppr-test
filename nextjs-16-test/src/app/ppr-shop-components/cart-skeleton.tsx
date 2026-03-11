export function CartSkeleton() {
  return (
    <div className="card" style={{ borderColor: "#ef4444" }}>
      <div className="skeleton" style={{ height: 20, width: "40%", marginBottom: 12 }} />
      <div className="skeleton skeleton-title" />
      <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 8 }}>
        <div className="skeleton" style={{ height: 36 }} />
        <div className="skeleton" style={{ height: 36 }} />
        <div className="skeleton" style={{ height: 44, marginTop: 4 }} />
      </div>
    </div>
  );
}
