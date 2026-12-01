import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FAQ as ITEMS } from '../data'
import { Icon } from './Icons'
import Reveal from './Reveal'

export default function FAQ() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="section">
      <div className="container faq">
        <div className="faq__side">
          <Reveal><p className="eyebrow">FAQs</p></Reveal>
          <Reveal delay={0.1}><h2 className="h2"><span className="light">We love to talk.</span> <span className="gold">Ask away.</span></h2></Reveal>
          <Reveal delay={0.2}><p className="lead">Common questions answered. Still curious? DM us or send a message below.</p></Reveal>
        </div>

        <ul className="acc acc--faq">
          {ITEMS.map((f, i) => {
            const isOpen = open === i
            return (
              <Reveal as="li" key={f.q} delay={i * 0.05} className={`acc__item ${isOpen ? 'is-open' : ''}`}>
                <button className="acc__btn acc__btn--faq" onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen}>
                  <span className="acc__title">{f.q}</span>
                  <span className="acc__plus"><Icon name="plus" size={20} /></span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="acc__panel"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="acc__body"><p>{f.a}</p></div>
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
