import { LogoMark, Wordmark } from './Logo'
import { NAV, INSTAGRAM_URL, FACEBOOK_URL, EMAIL } from '../data'
import { Icon } from './Icons'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <LogoMark size={64} />
          <Wordmark />
          <p className="footer__tag">Ideas. Strategy. Impact.</p>
          <div className="footer__social">
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" aria-label="Brand Chemistry on Instagram"><Icon name="instagram" size={20} /></a>
            <a href={FACEBOOK_URL} target="_blank" rel="noreferrer" aria-label="Brand Chemistry on Facebook"><Icon name="facebook" size={20} /></a>
            <a href={`mailto:${EMAIL}`} aria-label="Email Brand Chemistry"><Icon name="mail" size={20} /></a>
          </div>
        </div>
        <nav className="footer__nav" aria-label="Footer">
          {NAV.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
          <a href="#contact">Contact</a>
        </nav>
      </div>
      <div className="container footer__bar">
        <span>© {new Date().getFullYear()} Brand Chemistry. All rights reserved.</span>
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </div>
    </footer>
  )
}
