// Official Brand Chemistry mark (from brand_chemistry_logo.pdf) — /public/logo-mark.png (1098×801, transparent)
export function LogoMark({ size = 64, className = '' }) {
  return (
    <img
      className={className}
      src="/logo-mark.png"
      alt=""
      aria-hidden="true"
      width={size}
      height={Math.round(size * 0.7295)}
      decoding="async"
      style={{ display: 'block', width: size, height: 'auto' }}
    />
  )
}

export function Wordmark({ className = '' }) {
  return (
    <span className={`wordmark ${className}`}>
      <span>BRAND</span> <strong>CHEMISTRY</strong>
    </span>
  )
}
