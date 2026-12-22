import React from 'react'
import portrait from '../assets/portrait.webp'
import { socials } from './socials'

const Hero = () => {
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">

        <div className="hero-text">
          <p className="eyebrow">Egocentric Vision · Machine Learning · Catania</p>
          <h1 className="hero-title">
            Emanuele<br />
            <em>Galiano</em>
          </h1>
          <div className="hero-lede">
            <p>
              Computer Science graduate (110/110 cum laude, UNICT), now a master's student
              in Artificial Intelligence at the University of Catania and member of the <a href="https://coai-iplab.github.io" target="_blank" rel="noopener noreferrer">Co-AI</a> research
              group at <a href="https://iplab.dmi.unict.it" target="_blank" rel="noopener noreferrer">IPLAB</a>.
            </p>
            <p>
              As a master's student I work on egocentric vision, under the supervision
              of <a href="https://antoninofurnari.github.io/" target="_blank" rel="noopener noreferrer">Prof. Antonino Furnari</a>.
            </p>
          </div>

          <div className="hero-actions">
            <a href="#work" className="btn">Selected work</a>
            <a href="#resume" className="btn btn-ghost-light">Resume</a>
          </div>

          <ul className="hero-socials">
            {socials.map(({ label, href, Icon }) => (
              <li key={label}>
                <a href={href} target={href.startsWith('mailto') ? undefined : '_blank'} rel="noopener noreferrer" aria-label={label}>
                  <Icon size={19} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <figure className="hero-photo">
          <img src={portrait} alt="Emanuele Galiano giving a research talk" width="2400" height="1600" fetchPriority="high" />
        </figure>

      </div>
    </section>
  )
}

export default Hero
