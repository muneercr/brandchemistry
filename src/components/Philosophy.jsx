import { PROCESS } from '../data'
import { LogoMark, Wordmark } from './Logo'
import Reveal from './Reveal'

export default function Philosophy() {
  return (
    <section id="philosophy" className="section phil">
      <div className="container">
        <Reveal className="phil__panel">
          <div className="phil__shine" />
          <LogoMark size={110} mono className="phil__mark" />
          <Wordmark className="phil__word" />
          <p className="phil__label">Our Philosophy</p>
          <h2 className="phil__title">Ideas into impact.</h2>
          <p className="phil__text">Great brands aren’t accidents — they’re reactions. We combine the right ideas, a clear strategy and relentless craft to create something that connects with people and lasts.</p>
        </Reveal>

        <div className="steps">
          {PROCESS.map((p, i) => (
            <Reveal key={p.word} delay={i * 0.1} className="step">
              <span className="step__n">0{i + 1}</span>
              <h3 className={`step__word ${i === 1 ? 'gold' : ''}`}>{p.word}</h3>
              <span className="rule" />
              <p>{p.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
