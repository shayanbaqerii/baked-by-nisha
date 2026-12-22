import { useState } from 'react'
import logo from './assets/logo.webp'
import bag from './assets/bag.webp'
import cup from './assets/cup.webp'
import { flavours, products, shop } from './config.js'
import { euro, isOpen, longDate } from './order.js'
import OrderForm from './OrderForm.jsx'

const instagram = `https://www.instagram.com/${shop.instagram}/`
const open = isOpen(new Date(), shop.opensOn)

function Wave({ flip }) {
  return (
    <svg className={flip ? 'wave flip' : 'wave'} viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
      <path className="fill" d="M0 60C260 -10 460 110 740 78S1200 6 1440 62V120H0Z" />
      <path className="line" d="M0 36C260 -34 460 86 740 54S1200 -18 1440 38" />
    </svg>
  )
}

// Browser translation replaces text nodes behind React's back. Text that changes
// therefore gets translate="no" or a key, so React puts in a fresh element.
export default function App() {
  const [lines, setLines] = useState([])

  function add(product, flavour) {
    const key = `${product.id}-${flavour}`
    setLines((now) =>
      now.some((l) => l.key === key)
        ? now.map((l) => (l.key === key ? { ...l, qty: l.qty + 1 } : l))
        : [...now, { ...product, key, flavour, qty: 1 }],
    )
  }
  const setQty = (key, qty) =>
    setLines((now) => (qty < 1 ? now.filter((l) => l.key !== key) : now.map((l) => (l.key === key ? { ...l, qty } : l))))
  const count = lines.reduce((n, l) => n + l.qty, 0)

  return (
    <>
      <header>
        <a className="brand" href="#top"><img src={logo} alt="" width="46" height="49" />Baked by Nisha</a>
        <nav aria-label="Hoofdmenu">
          <a href="#smaken">Smaken</a>
          <a href="#prijzen">Prijzen</a>
          <a className="button small" href="#bestellen">Bestellen{count > 0 && <span key={count} translate="no">&nbsp;({count})</span>}</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="wrap">
            <div>
              <h1>Taart bestellen in {shop.city}</h1>
              <p>Taarten en cupcakes op bestelling, met liefde gebakken. Kies je formaat en smaak, en haal je taart vers op.</p>
              <a className="button" href="#prijzen">Kies je taart</a>
              {!open && <p className="note">Bestellen kan vanaf {longDate(shop.opensOn)}. Kijk alvast rond!</p>}
            </div>
            <div className="art">
              <img className="logo" src={logo} alt="Logo van Baked by Nisha" width="640" height="681" />
              <img className="bag" src={bag} alt="" width="420" height="543" />
              <img className="cup" src={cup} alt="" width="520" height="686" />
            </div>
          </div>
          <Wave />
        </section>

        <section className="pink" id="smaken">
          <div className="wrap">
            <h2>Smaken</h2>
            <p className="intro">De smaak zit in de crème. Liever een andere smaak crème? De prijs verandert dan, afhankelijk van de smaak.</p>
            <ul className="flavours">
              {flavours.map((f) => (
                <li key={f.id}><img src={f.image} alt="" width="360" height="475" /><h3>{f.name}</h3><p>{f.text}</p></li>
              ))}
            </ul>
          </div>
          <Wave flip />
        </section>

        <section id="prijzen">
          <div className="wrap">
            <h2>Kies je taart</h2>
            <p className="intro">De prijzen gelden voor een eenvoudige afwerking in één kleur. Voor een topper, fondant of thema krijg je een prijs op maat.</p>
            <ul className="products">
              {products.map((p) => <Product key={p.id} product={p} lines={lines} onAdd={add} />)}
            </ul>
          </div>
        </section>

        <section id="bestellen">
          <div className="wrap">
            <h2>Je bestelling</h2>
            <OrderForm lines={lines} setQty={setQty} open={open || import.meta.env.DEV || import.meta.env.VITE_TEST_ORDERS === '1'} />
          </div>
        </section>

        <section className="wrap rules">
          <div>
            <h2>Zo bestel je</h2>
            <ol>
              <li><strong>Verstuur je bestelling</strong>Minimaal {shop.leadDays} dagen van tevoren.</li>
              <li><strong>Betaal 50% aan</strong>Daarna staat je bestelling vast.</li>
              <li><strong>Haal af in {shop.city}</strong>Het adres krijg je na je bestelling.</li>
            </ol>
          </div>
          <div className="allergens">
            <h3>Allergenen</h3>
            <p>Alle taarten bevatten gluten, ei en melk en worden gebakken in een keuken waar ook noten kunnen worden gebruikt.</p>
            <h3>Annuleren</h3>
            <p>Gratis tot 4 dagen voor de afhaaldatum. Daarna houd ik de aanbetaling, omdat de ingrediënten dan zijn gekocht.</p>
          </div>
        </section>
      </main>

      <footer>
        <Wave />
        <div className="wrap">
          <p className="script">Met liefde gebakken</p>
          <p><a href={instagram} target="_blank" rel="noreferrer">Instagram: @{shop.instagram}</a>{shop.email && <> · <a href={`mailto:${shop.email}`}>{shop.email}</a></>}</p>
          <p>Baked by Nisha, {shop.city}{shop.kvk && ` · KVK ${shop.kvk}`}{shop.btwId && ` · Btw-id ${shop.btwId}`}</p>
          <p>Deze site bewaart je gegevens niet. Je stuurt ze zelf naar mij, en ik gebruik ze alleen voor je bestelling.</p>
        </div>
      </footer>
    </>
  )
}

function Product({ product, lines, onAdd }) {
  const [flavour, setFlavour] = useState(flavours[0].id)
  const inCart = lines.filter((l) => l.id === product.id).reduce((n, l) => n + l.qty, 0)
  const chosen = flavours.find((f) => f.id === flavour)
  return (
    <li>
      <img src={chosen.image} alt="" width="360" height="475" />
      <div className="what"><h3>{product.name} <span>{product.size}</span></h3><p>vanaf <strong>{euro(product.price)}</strong></p></div>
      <label>
        <span className="hidden">Smaak voor {product.name} {product.size}</span>
        <select value={flavour} onChange={(e) => setFlavour(e.target.value)}>
          {flavours.map((f) => <option key={f.id} value={f.id}>{f.name}</option>)}
        </select>
      </label>
      <button className="button" type="button" onClick={() => onAdd(product, chosen.name)}>
        Toevoegen<span className="hidden">: {product.name} {product.size}</span>
      </button>
      <p className="added" aria-live="polite">{inCart > 0 && <span key={inCart}>{inCart} in je bestelling</span>}</p>
    </li>
  )
}
