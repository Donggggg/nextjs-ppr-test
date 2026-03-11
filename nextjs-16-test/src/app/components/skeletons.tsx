export function PostSkeleton() {
  return (
    <div className="card">
      <div className="skeleton skeleton-title" />
      <div className="skeleton skeleton-text" />
      <div className="skeleton skeleton-text" />
      <div className="skeleton skeleton-text" />
    </div>
  );
}

export function CommentSkeleton() {
  return (
    <div className="card">
      <div className="skeleton skeleton-title" />
      <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 12 }}>
        <div className="skeleton" style={{ height: 60 }} />
        <div className="skeleton" style={{ height: 60 }} />
      </div>
    </div>
  );
}

export function RecommendationSkeleton() {
  return (
    <div className="card">
      <div className="skeleton skeleton-title" />
      <div style={{ display: "flex", gap: 12, marginTop: 12 }}>
        <div className="skeleton" style={{ height: 70, flex: 1 }} />
        <div className="skeleton" style={{ height: 70, flex: 1 }} />
      </div>
    </div>
  );
}

export function PageSkeleton() {
  return (
    <div className="container">
      <div className="skeleton" style={{ height: 32, width: "50%", marginBottom: 24 }} />
      <PostSkeleton />
      <CommentSkeleton />
      <RecommendationSkeleton />
    </div>
  );
}
