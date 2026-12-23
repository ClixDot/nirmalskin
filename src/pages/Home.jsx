import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import site from '../data/site.json'
import { about, bridal, clinic, doctors, experts, roles, why } from '../clinic.js'
import { Arrow, BlogGrid, Pic, Slider, Title, useSeo } from '../components/ui.jsx'
import ClinicForm from '../components/Forms.jsx'

const cat = Object.fromEntries(site.cats.map(c => [c.slug, c]))
// Card photos with the background removed. Pigmentation's own photo is an extreme close-up, so it borrows the Age Spots one.
const cut = src => '/images/cut/' + src.split('/').pop().replace('service-image-1664171632', 'service-image-1664256055').replace('.webp', '.png')
const concerns = [
  ...site.cats.map(c => ({ name: c.name, tag: 'Services', img: cut(c.img), to: '/services/' + c.slug })),
  ...Object.values(site.subs).filter(s => s.list.length).map(s => ({ name: s.name, tag: cat[s.cat].name.split(' ')[0], img: cut(s.img), to: `/${s.cat}/${s.slug}` })),
]
const facials = [
  { name: 'HydraFacial MD™', tag: 'Facial', img: cut('/images/hydrafacial-face.webp'), to: '/hydrafacial-md-treatment' },
  { name: 'Photo Facials', tag: 'Facial', img: cut('/images/photo-facial.webp'), to: '/bookanappointment' },
  { name: 'Anti Ageing Facial', tag: 'Facial', img: cut('/images/anti-ageing.webp'), to: '/bookanappointment' },
  { name: 'Laser Facials', tag: 'Facial', img: cut('/images/laser-facial.webp'), to: '/bookanappointment' },
]
const shop = [
  ['Skin Care', '/images/shop-skin.webp'], ['Hair Care', '/images/shop-hair.webp'], ['Baby Care', '/images/shop-baby.webp'],
]

const whyIcons = [
  'M12 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8ZM4 21c0-5 3-7 8-7s8 2 8 7M12 15v5M9.5 17.5h5',
  'M5 19 19 5M8 5a3 3 0 1 1-3 3M16 19a3 3 0 1 0 3-3',
  'M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6l7-3ZM9 11.5l2.2 2.2L15.5 9.5',
  'M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18ZM8.5 14.5c2 2 5 2 7 0M9 9.5v.5M15 9.5v.5',
  'M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18M12 10a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z',
  'M12 20C5 15 3 12 3 8.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 9 1.5C21 12 19 15 12 20Z',
]

export function Why() {
  return (
    <section className="why">
      <div className="why-stage">
        <header className="why-head">
          <h2><span>Why choose Nirmal Hair &</span> <em>Skin Clinic</em></h2>
          <p>One-stop solution for all your skin and hair concerns!</p>
        </header>
        <svg className="why-curve" viewBox="0 0 404 418" aria-hidden="true"><path d="M1 14C180 -28 330 30 385 170S400 370 366 417" /></svg>
        <div className="why-face"><img src="/images/t/service-image-1664256740.webp" alt="" loading="lazy" /></div>
        <ul>{why.map(([t, d], i) => (
          <li key={t}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={whyIcons[i]} /></svg><h3>{t}</h3><p>{d}</p></li>
        ))}</ul>
      </div>
    </section>
  )
}

export function Experts() {
  return (
    <section className="experts">
      <div className="wrap">
        <div className="experts-copy">
          <Title a="Meet the experts" b="Skin Specialist in Bangalore" />
          <p>{experts}</p>
        </div>
        <ul>
          {doctors.map(d => (
            <li key={d.key}>
              <Link to={d.to}>
                <img src={d.img} alt={d.name} loading="lazy" />
                <h3>{d.name}</h3>
                <p>{roles.map(r => <span key={r}>{r}</span>)}</p>
                <span className="text-link">Read more</span>
              </Link>
            </li>
          ))}
        </ul>
        <ul className="members" aria-label="Memberships">
          {[1, 2, 3, 4, 5].map(n => <li key={n}><img src={`/images/homemembership0${n}.webp`} alt="Professional membership" loading="lazy" /></li>)}
        </ul>
      </div>
    </section>
  )
}

export function BookSection() {
  return (
    <section className="booking" id="book">
      <div className="wrap">
        <Title a="Book an" b="appointment" className="center" />
        <div className="booking-text">
          <p>Clinic timings: Monday - Saturday (9 am to 8 pm). Sunday: Closed.</p>
          <p>{clinic.phones.map(([t, n]) => <a key={n} href={`tel:${n}`}>{t}</a>)}</p>
        </div>
        <ClinicForm kind="appointment" />
      </div>
    </section>
  )
}

const plans = [
  { ...cat['skin-treatment'], big: 'Skin' }, { ...cat['hair-treatment'], big: 'Hair' }, { ...cat['hydrafacial-md-medifacials'], big: 'Facials' },
].map((c, i) => ({
  ...c,
  list: i === 0 ? c.subs.slice(0, 4).map(k => site.subs[k].name) : i === 1 ? ['Hair fall / Hair loss', 'Hairloss / Baldness', 'Dandruff', 'Premature Greying'] : ['HydraFacial MD™', 'Photo Facials', 'Anti Ageing Facial', 'Laser Facials'],
}))
const services = [['Skin Treatment', '/services/skin-treatment'], ['Hair Treatment', '/services/hair-treatment'], ['Body Contouring', '/bookanappointment'], ['HydraFacial MD™ and Medifacial', '/services/hydrafacial-md-medifacials'], ['Bridal and Groom', '/bookanappointment']]
const social = ['/images/hydrafacial-face.webp', '/images/t/service-image-1664256913.webp', '/images/t/service-image-1664257404.webp', '/images/photo-facial.webp', '/images/anti-ageing.webp']

export function Follow() {
  const ref = useRef(null)
  const [turn, setTurn] = useState(0)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let timer, hover = false
    const el = ref.current
    const o = new IntersectionObserver(([e]) => {
      clearInterval(timer)
      if (e.isIntersecting) timer = setInterval(() => { if (!hover) setTurn(t => t + 1) }, 2600)
    })
    const on = () => { hover = true }, off = () => { hover = false }
    o.observe(el); el.addEventListener('pointerenter', on); el.addEventListener('pointerleave', off)
    return () => { clearInterval(timer); o.disconnect(); el.removeEventListener('pointerenter', on); el.removeEventListener('pointerleave', off) }
  }, [])
  return (
    <section className="follow">
      <Title a="Follow us" b="@nirmalskinhairclinic" className="center" />
      <a ref={ref} className="follow-row" href={clinic.social[1][1]} target="_blank" rel="noreferrer" aria-label="Nirmal Skin & Hair Clinic on Instagram">
        {social.map((src, i) => <img key={src} src={src} alt="" loading="lazy" className={'spot-' + ((i - turn) % 5 + 5) % 5} />)}
      </a>
    </section>
  )
}

export default function Home() {
  useSeo(site.seo.home.title, site.seo.home.desc)
  return (
    <>
      {/* The hero stays pinned inside this wrapper while the next section slides over it. */}
      <div className="curtain">
      <section className="hero">
        <div className="hero-pic"><img src="/images/hero-woman.png" alt="" width="988" height="1300" fetchPriority="high" /></div>
        <div className="hero-copy">
          <h1 aria-label="Nirmal Skin & Hair Clinic">{[...'NIRMAL'].map((c, i) => <span key={i} aria-hidden="true"><b style={{ animationDelay: 350 + i * 80 + 'ms' }}>{c}</b></span>)}</h1>
        </div>
      </section>

      <Why />
      </div>

      <section className="explore">
        <Title a="Explore" b="our services" className="center" />
        <div className="split">
          <Pic src="/images/t/service-image-1661165898.webp" focus="35% 30%" />
          <Slider label="services" a="Skin, hair" b="& body" items={concerns} note={cat['skin-treatment'].desc} />
        </div>
        <div className="split split-flip">
          <Slider label="facials" a="Medifacials" b="& HydraFacial" items={facials} />
          <Pic src="/images/t/service-image-1664256913.webp" focus="50% 20%" />
        </div>
      </section>

      <section className="aware">
        <Pic src="/images/skin-amber.webp" focus="38% 50%" />
        <h2 aria-label="HydraFacial MD & Medifacials Treatment"><span>HYDRA</span><span>FACIAL MD</span></h2>
        <p className="aware-side">HydraFacial MD™ & Medifacials Treatment is a resurfacing treatment that helps to clear the pores when hydrating the skin. It can be used as a skin glow treatment, skin brightening treatment, or acne reduction treatment.</p>
        <p className="aware-lead">It results in a clear, beautiful skin which is free of wrinkles and blemishes.</p>
        <div className="aware-mid">
          <h3>A go-to treatment <em>for any season</em></h3>
          <p>It is definitely a go-to treatment for any season because it results in baby-soft, blemish-free skin within no time. The complete process is performed in four simple steps i.e. cleansing, exfoliating, extracting and skin hydration which is done with the help of nourishing serums.</p>
        </div>
        <p className="aware-end"><em>Long-lasting effects,</em> especially when done in regular intervals.</p>
        <Link className="aware-link" to="/services/hydrafacial-md-medifacials">View all HydraFacial & Medifacials</Link>
      </section>

      <section className="service">
        <div>
          <h2><em>Treatments for skin & hair</em> <span>Service</span></h2>
          <p>{cat['skin-treatment'].desc}</p>
          <ul>{services.map(([t, h]) => <li key={t}><Link to={h}>{t} <Arrow /></Link></li>)}</ul>
        </div>
        <Pic src="/images/t/service-image-1662579663.webp" alt="A HydraFacial treatment in progress" />
      </section>

      <section className="plans">
        <Pic src="/images/t/service-image-1664256366.webp" focus="40% 30%" />
        <Title a="Treatments" b="Skin, hair & facials" className="center" />
        <ul>{plans.map(p => (
          <li key={p.slug}><Link to={'/services/' + p.slug}>
            <span className="plan-name">{p.name}</span>
            <strong>{p.big}</strong>
            <p>{p.desc}</p>
            <ul>{p.list.map(x => <li key={x}>- {x}</li>)}</ul>
            <span className="round"><Arrow /></span>
          </Link></li>
        ))}</ul>
      </section>

      <section className="intro">
        <div className="wrap">
          <Title a="Free of flaws," b="the meaning of Nirmal" />
          <div>
            <p>{about[0]}</p>
            <p>{about[1]}</p>
            <Link className="text-link" to="/about-nirmal-skin-hair-clinic">Read more</Link>
          </div>
        </div>
        <video src="/clinic.mp4" poster="/images/clinic-reception.webp" muted loop playsInline controls preload="none" aria-label="A look around Nirmal Skin & Hair Clinic" />
      </section>

      <Experts />

      <section className="bridal">
        <div>
          <Title a="Bride and groom" b="treatment" />
          <p>{bridal}</p>
          <Link className="btn btn-main" to="/bookanappointment">Book an appointment</Link>
        </div>
        <img src="/images/bride-groom.webp" alt="A bride and groom in traditional dress" loading="lazy" />
      </section>

      <section className="shop wrap">
        <Title a="Nirmal Skin Shoppe" b="Dermatologist recommended products" className="center" />
        <ul>{shop.map(([t, img]) => (
          <li key={t}><a className="tile" href={clinic.shop} target="_blank" rel="noreferrer">
            <span className="tile-top"><span className="pill">{t}</span><Arrow /></span><img src={img} alt="" loading="lazy" />
          </a></li>
        ))}</ul>
      </section>

      <section className="blogs-home">
        <div className="row-head"><Title a="Blogs" b="All latest" /><Link className="text-link" to="/blogs">View all</Link></div>
        <BlogGrid items={site.blogs.slice(0, 2)} />
      </section>

      <BookSection />
      <Follow />
    </>
  )
}
