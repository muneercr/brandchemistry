import { TEAM } from '../data'
import { Icon } from './Icons'
import Reveal from './Reveal'

export default function Team() {
  return (
    <section id="team" className="section">
      <div className="container">
        <div className="team__head">
          <div>
            <Reveal><p className="eyebrow">Our Team</p></Reveal>
            <Reveal delay={0.1}>
              <h2 className="h2"><span className="light">The minds behind</span> <span className="gold">the chemistry.</span></h2>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <p className="lead team__lead">A small, focused crew of strategists, designers and developers turning ideas into impact.</p>
          </Reveal>
        </div>

        <div className="team__grid">
          {TEAM.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.08} className="member">
              <div className="member__photo">
                <img src={m.img} alt={`Portrait of ${m.name}`} width="1200" height="1500" loading="lazy" decoding="async" />
                <div className="member__shade" />
                <div className="member__social">
                  <a href="#" aria-label={`${m.name} on Instagram`}><Icon name="instagram" size={18} /></a>
                  <a href="#" aria-label={`${m.name} on LinkedIn`}><Icon name="linkedin" size={18} /></a>
                </div>
              </div>
              <div className="member__info">
                <h3>{m.name}</h3>
                <p className="member__role">{m.role}</p>
                <p className="member__bio">{m.bio}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
