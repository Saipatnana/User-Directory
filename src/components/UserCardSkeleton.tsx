const UserCardSkeleton = () => (
  <div className="glass rounded-xl p-6 space-y-4">
    <div className="flex items-center gap-4">
      <div className="h-12 w-12 rounded-full bg-muted animate-pulse-soft" />
      <div className="space-y-2 flex-1">
        <div className="h-4 w-3/4 rounded bg-muted animate-pulse-soft" />
        <div className="h-3 w-1/2 rounded bg-muted animate-pulse-soft" />
      </div>
    </div>
    <div className="space-y-2">
      <div className="h-3 w-full rounded bg-muted animate-pulse-soft" />
      <div className="h-3 w-2/3 rounded bg-muted animate-pulse-soft" />
    </div>
    <div className="h-9 w-full rounded-lg bg-muted animate-pulse-soft" />
  </div>
);

export default UserCardSkeleton;
