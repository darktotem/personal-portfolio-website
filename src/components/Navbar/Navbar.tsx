import { useState } from 'react'
import ArrowButton from '../ArrowButton/ArrowButton'
import { profile } from '../../data/profile'
import './Navbar.css'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Stack', href: '#stack' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="navbar">
      <a className="navbar__brand" href="#top">&lt;/&gt; {profile.brand}</a>
      <button
        className="navbar__toggle"
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpen(!open)}
      >
        {open ? 'Close' : 'Menu'}
      </button>
      <nav id="site-menu" className={open ? 'navbar__menu navbar__menu--open' : 'navbar__menu'}>
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>
        ))}
      </nav>
      <div className="navbar__cta">
        <ArrowButton label="View my work" href="#work" />
      </div>
    </header>
  )
}
