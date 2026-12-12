const CITY_GUIDES = [
  {
    city: "Milano",
    issue: "N° 01 · CASA",
    tagline: "Cortili segreti, velluti e design",
    image: "https://images.unsplash.com/photo-1513581166391-887a96ddeafd?auto=format&fit=crop&w=800&q=80"
  },
  {
    city: "Parigi",
    issue: "N° 02 · RIVE GAUCHE",
    tagline: "Bistrot d'angolo e gallerie",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80"
  },
  {
    city: "Londra",
    issue: "N° 03 · MAYFAIR",
    tagline: "Martini al carrello e librerie",
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=800&q=80"
  },
  {
    city: "St. Moritz",
    issue: "N° 04 · ENGADINA",
    tagline: "Terrazze al sole e cirmolo",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80"
  },
  {
    city: "Roma",
    issue: "N° 05 · CENTRO",
    tagline: "Lino stropicciato e travertino",
    image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800&q=80"
  },
  {
    city: "Costiera Amalfitana",
    issue: "N° 06 · TIRRENO",
    tagline: "Limonaie, gozzi e ceramiche",
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80"
  },
  {
    city: "New York",
    issue: "N° 07 · DOWNTOWN",
    tagline: "Loft in mattoni e jazz club",
    image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=800&q=80"
  },
  {
    city: "Tokyo",
    issue: "N° 08 · AOYAMA",
    tagline: "Vinili rari, tè e architettura",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=800&q=80"
  },
  {
    city: "Formentera",
    issue: "N° 09 · BALEARI",
    tagline: "Sabbia bianca e tramonti lenti",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80"
  }
];

const VENUES = [
  // 1. MILANO - Ristorante (Approved, Heart)
  {
    id: "milano-brera-osteria",
    name: "Osteria Notturna",
    city: "Milano",
    neighborhood: "Brera",
    category: "Ristoranti",
    status: "approved",
    isHeart: true,
    isNew: false,
    budget: "€€€",
    lat: 45.4722,
    lng: 9.1879,
    images: [
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "L'illuminazione è così morbida che toglie quattro anni di stanchezza da Fashion Week in un istante. Ci torno quando voglio ascoltare solo tintinnio di cristalli e conversazioni sottovoce, lontano dai tavoli rumorosi.",
    highlight: "Tagliolino al tartufo bianco (o burro e alici se vuoi restare leggera) e il Negroni affumicato al rosmarino.",
    address: "Via Solferino 24, Brera · Milano",
    bookingOrHours: "Prenota con 10 giorni di anticipo chiedendo la saletta interna."
  },

  // 2. MILANO - Negozio di arredamento (Approved, Heart)
  {
    id: "milano-cinque-vie-atelier",
    name: "Archivio Casa Brera",
    city: "Milano",
    neighborhood: "Cinque Vie",
    category: "Negozi di arredamento",
    status: "approved",
    isHeart: true,
    isNew: true,
    budget: "€€€",
    lat: 45.4638,
    lng: 9.1835,
    images: [
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1513519245088-029295015038?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Entro sempre solo per dare un'occhiata e puntualmente esco con due candelabri in ottone o un servizio di piatti spaiati anni Settanta. Sembra il salotto di una zia collezionista con un gusto impeccabile per il lino e la ceramica.",
    highlight: "Le tovaglie ricamate a mano in lino grezzo e i bicchieri soffiati a bocca color verde salvia.",
    address: "Via Santa Marta 12, Cinque Vie · Milano",
    bookingOrHours: "Mar–Sab 10:30–19:30. Suona il campanello interno per vedere l'archivio tessuti."
  },

  // 3. MILANO - Cocktail Bar (Approved)
  {
    id: "milano-quadrilatero-vesper",
    name: "Salotto Vesper",
    city: "Milano",
    neighborhood: "Quadrilatero",
    category: "Cocktail Bar",
    status: "approved",
    isHeart: false,
    isNew: false,
    budget: "€€€€",
    lat: 45.4689,
    lng: 9.1955,
    images: [
      "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Un Martini qui costa quanto una seduta di osteopatia, ma il velluto bordeaux dei divanetti perdona qualsiasi settimana complicata. Regola non scritta: niente Spritz, qui si viene per i grandi classici serviti a regola d'arte.",
    highlight: "Vesper Martini ghiacciatissimo servito con le mandorle salate al tartufo.",
    address: "Via Gesù 9, Quadrilatero · Milano",
    bookingOrHours: "Aperto dalle 19:00 alle 02:00. Consigliato prenotare il tavolo dopo le 22:00."
  },

  // 4. PARIGI - Hotel (Approved, Heart)
  {
    id: "parigi-marais-cour",
    name: "Hôtel de la Cour",
    city: "Parigi",
    neighborhood: "Le Marais",
    category: "Hotel",
    status: "approved",
    isHeart: true,
    isNew: false,
    budget: "€€€€",
    lat: 48.8575,
    lng: 2.3622,
    images: [
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Il posto dove prenoto quando voglio fingere di avere un appartamento nel Marais con il parquet che scricchiola al punto giusto. Le tende in lino trasformano anche la luce grigia di Parigi in un set cinematografico.",
    highlight: "La suite mansardata all'ultimo piano e la colazione nel cortile interno con burro salato della Normandia.",
    address: "Rue de Turenne 48, Le Marais · Parigi",
    bookingOrHours: "Prenota sul sito diretto almeno 4 settimane prima durante le settimane della moda."
  },

  // 5. PARIGI - Negozio di arredamento (Wishlist)
  {
    id: "parigi-saint-germain-objet",
    name: "Galerie Saint-Sulpice",
    city: "Parigi",
    neighborhood: "Saint-Germain-des-Prés",
    category: "Negozi di arredamento",
    status: "wishlist",
    isHeart: false,
    isNew: true,
    budget: "€€€€",
    lat: 48.8511,
    lng: 2.3348,
    images: [
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Me ne ha parlato un'amica architetto di Anversa giurando che hanno una selezione incredibile di lampade francesi anni Cinquanta e vasi in gres. Non sono ancora riuscita a passare negli orari di apertura ma è la mia prima tappa al prossimo Eurostar.",
    highlight: "Lampade da tavolo in ceramica smaltata e piccoli specchi d'epoca con cornice in ottone.",
    address: "Rue Bonaparte 61, Saint-Germain · Parigi",
    bookingOrHours: "Mar–Sab 11:00–19:00 · Su appuntamento il lunedì."
  },

  // 6. PARIGI - Ristorante (Approved)
  {
    id: "parigi-saint-germain-bistrot",
    name: "Bistrot des Lettres",
    city: "Parigi",
    neighborhood: "Saint-Germain-des-Prés",
    category: "Ristoranti",
    status: "approved",
    isHeart: false,
    isNew: false,
    budget: "€€€",
    lat: 48.8542,
    lng: 2.3326,
    images: [
      "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Qui nessuno ti guarda strano se ordini solo patatine fritte e un bicchiere di Chablis alle quattro del pomeriggio. È il mio rifugio fisso tra una galleria e l'altra, con camerieri impeccabili che riconoscono subito chi ama mangiare bene.",
    highlight: "Sole meunière spinata al tavolo e mousse al cioccolato fondente servita dal cucchiaione.",
    address: "Boulevard Saint-Germain 142 · Parigi",
    bookingOrHours: "Servizio continuo dalle 12:00 alle 23:30. Chiedi un tavolo vicino alla boiserie."
  },

  // 7. LONDRA - Cocktail Bar (Approved, Heart)
  {
    id: "londra-mayfair-velvet",
    name: "The Velvet Parlour",
    city: "Londra",
    neighborhood: "Mayfair",
    category: "Cocktail Bar",
    status: "approved",
    isHeart: true,
    isNew: false,
    budget: "€€€€",
    lat: 51.5101,
    lng: -0.1498,
    images: [
      "https://images.unsplash.com/photo-1572116469696-31de0f17cc34?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Il carrello dei Martini arriva al tavolo con la solennità di un rito antico. A Mayfair ci si veste ancora sul serio la sera, ed è l'unico motivo per cui porto sempre un paio di décolleté in più nel bagaglio a mano.",
    highlight: "Dry Martini personalizzato al tavolo con bitter alla lavanda e ostriche Rock.",
    address: "Carlos Place 16, Mayfair · Londra",
    bookingOrHours: "Prenotazione online consigliata con 2 settimane di anticipo."
  },

  // 8. LONDRA - Caffè & Pasticcerie (Approved)
  {
    id: "londra-mayfair-bakery",
    name: "Mount Street Bakery",
    city: "Londra",
    neighborhood: "Mayfair",
    category: "Caffè & Pasticcerie",
    status: "approved",
    isHeart: false,
    isNew: false,
    budget: "€€",
    lat: 51.5094,
    lng: -0.1516,
    images: [
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Il mio ufficio ufficioso quando piove su Londra e devo smaltire quaranta email con calma. I tavolini in marmo sono perfetti per appoggiare giornali, caffè e una fetta di torta al limone che fingi sempre di dividere.",
    highlight: "Lemon & elderflower loaf tiepido e flat white con latte d'avena.",
    address: "Mount Street 88, Mayfair · Londra",
    bookingOrHours: "Tutti i giorni 08:00–17:30 · Solo walk-in."
  },

  // 9. ST. MORITZ - Esperienze (Approved, Heart)
  {
    id: "stmoritz-muottas-esperienza",
    name: "Bagni Termali & Rifugio Suvretta",
    city: "St. Moritz",
    neighborhood: "Suvretta",
    category: "Esperienze",
    status: "approved",
    isHeart: true,
    isNew: false,
    budget: "€€€€",
    lat: 46.4892,
    lng: 9.8147,
    images: [
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Metà delle persone in terrazza non ha mai messo gli sci ai piedi, e onestamente è proprio questo il bello. Passare dalla piscina calda esterna con la neve intorno a un calice davanti al camino ti rimette al mondo.",
    highlight: "L'ingresso pomeridiano alle vasche panoramiche al tramonto seguito da rösti croccante al tartufo.",
    address: "Via Chasellas 14, Suvretta · St. Moritz",
    bookingOrHours: "Day Spa e terrazza su prenotazione con almeno 2 settimane di anticipo."
  },

  // 10. ST. MORITZ - Hotel (Wishlist)
  {
    id: "stmoritz-engadina-hotel",
    name: "Chesa Silvaplana",
    city: "St. Moritz",
    neighborhood: "Dorf",
    category: "Hotel",
    status: "wishlist",
    isHeart: false,
    isNew: false,
    budget: "€€€€",
    lat: 46.4981,
    lng: 9.8376,
    images: [
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Me lo ha consigliato il mio gallerista di Zurigo: pare abbia solo dodici camere rivestite in pino cirmolo e una sala lettura privata senza televisioni. Voglio provarlo a gennaio per un weekend di silenzio assoluto.",
    highlight: "Camere d'angolo con vista sul lago ghiacciato e camino privato.",
    address: "Via Maistra 33, Dorf · St. Moritz",
    bookingOrHours: "Aperto da dicembre ad aprile · Prenotazione diretta."
  },

  // 11. ROMA - Ristorante (Approved)
  {
    id: "roma-margutta-trattoria",
    name: "Trattoria Margutta 8",
    city: "Roma",
    neighborhood: "Campo Marzio",
    category: "Ristoranti",
    status: "approved",
    isHeart: false,
    isNew: false,
    budget: "€€",
    lat: 41.9082,
    lng: 12.4796,
    images: [
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Tovaglie di lino stropicciate il giusto, cameriere che ti chiama 'dottoressa' e la cacio e pepe più vellutata del centro. È l'indirizzo che condivido solo con chi promette di godersi il pranzo senza fretta.",
    highlight: "Carciofi alla giudia croccanti e tonnarelli cacio e pepe con pepe nero macinato al momento.",
    address: "Via Margutta 8, Campo Marzio · Roma",
    bookingOrHours: "Chiama alle 11:00 del giorno stesso per i tavoli sotto il pergolato."
  },

  // 12. ROMA - Caffè & Pasticcerie (Approved)
  {
    id: "roma-centro-caffe",
    name: "Caffè Sant'Eustachio Edit",
    city: "Roma",
    neighborhood: "Centro Storico",
    category: "Caffè & Pasticcerie",
    status: "approved",
    isHeart: false,
    isNew: false,
    budget: "€€",
    lat: 41.8986,
    lng: 12.4754,
    images: [
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Prendere il caffè al banco alle nove del mattino è un rito che rimette in pace con il traffico romano. Nessuna complicazione inutile: solo espresso con la crema dolce della casa e la piazza che si sveglia.",
    highlight: "Gran caffè speciale al banco accompagnato dal maritozzo caldo con panna fresca.",
    address: "Piazza di Sant'Eustachio 82 · Roma",
    bookingOrHours: "Aperto tutti i giorni dalle 07:30 · Nessuna prenotazione."
  },

  // 13. COSTIERA AMALFITANA - Esperienze (Approved)
  {
    id: "costiera-positano-gozzo",
    name: "Tramonto in Gozzo verso Li Galli",
    city: "Costiera Amalfitana",
    neighborhood: "Positano",
    category: "Esperienze",
    status: "approved",
    isHeart: false,
    isNew: true,
    budget: "€€€€",
    lat: 40.6281,
    lng: 14.485,
    images: [
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Partire dal molo di Positano alle cinque del pomeriggio quando le spiagge si svuotano è la mia definizione di lusso estivo. Silenzio totale davanti agli isolotti di Li Galli e solo il rumore dell'acqua sullo scafo in legno.",
    highlight: "Il bagno al largo alle 18:30 con un calice di vino bianco ghiacciato e pesche gialle.",
    address: "Spiaggia Grande, Molo Privato · Positano",
    bookingOrHours: "Da maggio a settembre · Prenota lo skipper con qualche giorno di anticipo."
  },

  // 14. COSTIERA AMALFITANA - Hotel (Wishlist)
  {
    id: "costiera-capri-limonaia",
    name: "Casa Limonaia Capri",
    city: "Costiera Amalfitana",
    neighborhood: "Capri",
    category: "Hotel",
    status: "wishlist",
    isHeart: false,
    isNew: false,
    budget: "€€€€",
    lat: 40.5507,
    lng: 14.2427,
    images: [
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "L'ho salvata dopo aver visto le maioliche bianche e blu della terrazza sul profilo di una designer napoletana. È lontana dal via vai della Piazzetta e voglio andarci a settembre per leggere sotto i pergolati di limoni.",
    highlight: "Le camere con giardino privato di agrumi e la vista sui Faraglioni al mattino presto.",
    address: "Via Tragara 44 · Capri",
    bookingOrHours: "Stagione aprile–ottobre · Prenotazione consigliata con largo anticipo."
  },

  // 15. NEW YORK - Ristorante (Approved, Heart)
  {
    id: "ny-west-village-bistro",
    name: "Bleecker & Vine",
    city: "New York",
    neighborhood: "West Village",
    category: "Ristoranti",
    status: "approved",
    isHeart: true,
    isNew: false,
    budget: "€€€",
    lat: 40.7336,
    lng: -74.0027,
    images: [
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Minuscolo, caldo e con una carta dei vini naturali che non ti tradisce mai. È il classico posto del West Village dove entri per un bicchiere al bancone e finisci a chiacchierare di mostre e librerie fino a mezzanotte.",
    highlight: "Pasta fatta in casa ai ricci di mare e cheesecake bruciata ai frutti rossi.",
    address: "Bleecker Street 294, West Village · New York",
    bookingOrHours: "Prenotazioni su Resy 14 giorni prima alle 09:00 EST."
  },

  // 16. NEW YORK - Negozio di arredamento (Wishlist)
  {
    id: "ny-soho-home",
    name: "Mercer Object Studio",
    city: "New York",
    neighborhood: "SoHo",
    category: "Negozi di arredamento",
    status: "wishlist",
    isHeart: false,
    isNew: false,
    budget: "€€€",
    lat: 40.7247,
    lng: -73.9987,
    images: [
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Ogni volta che passo da SoHo è chiuso per allestimento mostra, ma la loro curatela di ceramiche giapponesi e libri d'arte rari mi incuriosisce da mesi. Al prossimo viaggio ci vado appena apre la serranda.",
    highlight: "Vasi scultorei in terracotta grezza e stampe editoriali in edizione limitata.",
    address: "Mercer Street 112, SoHo · New York",
    bookingOrHours: "Mer–Dom 11:00–18:30."
  },

  // 17. TOKYO - Esperienze (Wishlist)
  {
    id: "tokyo-aoyama-kissa",
    name: "Kissa & Vinyl Bar Aoyama",
    city: "Tokyo",
    neighborhood: "Aoyama",
    category: "Esperienze",
    status: "wishlist",
    isHeart: false,
    isNew: true,
    budget: "€€€",
    lat: 35.6646,
    lng: 139.7125,
    images: [
      "https://images.unsplash.com/photo-1525268323446-0505b6fe7778?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Otto posti al bancone, vinili jazz giapponesi degli anni Settanta e un silenzio quasi sacro per ascoltare la musica. Me lo ha segnato un amico direttore creativo di Tokyo e non vedo l'ora di andarci al mio prossimo volo in Giappone.",
    highlight: "L'ascolto dei vinili originali sul sistema valvolare d'epoca con un highball allo yuzu.",
    address: "Minami-Aoyama 5-chome, Minato · Tokyo",
    bookingOrHours: "Mar–Sab 19:30–01:00 · Ingresso senza gruppi numerosi."
  },

  // 18. FORMENTERA - Caffè & Pasticcerie / Rifugio (Wishlist)
  {
    id: "formentera-migjorn-cana",
    name: "La Casa del Lino & Café",
    city: "Formentera",
    neighborhood: "Sant Francesc",
    category: "Caffè & Pasticcerie",
    status: "wishlist",
    isHeart: false,
    isNew: false,
    budget: "€€",
    lat: 38.7056,
    lng: 1.4285,
    images: [
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Un piccolo caffè con patio ombroso di buganvillee dove pare servano la migliore ensaimada dell'isola insieme a caffè freddo shakerato. L'ho appuntato per la fuga di fine agosto prima di rientrare a Milano.",
    highlight: "Colazione lenta nel cortile bianco prima di scendere verso Playa de Migjorn.",
    address: "Carrer de Jaume I, Sant Francesc · Formentera",
    bookingOrHours: "Maggio–Ottobre 08:30–14:30."
  }
];
