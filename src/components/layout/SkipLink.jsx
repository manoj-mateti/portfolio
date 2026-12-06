export function SkipLink({ href = '#about', children = 'Skip to main content' }) {
  return (
    <a href={href} className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded focus:bg-accent focus:px-3 focus:py-2 focus:text-white">{children}</a>
  )
}
