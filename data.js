const CITY_GUIDES = [
  {
    city: "Milano",
    issue: "N° 01 · CASA",
    tagline: "Osterie e cortili segreti",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80"
  },
  {
    city: "Parigi",
    issue: "N° 02 · RIVE GAUCHE",
    tagline: "Grand hotel e bistrot",
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80"
  },
  {
    city: "Londra",
    issue: "N° 03 · MAYFAIR",
    tagline: "Salotti serali e tè",
    image: "https://images.unsplash.com/photo-1572116469696-31de0f17cc34?auto=format&fit=crop&w=800&q=80"
  },
  {
    city: "St. Moritz",
    issue: "N° 04 · ENGADINA",
    tagline: "Chalet e dimore alpine",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80"
  },
  {
    city: "Roma",
    issue: "N° 05 · CENTRO",
    tagline: "Trattorie e caffè storici",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80"
  },
  {
    city: "Costiera Amalfitana",
    issue: "N° 06 · TIRRENO",
    tagline: "Terrazze sul mare e limonaie",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80"
  },
  {
    city: "New York",
    issue: "N° 07 · DOWNTOWN",
    tagline: "Bistrot e boutique hotel",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80"
  },
  {
    city: "Tokyo",
    issue: "N° 08 · AOYAMA",
    tagline: "Listening bar e cucine intime",
    image: "https://images.unsplash.com/photo-1525268323446-0505b6fe7778?auto=format&fit=crop&w=800&q=80"
  },
  {
    city: "Formentera",
    issue: "N° 09 · BALEARI",
    tagline: "Chiringuiti e caffè bianchi",
    image: "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=800&q=80"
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
    bookingOrHours: "Prenota con 10 giorni di anticipo chiedendo la saletta interna.",
    video: { platform: "Instagram", label: "Guarda il mio Reel dalla saletta" }
  },

  // 2. MILANO - Negozio di arredamento (Approved, Heart)
  {
    id: "milano-cinque-vie-atelier",
    name: "Archivio Casa Brera",
    city: "Milano",
    neighborhood: "Cinque Vie",
    category: "Per la casa",
    status: "approved",
    isHeart: true,
    isNew: true,
    budget: "€€€",
    lat: 45.4638,
    lng: 9.1835,
    images: [
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1000&q=80"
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
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Il posto dove prenoto quando voglio fingere di avere un appartamento nel Marais con il parquet che scricchiola al punto giusto. Le tende in lino trasformano anche la luce grigia di Parigi in un set cinematografico.",
    highlight: "La suite mansardata all'ultimo piano e la colazione nel cortile interno con burro salato della Normandia.",
    address: "Rue de Turenne 48, Le Marais · Parigi",
    bookingOrHours: "Prenota sul sito diretto almeno 4 settimane prima durante le settimane della moda.",
    video: { platform: "TikTok", label: "Guarda il mio video da Le Marais" }
  },

  // 5. PARIGI - Negozio di arredamento (Wishlist)
  {
    id: "parigi-saint-germain-objet",
    name: "Galerie Saint-Sulpice",
    city: "Parigi",
    neighborhood: "Saint-Germain-des-Prés",
    category: "Per la casa",
    status: "wishlist",
    isHeart: false,
    isNew: true,
    budget: "€€€€",
    lat: 48.8511,
    lng: 2.3348,
    images: [
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1000&q=80"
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

  // 9. ST. MORITZ - Caffè & Pasticcerie (Approved, Heart)
  {
    id: "stmoritz-dorf-pasticceria",
    name: "Pasticceria Engadina Dorf",
    city: "St. Moritz",
    neighborhood: "Dorf",
    category: "Caffè & Pasticcerie",
    status: "approved",
    isHeart: true,
    isNew: false,
    budget: "€€",
    lat: 46.4974,
    lng: 9.8392,
    images: [
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Alle nove del mattino, prima che aprano le piste, qui profuma già di burro e noci caramellate. I tavolini in legno chiaro vicino alla finestra sono il posto più caldo di tutta l'Engadina.",
    highlight: "La fetta di torta alle noci ancora tiepida con una tazza di cioccolata densa.",
    address: "Via Maistra 29, Dorf · St. Moritz",
    bookingOrHours: "Aperto tutti i giorni 07:30 – 18:30 · Senza prenotazione."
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
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80",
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
    name: "Caffè del Chiostro",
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
    address: "Vicolo della Scrofa 19 · Roma",
    bookingOrHours: "Aperto tutti i giorni dalle 07:30 · Nessuna prenotazione."
  },

  // 13. COSTIERA AMALFITANA - Caffè & Pasticcerie (Approved)
  {
    id: "costiera-positano-terrazza",
    name: "Terrazza Limoni Positano",
    city: "Costiera Amalfitana",
    neighborhood: "Positano",
    category: "Caffè & Pasticcerie",
    status: "approved",
    isHeart: false,
    isNew: true,
    budget: "€€",
    lat: 40.6281,
    lng: 14.485,
    images: [
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Arrivare alle nove del mattino sotto il pergolato di limoni, quando il paese è ancora silenzioso e il mare è piatto come olio, è il momento più bello della giornata in Costiera.",
    highlight: "La sfogliatella calda appena sfornata con spremuta fresca di limoni di Sorrento.",
    address: "Via dei Mulini 18 · Positano",
    bookingOrHours: "Aperto da aprile a ottobre · 07:30 – 13:00."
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
    category: "Per la casa",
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
  },

  // 19. NEW YORK - Hotel (Approved)
  {
    id: "ny-west-village-house",
    name: "The West Village Townhouse",
    city: "New York",
    neighborhood: "West Village",
    category: "Hotel",
    status: "approved",
    isHeart: false,
    isNew: true,
    budget: "€€€€",
    lat: 40.7336,
    lng: -74.0027,
    images: [
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Una townhouse in mattoni rossi dove sembra di avere le chiavi di casa di un'amica collezionista. Al mattino ti portano i giornali e il caffè filtro su un vassoio in noce.",
    highlight: "La suite al quarto piano con camino a legna e vista sui platani di Bleecker.",
    address: "214 Bleecker St, West Village · New York",
    bookingOrHours: "Chiedi una camera sul giardino interno, zero rumore.",
    video: { platform: "Instagram", label: "Guarda il mio Reel dal West Village" }
  },

  // 20. NEW YORK - Cocktail Bar (Approved)
  {
    id: "ny-tribeca-salon",
    name: "Vespera Room",
    city: "New York",
    neighborhood: "Tribeca",
    category: "Cocktail Bar",
    status: "approved",
    isHeart: false,
    isNew: false,
    budget: "€€€",
    lat: 40.7185,
    lng: -74.0086,
    images: [
      "https://images.unsplash.com/photo-1572116469696-31de0f17cc34?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Velluto bordeaux, lampade anni Trenta e Martini serviti a temperatura polare senza chiasso. Il posto dove finisco sempre le serate piovose a Manhattan.",
    highlight: "Gibson Martini con cipollina perlata fatta in casa e olive di Castelvetrano.",
    address: "48 Cortlandt Alley, Tribeca · New York",
    bookingOrHours: "Martedì–Domenica 18:30–02:00."
  },

  // 21. NEW YORK - Caffè & Pasticcerie (Approved)
  {
    id: "ny-ues-pastry",
    name: "Maison Madison Café",
    city: "New York",
    neighborhood: "Upper East Side",
    category: "Caffè & Pasticcerie",
    status: "approved",
    isHeart: false,
    isNew: false,
    budget: "€€",
    lat: 40.7745,
    lng: -73.9636,
    images: [
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Prima di entrare al Met passo sempre da questi tavolini in marmo verde per una brioche al cardamomo ancora tiepida. Sembra di essere a Parigi ma con i taxi gialli fuori.",
    highlight: "Cardamom knot sfogliato e cappuccino in tazza di porcellana.",
    address: "982 Madison Ave, Upper East Side · New York",
    bookingOrHours: "Tutti i giorni 07:30–18:00."
  },

  // 22. NEW YORK - Negozi di arredamento (Wishlist)
  {
    id: "ny-nolita-objects",
    name: "Mercantile Crosby",
    city: "New York",
    neighborhood: "Nolita",
    category: "Per la casa",
    status: "wishlist",
    isHeart: false,
    isNew: true,
    budget: "€€€",
    lat: 40.7228,
    lng: -73.9964,
    images: [
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Un emporio curatissimo di ceramiche giapponesi, lini tinti a mano e candele alla foglia di fico che mi ha segnalato un architetto di SoHo. Devo entrarci al prossimo volo.",
    highlight: "La collezione di ciotole in gres opaco e tovaglioli ricamati.",
    address: "62 Crosby St, Nolita · New York",
    bookingOrHours: "Martedì–Domenica 11:00–19:00."
  },

  // 23. RIO DE JANEIRO - Hotel (Approved)
  {
    id: "rio-ipanema-casa",
    name: "Casa Arpoador",
    city: "Rio de Janeiro",
    neighborhood: "Ipanema",
    category: "Hotel",
    status: "approved",
    isHeart: false,
    isNew: true,
    budget: "€€€€",
    lat: -22.9868,
    lng: -43.1985,
    images: [
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Legno jacaranda, persiane bianche e una piscina sul tetto che guarda i Due Fratelli al tramonto. Qui l'oceano entra letteralmente in camera con la brezza.",
    highlight: "Colazione con frutto della passione e pão de queijo vista Arpoador.",
    address: "Av. Vieira Souto 112, Ipanema · Rio de Janeiro",
    bookingOrHours: "Prenotare le camere Ocean Front ai piani alti.",
    video: { platform: "TikTok", label: "Guarda il mio video vista Arpoador" }
  },

  // 24. RIO DE JANEIRO - Ristoranti (Approved)
  {
    id: "rio-santa-teresa-mesa",
    name: "Varanda Santa Teresa",
    city: "Rio de Janeiro",
    neighborhood: "Santa Teresa",
    category: "Ristoranti",
    status: "approved",
    isHeart: false,
    isNew: false,
    budget: "€€€",
    lat: -22.9219,
    lng: -43.1862,
    images: [
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Una villa coloniale immersa nella foresta atlantica dove si cena sotto gli alberi di mango. Atmosfera tropicale ma con servizio impeccabile in lino bianco.",
    highlight: "Moqueca di pesce bianco alla brace e caipirinha al caju fresco.",
    address: "Rua Almirante Alexandrino 410, Santa Teresa · Rio de Janeiro",
    bookingOrHours: "Mercoledì–Domenica 19:00–23:30."
  },

  // 25. RIO DE JANEIRO - Cocktail Bar (Wishlist)
  {
    id: "rio-jardim-botanico-bar",
    name: "Botânica Noturna",
    city: "Rio de Janeiro",
    neighborhood: "Jardim Botânico",
    category: "Cocktail Bar",
    status: "wishlist",
    isHeart: false,
    isNew: false,
    budget: "€€",
    lat: -22.9668,
    lng: -43.2242,
    images: [
      "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1525268323446-0505b6fe7778?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Un piccolo bar circondato da felci giganti e musica bossa nova su vinile originale anni Sessanta. Mi hanno detto che i drink alle erbe amazzoniche sono indimenticabili.",
    highlight: "Bancone esterno sotto le palme con cachaça invecchiata in botte.",
    address: "Rua Jardim Botânico 680 · Rio de Janeiro",
    bookingOrHours: "Giovedì–Domenica 19:30–01:30."
  },

  // 26. GIAPPONE - Hotel (Approved, Heart)
  {
    id: "jp-kyoto-ryokan",
    name: "Ryokan Higashiyama",
    city: "Giappone",
    neighborhood: "Kyoto",
    category: "Hotel",
    status: "approved",
    isHeart: true,
    isNew: false,
    budget: "€€€€",
    lat: 35.0036,
    lng: 135.7785,
    images: [
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Otto stanze in legno di cedro hinoki affacciate su un giardino di muschio dove il silenzio ha un peso fisico. Dormire sui futon qui è il vero lusso contemporaneo.",
    highlight: "La vasca privata in hinoki profumata allo yuzu alle sei del mattino.",
    address: "42 Shimokawara-cho, Higashiyama · Kyoto",
    bookingOrHours: "Prenotazione obbligatoria mesi prima.",
    video: { platform: "Instagram", label: "Guarda il mio Reel da Kyoto" }
  },

  // 27. GIAPPONE - Esperienze (Approved)
  {
    id: "jp-naoshima-art",
    name: "Padiglione del Mare Interno",
    city: "Giappone",
    neighborhood: "Naoshima",
    category: "Esperienze",
    status: "approved",
    isHeart: false,
    isNew: false,
    budget: "€€€",
    lat: 34.4586,
    lng: 133.9958,
    images: [
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Girare in bicicletta elettrica tra cemento grezzo, pini marittimi e opere d'arte affacciate sul mare di Seto. Un'intera giornata sospesa fuori dal tempo.",
    highlight: "Arrivare al molo col primo traghetto del mattino per avere i sentieri vuoti.",
    address: "Honmura, Naoshima-cho · Kagawa",
    bookingOrHours: "Chiuso il lunedì; biglietti orari online."
  },

  // 28. GIAPPONE - Hotel (Wishlist)
  {
    id: "jp-hakone-onsen",
    name: "Sora-no-Yu Villa",
    city: "Giappone",
    neighborhood: "Hakone",
    category: "Hotel",
    status: "wishlist",
    isHeart: false,
    isNew: true,
    budget: "€€€€",
    lat: 35.2324,
    lng: 139.0419,
    images: [
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Un rifugio termale tra le nebbie vulcaniche di Hakone con vista sul Monte Fuji nelle mattine limpide. È in cima alla mia lista per il prossimo autunno tra gli aceri rossi.",
    highlight: "Bagno termale all'aperto (rotenburo) privato con cena kaiseki in camera.",
    address: "1300 Gora, Hakone-machi · Kanagawa",
    bookingOrHours: "Ideale tra novembre e febbraio."
  },

  // 29. GIAPPONE - Ristoranti (Approved)
  {
    id: "jp-kanazawa-kaiseki",
    name: "Kappo Shirakawa",
    city: "Giappone",
    neighborhood: "Kanazawa",
    category: "Ristoranti",
    status: "approved",
    isHeart: false,
    isNew: false,
    budget: "€€€",
    lat: 36.5613,
    lng: 136.6562,
    images: [
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Solo dieci posti al bancone di cipresso lungo il canale di Kanazawa, dove il pesce del Mar del Giappone viene servito su ceramiche Kutani d'epoca.",
    highlight: "Granchio delle nevi tiepido con dashi chiarificato e sake locale.",
    address: "1-8 Higashiyama · Kanazawa",
    bookingOrHours: "Due turni serali, 18:00 e 20:30."
  },

  // 30. GIAPPONE - Cocktail Bar (Approved)
  {
    id: "jp-osaka-listening",
    name: "Bar Kissa Namba",
    city: "Giappone",
    neighborhood: "Osaka",
    category: "Cocktail Bar",
    status: "approved",
    isHeart: false,
    isNew: false,
    budget: "€€€",
    lat: 34.6687,
    lng: 135.5013,
    images: [
      "https://images.unsplash.com/photo-1525268323446-0505b6fe7778?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1572116469696-31de0f17cc34?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Nascosto al terzo piano di un edificio anonimo, con due casse Altec vintage e ghiaccio scolpito a mano col coltello da un bartender che parla pochissimo.",
    highlight: "Japanese Whisky Highball con blocco di ghiaccio cristallino e scorza di sudachi.",
    address: "2-14 Shinsaibashisuji, Chuo-ku · Osaka",
    bookingOrHours: "20:00–02:00, massimo 4 persone per tavolo."
  },

  // 31. THAILANDIA - Hotel (Approved)
  {
    id: "th-bangkok-river",
    name: "The Chao Phraya Pavilion",
    city: "Thailandia",
    neighborhood: "Bangkok",
    category: "Hotel",
    status: "approved",
    isHeart: false,
    isNew: false,
    budget: "€€€€",
    lat: 13.7812,
    lng: 100.5065,
    images: [
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Sulle rive silenziose del Chao Phraya, lontano dai grattacieli: bianco e nero coloniale, orchidee ovunque e una barca privata in teak per attraversare il fiume.",
    highlight: "La pool villa nel giardino interno e l'aperitivo sul molo privato.",
    address: "3/2 Thanon Khao, Dusit · Bangkok",
    bookingOrHours: "Chiedere il trasferimento in barca al tramonto."
  },

  // 32. THAILANDIA - Negozi di arredamento (Approved)
  {
    id: "th-chiang-mai-atelier",
    name: "Lanna Linen & Clay",
    city: "Thailandia",
    neighborhood: "Chiang Mai",
    category: "Per la casa",
    status: "approved",
    isHeart: false,
    isNew: false,
    budget: "€€",
    lat: 18.7883,
    lng: 98.9853,
    images: [
      "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Un cortile in legno di teak nel cuore di Chiang Mai dove tessono a telaio tovaglie in cotone organico tinto all'indaco e modellano ceramiche celadon.",
    highlight: "Set di runner da tavola tessuti a mano e ciotole verde giada.",
    address: "Nimmanhaemin Soi 9 · Chiang Mai",
    bookingOrHours: "Tutti i giorni 10:00–18:30."
  },

  // 33. THAILANDIA - Ristoranti (Wishlist)
  {
    id: "th-samui-terrace",
    name: "Sala Bophut",
    city: "Thailandia",
    neighborhood: "Koh Samui",
    category: "Ristoranti",
    status: "wishlist",
    isHeart: false,
    isNew: false,
    budget: "€€€",
    lat: 9.5594,
    lng: 100.0602,
    images: [
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Tavoli direttamente sulla sabbia illuminati solo da lanterne di carta di riso, con cucina del sud della Thailandia reinterpretata in chiave leggera e contemporanea.",
    highlight: "Curry verde di granchio blu e insalata di pomelo con gamberi alla brace.",
    address: "Bophut Beach · Koh Samui",
    bookingOrHours: "Aperto per cena 18:00–22:30."
  },

  // 34. THAILANDIA - Esperienze (Approved)
  {
    id: "th-phuket-longtail",
    name: "Rotta delle Isole di Calcare",
    city: "Thailandia",
    neighborhood: "Phuket · Phang Nga",
    category: "Esperienze",
    status: "approved",
    isHeart: false,
    isNew: false,
    budget: "€€€",
    lat: 8.1512,
    lng: 98.4815,
    images: [
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Partire alle sette del mattino in barca privata in legno prima di qualsiasi turista, scivolando tra faraglioni verdi e lagune di acqua smeraldo.",
    highlight: "Bagno nella baia deserta alle otto del mattino con frutta fresca a bordo.",
    address: "Ao Po Grand Marina · Phuket",
    bookingOrHours: "Solo su prenotazione privata da novembre ad aprile."
  },

  // 35. BALI - Hotel (Approved, Heart)
  {
    id: "bali-ubud-sanctuary",
    name: "Villa Ayung Bamboo",
    city: "Bali",
    neighborhood: "Ubud",
    category: "Hotel",
    status: "approved",
    isHeart: true,
    isNew: false,
    budget: "€€€€",
    lat: -8.4918,
    lng: 115.2422,
    images: [
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Sospesa sopra il fiume Ayung tra felci e risaie, con padiglioni aperti in pietra vulcanica e legno riciclato. Ti svegli con il suono dell'acqua e incenso al frangipane.",
    highlight: "La piscina a sfioro nella giungla e il massaggio balinese all'olio di cocco caldo.",
    address: "Jalan Raya Sayan · Ubud, Bali",
    bookingOrHours: "Chiedere le suite River Valley."
  },

  // 36. BALI - Caffè & Pasticcerie (Approved)
  {
    id: "bali-canggu-bakery",
    name: "Kopi & Croissant Pererenan",
    city: "Bali",
    neighborhood: "Pererenan",
    category: "Caffè & Pasticcerie",
    status: "approved",
    isHeart: false,
    isNew: true,
    budget: "€€",
    lat: -8.6458,
    lng: 115.1185,
    images: [
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Un giardino ombroso di cemento chiaro e lino beige a cinque minuti dal surf di Pererenan. Fanno un iced flat white perfetto e pain au chocolat seri.",
    highlight: "Iced oat latte con caffè di Kintamani e sfogliatina al mango.",
    address: "Jalan Pantai Pererenan 88 · Bali",
    bookingOrHours: "Tutti i giorni 07:00–16:00."
  },

  // 37. BALI - Ristoranti (Wishlist)
  {
    id: "bali-uluwatu-cliff",
    name: "Ombak Cliff Table",
    city: "Bali",
    neighborhood: "Uluwatu",
    category: "Ristoranti",
    status: "wishlist",
    isHeart: false,
    isNew: false,
    budget: "€€€",
    lat: -8.8291,
    lng: 115.0849,
    images: [
      "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Un ristorante a picco sulla scogliera di Uluwatu con pesce pescato in giornata cotto su gusci di cocco. Mi hanno detto di prenotare per le 17:30 per vedere il cielo rosa.",
    highlight: "Snapper intero alla brace con sambal matah fresco.",
    address: "Jalan Labuan Sait, Pecatu · Uluwatu, Bali",
    bookingOrHours: "Aperto 12:00–22:30."
  },

  // 38. DUBAI - Hotel (Approved)
  {
    id: "dubai-jumeirah-oasis",
    name: "Dar Al-Nakhla",
    city: "Dubai",
    neighborhood: "Jumeirah",
    category: "Hotel",
    status: "approved",
    isHeart: false,
    isNew: false,
    budget: "€€€€",
    lat: 25.2145,
    lng: 55.2491,
    images: [
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Finalmente un indirizzo a Dubai che sceglie la pietra color sabbia, i cortili bassi e le palme vere al posto dei neon. Sembra un palazzo silenzioso affacciato sul Golfo.",
    highlight: "La spiaggia privata all'alba e l'hammam in marmo crema.",
    address: "Jumeirah Beach Road · Dubai",
    bookingOrHours: "Chiedere le suite con patio privato sul giardino."
  },

  // 39. DUBAI - Ristoranti (Approved)
  {
    id: "dubai-difc-maison",
    name: "Maison Levant DIFC",
    city: "Dubai",
    neighborhood: "DIFC",
    category: "Ristoranti",
    status: "approved",
    isHeart: false,
    isNew: false,
    budget: "€€€",
    lat: 25.2121,
    lng: 55.2804,
    images: [
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Cucina levantina raffinatissima tra tovaglie di lino e grandi vasi di ulivo, frequentata da galleristi e viaggiatori veri. Zero musica da discoteca, solo ottimo cibo.",
    highlight: "Mezze calde con labneh affumicato, melograno e pane saj appena sfornato.",
    address: "Gate Village 4, DIFC · Dubai",
    bookingOrHours: "Tutti i giorni 12:30–00:00."
  },

  // 40. DUBAI - Caffè & Pasticcerie (Wishlist)
  {
    id: "dubai-alserkal-roastery",
    name: "Concrete & Cardamom",
    city: "Dubai",
    neighborhood: "Alserkal Avenue",
    category: "Caffè & Pasticcerie",
    status: "wishlist",
    isHeart: false,
    isNew: true,
    budget: "€€",
    lat: 25.1408,
    lng: 55.2266,
    images: [
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Torrefazione minimalista dentro il distretto delle gallerie d'arte contemporanea di Alserkal. Da provare tra una mostra e l'altra con un dattero Medjool e caffè arabo.",
    highlight: "Cold brew al cardamomo e torta ai pistacchi iraniani.",
    address: "Warehouse 46, Alserkal Avenue · Dubai",
    bookingOrHours: "08:30–20:00."
  },

  // 41. STOCCOLMA - Hotel (Approved)
  {
    id: "stoccolma-ostermalm-hotel",
    name: "Villa Lärkstaden",
    city: "Stoccolma",
    neighborhood: "Östermalm",
    category: "Hotel",
    status: "approved",
    isHeart: false,
    isNew: false,
    budget: "€€€€",
    lat: 59.3426,
    lng: 18.0696,
    images: [
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Stufe in ceramica svedese accese tutto il giorno, legno di pino chiaro e un giardino segreto dove bere il tè sotto le coperte di cashmere.",
    highlight: "La biblioteca al piano terra e la sauna privata in cortile.",
    address: "Linnégatan 44, Östermalm · Stoccolma",
    bookingOrHours: "Prenotazione diretta consigliata."
  },

  // 42. STOCCOLMA - Caffè & Pasticcerie (Approved)
  {
    id: "stoccolma-sodermalm-fika",
    name: "Bageri Katarina",
    city: "Stoccolma",
    neighborhood: "Södermalm",
    category: "Caffè & Pasticcerie",
    status: "approved",
    isHeart: false,
    isNew: false,
    budget: "€€",
    lat: 59.3171,
    lng: 18.0762,
    images: [
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Il profumo di cardamomo e burro salato si sente da due isolati prima. Qui la pausa fika diventa una questione di alta pasticceria nordica.",
    highlight: "Kardemummabulle appena sfornato e caffè filtro etiope.",
    address: "Katarinavägen 18, Södermalm · Stoccolma",
    bookingOrHours: "07:30–17:00."
  },

  // 43. STOCCOLMA - Negozi di arredamento (Wishlist)
  {
    id: "stoccolma-djurgarden-design",
    name: "Ateljé Strandvägen",
    city: "Stoccolma",
    neighborhood: "Östermalm · Strandvägen",
    category: "Per la casa",
    status: "wishlist",
    isHeart: false,
    isNew: false,
    budget: "€€€",
    lat: 59.3324,
    lng: 18.0815,
    images: [
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Affacciato sull'acqua di Strandvägen, tra tessuti di Svenskt Tenn, ottoni lucidi e lampade scandinave anni Cinquanta. Devo tornarci con la valigia mezza vuota.",
    highlight: "I paralumi stampati a motivi botanici e le caraffe in vetro soffiato.",
    address: "Strandvägen · Stoccolma",
    bookingOrHours: "Lunedì–Sabato 10:00–18:00."
  },

  // 44. NORMANDIA - Hotel (Approved)
  {
    id: "normandia-deauville-manoir",
    name: "Manoir des Pommiers",
    city: "Normandia",
    neighborhood: "Deauville",
    category: "Hotel",
    status: "approved",
    isHeart: false,
    isNew: false,
    budget: "€€€",
    lat: 49.3578,
    lng: 0.0748,
    images: [
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Un maniero a graticcio immerso nei meleti a dieci minuti dalle spiagge di Deauville. Carta da parati floreale, camini accesi e sidro fresco all'arrivo.",
    highlight: "La camera mansardata vista frutteto e la colazione con burro salato della Normandia.",
    address: "Route de Saint-Arnoult · Deauville, Normandia",
    bookingOrHours: "Perfetto per un weekend lungo da Parigi."
  },

  // 45. NORMANDIA - Ristoranti (Approved)
  {
    id: "normandia-honfleur-port",
    name: "La Table du Vieux Bassin",
    city: "Normandia",
    neighborhood: "Honfleur",
    category: "Ristoranti",
    status: "approved",
    isHeart: false,
    isNew: false,
    budget: "€€€",
    lat: 49.4201,
    lng: 0.2335,
    images: [
      "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Affacciato sulle barche in legno del porticciolo di Honfleur, con ostriche della Manica aperte al momento e bottiglie di Chablis ghiacciate al tavolo.",
    highlight: "Plateau di ostriche e rombo arrosto con salsa al Calvados.",
    address: "Quai Sainte-Catherine 22 · Honfleur, Normandia",
    bookingOrHours: "Mercoledì–Domenica 12:00–14:30 / 19:00–22:00."
  },

  // 46. NORMANDIA - Esperienze (Wishlist)
  {
    id: "normandia-etretat-cliffs",
    name: "Sentiero delle Falesie Bianche",
    city: "Normandia",
    neighborhood: "Étretat",
    category: "Esperienze",
    status: "wishlist",
    isHeart: false,
    isNew: false,
    budget: "€€",
    lat: 49.7072,
    lng: 0.2044,
    images: [
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Camminare lungo le scogliere di gesso bianco di Étretat con il vento dell'Atlantico e fermarsi ai giardini sospesi sopra l'arco naturale. Voglio andarci con un maglione pesante in primavera.",
    highlight: "La passeggiata alta verso la Falaise d'Amont al tramonto.",
    address: "Falaise d'Aval · Étretat, Normandia",
    bookingOrHours: "Sempre accessibile, ideale prima delle 10:00."
  },

  // 47. MAROCCO - Hotel (Approved, Heart)
  {
    id: "marocco-marrakech-riad",
    name: "Riad Dar Zellige",
    city: "Marocco",
    neighborhood: "Marrakech · Medina",
    category: "Hotel",
    status: "approved",
    isHeart: true,
    isNew: false,
    budget: "€€€€",
    lat: 31.6315,
    lng: -7.9896,
    images: [
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Appena chiudi il portone in legno di cedro dietro di te, il caos della Medina sparisce e restano solo aranci amari, zellige rosa antico e il canto lontano dei rondoni.",
    highlight: "Tè alla menta sulla terrazza vista Atlante innevato alle cinque del pomeriggio.",
    address: "Derb El Cadi, Medina · Marrakech",
    bookingOrHours: "Transfer privato dall'aeroporto incluso.",
    video: { platform: "TikTok", label: "Guarda il mio video dal Riad" }
  },

  // 48. MAROCCO - Ristoranti (Approved)
  {
    id: "marocco-essaouira-terrace",
    name: "Terrazza dell'Oceano",
    city: "Marocco",
    neighborhood: "Essaouira",
    category: "Ristoranti",
    status: "approved",
    isHeart: false,
    isNew: false,
    budget: "€€",
    lat: 31.5125,
    lng: -9.7705,
    images: [
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Mura imbiancate a calce davanti alle onde dell'Atlantico e ai gabbiani di Essaouira. Si mangia pesce freschissimo con limone confit e cumino.",
    highlight: "Tajine di orata con limoni sotto sale e olive verdi.",
    address: "Place Moulay Hassan · Essaouira",
    bookingOrHours: "Tutti i giorni 12:00–22:00."
  },

  // 49. MAROCCO - Negozi di arredamento (Approved)
  {
    id: "marocco-fes-craft",
    name: "Atelier Sidi Moussa",
    city: "Marocco",
    neighborhood: "Fès",
    category: "Per la casa",
    status: "approved",
    isHeart: false,
    isNew: false,
    budget: "€€",
    lat: 34.0628,
    lng: -4.9746,
    images: [
      "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Tappeti berberi annodati a mano senza coloranti sintetici e ceramiche blu cobalto di Fès selezionate con gusto rigoroso, zero roba turistica.",
    highlight: "Spediscono direttamente a Milano i tappeti Beni Ourain su misura.",
    address: "Talaa Kebira 104 · Fès",
    bookingOrHours: "09:30–18:30, chiuso il venerdì mattina."
  },

  // 50. BRITISH COLUMBIA - Hotel (Approved)
  {
    id: "bc-tofino-lodge",
    name: "Cedar & Mist Lodge",
    city: "British Columbia",
    neighborhood: "Tofino",
    category: "Hotel",
    status: "approved",
    isHeart: false,
    isNew: true,
    budget: "€€€€",
    lat: 49.1322,
    lng: -125.9065,
    images: [
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Cedri rossi giganti, nebbia sull'Oceano Pacifico e vetrate alte sei metri con il fuoco acceso mentre fuori piove forte. Il miglior posto al mondo per leggere due libri di fila.",
    highlight: "Guardare la tempesta dalla vasca in legno affacciata sugli scogli.",
    address: "Osprey Lane 500 · Tofino, British Columbia",
    bookingOrHours: "Ideale tra settembre e aprile per lo storm watching."
  },

  // 51. BRITISH COLUMBIA - Ristoranti (Approved)
  {
    id: "bc-vancouver-oyster",
    name: "Gastown Timber & Tide",
    city: "British Columbia",
    neighborhood: "Vancouver",
    category: "Ristoranti",
    status: "approved",
    isHeart: false,
    isNew: false,
    budget: "€€€",
    lat: 49.2842,
    lng: -123.1086,
    images: [
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Mattoni scuri, travi centenarie e ostriche dell'isola di Vancouver servite con vini biodinamici della Okanagan Valley.",
    highlight: "Salmone selvaggio del Pacifico laccato al cedro e ostriche Kusshi.",
    address: "212 Water St, Gastown · Vancouver",
    bookingOrHours: "Tutti i giorni 17:30–23:00."
  },

  // 52. BRITISH COLUMBIA - Esperienze (Wishlist)
  {
    id: "bc-whistler-heli",
    name: "Traversata dei Ghiacciai Alpini",
    city: "British Columbia",
    neighborhood: "Whistler",
    category: "Esperienze",
    status: "wishlist",
    isHeart: false,
    isNew: false,
    budget: "€€€€",
    lat: 50.1163,
    lng: -122.9574,
    images: [
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Atterrare in silenzio sopra un ghiacciaio azzurro di Whistler per una colazione sulla neve a tremila metri prima di scendere a valle.",
    highlight: "Volo panoramico privato all'alba sulle Coast Mountains.",
    address: "Blackcomb Heliport · Whistler, British Columbia",
    bookingOrHours: "Su prenotazione meteo-dipendente."
  },

  // 53. PERÙ - Hotel (Approved)
  {
    id: "peru-valle-sagrado-casita",
    name: "Casa de los Andes",
    city: "Perù",
    neighborhood: "Valle Sagrado",
    category: "Hotel",
    status: "approved",
    isHeart: false,
    isNew: false,
    budget: "€€€€",
    lat: -13.3145,
    lng: -72.1268,
    images: [
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Casitas in terra cruda e tessuti di alpaca intrecciati a mano ai piedi delle Ande, con un silenzio stellato che ti fa dimenticare l'altitudine.",
    highlight: "Camino acceso in camera la sera e tè alle foglie di coca al risveglio.",
    address: "Huayoccari, Valle Sagrado · Cusco, Perù",
    bookingOrHours: "Ottima base prima di salire a Machu Picchu."
  },

  // 54. PERÙ - Ristoranti (Wishlist)
  {
    id: "peru-lima-barranco",
    name: "Casa Barranco Mesa",
    city: "Perù",
    neighborhood: "Lima · Barranco",
    category: "Ristoranti",
    status: "wishlist",
    isHeart: false,
    isNew: true,
    budget: "€€€",
    lat: -12.1489,
    lng: -77.0228,
    images: [
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "In una villa bohémien di Barranco affacciata sul Pacifico, dove lavorano solo ingredienti andini e pescato dell'Oceano con menu degustazione botanico.",
    highlight: "Ceviche di ricciola con leche de tigre al peperoncino giallo.",
    address: "Jirón Domeyer 312, Barranco · Lima",
    bookingOrHours: "Prenotare 3 settimane prima."
  },

  // 55. TANZANIA - Hotel (Approved, Heart)
  {
    id: "tanzania-serengeti-camp",
    name: "Acacia Tented Sanctuary",
    city: "Tanzania",
    neighborhood: "Serengeti",
    category: "Hotel",
    status: "approved",
    isHeart: true,
    isNew: false,
    budget: "€€€€",
    lat: -2.3333,
    lng: 34.8333,
    images: [
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Tende in tela color sabbia con tappeti kilim, doccia sotto le stelle e il ruggito lontano dei leoni prima dell'alba. È il viaggio che ti cambia la scala delle cose.",
    highlight: "Colazione calda sotto un'acacia dopo il game drive delle sei.",
    address: "Seronera Valley · Parco Nazionale del Serengeti",
    bookingOrHours: "Da giugno a ottobre per la stagione secca."
  },

  // 56. TANZANIA - Esperienze (Wishlist)
  {
    id: "tanzania-zanzibar-dhow",
    name: "Vela al Tramonto su Dhow in Legno",
    city: "Tanzania",
    neighborhood: "Zanzibar · Nungwi",
    category: "Esperienze",
    status: "wishlist",
    isHeart: false,
    isNew: false,
    budget: "€€",
    lat: -5.7268,
    lng: 39.2985,
    images: [
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Salpare con una vecchia barca a vela latina davanti ai banchi di sabbia bianca di Zanzibar mentre il cielo diventa color albicocca.",
    highlight: "Sosta sul banco di sabbia che emerge con la bassa marea.",
    address: "Nungwi Coast · Zanzibar",
    bookingOrHours: "Partenza alle 16:30."
  },

  // 57. SUDAFRICA - Hotel (Approved)
  {
    id: "sa-capetown-ellerman",
    name: "Villa Clifton",
    city: "Sudafrica",
    neighborhood: "Città del Capo · Clifton",
    category: "Hotel",
    status: "approved",
    isHeart: false,
    isNew: false,
    budget: "€€€€",
    lat: -33.9389,
    lng: 18.3774,
    images: [
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Arroccata sopra l'Atlantico tra Clifton e Bantry Bay, con una collezione privata d'arte sudafricana e un giardino di protee selvatiche.",
    highlight: "La terrazza con piscina riscaldata vista oceano a fine giornata.",
    address: "180 Kloof Road, Bantry Bay · Città del Capo",
    bookingOrHours: "Periodo d'oro: novembre–marzo."
  },

  // 58. SUDAFRICA - Ristoranti (Approved)
  {
    id: "sa-franschhoek-vineyard",
    name: "Domaine Franschhoek",
    city: "Sudafrica",
    neighborhood: "Franschhoek",
    category: "Ristoranti",
    status: "approved",
    isHeart: false,
    isNew: false,
    budget: "€€€",
    lat: -33.9094,
    lng: 19.1194,
    images: [
      "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Si pranza sotto querce secolari circondati dai vigneti bianchi delle Winelands. Sembra la Provenza ma con montagne spettacolari sullo sfondo.",
    highlight: "Agnello del Karoo alle erbe e Chenin Blanc riserva della tenuta.",
    address: "R45 Valley Road · Franschhoek",
    bookingOrHours: "Solo pranzo, mercoledì–domenica."
  },

  // 59. SUDAFRICA - Cocktail Bar (Wishlist)
  {
    id: "sa-capetown-kloof",
    name: "Fynbos Social",
    city: "Sudafrica",
    neighborhood: "Città del Capo · Gardens",
    category: "Cocktail Bar",
    status: "wishlist",
    isHeart: false,
    isNew: false,
    budget: "€€",
    lat: -33.9296,
    lng: 18.4112,
    images: [
      "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1572116469696-31de0f17cc34?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Un cocktail bar botanico dove distillano erbe del fynbos sudafricano e rooibos affumicato in un cortile vittoriano pieno di lucine.",
    highlight: "Negroni al buchu selvatico e pompelmo rosa.",
    address: "74 Kloof Street, Gardens · Città del Capo",
    bookingOrHours: "17:00–01:00."
  },

  // 60. SHANGHAI - Hotel (Approved)
  {
    id: "shanghai-french-concession-villa",
    name: "Villa Wukang",
    city: "Shanghai",
    neighborhood: "French Concession",
    category: "Hotel",
    status: "approved",
    isHeart: false,
    isNew: true,
    budget: "€€€€",
    lat: 31.2066,
    lng: 121.4375,
    images: [
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Una dimora Art Déco degli anni Trenta nascosta sotto i platani della Concessione Francese. Parquet a spina di pesce, seta grezza e silenzio assoluto.",
    highlight: "Tè oolong pomeridiano nella veranda a vetri piombati.",
    address: "118 Wukang Road, Xuhui · Shanghai",
    bookingOrHours: "Chiedere una camera affacciata sul viale alberato."
  },

  // 61. SHANGHAI - Cocktail Bar (Approved)
  {
    id: "shanghai-bund-speakeasy",
    name: "Salon 1932",
    city: "Shanghai",
    neighborhood: "The Bund",
    category: "Cocktail Bar",
    status: "approved",
    isHeart: false,
    isNew: false,
    budget: "€€€",
    lat: 31.2402,
    lng: 121.4903,
    images: [
      "https://images.unsplash.com/photo-1572116469696-31de0f17cc34?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1525268323446-0505b6fe7778?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Vetro fumé, jazz dal vivo a volume discreto e vista sulle luci del fiume Huangpu senza l'effetto turistico dei rooftop giganti.",
    highlight: "Cocktail al tè bianco di Fujian e gin botanico.",
    address: "24 Zhongshan East 1st Rd, The Bund · Shanghai",
    bookingOrHours: "19:00–02:00."
  },

  // 62. SHANGHAI - Caffè & Pasticcerie (Wishlist)
  {
    id: "shanghai-jingan-tea",
    name: "Atelier Osmanthus",
    city: "Shanghai",
    neighborhood: "Jing'an",
    category: "Caffè & Pasticcerie",
    status: "wishlist",
    isHeart: false,
    isNew: false,
    budget: "€€",
    lat: 31.2248,
    lng: 121.4462,
    images: [
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1000&q=80"
    ],
    story:
      "Pasticceria franco-cinese in un vicolo tranquillo di Jing'an dove abbinano viennoiserie impeccabile a infusi di fiori d'osmanto e matcha tostato.",
    highlight: "Millefoglie all'osmanto e latte caldo al sesamo nero.",
    address: "76 Julu Road, Jing'an · Shanghai",
    bookingOrHours: "08:30–19:30."
  }
];
