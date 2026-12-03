// Content for the Style Garage Customs concept site (fictional business, Dutch copy)
export const IMG = '/projecten/garage/'

export const site = {
  name: 'Style Garage',
  sub: 'Customs',
  street: 'Voorbeeldweg 21',
  city: '3771 AB Barneveld',
  phone: '0342 000 000',
  email: 'info@stylegarage.example',
}

export const nav = [
  { id: 'diensten', label: 'Diensten' },
  { id: 'detailing', label: 'Detailing' },
  { id: 'pakketten', label: 'Pakketten' },
  { id: 'werkwijze', label: 'Werkwijze' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
]

export const trust = [
  { icon: 'badge', title: 'Gecertificeerde', sub: 'monteurs' },
  { icon: 'shield', title: 'Originele', sub: 'onderdelen' },
  { icon: 'bolt', title: 'Vaak dezelfde', sub: 'dag klaar' },
  { icon: 'tag', title: 'Vaste prijs,', sub: 'geen verrassing' },
]

export const brands = ['VOLTEK', 'APEXLINE', 'NORDBRAKE', 'DURAFORM', 'GRIPLAB', 'KINETIQ', 'STEELCORE', 'MOTRIX']

// price = from-price in euros, used by the booking wizard too
export const services = [
  {
    id: 'onderhoud', title: 'Onderhoud & APK', img: 'onderhoud.jpg', icon: 'oil', price: 39,
    text: 'Kleine of grote beurt volgens fabrieksvoorschrift, met APK in één bezoek.',
    list: ['Olie en filters vervangen', 'Vloeistoffen bijvullen', 'APK-keuring ter plaatse'],
  },
  {
    id: 'remmen', title: 'Remmen', img: 'remmen.jpg', icon: 'disc', price: 129,
    text: 'Remschijven, blokken en remvloeistof — zodat je altijd op tijd stilstaat.',
    list: ['Gratis remmentest', 'Schijven en blokken', 'Remvloeistof verversen'],
  },
  {
    id: 'banden', title: 'Banden & velgen', img: 'banden.jpg', icon: 'tire', price: 25,
    text: 'Wisselen, balanceren en uitlijnen. Je seizoensbanden slaan we voor je op.',
    list: ['Zomer / winter wissel', 'Balanceren en uitlijnen', 'Bandenhotel'],
  },
  {
    id: 'detailing', title: 'Detailing', img: 'detailing.jpg', icon: 'spark', price: 89,
    text: 'Binnen en buiten als nieuw: polijsten, coating en een interieur dat weer ruikt.',
    list: ['Lak polijsten', 'Keramische coating', 'Interieur dieptereiniging'],
  },
  {
    id: 'diagnose', title: 'Diagnose', img: 'diagnose.jpg', icon: 'scan', price: 49,
    text: 'Storingslampje aan? We lezen je auto uit en leggen in gewone taal uit wat er speelt.',
    list: ['Uitlezen met dealerapparatuur', 'Helder advies vooraf', 'Software-updates'],
  },
]

// three car sizes; packages show a different price per size
export const sizes = [
  { id: 'klein', label: 'Compact' },
  { id: 'middel', label: 'Middenklasse' },
  { id: 'groot', label: 'SUV / Bus' },
]

export const packages = [
  {
    name: 'Basis', price: { klein: 89, middel: 109, groot: 139 },
    list: ['Olie en oliefilter', '30-puntencheck', 'Vloeistoffen bijvullen', 'Bandenspanning'],
  },
  {
    name: 'Premium', popular: true, price: { klein: 149, middel: 179, groot: 219 },
    list: ['Alles uit Basis', 'Lucht- en interieurfilter', 'Remmen inspecteren', 'Banden roteren', 'Wasbeurt buiten'],
  },
  {
    name: 'Totaal', price: { klein: 249, middel: 289, groot: 339 },
    list: ['Alles uit Premium', 'Accutest en uitlezen', 'Airco-check', 'Bougies (indien nodig)', 'Detailing binnen'],
  },
]

export const steps = [
  { icon: 'calendar', title: 'Plan online', text: 'Kies je dienst en een tijd die jou past — in een minuut geregeld.' },
  { icon: 'search', title: 'Wij inspecteren', text: 'We bekijken je auto en bellen eerst met een duidelijke prijs.' },
  { icon: 'wrench', title: 'Wij sleutelen', text: 'Met originele onderdelen en zonder extra werk dat je niet wilt.' },
  { icon: 'key', title: 'Jij rijdt weer', text: 'Schoon terug, met uitleg over wat we gedaan hebben.' },
]

export const stats = [
  { value: 12, suffix: '+', label: 'jaar in het vak' },
  { value: 6, suffix: '', label: 'brugplaatsen' },
  { value: 98, suffix: '%', label: 'binnen de afgesproken tijd' },
]

export const faq = [
  { q: 'Hoe vaak moet mijn olie ververst worden?', a: 'Meestal elke 15.000 tot 30.000 km of één keer per jaar. Wij kijken in het onderhoudsboekje wat jouw auto nodig heeft.' },
  { q: 'Gebruiken jullie originele onderdelen?', a: 'Ja, of onderdelen van gelijke kwaliteit (OEM). Je kiest zelf; we zeggen vooraf wat het verschil in prijs is.' },
  { q: 'Blijft mijn fabrieksgarantie geldig?', a: 'Ja. Onderhoud volgens fabrieksvoorschrift houdt je garantie geldig, ook als je niet naar de dealer gaat.' },
  { q: 'Kan ik op mijn auto wachten?', a: 'Bij APK, banden en kleine beurten kan dat: er is koffie en wifi. Voor groter werk regelen we een leenauto.' },
  { q: 'Doen jullie alle merken?', a: 'Ja, van compacte stadsauto tot SUV en elektrisch. Voor customs-projecten maken we graag een afspraak.' },
  { q: 'Wat als er meer kapot blijkt te zijn?', a: 'Dan bellen we eerst. We doen nooit extra werk zonder jouw akkoord.' },
]

export const hours = [
  ['Ma – vr', '07:30 – 18:00'],
  ['Zaterdag', '08:00 – 16:00'],
  ['Zondag', 'Gesloten'],
]

export const credits = [
  ['Andy', 'hero'],
  ['mostafa jamei', 'garage bij nacht'],
  ['Dextar Studio', 'werkplaats, onderhoud'],
  ['Erik Mclean', 'remmen, banden'],
  ['Vitali Adutskevich', 'detailing'],
  ['Winston Tjia', 'koplamp'],
  ['RN Studiox Official', 'diagnose'],
]
