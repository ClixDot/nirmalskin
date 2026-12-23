import { Link } from 'react-router-dom'
import site from '../data/site.json'
import docs from '../data/doctors.json'
import { about, clinic, doctors, experts, roles, why } from '../clinic.js'
import { BookBand, PageHero, Pic, ServiceCards, Title, useSeo } from '../components/ui.jsx'
import ClinicForm from '../components/Forms.jsx'
import { BookSection, Experts, Follow } from './Home.jsx'
import { clinicPhotos, PhotoGrid } from './Media.jsx'

const H = ({ html, as: Tag = 'p' }) => <Tag dangerouslySetInnerHTML={{ __html: html }} />

export function Doctor({ id }) {
  const info = doctors.find(d => d.key === id), d = docs[id]
  const seo = site.seo[info.to.slice(1)] || {}
  useSeo(seo.title || info.name, seo.desc)
  return (
    <>
      <PageHero title={info.name}><p>{[...roles, info.years].map(r => <span key={r}>{r}</span>)}</p></PageHero>
      <section className="doc-split">
        <Pic src={info.img} alt={info.name} className="still" eager />
        <div>
          <Title a="Meet" b={info.name} />
          <H html={d.intro} />
          <Link className="btn btn-main" to="/bookanappointment">Book an appointment</Link>
        </div>
      </section>
      <section className="wrap doc-more">
        <Title a="Know more about" b={info.name} />
        <div>{d.more.map((p, i) => <H key={i} html={p} />)}</div>
      </section>
      <ul className="members wrap" aria-label="Memberships">{info.members.map(m => <li key={m}><img src={`/images/${m}.webp`} alt="Professional membership" loading="lazy" /></li>)}</ul>
      <section className="wrap doc-list">
        {d.sections.map((s, i) => (
          <details key={s.title} open={i < 1}>
            <summary><h2>{s.title}</h2><span>{s.items.length}</span></summary>
            <ul>{s.items.map((x, j) => <H key={j} as="li" html={x} />)}</ul>
          </details>
        ))}
      </section>
      <section className="wrap certs">
        <Title a="Accreditation" b="certificates" />
        <ul>{info.certs.map((c, i) => <li key={c}><a href={`/images/${c}.webp`} target="_blank" rel="noreferrer"><img src={`/images/${c}.webp`} alt={`${info.name}, certificate ${i + 1}`} loading="lazy" /></a></li>)}</ul>
      </section>
      <BookSection />
      <Follow />
    </>
  )
}

export function About() {
  const seo = site.seo['about-nirmal-skin-hair-clinic']
  useSeo(seo.title, seo.desc)
  const items = [...site.cats.filter(c => c.slug !== 'treatments').map(c => ({ name: c.name, desc: c.desc, img: c.img, to: '/services/' + c.slug })),
    { name: 'Body Contouring', desc: 'Eliminate your body fat, shape areas of body and tighten your skin.', img: '/images/t/service-image-1665626043.webp', to: '/bookanappointment', cta: 'Book an appointment' }]
  return (
    <>
      <PageHero title="About Nirmal" img="/images/t/service-image-1664256740.webp" focus="50% 30%"><p>One-stop solution for all your skin and hair concerns!</p></PageHero>
      <section className="story wrap">
        <h2><span>Free of flaws,</span> <em>the meaning of Nirmal</em></h2>
        <div>{about.slice(0, 2).map(p => <p key={p.slice(0, 20)}>{p}</p>)}</div>
      </section>
      <section className="duo">
        <Pic src="/images/clinic-lounge.webp" alt="The clinic lounge, with a wall that reads: Let your skin blossom naturally with the right skin care" focus="50% 60%" />
        <Pic src="/images/clinic-reception.webp" alt="The clinic reception" focus="58% 50%" />
        <div>{about.slice(2).map(p => <p key={p.slice(0, 20)}>{p}</p>)}<Link className="btn btn-main" to="/bookanappointment">Book an appointment</Link></div>
      </section>
      <section className="approach">
        <h2><span>Why choose</span> <span>Nirmal Hair</span> <span>& Skin Clinic</span></h2>
        <div>
          <Pic src="/images/t/service-image-1664257404.webp" focus="45% 20%" />
          <ul>{why.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ul>
        </div>
      </section>
      <section className="founder">
        <header><h2>Meet the experts</h2><p>{experts}</p></header>
        {doctors.map(d => (
          <article key={d.key}>
            <Pic src={d.img} alt={d.name} className="still" />
            <div>
              <h3>{d.name}</h3>
              <p>{[...roles, d.years].map(r => <span key={r}>{r}</span>)}</p>
              <Link className="text-link" to={d.to}>Read more</Link>
            </div>
          </article>
        ))}
      </section>
      <ServiceCards a="Our" b="services" items={items} />
      <section className="wrap block"><Title a="Clinic" b="gallery" /><PhotoGrid items={clinicPhotos.slice(0, 3)} /><Link className="text-link" to="/clinic-gallery">View all</Link></section>
      <BookSection />
      <Follow />
    </>
  )
}

const team = [['Dr. Jasly Kuttiali', 'MBBS, MD - Dermatology', '4+ Years of Experience.'], ['Dr. Krithi Subhash', 'MBBS, MD - Dermatology', '5+ Years of Experience.'], ['Dr. Sindhu Rakshith', 'MBBS, PG. Diploma in Cosmetic Medicine.', '8+ Years of Experience.']]
export function Team() {
  useSeo(site.seo['our-team'].title, site.seo['our-team'].desc)
  return (
    <>
      <PageHero title="Our Team" img="/images/clinic-reception.webp" />
      <Experts />
      <section className="wrap block team">
        <Title a="Meet" b="our team" />
        <ul>{team.map(([n, q, y]) => <li key={n}><h3>{n}</h3><p>{q}</p><p>{y}</p></li>)}</ul>
      </section>
      <BookBand />
      <Follow />
    </>
  )
}

export function Contact() {
  useSeo(site.seo['contact-us'].title, site.seo['contact-us'].desc)
  return (
    <>
      <PageHero title="Contact Us" img="/images/clinic-reception.webp" focus="50% 45%" />
      <section className="booking"><div className="wrap">
        <Title a="Got any" b="questions" className="center" />
        <ClinicForm kind="contact" />
      </div></section>
      <section className="reach wrap">
        <div><h2>{clinic.name}</h2><p>{clinic.address}</p></div>
        <div><h2>Phone</h2><p>{clinic.phones.map(([t, n]) => <a key={n} href={`tel:${n}`}>{t}</a>)}</p><p>Call centre landline: <a href={`tel:${clinic.callCentre[1]}`}>{clinic.callCentre[0]}</a></p></div>
        <div><h2>Email</h2><p><a href={`mailto:${clinic.email}`}>{clinic.email}</a></p></div>
      </section>
      <iframe className="map" src={clinic.map} title="Map to Nirmal Skin & Hair Clinic" loading="lazy" />
      <Follow />
    </>
  )
}

export function Book() {
  useSeo(site.seo.bookanappointment.title, site.seo.bookanappointment.desc)
  return <><PageHero title="Book An Appointment" img="/images/clinic-reception.webp" focus="50% 45%" /><BookSection /><Follow /></>
}

const Message = ({ title, a, b, children }) => {
  useSeo(title)
  return <section className="message"><div className="wrap"><Title as="h1" a={a} b={b} />{children}</div></section>
}
export const ThankYou = () => <Message title="Thank you" a="Thank" b="you"><p>We have your details. The clinic will contact you soon.</p><Link className="btn btn-main" to="/">Go to the home page</Link></Message>
export const NotFound = () => <Message title="Page not found" a="Page" b="not found"><p>This address doesn’t match a page on our site. Browse our services, or call us and we’ll help.</p><Link className="btn btn-main" to="/services">See our services</Link></Message>
