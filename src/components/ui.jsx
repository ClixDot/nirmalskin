import { useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import gsap from 'gsap'
import { toElement } from '../motion.js'

/* Two-line heading: plain capitals over a serif italic, the pairing used across the site. */
export function Title({ a, b, as: Tag = 'h2', className = '' }) {
  return <Tag className={`title ${className}`}><span>{a}</span> {b && <em>{b}</em>}</Tag>
}

export function Smart({ to, children, ...rest }) {
  return /^(https?:|tel:|mailto:)/.test(to)
    ? <a href={to} {...(to.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})} {...rest}>{children}</a>
    : <Link to={to} {...rest}>{children}</Link>
}

export const Arrow = ({ flip }) => (
  <svg className="arrow" viewBox="0 0 24 24" aria-hidden="true" style={flip ? { transform: 'scaleX(-1)' } : undefined}>
    <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export function useSeo(title, desc) {
  const { pathname } = window.location
  useEffect(() => {
    document.title = /nirmal/i.test(title) ? title : `${title} | Nirmal Skin & Hair Clinic`
    const set = (sel, make, attr, v) => {
      let el = document.head.querySelector(sel)
      if (!el) { el = make(); document.head.append(el) }
      el.setAttribute(attr, v)
    }
    if (desc) set('meta[name=description]', () => Object.assign(document.createElement('meta'), { name: 'description' }), 'content', desc)
    set('link[rel=canonical]', () => Object.assign(document.createElement('link'), { rel: 'canonical' }), 'href', 'https://www.nirmalskinclinic.com' + pathname)
  }, [title, desc, pathname])
}

const SPEED = 60 // px a second, which is one whole pixel per frame on most screens

/* The cards glide past without end. They rest under the mouse, under keyboard focus and while
   being swiped, then carry on. The arrows move one card. */
export function Slider({ label, a, b, items, note }) {
  const ref = useRef(null), step = useRef(() => {})
  const copies = items.length < 6 ? 3 : 2
  useEffect(() => {
    const el = ref.current, still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const at = { x: 0 }
    let speed = 0, over = false, restUntil = 0, tween = null
    const card = () => el.children[1].offsetLeft - el.children[0].offsetLeft
    // One full set of cards further on looks identical, so the position can wrap unseen.
    const show = () => { const set = card() * items.length; el.scrollLeft = ((at.x % set) + set) % set }
    const rest = ms => { restUntil = Math.max(restUntil, performance.now() + ms) }

    const tick = (time, delta) => {
      if (tween?.isActive()) return
      const pause = over || performance.now() < restUntil || el.closest('.slider').querySelector(':focus-visible')
      speed += ((pause ? 0 : SPEED) - speed) * Math.min(1, delta / 180)
      if (pause && speed < 1) { speed = 0; at.x = el.scrollLeft; return }
      at.x += speed * Math.min(delta, 50) / 1000
      show()
    }
    step.current = d => {
      const w = card()
      rest(1800); speed = 0
      const from = tween?.isActive() ? tween.vars.x : at.x = el.scrollLeft
      const x = (d > 0 ? Math.floor(from / w + .02) + 1 : Math.ceil(from / w - .02) - 1) * w
      tween?.kill()
      if (still) { at.x = x; show() } else tween = gsap.to(at, { x, duration: .7, ease: 'power3.out', onUpdate: show })
    }

    const enter = e => { if (e.pointerType === 'mouse') over = true }
    const leave = () => { over = false }
    const swipe = e => { if (e.pointerType !== 'mouse') { tween?.kill(); speed = 0; rest(1500) } }
    const swiping = () => { if (performance.now() < restUntil && !tween?.isActive()) rest(900) }
    el.addEventListener('pointerenter', enter); el.addEventListener('pointerleave', leave)
    el.addEventListener('pointerdown', swipe); el.addEventListener('touchmove', swiping, { passive: true }); el.addEventListener('scroll', swiping, { passive: true })
    const o = new IntersectionObserver(([e]) => { gsap.ticker.remove(tick); if (e.isIntersecting && !still) gsap.ticker.add(tick) })
    o.observe(el)
    return () => {
      o.disconnect(); gsap.ticker.remove(tick); tween?.kill()
      el.removeEventListener('pointerenter', enter); el.removeEventListener('pointerleave', leave)
      el.removeEventListener('pointerdown', swipe); el.removeEventListener('touchmove', swiping); el.removeEventListener('scroll', swiping)
    }
  }, [items.length])
  return (
    <div className="slider">
      <div className="slider-head">
        <Title a={a} b={b} className="title-sm" />
        <div className="slider-nav">
          <button type="button" aria-label={`Previous ${label}`} onClick={() => step.current(-1)}><Arrow flip /></button>
          <button type="button" aria-label={`Next ${label}`} onClick={() => step.current(1)}><Arrow /></button>
        </div>
      </div>
      <ul className="slider-track" ref={ref} tabIndex={0} aria-label={label}>
        {Array.from({ length: copies }, (_, n) => items.map(i => (
          <li key={n + i.name} aria-hidden={n > 0 || undefined}>
            <Link to={i.to} className="tile" tabIndex={n > 0 ? -1 : undefined} draggable={false}>
              <span className="tile-top"><span className="pill">{i.tag}</span><Arrow /></span>
              <img className="cutout" src={i.img} alt="" width="550" height="470" loading="lazy" draggable={false} />
              <span className="tile-name">{i.name}</span>
            </Link>
          </li>
        )))}
      </ul>
      {note && <p className="slider-note">{note}</p>}
    </div>
  )
}

/* A photo that drifts inside its frame while the page scrolls. */
export const Pic = ({ src, alt = '', className = '', focus, eager }) => (
  <div className={'pic ' + className}><img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} style={focus ? { objectPosition: focus } : undefined} /></div>
)

/* Clinic-authored HTML. In-page and same-site links stay inside the app. */
export function Rich({ html }) {
  const nav = useNavigate()
  const onClick = e => {
    const href = e.target.closest('a')?.getAttribute('href')
    if (!href || e.metaKey || e.ctrlKey || e.shiftKey) return
    if (href.startsWith('#')) {
      e.preventDefault()
      const el = document.getElementById(decodeURIComponent(href.slice(1)))
      if (el) toElement(el)
    } else if (href.startsWith('/')) { e.preventDefault(); nav(href) }
  }
  return <div className="rich" onClick={onClick} dangerouslySetInnerHTML={{ __html: html }} />
}

/* White opening with one large heading, then a full-width photo or a moving strip of photos. */
export function PageHero({ title, img, crumbs = [], children, focus, strip }) {
  const size = title.length > 34 ? 'h-long' : title.length > 16 ? 'h-mid' : ''
  const row = strip && [...new Set([...strip, ...spare])].slice(0, 6)
  return (
    <header className="page-hero">
      <div className="wrap">
        {crumbs.length > 0 && <nav aria-label="Breadcrumb"><ol>
          <li><Link to="/">Home</Link></li>
          {crumbs.map(([t, to]) => <li key={to}><Link to={to}>{t}</Link></li>)}
          <li aria-current="page">{title}</li>
        </ol></nav>}
        <h1 className={size}>{title}</h1>
        {children && <div className="page-sub">{children}</div>}
      </div>
      {row ? <div className="strip" aria-hidden="true"><ul>{[...row, ...row].map((src, i) => <li key={i}><img src={src} alt="" /></li>)}</ul></div>
        : img && <Pic src={img} focus={focus} className="band" eager />}
    </header>
  )
}
const spare = ['1664256740', '1661165898', '1664257404', '1662579663', '1664256913'].map(n => `/images/t/service-image-${n}.webp`)

/* Splits a name so its ending can be set in the serif: "Acne Treatment" + "in Bangalore". */
const halves = n => {
  const i = n.includes(' in ') ? n.indexOf(' in ') : n.lastIndexOf(' ')
  return i < 0 ? [n] : [n.slice(0, i), n.slice(i + 1)]
}
export function ServiceCards({ a, b, items }) {
  return (
    <section className="svcs">
      <Title a={a} b={b} className="center" />
      <ul className="svc-list">{items.map(i => {
        const [x, y] = halves(i.name)
        return (
          <li key={i.name}><Link to={i.to} className="svc">
            <h3><span>{x}</span> {y && <em>{y}</em>}</h3>
            {i.desc && <p>{i.desc}</p>}
            <span className="svc-cta">{i.cta || 'View treatment'}</span>
            <img src={i.img} alt="" loading="lazy" />
          </Link></li>
        )
      })}</ul>
    </section>
  )
}

export function BlogGrid({ items }) {
  return <ul className="blog-grid">{items.map(b => (
    <li key={b.slug}><Link to={'/blog/' + b.slug}><Pic src={b.img} /><h3>{b.name}</h3><p>{b.desc}</p><span className="text-link">Read more</span></Link></li>
  ))}</ul>
}

export function CardGrid({ items }) {
  return (
    <ul className="card-grid">
      {items.map(i => (
        <li key={i.to}>
          <Link to={i.to} className="card">
            <span className="card-img"><img src={i.img} alt="" loading="lazy" /></span>
            <h3>{i.name}</h3>
            {i.desc && <p>{i.desc}</p>}
            <span className="text-link">{i.cta || 'View treatment'}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function BookBand() {
  return (
    <section className="book-band">
      <img src="/images/clinic-wide.webp" alt="" loading="lazy" />
      <div className="wrap">
        <Title a="Go natural" b="and embrace change" />
        <Link className="btn btn-gold" to="/bookanappointment">Book an appointment</Link>
      </div>
    </section>
  )
}
