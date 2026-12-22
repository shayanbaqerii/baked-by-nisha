import { useEffect, useRef, useState } from 'react'
import { shop } from './config.js'
import { earliestPickup, euro, longDate, orderMessage, total, validate, whatsappLink } from './order.js'

const empty = { name: '', phone: '', date: '', people: '', allergies: '', wishes: '', agree: false }

export default function OrderForm({ lines, setQty, open }) {
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState('')
  const [copied, setCopied] = useState('')
  const ready = useRef(null)
  const minDate = earliestPickup(new Date(), shop)
  const sum = total(lines)

  useEffect(() => setMessage(''), [lines])
  useEffect(() => { if (message) ready.current?.focus() }, [message])

  function change(e) {
    const { name, type, checked, value } = e.target
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }))
    setErrors(({ [name]: _, ...rest }) => rest)
    setMessage('')
  }
  function submit(e) {
    e.preventDefault()
    if (!open) return
    const found = validate(lines, form, minDate)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) document.getElementById(first)?.focus()
    else { setCopied(''); setMessage(orderMessage(lines, form, shop.deposit)) }
  }
  async function copy() {
    try { await navigator.clipboard.writeText(message); setCopied('Gekopieerd!') }
    catch { setCopied('Kopiëren lukt niet. Selecteer de tekst hierboven.') }
  }
  const field = (name, label, props = {}, Tag = 'input') => (
    <div className={props.wide ? 'field wide' : 'field'}>
      <label htmlFor={name}>{label}</label>
      <Tag id={name} name={name} value={form[name]} onChange={change} aria-invalid={!!errors[name]}
        aria-describedby={errors[name] ? `${name}-error` : undefined} {...{ ...props, wide: undefined }} />
      {errors[name] && <p className="error" key={errors[name]} id={`${name}-error`}>{errors[name]}</p>}
    </div>
  )

  return (
    <form className="order" onSubmit={submit} noValidate>
      <div className="cart" id="lines" tabIndex="-1">
        {lines.length === 0 ? <p>Nog niets gekozen. <a href="#prijzen">Kies eerst je taart</a>.</p> : (
          <>
            <ul>
              {lines.map((l) => (
                <li key={l.key}>
                  <div><strong>{l.name} {l.size}</strong><br />{l.flavour}</div>
                  <div className="qty">
                    <button type="button" aria-label={`Minder ${l.name} ${l.size} ${l.flavour}`} onClick={() => setQty(l.key, l.qty - 1)}>−</button>
                    <span translate="no">{l.qty}</span>
                    <button type="button" aria-label={`Meer ${l.name} ${l.size} ${l.flavour}`} onClick={() => setQty(l.key, l.qty + 1)}>+</button>
                  </div>
                  <span className="amount" translate="no">{euro(l.price * l.qty)}</span>
                </li>
              ))}
            </ul>
            <p className="total"><span>Totaal vanaf</span><strong translate="no">{euro(sum)}</strong></p>
            <p className="deposit"><span>Aanbetaling 50%</span><span translate="no">{euro(sum * shop.deposit)}</span></p>
            <p className="small">Je betaalt nu nog niets. Nisha bevestigt eerst de prijs en de datum.</p>
          </>
        )}
        {errors.lines && <p className="error">{errors.lines}</p>}
      </div>

      <div className="fields">
        {field('name', 'Naam', { autoComplete: 'name' })}
        {field('phone', 'Telefoonnummer', { type: 'tel', autoComplete: 'tel' })}
        {field('date', 'Afhaaldatum', { type: 'date', min: minDate })}
        {field('people', 'Aantal personen', { type: 'number', min: 1, inputMode: 'numeric' })}
        {field('allergies', 'Allergieën', { wide: true, placeholder: 'Bijvoorbeeld noten, of "geen"' })}
        {field('wishes', 'Wensen (mag leeg)', { wide: true, rows: 3, placeholder: 'Kleur, tekst of thema' }, 'textarea')}
        <div className="field wide">
          <label className="check" htmlFor="agree">
            <input id="agree" name="agree" type="checkbox" checked={form.agree} onChange={change} aria-invalid={!!errors.agree} />
            <span>Ik ga akkoord met de aanbetaling van 50%, de regels voor annuleren en ik heb de allergenen gelezen.</span>
          </label>
          {errors.agree && <p className="error">{errors.agree}</p>}
        </div>
        {!message && (
          <div className="field wide">
            <button className="button" type="submit" disabled={!open}>{open ? 'Bestelling controleren' : 'Nog niet open'}</button>
            {!open && <p className="small">Bestellen kan vanaf {longDate(shop.opensOn)}.</p>}
          </div>
        )}
        {message && (
          <div className="ready wide" ref={ready} tabIndex="-1">
            <h3>Nog één stap: verstuur je bericht</h3>
            <pre translate="no">{message}</pre>
            {shop.whatsapp ? (
              <a className="button" href={whatsappLink(shop.whatsapp, message)} target="_blank" rel="noreferrer">Versturen via WhatsApp</a>
            ) : (
              <>
                <button className="button" type="button" onClick={copy}>Kopieer je bestelling</button>
                <a className="button light" href={`https://ig.me/m/${shop.instagram}`} target="_blank" rel="noreferrer">Plak in Instagram DM</a>
              </>
            )}
            <p className="small" aria-live="polite"><span key={copied}>{copied || (shop.whatsapp ? 'WhatsApp opent met je bestelling. Druk daar op verzenden.' : 'Kopieer eerst, open dan Instagram en plak je bestelling.')}</span></p>
          </div>
        )}
      </div>
    </form>
  )
}
