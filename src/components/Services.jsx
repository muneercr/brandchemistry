import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SERVICES } from '../data'
import { Icon } from './Icons'
import Reveal from './Reveal'

export default function Services() {
  const [open, setOpen] = useState(0)
  return (
    <section id="services" className="section">
      <div className="container services">
        <div className="services__head">
          <Reveal><p className="eyebrow">Our Services</p></Reveal>
          <Reveal delay={0.1}>
            <h2 className="h2">
              <span className="light">Digital solutions</span> <span className="gold">tailored</span> <span className="light">to what’s next.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="lead">From a first idea to a finished launch, we bring the strategy, craft and technology that modern brands need — under one roof.</p>
          </Reveal>
        </div>

        <ul className="acc">
          {SERVICES.map((s, i) => {
            const isOpen = open === i
            return (
              <Reveal as="li" key={s.n} delay={i * 0.06} className={`acc__item ${isOpen ? 'is-open' : ''}`}>
                <button className="acc__btn" onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen}>
                  <span className="acc__n">{s.n}</span>
                  <span className="acc__icon"><Icon name={s.icon} /></span>
                  <span className="acc__title">{s.title}</span>
                  <span className="acc__plus"><Icon name="plus" size={22} /></span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="acc__panel"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="acc__body">
                        <p>{s.text}</p>
                        <div className="tags">
                          {s.tags.map((t) => <span key={t} className="tag">{t}</span>)}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
