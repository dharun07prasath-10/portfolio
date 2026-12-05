import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = [
  ['home', 'Home'], ['about', 'About'], ['skills', 'Skills'], ['projects', 'Projects'],
  ['education', 'Education'], ['certifications', 'Certifications'], ['contact', 'Contact'],
]

export default function Navbar({ name }) {
  const [open, setOpen] = useState(false)
  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <a href="#home" className="logo">{name}</a>
        <button className="menu-btn" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={open ? 'links open' : 'links'} aria-label="Primary">
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  )
}
