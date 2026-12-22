import React from 'react'
import { ArrowUpRight } from 'lucide-react'
import { GithubIcon } from './icons'
import zerochefImg from '../assets/publications/zerochef.webp'
import thesisImg from '../assets/publications/thesis-cover.webp'

const ME = 'Emanuele Galiano'

const publications = [
  {
    id: 'zerochef',
    type: 'Conference paper',
    venue: 'VISAPP 2027',
    title: 'ZeroChef: Benchmarking Open Vocabulary Online Temporal Action Segmentation in Egocentric Procedural Vision',
    authors: ['Simone Battiato', ME, 'Michela Maria Tasca', 'Antonino Furnari'],
    description: 'A benchmark for online key-step segmentation in egocentric procedural videos (cooking, assembly, pitching a tent). The key-steps are given to the model as text: a new procedure only needs a new list of key-steps, with no retraining.',
    image: {
      src: zerochefImg,
      width: 1400,
      height: 689,
      alt: 'ZeroChef overview: a single online model receives egocentric video and key-steps as text, and outputs the segmentation over time, also for a dataset not seen in training',
    },
    links: [
      { label: 'Project page', href: 'https://coai-iplab.github.io/ZeroChef/', primary: true },
      { label: 'Code', href: 'https://github.com/coai-iplab/ZeroChef', github: true },
      { label: 'Cite', href: 'https://coai-iplab.github.io/ZeroChef/#cite' },
    ],
  },
  {
    id: 'bachelor-thesis',
    type: "Bachelor's thesis",
    venue: 'UNICT, 2026',
    title: 'Inferring Dependency DAGs from Co\u2011Occurrence Observations',
    authors: [ME],
    note: 'Supervisors: Antonino Furnari, Luigi Seminara. Written in Italian.',
    description: 'A differentiable framework that jointly learns a latent order of events and the graph of their dependencies. It is applied to the progression of Alzheimer\'s disease, on neuroimaging data from ADNI.',
    image: {
      src: thesisImg,
      width: 1400,
      height: 788,
      alt: 'Title slide of the thesis defence',
      fullBleed: true,
    },
    links: [
      { label: 'Read online', href: 'https://emanuelegaliano.github.io/bachelor-thesis/', primary: true },
      { label: 'PDF', href: 'https://emanuelegaliano.github.io/bachelor-thesis/finale.pdf' },
      { label: 'Source', href: 'https://github.com/emanuelegaliano/bachelor-thesis', github: true },
    ],
  },
]

const Publications = () => {
  return (
    <section className="section" id="publications">
      <div className="container">
        <p className="section-label"><span>02</span> Publications</p>

        <h2 className="section-title">Publications <em>&amp;</em> Thesis</h2>

        <ul className="pub-list">
          {publications.map(pub => (
            <li key={pub.id}>
              <article className="pub">
                <a href={pub.links[0].href} target="_blank" rel="noopener noreferrer" className={`pub-figure ${pub.image.fullBleed ? 'pub-figure-full' : ''}`} tabIndex={-1}>
                  <img src={pub.image.src} alt={pub.image.alt} width={pub.image.width} height={pub.image.height} loading="lazy" />
                </a>

                <div>
                  <div className="project-meta">
                    <span className="project-index">{pub.type}</span>
                    <span className="project-version">{pub.venue}</span>
                  </div>

                  <h3 className="pub-title">{pub.title}</h3>
                  <p className="pub-authors">
                    {pub.authors.map((author, i) => (
                      <React.Fragment key={author}>
                        {i > 0 && ', '}
                        {author === ME ? <strong>{author}</strong> : author}
                      </React.Fragment>
                    ))}
                  </p>
                  {pub.note && <p className="pub-note">{pub.note}</p>}
                  <p className="pub-desc">{pub.description}</p>

                  <div className="project-actions">
                    {pub.links.map(link => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`project-btn ${link.primary ? 'project-btn-primary' : ''}`}
                      >
                        {link.github && <GithubIcon size={15} />}
                        <span>{link.label}</span>
                        {link.primary && <ArrowUpRight size={15} />}
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Publications
