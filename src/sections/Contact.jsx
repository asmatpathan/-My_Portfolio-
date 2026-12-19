import { useState } from 'react'
import { Mail, Phone, MapPin, Send } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import SocialLinks from '../components/SocialLinks'
import Button from '../components/Button'
import { personalInfo as p } from '../data/personalInfo'

const empty = { name: '', email: '', subject: '', message: '' }

function validate(v) {
  const e = {}
  if (!v.name.trim()) e.name = 'Enter your name.'
  if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = 'Enter a valid email address.'
  if (!v.subject.trim()) e.subject = 'Enter a subject.'
  if (v.message.trim().length < 10) e.message = 'Write at least 10 characters.'
  return e
}

export default function Contact() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const onChange = (e) => { setValues({ ...values, [e.target.name]: e.target.value }); setSent(false) }

  const onSubmit = (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) return
    // No backend yet: open the visitor's email app with the message filled in.
    // To use a service like Formspree or EmailJS, replace this line with its code.
    const body = `${values.message}\n\nFrom: ${values.name} (${values.email})`
    window.location.href = `mailto:${p.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`
    setValues(empty); setSent(true)
  }

  const field = (name, label, Tag = 'input', extra = {}) => (
    <div className={`field${errors[name] ? ' field--error' : ''}`}>
      <label htmlFor={name}>{label}</label>
      <Tag id={name} name={name} value={values[name]} onChange={onChange} aria-invalid={!!errors[name]} {...extra} />
      {errors[name] && <p className="field__error">{errors[name]}</p>}
    </div>
  )

  const info = [
    { Icon: Mail, label: 'Email', value: p.email, href: `mailto:${p.email}` },
    { Icon: Phone, label: 'Phone', value: p.phone, href: `tel:${p.phone.replace(/\s/g, '')}` },
    { Icon: MapPin, label: 'Location', value: p.location },
  ]

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionTitle title="Contact" subtitle="Have a project or a question? Send a message." />
        <div className="contact__grid">
          <div>
            <ul className="contact__info">
              {info.map(({ Icon, label, value, href }) => (
                <li key={label}>
                  <div className="service__icon"><Icon size={22} /></div>
                  <div><small>{label}</small>{href ? <a href={href}>{value}</a> : value}</div>
                </li>
              ))}
            </ul>
            <SocialLinks />
          </div>
          <form className="form" onSubmit={onSubmit} noValidate>
            <div className="form__row">
              {field('name', 'Name', 'input', { type: 'text', autoComplete: 'name' })}
              {field('email', 'Email', 'input', { type: 'email', autoComplete: 'email' })}
            </div>
            {field('subject', 'Subject', 'input', { type: 'text' })}
            {field('message', 'Message', 'textarea', { rows: 5 })}
            <div><Button type="submit" icon={<Send size={18} />}>Send message</Button></div>
            {sent && <p className="form__success" role="status">Your email app should open with the message ready to send.</p>}
          </form>
        </div>
      </div>
    </section>
  )
}
