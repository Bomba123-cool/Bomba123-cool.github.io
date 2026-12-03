// Scherp is a fictional barbershop: a concept site for the portfolio, not a real business.
// All texts of the barber site live here.

export const shop = {
  name: 'Scherp',
  tagline: 'Barbershop',
  since: '2014',
  street: 'Voorbeeldstraat 12',
  city: '3771 AB Barneveld',
  phone: '0342 00 00 00',
  instagram: '@scherp.barbers',
}

export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'diensten', label: 'Diensten' },
  { id: 'over', label: 'Over ons' },
  { id: 'contact', label: 'Contact' },
]

export const values = [
  { title: 'Vakmanschap', text: 'Elke knipbeurt met schaar, tondeuse en geduld. Geen lopende band — wij nemen de tijd voor jouw kop.' },
  { title: 'Gastvrij', text: 'Koffie of een koud biertje, goede muziek en een eerlijk gesprek. Je loopt binnen als klant en vertrekt als vaste gast.' },
  { title: 'Altijd actueel', text: 'Van klassieke side part tot strakke skin fade: onze barbiers volgen de nieuwste technieken en trends.' },
]

export const services = [
  { name: 'Knippen', price: 32, time: '30 min', text: 'Wassen, knippen en stylen. Inclusief advies voor thuis.' },
  { name: 'Knippen + baard', price: 49, time: '50 min', text: 'De complete behandeling: kapsel en baard perfect op elkaar afgestemd.' },
  { name: 'Skin fade', price: 36, time: '40 min', text: 'Naadloze overgang tot op de huid, afgewerkt met scheermes.' },
  { name: 'Baard trimmen', price: 22, time: '20 min', text: 'Model, lijnen en verzorging met warme olie.' },
  { name: 'Hot towel shave', price: 38, time: '40 min', text: 'Klassiek scheren met warme doeken, scheerzeep en mes.' },
  { name: 'Kids (t/m 12 jaar)', price: 24, time: '25 min', text: 'Ook de kleinste heren verdienen een frisse coupe.' },
]

export const stats = [
  { value: 12, suffix: '+', label: 'jaar vakmanschap' },
  { value: 3, suffix: '', label: 'ervaren barbiers' },
  { value: 6, suffix: '', label: 'dagen per week open' },
  { value: 100, suffix: '%', label: 'aandacht voor jou' },
]

export const about =
  'Scherp begon met één stoel, een schaar en een simpel idee: een barbershop waar vakmanschap en gezelligheid samenkomen. Inmiddels staan er drie barbiers achter de stoel, maar het idee is hetzelfde gebleven. Geen haast, geen standaardwerk — gewoon een kapsel dat bij je past.'

export const gallery = [
  { title: 'De knipbeurt', text: 'Schaar en kam, met precisie.', icon: 'scissors' },
  { title: 'Het scheermes', text: 'Strakke lijnen, klassiek gedaan.', icon: 'razor' },
  { title: 'De baard', text: 'In vorm gebracht en verzorgd.', icon: 'comb' },
  { title: 'De stoel', text: 'Ontspannen, koffie erbij.', icon: 'chair' },
]

// 0 = Sunday … 6 = Saturday; null = closed
export const hours = [
  { day: 'Maandag', open: null },
  { day: 'Dinsdag', open: [9, 18] },
  { day: 'Woensdag', open: [9, 18] },
  { day: 'Donderdag', open: [9, 21] },
  { day: 'Vrijdag', open: [9, 18] },
  { day: 'Zaterdag', open: [8, 16] },
  { day: 'Zondag', open: [11, 16] },
]
