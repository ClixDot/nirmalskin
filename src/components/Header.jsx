import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import site from '../data/site.json'
import { clinic } from '../clinic.js'
import { Arrow, Smart } from './ui.jsx'

const [aboutNav, ...serviceNav] = site.nav
const about = [...aboutNav.c, { t: 'Clinic Gallery', h: '/clinic-gallery' }, { t: 'Videos', h: '/videos' }, { t: 'Testimonials', h: '/written-testimonials' }, { t: 'Nirmal Skin Shoppe', h: clinic.shop }]
const bar = [['Home', '/'], ['About'], ['Services'], ['Blog', '/blogs'], ['Contact', '/contact-us']]

const Item = ({ item }) => (
  <li>
    <Smart to={item.h} className={item.c ? 'mega-title' : 'mega-link'}>{item.t}</Smart>
    {item.c && <ul>{item.c.map((x, i) => <li key={x.t + i}><Smart to={x.h}>{x.t}</Smart></li>)}</ul>}
  </li>
)

function ServicesPanel() {
  const [tab, setTab] = useState(0)
  const s = serviceNav[tab]
  return (
    <>
      <div className="mega-tabs">
        {serviceNav.map((x, i) => <button key={x.t} type="button" aria-pressed={i === tab} onClick={() => setTab(i)}>{x.t}</button>)}
        <Link to="/services">All services</Link>
      </div>
      <ul className={s.c.some(c => c.c) ? 'mega-cols' : 'mega-row'}>{s.c.map((c, i) => <Item key={c.t + i} item={c} />)}</ul>
    </>
  )
}

export default function Header() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(null)
  const [drawer, setDrawer] = useState(false)
  const ref = useRef(null)
  const close = () => { setOpen(null); setDrawer(false) }

  useEffect(close, [pathname])
  useEffect(() => {
    const key = e => {
      if (e.key !== 'Escape') return
      ref.current.querySelector('[aria-expanded=true]')?.focus()
      close()
    }
    const out = e => { if (!ref.current.contains(e.target)) close() }
    document.addEventListener('keydown', key); document.addEventListener('pointerdown', out)
    return () => { document.removeEventListener('keydown', key); document.removeEventListener('pointerdown', out) }
  }, [])
  useEffect(() => { document.body.classList.toggle('locked', drawer) }, [drawer])

  // Links to the current page do not change the path, so close on click as well.
  const onClick = e => { if (e.target.closest('a')) close() }

  return (
    <header ref={ref} onClick={onClick} className={`site-head${pathname === '/' ? '' : ' plain'}${open || drawer ? ' solid' : ''}${drawer ? ' pinned' : ''}`}>
      <div className="head-bar">
        <Link to="/" className="logo" aria-label="Nirmal Skin & Hair Clinic, home"><img src="/images/logo.png" alt="" width="175" height="62" /></Link>
        <nav className="head-nav" aria-label="Main">
          {bar.map(([t, h]) => h
            ? <Link key={t} to={h}>{t}</Link>
            : <button key={t} type="button" aria-expanded={open === t} aria-controls="mega" onClick={() => setOpen(open === t ? null : t)}>{t}</button>)}
        </nav>
        <Link to="/bookanappointment" className="head-book">Book an appointment <Arrow /></Link>
        <button type="button" className="burger" aria-label={drawer ? 'Close menu' : 'Open menu'} aria-expanded={drawer} aria-controls="drawer" onClick={() => setDrawer(!drawer)}><i /><i /></button>
      </div>

      {open && <div className="mega" id="mega">{open === 'Services' ? <ServicesPanel /> : <ul className="mega-row">{about.map(c => <Item key={c.t} item={c} />)}</ul>}</div>}

      {drawer && (
        <nav className="drawer" id="drawer" aria-label="Mobile">
          <Link className="drawer-link" to="/">Home</Link>
          <details name="drawer"><summary>About</summary><ul>{about.map(c => <Item key={c.t} item={c} />)}</ul></details>
          {serviceNav.map(m => (
            <details key={m.t} name="drawer"><summary>{m.t}</summary><ul>{m.h && <li><Link className="mega-title" to={m.h}>View all</Link></li>}{m.c.map((c, i) => <Item key={c.t + i} item={c} />)}</ul></details>
          ))}
          <Link className="drawer-link" to="/blogs">Blog</Link>
          <Link className="drawer-link" to="/contact-us">Contact</Link>
          <Link to="/bookanappointment" className="btn btn-main">Book an appointment</Link>
        </nav>
      )}
    </header>
  )
}
