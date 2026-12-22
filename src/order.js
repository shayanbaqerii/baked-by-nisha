const pad = (n) => String(n).padStart(2, '0')

export const isoDate = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

export function earliestPickup(today, { leadDays, firstPickup }) {
  const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + leadDays)
  const iso = isoDate(d)
  return iso > firstPickup ? iso : firstPickup
}

export const isOpen = (today, opensOn) => isoDate(today) >= opensOn

export function longDate(iso) {
  const [y, m, d] = iso.split('-').map(Number)
  return new Intl.DateTimeFormat('nl-NL', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  }).format(new Date(y, m - 1, d))
}

export const euro = (n) => `€${Number.isInteger(n) ? n : n.toFixed(2).replace('.', ',')}`

export const total = (lines) => lines.reduce((sum, l) => sum + l.price * l.qty, 0)

export function validate(lines, form, minDate) {
  const e = {}
  if (!lines.length) e.lines = 'Kies eerst een taart of cupcakes.'
  if (!form.name.trim()) e.name = 'Vul je naam in.'
  if (form.phone.replace(/\D/g, '').length < 9) e.phone = 'Vul een geldig telefoonnummer in.'
  if (!form.date) e.date = 'Kies een afhaaldatum.'
  else if (form.date < minDate) e.date = `Kies ${longDate(minDate)} of later.`
  if (!(Number(form.people) >= 1)) e.people = 'Vul het aantal personen in.'
  if (!form.allergies.trim()) e.allergies = 'Vul je allergieën in, of schrijf "geen".'
  if (!form.agree) e.agree = 'Ga akkoord met de bestelregels.'
  return e
}

export function orderMessage(lines, form, deposit) {
  const sum = total(lines)
  return [
    'Hoi Nisha! Ik wil graag bestellen:',
    '',
    ...lines.map((l) => `- ${l.qty}x ${l.name} ${l.size}, ${l.flavour} (vanaf ${euro(l.price * l.qty)})`),
    '',
    `Totaal vanaf ${euro(sum)}, aanbetaling ${euro(sum * deposit)}`,
    `Afhalen: ${longDate(form.date)}`,
    `Aantal personen: ${form.people}`,
    `Allergieën: ${form.allergies.trim()}`,
    ...(form.wishes.trim() ? [`Wensen: ${form.wishes.trim()}`] : []),
    '',
    `Naam: ${form.name.trim()}`,
    `Telefoon: ${form.phone.trim()}`,
  ].join('\n')
}

export const whatsappLink = (number, text) => `https://wa.me/${number}?text=${encodeURIComponent(text)}`
