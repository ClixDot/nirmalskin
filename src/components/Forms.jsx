import { useId, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { API, clinic } from '../clinic.js'

const today = () => new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10)

const FIELDS = {
  name: { label: 'Name', autoComplete: 'name', test: v => /^[a-zA-Z][a-zA-Z .]+$/.test(v), error: 'Enter your name using letters only.' },
  phone: { label: 'Phone', type: 'tel', inputMode: 'numeric', autoComplete: 'tel-national', maxLength: 10, test: v => /^\d{10}$/.test(v), error: 'Enter a 10-digit phone number.' },
  email: { label: 'Email', type: 'email', autoComplete: 'email', test: v => /^[\w.%+-]+@[\w.-]+\.[a-zA-Z]{2,}$/.test(v), error: 'Enter an email like name@example.com.' },
  date: { label: 'Preferred date', type: 'date', test: v => v >= today(), error: 'Choose today or a later date.' },
  message: { label: 'Message (optional)', area: true, test: () => true },
  captcha: { label: 'Type the code shown', autoComplete: 'off', maxLength: 6, test: v => /^[A-Z0-9]+$/.test(v), error: 'Type the code from the picture.' },
}

/* Same endpoints and fields as the clinic's existing website. */
const KINDS = {
  appointment: { url: 'appointment', fields: ['name', 'email', 'phone', 'date', 'message'], submit: 'Book an appointment' },
  contact: { url: 'contacts_us', fields: ['name', 'email', 'phone', 'message'], submit: 'Send message' },
  callback: { url: 'requestCallBack', fields: ['name', 'phone'], submit: 'Request a callback' },
}

export default function ClinicForm({ kind }) {
  const { url, fields, submit } = KINDS[kind]
  const id = useId()
  const nav = useNavigate()
  const [val, setVal] = useState({})
  const [err, setErr] = useState({})
  const [cap, setCap] = useState(null) // null | 'loading' | 'failed' | { id, img }
  const [state, setState] = useState('idle')
  const [note, setNote] = useState('')

  const loadCaptcha = async () => {
    setCap('loading'); setVal(v => ({ ...v, captcha: '' }))
    try {
      const r = await fetch(API + 'googlecaptcha')
      if (!r.ok) throw 0
      const d = await r.json()
      setCap({ id: d.uniqid, img: 'data:image/jpeg;base64,' + d.captchashows })
    } catch { setCap('failed') }
  }
  // The code is only fetched once someone starts using the form.
  const onFocus = () => { if (!cap) loadCaptcha() }

  const set = (k, v) => {
    if (k === 'phone') v = v.replace(/\D/g, '')
    if (k === 'captcha') v = v.toUpperCase()
    setVal({ ...val, [k]: v }); if (err[k]) setErr({ ...err, [k]: null })
  }

  const onSubmit = async e => {
    e.preventDefault()
    const form = e.currentTarget
    const bad = {}
    for (const k of [...fields, 'captcha']) if (!FIELDS[k].test((val[k] || '').trim())) bad[k] = FIELDS[k].error
    setErr(bad); setNote('')
    const first = Object.keys(bad)[0]
    if (first) return form.elements[first]?.focus()
    if (!cap?.id) return
    setState('sending')
    try {
      const body = { ...Object.fromEntries(fields.map(k => [k, (val[k] || '').trim()])), captcha: val.captcha, uncode: cap.id, source: document.referrer, referer: location.href }
      const r = await fetch(API + url, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(body) })
      if (!r.ok) throw 0
      nav('/thank-you')
    } catch {
      setState('idle')
      setNote(`That didn’t go through. Check the new code and try again, or call ${clinic.phones[0][0]}.`)
      loadCaptcha()
    }
  }

  const input = k => {
    const { label, area, test, error, ...attrs } = FIELDS[k]
    const Tag = area ? 'textarea' : 'input'
    return (
      <div className={`field field-${k}`} key={k}>
        <label htmlFor={id + k}>{label}</label>
        <Tag id={id + k} name={k} value={val[k] || ''} onChange={e => set(k, e.target.value)} aria-invalid={!!err[k]}
          aria-describedby={err[k] ? id + k + 'e' : undefined} required={k !== 'message'} {...attrs} {...(area ? { rows: 3 } : {})} {...(k === 'date' ? { min: today() } : {})} />
        {err[k] && <p className="field-error" id={id + k + 'e'}>{err[k]}</p>}
      </div>
    )
  }

  return (
    <form className={`form form-${kind}`} noValidate onSubmit={onSubmit} onFocus={onFocus}>
      {fields.map(input)}
      {cap && (
        <div className="captcha">
          <div className="captcha-img">
            {cap.img ? <img src={cap.img} alt="Security code" width="250" height="70" /> : <span>{cap === 'loading' ? 'Loading code…' : 'The code didn’t load.'}</span>}
            <button type="button" className="text-link" onClick={loadCaptcha}>New code</button>
          </div>
          {input('captcha')}
        </div>
      )}
      {note && <p className="form-note" role="alert">{note}</p>}
      <button className="btn btn-main" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : submit}</button>
    </form>
  )
}
