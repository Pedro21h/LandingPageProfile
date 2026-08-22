import {
  ArrowDownRight, ArrowUpRight, BriefcaseBusiness, Contact,
  GitFork, GraduationCap, Mail, MapPin,
} from 'lucide-react'
import { experience, profile, skills, education } from './data/profile'
import { getProjectsProfile } from './services/projects'
import './App.css'

const sectionLinks = [['Sobre', '#sobre'], ['Experiência', '#experiencia'], ['Projetos', '#projetos'], ['Contato', '#contato']]

function ExternalLink({ href, children, className = '' }) {
  return <a className={className} href={href} target="_blank" rel="noreferrer">{children} <ArrowUpRight size={16} aria-hidden="true" /></a>
}

function App() {
  const projectsProfile = getProjectsProfile()
  return <>
    <header className="site-header">
      <a className="brand" href="#inicio" aria-label="Ir para o início">PC.</a>
      <nav aria-label="Navegação principal">{sectionLinks.map(([label, href]) => <a href={href} key={href}>{label}</a>)}</nav>
    </header>
    <main>
      <section className="hero container" id="inicio">
        <p className="eyebrow"><MapPin size={15} /> {profile.location}</p>
        <h1>Pedro <br /><span>Cunha.</span></h1>
        <p className="hero-role">IT Support Analyst <i /> Estudante de Desenvolvimento de Sistemas</p>
        <p className="hero-description">Python · JavaScript · React · Node.js</p>
        <div className="actions"><a className="button button-primary" href="#projetos">Ver projetos <ArrowDownRight size={18} /></a><a className="button button-ghost" href="#contato">Contato</a></div>
      </section>
      <section className="section container split-section" id="sobre">
        <p className="section-label">01 — Sobre</p>
        <div><h2>Infraestrutura, desenvolvimento e soluções práticas.</h2><p className="body-copy">{profile.bio}</p><div className="skill-list" aria-label="Competências">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div>
      </section>
      <section className="section container split-section" id="experiencia">
        <p className="section-label">02 — Trajetória</p>
        <div className="timeline-wrap"><div className="timeline">{experience.map((item) => <article className="timeline-item" key={`${item.company}-${item.role}`}><div className="timeline-heading"><BriefcaseBusiness size={18} /><span>{item.period}</span></div><h3>{item.role}</h3><p className="company">{item.company}</p><p>{item.description}</p></article>)}</div><div className="education"><p className="mini-label"><GraduationCap size={17} /> Formação</p>{education.map((item) => <p key={item.school}><strong>{item.school}</strong><br />{item.course} · {item.period}</p>)}</div></div>
      </section>
      <section className="section container split-section" id="projetos">
        <p className="section-label">03 — Projetos</p>
        <div className="projects-intro"><h2>Construindo e aprendendo em público.</h2><p className="body-copy">Meus repositórios reúnem estudos e projetos em desenvolvimento com foco em automação, web e boas práticas.</p><ExternalLink className="github-card" href={projectsProfile.url}><GitFork size={24} aria-hidden="true" /><span><small>github.com/Pedro21h</small><strong>Ver todos os projetos</strong></span></ExternalLink></div>
      </section>
    </main>
    <footer className="contact" id="contato"><div className="container contact-grid"><p className="section-label">04 — Contato</p><div><p className="contact-kicker">Vamos conversar?</p><a className="email-link" href={`mailto:${profile.email}`}>{profile.email}</a><div className="social-links"><ExternalLink href={profile.linkedin}><Contact size={18} aria-hidden="true" /> LinkedIn</ExternalLink><ExternalLink href={profile.github}><GitFork size={18} aria-hidden="true" /> GitHub</ExternalLink><a href={`mailto:${profile.email}`}><Mail size={18} aria-hidden="true" /> E-mail</a></div></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Pedro Cunha</span><span>Florianópolis, SC — Brasil</span></div></footer>
  </>
}

export default App
