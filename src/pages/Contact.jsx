import { useState } from 'react'
import { ChevronDown, CircleCheck, Clock, LoaderCircle, Mail, MapPin, Phone, Send } from 'lucide-react'
import Breadcrumbs from '../components/Breadcrumbs'
import FormField from '../components/FormField'
import SocialLinks from '../components/SocialIcons'
import usePageMeta from '../hooks/usePageMeta'
import { validateForm, validators } from '../utils/validation'

// Clearly fictional contact details: ".example" is a reserved domain and
// 555-01xx numbers are reserved for fictional use.
const DEMO_EMAIL = 'support@venora-demo.example'
const DEMO_PHONE = '+1 (555) 010-0199'

const SUBJECTS = ['Order enquiry', 'Shipping & delivery', 'Returns & exchanges', 'Sizing advice', 'Product question', 'Other']

const INITIAL_VALUES = { fullName: '', email: '', subject: '', message: '' }

const CONTACT_SCHEMA = {
  fullName: validators.minLength('Full name', 2),
  email: validators.email,
  subject: (value) => (value ? '' : 'Please choose a subject.'),
  message: validators.minLength('Message', 20),
}

const FAQS = [
  {
    id: 'faq-shipping',
    question: 'How much is shipping and how long does it take?',
    answer:
      'Standard shipping is free on orders over $100; otherwise a flat $7.99 applies. Standard delivery takes 3–5 business days and express delivery 1–2 business days.',
  },
  {
    id: 'faq-returns',
    question: 'What is your returns & exchanges policy?',
    answer:
      'You can return or exchange unworn items with their original tags within 30 days of delivery. Refunds are issued to the original payment method within 5–7 business days of us receiving your return.',
  },
  {
    id: 'faq-sizing',
    question: 'How do I find my size?',
    answer: 'Use the size guide below as a starting point. Measurements are body measurements in centimetres.',
    sizeGuide: true,
  },
  {
    id: 'faq-payment',
    question: 'Which payment methods do you accept?',
    answer:
      'At checkout you can choose Cash on Delivery or Credit/Debit Card. As this is a demo store, no payments are actually processed.',
  },
  {
    id: 'faq-order',
    question: 'Can I change or cancel my order?',
    answer: 'Contact us as soon as possible using the form on this page and our team will do their best to help before your order is dispatched.',
  },
]

const SIZE_GUIDE = [
  ['XS', '82–86', '66–70', '88–92'],
  ['S', '87–92', '71–76', '93–98'],
  ['M', '93–100', '77–84', '99–104'],
  ['L', '101–108', '85–92', '105–110'],
  ['XL', '109–116', '93–100', '111–116'],
  ['XXL', '117–124', '101–108', '117–122'],
]

function ContactForm() {
  const [values, setValues] = useState(INITIAL_VALUES)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // 'idle' | 'sending' | 'sent'

  function handleChange(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    if (errors[name]) setErrors((current) => ({ ...current, [name]: CONTACT_SCHEMA[name](value) }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const formErrors = validateForm(values, CONTACT_SCHEMA)
    setErrors(formErrors)
    const firstInvalid = Object.keys(INITIAL_VALUES).find((key) => formErrors[key])
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus()
      return
    }
    // No backend: simulate sending so the shopper sees realistic feedback.
    setStatus('sending')
    setTimeout(() => setStatus('sent'), 900)
  }

  if (status === 'sent') {
    return (
      <div role="status" className="animate-fade-up bg-cream p-8 text-center sm:p-12">
        <CircleCheck className="mx-auto size-12 text-success" strokeWidth={1.2} aria-hidden="true" />
        <h3 className="mt-5 text-2xl sm:text-3xl">Thank you, {values.fullName.trim().split(' ')[0]}!</h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
          Your message about “{values.subject}” has been received. In a real store our team would reply to{' '}
          <span className="text-ink">{values.email}</span> within 24 hours.
        </p>
        <p className="mt-3 text-xs text-muted">(Demo store — the message was not actually sent anywhere.)</p>
        <button
          type="button"
          onClick={() => {
            setValues(INITIAL_VALUES)
            setStatus('idle')
          }}
          className="btn-outline mt-8"
        >
          Send another message
        </button>
      </div>
    )
  }

  // Field ids are prefixed so they can't clash with other ids on the page.
  const fieldProps = (name) => ({
    id: `contact-${name}`,
    name,
    value: values[name],
    onChange: handleChange,
    error: errors[name],
    required: true,
  })

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField label="Full name" autoComplete="name" placeholder="Your name" {...fieldProps('fullName')} />
        <FormField label="Email" type="email" autoComplete="email" placeholder="name@example.com" {...fieldProps('email')} />
      </div>
      <FormField label="Subject" as="select" {...fieldProps('subject')}>
        <option value="">Choose a subject</option>
        {SUBJECTS.map((subject) => (
          <option key={subject} value={subject}>
            {subject}
          </option>
        ))}
      </FormField>
      <FormField label="Message" as="textarea" rows={6} placeholder="How can we help? (at least 20 characters)" {...fieldProps('message')} />
      <button type="submit" disabled={status === 'sending'} className="btn-primary w-full sm:w-auto">
        {status === 'sending' ? (
          <>
            <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
            Sending…
          </>
        ) : (
          <>
            <Send className="size-4" strokeWidth={1.5} aria-hidden="true" />
            Send Message
          </>
        )}
      </button>
    </form>
  )
}

export default function Contact() {
  usePageMeta('Contact Us', 'Get in touch with VÉNORA customer care. Find answers about shipping, returns, sizing and payments.')

  return (
    <>
      <header className="bg-cream">
        <div className="container-page py-10 sm:py-16">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} />
          <h1 className="mt-6 text-4xl sm:text-6xl">Get in Touch</h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            Questions about an order, sizing or our pieces? Send us a message and our customer care team will help.
          </p>
        </div>
      </header>

      <div className="container-page grid gap-14 py-12 sm:py-20 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-20">
        <section aria-labelledby="contact-form-heading">
          <h2 id="contact-form-heading" className="mb-8 text-3xl">
            Send us a message
          </h2>
          <ContactForm />
        </section>

        <aside aria-labelledby="contact-details-heading" className="space-y-10">
          <div>
            <h2 id="contact-details-heading" className="mb-6 text-3xl">
              Customer care
            </h2>
            <ul className="space-y-6 text-sm">
              <li className="flex gap-4">
                <Mail className="mt-0.5 size-5 shrink-0 text-accent-dark" strokeWidth={1.3} aria-hidden="true" />
                <div>
                  <p className="font-medium">Email <span className="font-normal text-muted">(demo address)</span></p>
                  <a href={`mailto:${DEMO_EMAIL}`} className="text-muted underline-offset-4 hover:text-ink hover:underline">
                    {DEMO_EMAIL}
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <Phone className="mt-0.5 size-5 shrink-0 text-accent-dark" strokeWidth={1.3} aria-hidden="true" />
                <div>
                  <p className="font-medium">Phone <span className="font-normal text-muted">(demo number)</span></p>
                  <a href="tel:+15550100199" className="text-muted underline-offset-4 hover:text-ink hover:underline">
                    {DEMO_PHONE}
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <Clock className="mt-0.5 size-5 shrink-0 text-accent-dark" strokeWidth={1.3} aria-hidden="true" />
                <div>
                  <p className="font-medium">Business hours</p>
                  <dl className="mt-1 grid grid-cols-[auto_1fr] gap-x-4 gap-y-0.5 text-muted">
                    <dt>Mon – Fri</dt>
                    <dd>9:00 – 18:00</dd>
                    <dt>Saturday</dt>
                    <dd>10:00 – 16:00</dd>
                    <dt>Sunday</dt>
                    <dd>Closed</dd>
                  </dl>
                </div>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-sans text-xs font-medium uppercase tracking-[0.2em]">Follow us</h3>
            <SocialLinks linkClassName="border-line hover:border-ink" />
          </div>

          {/* Placeholder location — VÉNORA is a fictional, online-only brand */}
          <section aria-labelledby="location-heading">
            <h3 id="location-heading" className="mb-4 font-sans text-xs font-medium uppercase tracking-[0.2em]">
              Store location
            </h3>
            <div
              className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-cream"
              style={{
                backgroundImage:
                  'linear-gradient(var(--color-line) 1px, transparent 1px), linear-gradient(90deg, var(--color-line) 1px, transparent 1px)',
                backgroundSize: '32px 32px',
              }}
            >
              <div className="bg-white/90 px-6 py-5 text-center shadow-sm">
                <MapPin className="mx-auto size-7 text-accent-dark" strokeWidth={1.3} aria-hidden="true" />
                <p className="mt-2 text-sm font-medium">Map placeholder</p>
                <p className="mt-1 max-w-[220px] text-xs text-muted">
                  VÉNORA is a fictional, online-only demo brand and has no physical store.
                </p>
              </div>
            </div>
          </section>
        </aside>
      </div>

      <section id="faq" aria-labelledby="faq-heading" className="border-t border-line bg-white">
        <div className="container-page py-16 sm:py-20">
          <div className="mx-auto max-w-3xl">
            <p className="eyebrow mb-3 text-center">Help centre</p>
            <h2 id="faq-heading" className="mb-10 text-center text-3xl sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <div className="border-t border-line">
              {FAQS.map((faq) => (
                <details key={faq.id} id={faq.id} className="group border-b border-line [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-base">
                    {faq.question}
                    <ChevronDown className="size-5 shrink-0 transition-transform group-open:rotate-180" strokeWidth={1.5} aria-hidden="true" />
                  </summary>
                  <div className="pb-6 text-sm leading-relaxed text-muted">
                    <p>{faq.answer}</p>
                    {faq.sizeGuide && (
                      <div className="mt-4 overflow-x-auto">
                        <table className="w-full min-w-[420px] text-left text-sm">
                          <caption className="sr-only">Clothing size guide in centimetres</caption>
                          <thead>
                            <tr className="border-b border-line text-xs uppercase tracking-[0.12em] text-ink">
                              <th scope="col" className="py-2 pr-4 font-medium">Size</th>
                              <th scope="col" className="py-2 pr-4 font-medium">Chest / Bust</th>
                              <th scope="col" className="py-2 pr-4 font-medium">Waist</th>
                              <th scope="col" className="py-2 font-medium">Hips</th>
                            </tr>
                          </thead>
                          <tbody>
                            {SIZE_GUIDE.map(([size, chest, waist, hips]) => (
                              <tr key={size} className="border-b border-line last:border-0">
                                <th scope="row" className="py-2 pr-4 font-medium text-ink">{size}</th>
                                <td className="py-2 pr-4">{chest}</td>
                                <td className="py-2 pr-4">{waist}</td>
                                <td className="py-2">{hips}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                        <p className="mt-3 text-xs">Jeans use waist sizes in inches; shoes use EU sizing.</p>
                      </div>
                    )}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
