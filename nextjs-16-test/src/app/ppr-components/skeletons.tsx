export function UserSkeleton() {
  return (
    <div className="card" style={{ borderColor: "#ef4444" }}>
      <div className="skeleton" style={{ height: 20, width: "30%", marginBottom: 12 }} />
      <div className="skeleton skeleton-title" />
      <div className="skeleton skeleton-text" />
    </div>
  );
}

export function FeedSkeleton() {
  return (
    <div className="card" style={{ borderColor: "#ef4444" }}>
      <div className="skeleton" style={{ height: 20, width: "40%", marginBottom: 12 }} />
      <div className="skeleton skeleton-title" />
      <div className="skeleton" style={{ height: 48, marginBottom: 8 }} />
      <div className="skeleton" style={{ height: 48 }} />
    </div>
  );
}
