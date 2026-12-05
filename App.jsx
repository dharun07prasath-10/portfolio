import { Download, FolderGit2, ExternalLink, Github, Linkedin, Mail, Phone, BookOpen, GraduationCap, Award, Cpu, Image } from 'lucide-react'
import Navbar from './components/Navbar.jsx'
import Section from './components/Section.jsx'
import Typing from './components/Typing.jsx'
import { profile, about, skills, projects, education, certifications, softSkills, contact } from './data.js'

const isLink = (u) => u && u !== '#'

export default function App() {
  return (
    <>
      <Navbar name={profile.firstName} />
      <main>
        <section id="home" className="hero">
          <div className="wrap">
            <p className="hello">Hi, I'm</p>
            <h1 className="grad">{profile.firstName}</h1>
            <p className="sub"><Typing words={profile.typing} /></p>
            <div className="actions">
              <a className="btn primary" href="#projects"><FolderGit2 size={18} /> View My Projects</a>
              <a className="btn ghost" href={profile.resume} download><Download size={18} /> Download Resume</a>
            </div>
          </div>
        </section>

        <Section id="about" title="About Me">
          <div className="prose">{about.map((p) => <p key={p}>{p}</p>)}</div>
        </Section>

        <Section id="skills" title="Technical Skills">
          <div className="grid">
            {skills.map((s) => (
              <article className="card" key={s.name}>
                <Cpu size={22} className="icon" />
                <h3>{s.name}</h3>
                <p>{s.note}</p>
                <div className="bar" aria-hidden="true"><span /></div>
              </article>
            ))}
          </div>
          <p className="fine">Bars are decorative and do not represent a proficiency level.</p>
        </Section>

        <Section id="projects" title="My Projects">
          <div className="grid two">
            {projects.map((p) => (
              <article className="card project" key={p.title}>
                {p.image && <div className="shot"><img src={p.image} alt={`${p.title} screenshot`} loading="lazy" /></div>}
                <div className="row"><h3>{p.title}</h3><span className="badge">{p.status}</span></div>
                <p>{p.description}</p>
                <ul className="tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                <div className="links">
                  {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer"><ExternalLink size={16} /> Live app</a>}
                  <a href={p.github} {...(isLink(p.github) && { target: '_blank', rel: 'noopener noreferrer' })}><Github size={16} /> GitHub{!isLink(p.github) && ' (soon)'}</a>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="education" title="Education">
          <article className="card">
            <GraduationCap size={22} className="icon" />
            <h3>{education.degree}</h3>
            <p>{education.school}</p>
            <p className="accent">{education.result}</p>
          </article>
        </Section>

        <Section id="certifications" title="Certifications">
          <div className="grid">
            {certifications.map((c) => (
              <article className="card" key={c}><Award size={22} className="icon" /><h3>{c}</h3></article>
            ))}
          </div>
          <h3 className="subhead">Soft Skills</h3>
          <ul className="tags big">{softSkills.map((s) => <li key={s}>{s}</li>)}</ul>
        </Section>

        <Section id="resume" title="Resume">
          <p className="prose">Download my latest resume as a PDF.</p>
          <a className="btn primary" href={profile.resume} download><Download size={18} /> Download Resume</a>
        </Section>

        <Section id="contact" title="Contact">
          <div className="grid">
            <a className="card link" href={`mailto:${contact.email}`}><Mail className="icon" size={22} /><h3>Email</h3><p>{contact.email}</p></a>
            <a className="card link" href={`tel:+91${contact.phone}`}><Phone className="icon" size={22} /><h3>Phone</h3><p>{contact.phone}</p></a>
            <a className="card link" href={contact.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin className="icon" size={22} /><h3>LinkedIn</h3><p>Connect with me</p></a>
            <a className="card link" href={contact.github} target="_blank" rel="noopener noreferrer"><Github className="icon" size={22} /><h3>GitHub</h3><p>See my code</p></a>
            <a className="card link" href={contact.blogger} {...(isLink(contact.blogger) && { target: '_blank', rel: 'noopener noreferrer' })}><BookOpen className="icon" size={22} /><h3>Blogger</h3><p>{isLink(contact.blogger) ? 'Read my blog' : 'Link coming soon'}</p></a>
          </div>
        </Section>
      </main>
    </>
  )
}
