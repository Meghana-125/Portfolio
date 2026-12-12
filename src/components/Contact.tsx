
import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import {
  Copy,
  Github,
  Linkedin,
  Mail,
  Send,
  Check,
  Loader2
} from 'lucide-react'
import { site } from '../data/site'

type F = {
  name: string
  email: string
  subject: string
  message: string
}

type Status =
  | 'idle'
  | 'sending'
  | 'success'
  | 'error'
  | 'invalid'
  | 'unconfigured'
  | 'wait'

const empty: F = {
  name: '',
  email: '',
  subject: '',
  message: ''
}

const cfg = {
  service: import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim(),
  template: import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim(),
  key: import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim()
}

const configured = !!(
  cfg.service &&
  cfg.template &&
  cfg.key
)

export default function Contact() {
  const [f, setF] = useState<F>(empty)
  const [err, setErr] = useState<Partial<F>>({})
  const [status, setStatus] = useState<Status>('idle')
  const [copied, setCopied] = useState(false)
  const [trap, setTrap] = useState('')

  const lastSent = useRef(0)

  const validate = () => {
    const x: Partial<F> = {}

    if (f.name.trim().length < 2) {
      x.name = 'Please enter your name.'
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())
    ) {
      x.email = 'Please enter a valid email address.'
    }

    if (f.subject.trim().length < 3) {
      x.subject = 'Please enter a subject.'
    }

    if (f.message.trim().length < 10) {
      x.message = 'Please write at least 10 characters.'
    }

    return x
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (status === 'sending') return
    if (trap) return

    const errors = validate()
    setErr(errors)

    if (Object.keys(errors).length > 0) {
      setStatus('invalid')
      return
    }

    if (!configured) {
      console.error('EmailJS configuration missing:', {
        service: !!cfg.service,
        template: !!cfg.template,
        publicKey: !!cfg.key
      })

      setStatus('unconfigured')
      return
    }

    if (Date.now() - lastSent.current < 30000) {
      setStatus('wait')
      return
    }

    setStatus('sending')

    try {
      const response = await emailjs.send(
        cfg.service!,
        cfg.template!,
        {
          from_name: f.name.trim(),
          reply_to: f.email.trim(),
          subject: f.subject.trim(),
          message: f.message.trim()
        },
        {
          publicKey: cfg.key!
        }
      )

      if (response.status !== 200) {
        throw new Error('Email sending failed')
      }

      lastSent.current = Date.now()
      setF(empty)
      setErr({})
      setStatus('success')

    } catch (error) {
      console.error('EmailJS Error:', error)
      setStatus('error')
    }
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      console.error('Clipboard copy failed')
    }
  }

  const field = (
    k: keyof F,
    label: string,
    area = false
  ) => {
    const props = {
      id: k,
      name: k,
      value: f[k],
      onChange: (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
      ) => {
        setF({ ...f, [k]: e.target.value })
      },
      className:
        'w-full mt-1 p-3 rounded-lg bg-transparent border border-violet-500/40 focus:border-violet-400 outline-none',
      'aria-invalid': !!err[k],
      disabled: status === 'sending',
      autoComplete:
        k === 'email'
          ? 'email'
          : k === 'name'
            ? 'name'
            : 'off'
    }

    return (
      <div key={k}>
        <label htmlFor={k} className="text-sm">
          {label}
        </label>

        {area ? (
          <textarea rows={5} {...props} />
        ) : (
          <input
            {...props}
            type={k === 'email' ? 'email' : 'text'}
          />
        )}

        {err[k] && (
          <p className="text-red-400 text-xs mt-1" role="alert">
            {err[k]}
          </p>
        )}
      </div>
    )
  }

  return (
    <section id="contact">
      <h2 className="text-4xl md:text-5xl font-bold">
        Let's <span className="grad">talk</span>
      </h2>

      <div className="mt-8 grid md:grid-cols-[1fr_1.2fr] gap-6">

        <div className="glass p-6 space-y-4">

          <button
            onClick={copy}
            type="button"
            className="btn w-full justify-between"
          >
            <span className="flex gap-2 items-center break-all text-left">
              <Mail size={16} />
              {site.email}
            </span>

            {copied ? <Check size={16} /> : <Copy size={16} />}
          </button>

          <a
            className="btn w-full"
            href={site.github}
            target="_blank"
            rel="noreferrer"
          >
            <Github size={16} />
            GitHub
          </a>

          <a
            className="btn w-full"
            href={site.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            <Linkedin size={16} />
            LinkedIn
          </a>

          {copied && (
            <p className="text-sm text-cyan-400">
              Email copied to clipboard.
            </p>
          )}

        </div>

        <form
          onSubmit={submit}
          noValidate
          className="glass p-6 space-y-4"
        >

          {field('name', 'Name')}
          {field('email', 'Your email')}
          {field('subject', 'Subject')}
          {field('message', 'Message', true)}

          <input
            type="text"
            name="website"
            value={trap}
            onChange={e => setTrap(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: '-9999px',
              width: 1,
              height: 1,
              opacity: 0
            }}
          />

          <button
            type="submit"
            disabled={status === 'sending'}
            className="btn btn-primary disabled:opacity-60"
          >
            {status === 'sending' ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Send size={16} />
                Send Message
              </>
            )}
          </button>

          {status === 'invalid' && (
            <p className="text-red-400 text-sm" role="alert">
              Please fix the highlighted fields and try again.
            </p>
          )}

          {status === 'success' && (
            <p className="text-cyan-400 text-sm" role="status">
              Thank you! Your message was sent successfully.
              I will get back to you soon.
            </p>
          )}

          {status === 'error' && (
            <p className="text-red-400 text-sm" role="alert">
              Sorry, your message could not be sent.
              Please try again or email me directly at {site.email}.
            </p>
          )}

          {status === 'unconfigured' && (
            <p className="text-red-400 text-sm" role="alert">
              EmailJS configuration is missing.
              Please check your .env file.
            </p>
          )}

          {status === 'wait' && (
            <p className="text-red-400 text-sm" role="alert">
              Please wait 30 seconds before sending another message.
            </p>
          )}

        </form>
      </div>
    </section>
  )
}