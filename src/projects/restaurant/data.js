// Aurum is a fictional fine-dining restaurant: a concept site for the portfolio, not a real business.
// All texts of the restaurant site live here.

export const IMG = '/projecten/restaurant/'

export const site = {
  name: 'Aurum',
  sub: 'Fine dining',
  street: 'Voorbeeldkade 7',
  city: '1017 AB Amsterdam',
  phone: '020 000 00 00',
  email: 'reserveren@aurum.voorbeeld',
  hours: 'Wo – zo · 17:30 – 23:00',
}

export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'verhaal', label: 'Ons verhaal' },
  { id: 'kunst', label: 'De kunst' },
  { id: 'gerechten', label: 'Gerechten' },
  { id: 'menu', label: 'Menu' },
  { id: 'reserveren', label: 'Reserveren' },
]

export const pillars = [
  { icon: 'chef', title: 'Ervaren chefs', text: 'Een keukenbrigade met sterren-ervaring.' },
  { icon: 'leaf', title: 'Topingrediënten', text: 'Van boeren en vissers uit de regio.' },
  { icon: 'candle', title: 'Luxe ambiance', text: 'Warm licht, rust en aandacht.' },
]

// the Apple-style scroll section: captions appear one after another while the video plays
export const story = [
  { from: 0.12, to: 0.36, kicker: 'Stap 01', text: 'Elk gerecht begint met één perfect ingrediënt.' },
  { from: 0.40, to: 0.64, kicker: 'Stap 02', text: 'Met rust en precisie op het bord gebracht.' },
  { from: 0.68, to: 0.9, kicker: 'Stap 03', text: 'Afgemaakt met een eetbare bloem — tot in het kleinste detail.' },
]

export const dishes = [
  { name: 'Biet & framboos', price: 19, img: 'gerecht-voorgerecht.jpg', course: 'Voorgerecht', text: 'Gelakte biet, framboos, geitenkaas en hazelnoot-crumble.' },
  { name: 'Zeebaars uit de Noordzee', price: 36, img: 'gerecht-vis.jpg', course: 'Vis', text: 'Op de huid gebakken, met beurre blanc en zeekraal.' },
  { name: 'Wagyu tenderloin', price: 54, img: 'gerecht-wagyu.jpg', course: 'Vlees', text: 'Met groene asperges, jus van rode wijn en truffel.' },
  { name: 'Chocolade & bes', price: 16, img: 'gerecht-dessert.jpg', course: 'Dessert', text: 'Pure chocolademousse, krokante bodem en verse bessen.' },
]

// img = photo that floats next to the cursor on hover (only for dishes we have a photo of)
export const menu = [
  {
    course: 'Voorgerechten',
    items: [
      { name: 'Biet & framboos', text: 'geitenkaas · hazelnoot', price: 19, img: 'gerecht-voorgerecht.jpg' },
      { name: 'Coquilles', text: 'bloemkool · truffelboter', price: 24 },
      { name: 'Kreeftenbisque', text: 'cognac · bieslook', price: 21 },
    ],
  },
  {
    course: 'Hoofdgerechten',
    items: [
      { name: 'Wagyu tenderloin', text: 'asperge · rode wijn · truffel', price: 54, img: 'gerecht-wagyu.jpg' },
      { name: 'Zeebaars', text: 'beurre blanc · zeekraal', price: 36, img: 'gerecht-vis.jpg' },
      { name: 'Paddenstoelen-risotto', text: 'parmezaan · salie', price: 29 },
    ],
  },
  {
    course: 'Desserts',
    items: [
      { name: 'Chocolade & bes', text: 'mousse · krokant · bes', price: 16, img: 'gerecht-dessert.jpg' },
      { name: 'Gepocheerde peer', text: 'vanille · eetbare bloemen', price: 15, img: 'frames/frame-024.jpg' },
      { name: 'Kaas van de kar', text: 'vijf soorten · vijgenbrood', price: 18 },
    ],
  },
]

export const credits = [
  { label: 'Foto’s: Unsplash', url: 'https://unsplash.com/license' },
  { label: 'Video: Oğuzhan Kara / Pexels', url: 'https://www.pexels.com/video/gourmet-poached-pear-dessert-with-floral-garnish-39877520/' },
]
