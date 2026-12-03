export function Tags({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <div className={`mt-6 flex flex-wrap gap-2 ${className}`}>
      {items.map((tag) => (
        <span key={tag} className="caption-4 rounded-full border border-peach/18 bg-bg/50 px-3 py-0.5 text-muted">
          {tag}
        </span>
      ))}
    </div>
  );
}
