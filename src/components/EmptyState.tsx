export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="card-surface rounded-lg p-6 text-center">
      <p className="text-sm font-semibold text-text">{title}</p>
      <p className="mt-2 text-xs text-muted">{description}</p>
    </div>
  );
}
