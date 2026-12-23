import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import site from '../data/site.json'
import { BlogGrid, BookBand, CardGrid, PageHero, Rich, Title, useSeo } from '../components/ui.jsx'
import { doctors } from '../clinic.js'
import { NotFound } from './Clinic.jsx'
import { Follow } from './Home.jsx'

const posts = import.meta.glob('../data/posts/*.json')
const day = d => new Date(d + 'T00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })

export const clinicPhotos = [
  ['Reception Room', '/images/clinic-reception.webp'], ['Lobby Room', '/images/clinic-lounge.webp'], ['Clinic', '/images/clinic-wide.webp'], ['Procedure Room', '/images/clinic-strip.webp'],
]
export const PhotoGrid = ({ items }) => <ul className="photos">{items.map(([t, src]) => <li key={src}><a href={src} target="_blank" rel="noreferrer"><img src={src} alt={t} loading="lazy" /></a></li>)}</ul>

export function Gallery() {
  useSeo('Clinic Gallery')
  return <><PageHero title="Clinic Gallery" img="/images/clinic-reception.webp" focus="50% 45%" /><section className="wrap block"><PhotoGrid items={clinicPhotos} /></section><BookBand /><Follow /></>
}

export function Blogs() {
  useSeo('Blogs')
  const [first, ...rest] = site.blogs
  return <><PageHero title="Blogs" img="/images/t/service-image-1664256913.webp" focus="50% 25%" />
    <section className="featured wrap">
      <h2><Link to={'/blog/' + first.slug}>{first.name}</Link></h2>
      <p>{first.desc}</p>
      <div className="byline"><img src={doctors[1].img} alt="" /><p>{first.author}<span>{day(first.date)}</span></p><Link className="text-link" to={'/blog/' + first.slug}>Read more</Link></div>
      <svg viewBox="0 0 1040 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 1Q520 198 1040 1" /></svg>
    </section>
    <section className="blogs-page wrap"><Title a="Blogs" b="All latest" className="center" /><BlogGrid items={rest} /></section><Follow /></>
}

export function Post() {
  const { slug } = useParams()
  const b = site.blogs.find(x => x.slug === slug)
  return b ? <PostView key={slug} b={b} /> : <NotFound />
}
function PostView({ b }) {
  useSeo(b.name, b.desc)
  const [html, setHtml] = useState(null)
  useEffect(() => { let on = true; posts[`../data/posts/${b.slug}.json`]().then(m => on && setHtml(m.default.html)); return () => { on = false } }, [b.slug])
  return <><PageHero title={b.name} img={b.img} focus="50% 25%" crumbs={[['Blogs', '/blogs']]}><p>{b.author}, {day(b.date)}</p></PageHero>
    <article className="wrap post">{html === null ? <p role="status">Loading…</p> : <Rich html={html} />}</article>
    <section className="blogs-page wrap"><Title a="More" b="from the blog" className="center" /><BlogGrid items={site.blogs.filter(x => x !== b)} /></section><Follow /></>
}

export function Videos() {
  useSeo('Videos')
  return <><PageHero title="Videos" strip={site.videos.slice(0, 6).map(v => v.img)} /><section className="wrap block"><CardGrid items={site.videos.map(v => ({ name: v.name, img: v.img, to: '/videos/' + v.slug, cta: 'Watch' }))} /></section><Follow /></>
}
const Embeds = ({ list }) => <ul className="embeds">{list.map(v => <li key={v.video}><iframe src={v.video} title={v.name} loading="lazy" allow="fullscreen; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" /><h2>{v.name}</h2></li>)}</ul>

export function VideoTopic() {
  const v = site.videos.find(x => x.slug === useParams().slug)
  return v ? <VideoView v={v} /> : <NotFound />
}
function VideoView({ v }) {
  useSeo(v.name)
  return <><PageHero title={v.name} img={v.img} crumbs={[['Videos', '/videos']]} /><section className="wrap block">
    {v.list.length ? <Embeds list={v.list} /> : <div className="empty"><p>This topic has no video at the moment.</p><Link className="btn btn-main" to="/videos">See all videos</Link></div>}</section><BookBand /><Follow /></>
}
export function VideoTestimonials() {
  useSeo('Video Testimonials')
  return <><PageHero title="Video Testimonials" img="/images/clinic-reception.webp" focus="50% 45%" /><section className="wrap block"><Embeds list={site.testimonialVideos} /></section><BookBand /><Follow /></>
}
export function Testimonials() {
  useSeo('Written Testimonials')
  return <><PageHero title="Written Testimonials" img="/images/t/service-image-1664256740.webp" focus="50% 30%" /><section className="wrap block">
    <ul className="quotes">{site.testimonials.map(t => <li key={t.name}><blockquote>{t.text}</blockquote><p><strong>{t.name}</strong><span>{t.rating} out of 5 on Google</span></p></li>)}</ul>
    <p className="small">Opinions/Results may vary from person to person.</p></section><BookBand /><Follow /></>
}
