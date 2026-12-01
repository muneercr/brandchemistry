import { WORK } from '../data'
import { Icon } from './Icons'
import Reveal from './Reveal'

export default function Work() {
  return (
    <section id="work" className="section">
      <div className="container">
        <div className="work__head">
          <div>
            <Reveal><p className="eyebrow">Selected Directions</p></Reveal>
            <Reveal delay={0.1}>
              <h2 className="h2"><span className="light">Creative</span> <span className="gold">solutions.</span><br /><span className="light">Beyond ordinary.</span></h2>
            </Reveal>
          </div>
          <Reveal delay={0.2}><a href="#contact" className="btn btn--ghost">Work with us <Icon name="arrow" size={16} /></a></Reveal>
        </div>

        <div className="work__grid">
          {WORK.map((w, i) => (
            <Reveal key={w.title} delay={i * 0.08} className={`card card--${w.span}`}>
              <img src={w.img} alt={w.title} loading="lazy" />
              <div className="card__shade" />
              <div className="card__meta">
                <span className="card__tags">{w.tags}</span>
                <h3>{w.title}</h3>
                <p>{w.sub}</p>
              </div>
              <span className="card__arrow"><Icon name="arrow" size={20} /></span>
              <span className="card__line" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
