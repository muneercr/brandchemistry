import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { NAV, INSTAGRAM_URL, FACEBOOK_URL } from '../data'
import { LogoMark, Wordmark } from './Logo'
import { Icon } from './Icons'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="nav__inner">
        <a href="#home" className="nav__brand" aria-label="Brand Chemistry home">
          <LogoMark size={46} />
          <Wordmark className="nav__word" />
        </a>

        <nav className="nav__links" aria-label="Primary">
          {NAV.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </nav>

        <div className="nav__right">
          {/* <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="nav__ig" aria-label="Brand Chemistry on Instagram">
            <Icon name="instagram" size={20} />
          </a>

          <a href={FACEBOOK_URL} target="_blank" rel="noreferrer" className="nav__ig" aria-label="Brand Chemistry on Facebook">
            <Icon name="facebook" size={20} />
          </a> */}

          <a href="#contact" className="btn btn--gold nav__cta">
            Let’s Connect <Icon name="arrow" size={16} />
          </a>
        </div>

        <button className="nav__toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          <Icon name={open ? 'close' : 'menu'} size={26} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {[...NAV, { label: 'Contact', href: '#contact' }, { label: 'Instagram', href: INSTAGRAM_URL, external: true }, { label: 'Facebook', href: FACEBOOK_URL, external: true }].map((l, i) => (
              <motion.a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                {...(l.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * i }}
              >
                {l.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
