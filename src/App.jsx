import { lazy, Suspense, useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import QuickActions from './components/QuickActions.jsx'
import Home from './pages/Home.jsx'
import useMotion, { toTop } from './motion.js'

const page = (load, name) => lazy(() => load().then(m => ({ default: m[name] })))
const clinicPages = () => import('./pages/Clinic.jsx')
const servicePages = () => import('./pages/Services.jsx')
const mediaPages = () => import('./pages/Media.jsx')
const Doctor = page(clinicPages, 'Doctor'), About = page(clinicPages, 'About'), Team = page(clinicPages, 'Team')
const Contact = page(clinicPages, 'Contact'), Book = page(clinicPages, 'Book'), ThankYou = page(clinicPages, 'ThankYou'), NotFound = page(clinicPages, 'NotFound')
const Services = page(servicePages, 'Services'), Category = page(servicePages, 'Category'), Concern = page(servicePages, 'Concern'), Treatment = page(servicePages, 'Treatment')
const Blogs = page(mediaPages, 'Blogs'), Post = page(mediaPages, 'Post'), Videos = page(mediaPages, 'Videos'), VideoTopic = page(mediaPages, 'VideoTopic')
const Gallery = page(mediaPages, 'Gallery'), Testimonials = page(mediaPages, 'Testimonials'), VideoTestimonials = page(mediaPages, 'VideoTestimonials')

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => { if (!hash) toTop() }, [pathname, hash])
  return null
}

export default function App() {
  useMotion()
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <ScrollToTop />
      <Header />
      <main id="main">
        <Suspense fallback={<div className="loading" role="status">Loading…</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about-doctor-kc-nischal" element={<Doctor key="kc" id="kc" />} />
            <Route path="/about-doctor-urmila-nischal" element={<Doctor key="urmila" id="urmila" />} />
            <Route path="/about-nirmal-skin-hair-clinic" element={<About />} />
            <Route path="/our-team" element={<Team />} />
            <Route path="/contact-us" element={<Contact />} />
            <Route path="/bookanappointment" element={<Book />} />
            <Route path="/thank-you" element={<ThankYou />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/hydrafacial-md-treatment" element={<Navigate replace to="/hydrafacial-md-treatment" />} />
            <Route path="/services/:cat" element={<Category />} />
            <Route path="/blogs" element={<Blogs />} />
            <Route path="/blog/:slug" element={<Post />} />
            <Route path="/videos" element={<Videos />} />
            <Route path="/videos/:slug" element={<VideoTopic />} />
            <Route path="/clinic-gallery" element={<Gallery />} />
            <Route path="/written-testimonials" element={<Testimonials />} />
            <Route path="/video-testimonials" element={<VideoTestimonials />} />
            <Route path="/hydrafacial-md" element={<Navigate replace to="/hydrafacial-md-treatment" />} />
            <Route path="/bookanappointmentr" element={<Navigate replace to="/bookanappointment" />} />
            <Route path="/skin-treatment/hydraFacial-md-medifacials" element={<Navigate replace to="/services/hydrafacial-md-medifacials" />} />
            <Route path="/:cat/:slug" element={<Concern />} />
            <Route path="/:slug" element={<Treatment />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <QuickActions />
    </>
  )
}
