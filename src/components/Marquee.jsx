import { MARQUEE } from '../data'
import { LogoMark } from './Logo'

export default function Marquee() {
  const items = [...MARQUEE, ...MARQUEE]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {items.map((t, i) => (
          <span key={i} className="marquee__item">
            {t}
            <LogoMark size={26} />
          </span>
        ))}
      </div>
    </div>
  )
}
