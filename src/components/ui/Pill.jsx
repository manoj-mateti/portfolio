export const Pill = ({ children, className = '' }) => (
  <span className={`rounded-full border border-line bg-card2 px-3 py-1 text-sm text-muted ${className}`}>{children}</span>
)
