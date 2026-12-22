import choco from './assets/choco.webp'
import vanille from './assets/vanille.webp'
import lemon from './assets/lemon.webp'
import aardbei from './assets/aardbei.webp'

// Everything Nisha may want to change is in this file.
export const shop = {
  // International format, digits only: 06 12345678 becomes '31612345678'.
  // This number is visible to everyone who visits the site.
  whatsapp: '31645623471',
  instagram: 'bakedbynisha_',
  city: 'Deventer',
  // Leave these dates empty for no limit. Example: '2027-01-06'.
  opensOn: '',
  firstPickup: '',
  leadDays: 5,
  deposit: 0.5,
  // Required on the site once the business is registered.
  kvk: '',
  btwId: '',
  email: '',
}

export const products = [
  { id: 'cupcakes', name: 'Cupcakes', size: '12 stuks', price: 30 },
  { id: 'rond15', name: 'Ronde taart', size: '15 cm', price: 50 },
  { id: 'rond20', name: 'Ronde taart', size: '20 cm', price: 60 },
  { id: 'rond25', name: 'Ronde taart', size: '25 cm', price: 70 },
  { id: 'rond30', name: 'Ronde taart', size: '30 cm', price: 80 },
]

export const flavours = [
  { id: 'chocolade', name: 'Chocolade', text: 'Met chocoladecrème', image: choco },
  { id: 'vanille', name: 'Vanille', text: 'Met vanillecrème', image: vanille },
  { id: 'citroen', name: 'Citroen', text: 'Met citroencrème', image: lemon },
  { id: 'aardbei', name: 'Aardbei', text: 'Met aardbeiencrème', image: aardbei },
]
