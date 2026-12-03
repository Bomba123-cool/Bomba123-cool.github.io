// ✏️ Alle teksten van de site staan hier.

export const profile = {
  firstName: 'Sasha',
  lastName: 'Parchevskyi',
  role: 'Front-end Developer',
  photo: 'profile.jpg',
  location: 'Barneveld, Nederland',
  available: true,
  socials: [
    { label: 'GitHub', url: 'https://github.com/Bomba123-cool' },
    // voeg hier LinkedIn / Instagram toe, bijv.:
    // { label: 'LinkedIn', url: 'https://www.linkedin.com/in/jouw-naam' },
  ],
}

export const hero = {
  eyebrow: 'Front-end Developer · Barneveld',
  // woorden tussen [ ] krijgen de groene accentkleur
  title: 'Ik bouw [moderne websites] — van eerste idee tot [pixel-perfecte] interface',
  text: 'Ik ben Sasha, front-end developer uit Barneveld. Ik ontwerp en bouw snelle, responsive websites met React en Tailwind CSS — voor ondernemers, starters en bedrijven. Op zoek naar een website die opvalt? Ik maak hem graag voor je.',
}

export const about = {
  title: 'Gedreven door [design] en [schone code]',
  paragraphs: [
    'Hoi! Ik ben Sasha Parchevskyi, front-end developer uit Barneveld. Ik zet ideeën om in levendige, gebruiksvriendelijke websites die snel laden en er op elk scherm goed uitzien — met oog voor detail en vloeiende animaties.',
    'Ik werk het liefst met React, Tailwind CSS, HTML en CSS. Is er een back-end nodig? Dan bouw ik die ook — met PHP en MySQL. Zo kan ik een website van begin tot eind neerzetten.',
    'Heb je een bedrijf en wil je een website die indruk maakt? Bekijk mijn projecten of stuur me een bericht — dan bouwen we samen iets moois.',
  ],
  stats: [
    { icon: 'layers', value: 'Op maat', label: 'Elke website uniek ontworpen' },
    { icon: 'clock', value: '1–2 wk', label: 'Voor een complete landingspagina' },
    { icon: 'code', value: '5+', label: 'Technologieën die ik dagelijks gebruik' },
    { icon: 'spark', value: 'Full-stack', label: 'Front-end focus, back-end als het moet' },
  ],
}

// categorie bepaalt de chip-kleur en het filter
export const skillCategories = ['Frontend', 'Styling', 'Backend', 'Tools']

export const skills = [
  { name: 'React', short: 'Re', category: 'Frontend', level: 80, text: 'Componenten, hooks en state voor moderne single-page apps.' },
  { name: 'HTML5', short: 'H5', category: 'Frontend', level: 95, text: 'Semantische, toegankelijke en SEO-vriendelijke opmaak.' },
  { name: 'JavaScript', short: 'JS', category: 'Frontend', level: 75, text: 'Interactiviteit, DOM, fetch en API-koppelingen.' },
  { name: 'Tailwind CSS', short: 'Tw', category: 'Styling', level: 85, text: 'Snel responsive interfaces bouwen met utility classes.' },
  { name: 'CSS', short: 'CS', category: 'Styling', level: 90, text: 'Flexbox, grid, animaties en responsive design.' },
  { name: 'PHP', short: 'PH', category: 'Backend', level: 70, text: 'Server-side logica, formulieren en dynamische pagina’s.' },
  { name: 'MySQL', short: 'SQ', category: 'Backend', level: 60, text: 'Databases ontwerpen en data opslaan en ophalen.' },
  { name: 'Git & GitHub', short: 'Gi', category: 'Tools', level: 70, text: 'Versiebeheer en samenwerken aan projecten.' },
]

export const info = {
  tabs: [
    {
      label: 'Ervaring',
      items: [
        { period: 'Heden', title: 'Front-end developer', text: 'Ik ontwerp en bouw websites en landingspagina’s met React en Tailwind CSS: responsive, snel en met animaties die opvallen.' },
        { period: 'Achtergrond', title: 'Software Development', text: 'Opgeleid in webontwikkeling, programmeren, databases en projectmatig werken — van front-end tot PHP-back-end.' },
      ],
    },
    {
      label: 'Projecten',
      items: [
        { period: 'Concept', title: 'Scherp — Barbershop', text: 'Website voor een barbershop met een parallax-hero, scroll-animaties en een live openingstijden-badge.', url: '/projecten/barber/', linkLabel: 'Bekijk live' },
        { period: 'GitHub', title: 'Mijn code', text: 'Bekijk mijn code en projecten op github.com/Bomba123-cool.', url: 'https://github.com/Bomba123-cool?tab=repositories', linkLabel: 'Bekijk op GitHub' },
        { period: '2026', title: 'Dit portfolio', text: 'Gebouwd met React, Vite en Tailwind CSS — snel, responsive en geoptimaliseerd.' },
      ],
    },
    {
      label: 'Over mij',
      facts: [
        { label: 'Naam', value: 'Sasha Parchevskyi' },
        { label: 'Woonplaats', value: 'Barneveld' },
        { label: 'Specialisatie', value: 'React & Tailwind CSS' },
        { label: 'Status', value: 'Open voor nieuwe projecten' },
      ],
    },
  ],
}

// Veelgestelde vragen — ook gebruikt voor Google (FAQ structured data)
export const faq = [
  {
    q: 'Ben je beschikbaar voor nieuwe projecten?',
    a: 'Ja! Ik neem nieuwe webprojecten aan voor ondernemers en bedrijven, van een landingspagina tot een complete website. Stuur me een bericht via het contactformulier, dan bespreken we de mogelijkheden.',
  },
  {
    q: 'Wat kost een website?',
    a: 'Dat hangt af van wat je nodig hebt: een simpele landingspagina is iets heel anders dan een webshop of een website met database. Vertel me over je project, dan krijg je een eerlijke prijsopgave zonder verplichtingen.',
  },
  {
    q: 'Hoe lang duurt het om een website te maken?',
    a: 'Een eenvoudige landingspagina is meestal binnen 1 à 2 weken klaar. Grotere websites met meerdere pagina’s of een back-end duren langer. Na een korte kennismaking geef ik je een duidelijke planning.',
  },
  {
    q: 'Met welke technologieën werk je?',
    a: 'Voor de front-end gebruik ik React, Tailwind CSS, HTML, CSS en JavaScript. Voor de back-end werk ik met PHP en MySQL. Elke website die ik bouw is responsive, snel en werkt goed op mobiel.',
  },
  {
    q: 'Kun je ook de back-end, hosting en het onderhoud regelen?',
    a: 'Ja. Naast de front-end kan ik een back-end bouwen met PHP en MySQL, de website online zetten en helpen met updates na de lancering. Zo heb je één aanspreekpunt van idee tot live website.',
  },
]

// Echte reviews van klanten. Voeg alleen reviews toe die je echt hebt gekregen,
// met toestemming van de klant. Zolang de lijst leeg is, wordt de sectie niet getoond.
// Voorbeeld:
// { name: 'Voornaam A.', role: 'Eigenaar, Bedrijfsnaam', text: 'Wat de klant schreef…', project: 'Landingspagina' },
export const testimonials = []

// Websites op de pagina /projecten/. De nieuwste bovenaan.
// type: 'Concept' = eigen ontwerp (geen echte klant), 'Klant' = gemaakt voor een echte klant.
export const projects = [
  {
    slug: 'garage',
    title: 'Style Garage — Autogarage',
    type: 'Concept',
    year: '2026',
    url: '/projecten/garage/',
    text: 'Een lichte, strakke website voor een autogarage met customs-afdeling. Bij het openen rolt een garagedeur omhoog, en klanten plannen hun afspraak in vier stappen: kenteken, diensten, een vrije tijd en hun gegevens.',
    features: ['Garagedeur die omhoog rolt in de hero', 'Afspraak plannen op kenteken (4 stappen)', 'Voor-en-na-slider voor detailing', 'Auto die meerijdt met je scroll + prijzen per autoformaat'],
    tech: ['React', 'Tailwind CSS', 'CSS-animaties', 'Vite'],
  },
  {
    slug: 'restaurant',
    title: 'Aurum — Fine dining',
    type: 'Concept',
    year: '2026',
    url: '/projecten/restaurant/',
    text: 'Een luxe website voor een sterrenrestaurant in zwart en goud. Het hoogtepunt: een Apple-style scrollvideo — de video speelt beeld voor beeld af terwijl je scrolt en groeit van een kaart tot een volledig scherm.',
    features: ['Apple-style scrollvideo (canvas)', 'Horizontaal scrollende gerechten', 'Menu met foto die je cursor volgt', 'Gouden vonken in de hero + reserverings-ticket'],
    tech: ['React', 'Tailwind CSS', 'Canvas', 'Vite'],
  },
  {
    slug: 'barber',
    title: 'Scherp — Barbershop',
    type: 'Concept',
    year: '2026',
    url: '/projecten/barber/',
    text: 'Een donkere, stoere website voor een barbershop. De hero-foto zoomt op uit het donker en heeft diepte: foto, tekst en badge bewegen elk op hun eigen snelheid mee met je muis en het scrollen.',
    features: ['Parallax-hero (muis + scroll)', 'Scroll-animaties en tekst-reveals', 'Live „nu open”-badge', 'Eigen cursor en magnetische knoppen'],
    tech: ['React', 'Tailwind CSS', 'CSS-animaties', 'Vite'],
  },
]
