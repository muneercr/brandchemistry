import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Icon } from './Icons'

const line = {
  hidden: { y: '110%' },
  show: (i) => ({ y: 0, transition: { duration: 1, delay: 0.15 * i, ease: [0.22, 1, 0.36, 1] } }),
}

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12])

  return (
    <section id="home" className="hero" ref={ref}>
      <div className="hero__swoosh hero__swoosh--a" />
      <div className="hero__swoosh hero__swoosh--b" />

      <div className="container hero__grid">
        <div className="hero__copy">
          <motion.p
            className="eyebrow"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Introducing Brand Chemistry
          </motion.p>

          <h1 className="hero__title">
            <span className="mask"><motion.span variants={line} initial="hidden" animate="show" custom={1} className="light">We build</motion.span></span>
            <span className="mask"><motion.span variants={line} initial="hidden" animate="show" custom={2} className="gold">brands.</motion.span></span>
            <span className="mask"><motion.span variants={line} initial="hidden" animate="show" custom={3} className="light small">That connect with people.</motion.span></span>
          </h1>

          <motion.p
            className="hero__sub"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            Ideas. Strategy. Impact. We are a creative agency crafting brands and digital experiences that grow businesses beyond ordinary.
          </motion.p>

          <motion.div
            className="hero__actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            <a href="#contact" className="btn btn--gold">Start a project <Icon name="arrow" size={16} /></a>
            <a href="#work" className="btn btn--ghost">View our work</a>
          </motion.div>
        </div>

        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero__frame">
            <motion.img src="/hero-gold.jpg" alt="Flowing golden silk ribbons on black" style={{ y, scale }} />
            <div className="hero__frame-glow" />
          </div>
          <div className="hero__chip hero__chip--a">
            <span className="dot" /> Think. Create. Grow.
          </div>
          <div className="hero__chip hero__chip--b">
            <Icon name="chart" size={18} /> Digital growth starts here
          </div>
        </motion.div>
      </div>

      <div className="hero__scroll" aria-hidden="true"><span /></div>
    </section>
  )
}
