/**
 * The AB monogram: an A laid over a B, with the overlap taken away.
 * One shape, one flat colour (the text colour around it). scripts/identity.mjs uses the same drawing for the icons.
 */
export const Mark = ({ className = '' }: { className?: string }) => (
  <svg className={`mark ${className}`} viewBox="4.500 10 89.500 80" aria-hidden="true">
    <path d="M4.500 90L42 10V59.500H60V69.500H42V90Z M42 10H69A19.500 19.500 0 0 1 77.780 46.920A22 22 0 0 1 71.500 90H62.800Z" />
  </svg>
)
