import { Link } from 'react-router-dom'
import { clinic } from '../clinic.js'
import ClinicForm from './Forms.jsx'

const links = [['Home', '/'], ['About', '/about-nirmal-skin-hair-clinic'], ['Our Team', '/our-team'], ['Services', '/services'], ['Testimonials', '/written-testimonials'], ['Clinic Gallery', '/clinic-gallery'], ['Blog', '/blogs'], ['Contact', '/contact-us']]

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-grid">
        <div>
          <h2>Visit our clinic</h2>
          <address>
            <p>{clinic.address}</p>
            <p>Monday - Saturday (9 am to 8 pm).<br />Sunday: Closed.</p>
            <p>{clinic.phones.map(([t, n]) => <a key={n} href={`tel:${n}`}>{t}</a>)}</p>
            <p>Call centre landline: <a href={`tel:${clinic.callCentre[1]}`}>{clinic.callCentre[0]}</a></p>
            <p><a href={`mailto:${clinic.email}`}>{clinic.email}</a></p>
          </address>
          <ul className="social">{clinic.social.map(([t, h]) => <li key={t}><a href={h} target="_blank" rel="noreferrer">{t}</a></li>)}</ul>
        </div>
        <nav aria-label="Footer"><ul>{links.map(([t, h]) => <li key={t}><Link to={h}>{t}</Link></li>)}</ul></nav>
        <div>
          <h2>Request a callback</h2>
          <ClinicForm kind="callback" />
        </div>
      </div>
      <p className="foot-word" aria-hidden="true">{[...'NIRMAL'].map((c, i) => <span key={i}>{c}</span>)}</p>
      <div className="wrap foot-legal">
        <p>Copyright © {new Date().getFullYear()}, {clinic.name}. All rights reserved. Powered by Clixdot.</p>
      </div>
    </footer>
  )
}
