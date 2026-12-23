import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import site from '../data/site.json'
import { BookBand, PageHero, Rich, ServiceCards, Title, useSeo } from '../components/ui.jsx'
import { experts } from '../clinic.js'
import { NotFound } from './Clinic.jsx'
import { Follow } from './Home.jsx'

const { cats, subs, pages } = site
const files = import.meta.glob('../data/pages/*.json')

export function Services() {
  useSeo('Our Services')
  return <><PageHero title="Our Services" strip={cats.map(c => c.img)}><p>One-stop solution for all your skin and hair concerns!</p></PageHero>
    <div className="page-intro wrap"><p>{experts}</p></div>
    <ServiceCards a="Treatments" b="for your skin & hair" items={cats.map(c => ({ name: c.name, desc: c.desc, img: c.img, to: '/services/' + c.slug, cta: 'View all' }))} />
    <nav className="locals wrap" aria-label="Treatments in Bangalore"><h2>Treatments in Bangalore</h2><ul>{pages.filter(p => p.local).map(p => <li key={p.slug}><Link to={'/' + p.slug}>{p.name}</Link></li>)}</ul></nav><BookBand /><Follow /></>
}

export function Category() {
  const c = cats.find(x => x.slug === useParams().cat)
  return c ? <CategoryView c={c} /> : <NotFound />
}
function CategoryView({ c }) {
  useSeo(c.name, c.desc)
  const items = c.subs.map(s => subs[s] ? { name: subs[s].name, img: subs[s].img, to: `/${c.slug}/${s}` } : (p => ({ name: p.name, desc: p.desc, img: p.img, to: '/' + s }))(pages.find(p => p.slug === s)))
  return <><PageHero title={c.name} strip={items.map(i => i.img)} crumbs={[['Our Services', '/services']]} />
    {c.desc && <div className="page-intro wrap"><p>{c.desc}</p></div>}
    <ServiceCards a={c.name} b="choose your concern" items={items} /><BookBand /><Follow /></>
}

export function Concern() {
  const { cat, slug } = useParams()
  const s = subs[slug]
  // Some concerns are linked from more than one section of the menu.
  return s && (s.cat === cat || cats.some(c => c.slug === cat) || cat === 'hair') ? <ConcernView s={s} /> : <NotFound />
}
function ConcernView({ s }) {
  useSeo(s.title || s.name)
  const c = cats.find(x => x.slug === s.cat)
  const items = s.list.map(i => { const p = pages.find(x => x.slug === i.slug); return { ...i, img: i.img || p.img, desc: i.desc || p?.desc, to: '/' + i.slug } })
  return <><PageHero title={s.name} strip={[...items.map(i => i.img), s.img]} crumbs={[[c.name, '/services/' + c.slug]]} />
    {items.length ? <ServiceCards a={s.name} b="treatments" items={items} />
      : <section className="wrap block"><div className="empty"><p>We don’t have a separate page for {s.name.toLowerCase()} yet. Book an appointment and a dermatologist will explain your options.</p><Link className="btn btn-main" to="/bookanappointment">Book an appointment</Link></div></section>}
    <BookBand /><Follow /></>
}

export function Treatment() {
  const { slug } = useParams()
  const p = pages.find(x => x.slug === slug)
  return p ? <TreatmentView key={slug} p={p} /> : <NotFound />
}
function TreatmentView({ p }) {
  useSeo(p.title || p.name, p.meta || p.desc)
  const [html, setHtml] = useState(null)
  useEffect(() => {
    let on = true
    files[`../data/pages/${p.slug}.json`]().then(m => on && setHtml(m.default.html))
    return () => { on = false }
  }, [p.slug])
  const parent = p.parent && subs[p.parent.split('/')[1]]
  const related = parent && parent.list.length > 1 ? parent.list.filter(x => x.slug !== p.slug).map(x => pages.find(y => y.slug === x.slug)) : pages.filter(x => x.slug !== p.slug && x.local === p.local).slice(0, 3)
  return <>
    <PageHero title={p.name} img={p.img} focus="50% 30%" crumbs={parent ? [[parent.name, '/' + p.parent]] : [['Our Services', '/services']]}>{p.desc && <p>{p.desc}</p>}<Link className="btn btn-main" to="/bookanappointment">Book an appointment</Link></PageHero>
    <div className="wrap treat-body">
      <article>{html === null ? <p role="status">Loading…</p> : <Rich html={html} />}</article>
      <aside><Title a="Talk to a" b="dermatologist" className="title-sm" /><p>Monday - Saturday (9 am to 8 pm). Sunday: Closed.</p><Link className="btn btn-main" to="/bookanappointment">Book an appointment</Link><a className="text-link" href="tel:+919945750033">Call +91 9945750033</a></aside>
    </div>
    <ServiceCards a="Related" b="treatments" items={related.slice(0, 3).map(x => ({ name: x.name, desc: x.desc, img: x.img, to: '/' + x.slug }))} />
    <BookBand /><Follow />
  </>
}
