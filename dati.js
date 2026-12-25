/* Tutti i contenuti del sito stanno qui: per cambiare una data, un testo o un prezzo basta questo file.
   Quota: n = metri a cui si dorme, m = punto più alto della giornata.
   k: 'v' = giornata quasi tutta di trasferimento, 'r' = riserva per il maltempo.
   eroe = foto di apertura del giro, clima = righe della tabella meteo, zaino = liste da mostrare. */
const LUOGHI = {
  ba:        { nome: 'Buenos Aires', lat: -34.60, lon: -58.40 },
  scl:       { nome: 'Santiago', lat: -33.45, lon: -70.67 },
  ushuaia:   { nome: 'Ushuaia', lat: -54.80, lon: -68.30 },
  calafate:  { nome: 'El Calafate', lat: -50.34, lon: -72.26 },
  chalten:   { nome: 'El Chaltén', lat: -49.33, lon: -72.89 },
  natales:   { nome: 'Puerto Natales', lat: -51.73, lon: -72.49 },
  paine:     { nome: 'Torres del Paine', lat: -50.98, lon: -72.95 },
  chacabuco: { nome: 'Parque Patagonia', lat: -47.12, lon: -72.49 },
  tranquilo: { nome: 'P. Río Tranquilo', lat: -46.62, lon: -72.67 },
  castillo:  { nome: 'Cerro Castillo', lat: -46.12, lon: -72.16 },
  balmaceda: { nome: 'Balmaceda', lat: -45.92, lon: -71.69 },
  coyhaique: { nome: 'Coyhaique', lat: -45.57, lon: -72.07 },
  queulat:   { nome: 'Queulat', lat: -44.41, lon: -72.56 },
  bariloche: { nome: 'Bariloche', lat: -41.13, lon: -71.31 },
  sanpedro:  { nome: 'San Pedro de Atacama', lat: -22.91, lon: -68.20 },
  uyuni:     { nome: 'Salar de Uyuni', lat: -20.20, lon: -67.50 },
  salta:     { nome: 'Salta', lat: -24.79, lon: -65.41 },
  humahuaca: { nome: 'Humahuaca', lat: -23.20, lon: -65.35 },
  cafayate:  { nome: 'Cafayate', lat: -26.07, lon: -65.98 },
  iguazu:    { nome: 'Iguazú', lat: -25.69, lon: -54.44 },
  rapanui:   { nome: 'Rapa Nui (→ 3.700 km)', lat: -27.11, lon: -80.80, realLon: -109.35 }
};

const IMPEGNI = [
  { da: '2027-04-15', a: '2027-04-15', nome: '15, 17–18 apr', etichettaDa: '2027-04-15', etichettaA: '2027-04-18' },
  { da: '2027-04-17', a: '2027-04-18', nome: '' },
  { da: '2027-04-24', a: '2027-04-26', nome: 'Congresso Milano' }
];

const FESTIVI = [
  { data: '2027-03-29', nome: 'Pasquetta' }
];

/* Medie 2015-2025, decade per decade: [massima, minima, % di giorni con almeno 1 mm di pioggia o neve] */
const CLIMA = {
  colonne: ['21-31 mar', '1-10 apr', '11-20 apr', '21-30 apr'],
  righe: [
    { nome: 'Ushuaia', quota: '20 m', v: [[11,4,54],[8,2,56],[8,2,51],[6,1,52]], luce: ['11,7','11,0','10,2','9,6'] },
    { nome: 'El Chaltén', quota: '400 m', v: [[13,5,45],[10,3,54],[11,3,53],[8,2,55]], luce: ['11,8','11,2','10,6','10,0'] },
    { nome: 'Coyhaique', quota: '310 m', v: [[16,6,40],[13,5,46],[13,4,45],[11,4,52]], luce: ['11,8','11,3','10,8','10,3'] },
    { nome: 'Bariloche', quota: '770 m', v: [[18,8,17],[16,7,30],[14,7,34],[12,5,36]], luce: ['11,9','11,3','10,9','10,5'] },
    { nome: 'San Pedro de Atacama', quota: '2.440 m', v: [[26,10,7],[25,10,1],[24,8,3],[23,7,1]], luce: ['12,0','11,7','11,6','11,4'] },
    { nome: 'Salar de Uyuni', quota: '3.670 m', v: [[17,2,17],[17,2,5],[16,0,4],[16,0,2]], luce: ['12,0','11,8','11,6','11,4'] },
    { nome: 'Cafayate', quota: '1.680 m', v: [[24,14,41],[23,13,45],[22,12,31],[23,12,34]], luce: ['12,0','11,7','11,5','11,2'] },
    { nome: 'Iguazú', quota: '180 m', v: [[29,20,37],[29,20,30],[28,19,33],[27,18,27]], luce: ['12,0','11,7','11,5','11,2'] },
    { nome: 'Rapa Nui', quota: '50 m', v: [[23,21,45],[22,21,38],[22,20,53],[21,19,55]], luce: ['12,0','11,7','11,4','11,2'] }
  ]
};

const VIAGGI = [
/* ------------------------------------------------------------------ 1 */
{
  id: 'patagonia', nome: 'Patagonia d’autunno', breve: 'Patagonia',
  eroe: 'autunno', clima: ['El Chaltén'], zaino: ['Patagonia'],
  colore: '#B3201C', testo: '#fff', scuro: '#B3201C',
  da: '2027-03-27', a: '2027-04-11', ferie: 9,
  luoghi: 'El Calafate, El Chaltén, Torres del Paine',
  perche: 'I boschi di lenga iniziano a tingersi di rosso, con giornate più lunghe e meno fredde di metà aprile. Sedici giorni con sole nove di ferie grazie a Pasquetta, e si rientra domenica 11 aprile con tre giorni di respiro prima del 15.',
  contro: 'Vento e pioggia vanno messi in conto, e la prima settimana cade tra Pasqua e il ponte argentino del 2 aprile.',
  camera: { lat: -45.2, lon: -69.4, d: 27 },
  rotta: [['ba','calafate','volo'],['calafate','chalten','terra'],['chalten','calafate','terra'],['calafate','natales','terra'],['natales','paine','terra'],['natales','scl','volo']],
  tappe: [
    { luogo: 'ba', titolo: 'Buenos Aires', foto: 'telmo', giorni: [
      { k: 'v', t: 'Volo da Malpensa', x: 'Partenza sabato da Milano Malpensa con uno scalo: Iberia (IB676 alle 19:10 + IB103 via Madrid, arrivo 08:35), Air France via Parigi, Lufthansa via Francoforte o LATAM diretto su San Paolo (LA8073 alle 12:10) con coincidenza notturna.', n: 0, m: 0 },
      { t: 'San Telmo di domenica', x: 'È domenica di Pasqua e c’è la fiera di strada a San Telmo. Passeggiata tranquilla e a letto presto.', n: 25, m: 25 } ] },
    { luogo: 'calafate', titolo: 'Perito Moreno', foto: 'moreno', giorni: [
      { t: 'Volo a El Calafate', x: 'Dall’aeroporto cittadino (Aeroparque), tre ore e un quarto con Aerolíneas o JetSMART. Nel pomeriggio a piedi alla laguna Nimez, tra i fenicotteri.', n: 200, m: 200 },
      { t: 'Il ghiacciaio', x: 'Mattina sulle passerelle davanti al fronte. Poi un’ora di barca, oppure il minitrekking con i ramponi.', n: 200, m: 350 } ] },
    { luogo: 'chalten', titolo: 'El Chaltén', foto: 'fitzroy', giorni: [
      { t: 'Bus e primo belvedere', x: 'Meno di tre ore di strada. Al tramonto si sale ai Cóndores, sopra il paese.', cam: '2,6 km, 100 m di salita', n: 400, m: 500 },
      { t: 'Laguna de los Tres', x: 'Il sentiero del Fitz Roy. Gli ultimi due chilometri sono ripidi e a inizio aprile possono avere ghiaccio o neve: meglio i ramponcini.', cam: '25 km, 850 m di salita, 8-9 ore', n: 400, m: 1170 },
      { t: 'Laguna Torre', x: 'Valle quasi piatta nel bosco di lenga, fino agli iceberg sotto il Cerro Torre. È il 2 aprile, festa nazionale: sentiero un po’ più frequentato.', cam: '18 km, 7-8 ore', n: 400, m: 640 },
      { t: 'Loma del Pliegue Tumbado', x: 'Il balcone su Fitz Roy e Torre insieme. Solo con il cielo aperto.', cam: '17 km, 900 m di salita, 7-8 ore', n: 400, m: 1280 },
      { k: 'r', t: 'Giorno di riserva', x: 'Serve a rifare la giornata persa per il vento. Se è andato tutto bene, Chorrillo del Salto e birra.', n: 400, m: 500 } ] },
    { luogo: 'paine', titolo: 'Torres del Paine', foto: 'torres', foto2: 'cuernos', giorni: [
      { k: 'v', t: 'In Cile', x: 'Bus delle 8 per El Calafate, poi quello del pomeriggio per Puerto Natales. Giornata intera di strada e frontiera: niente frutta, formaggi o salumi nello zaino.', n: 10, m: 400 },
      { t: 'Auto e lago Grey', x: 'Ritiro dell’auto. Iceberg sulla spiaggia del Grey, Salto Grande e Cuernos al pomeriggio.', cam: '6 km, quasi in piano', n: 10, m: 250 },
      { t: 'Base Torres', x: 'La salita alla laguna sotto le tre torri. L’ultimo tratto è una pietraia: si parte con la frontale.', cam: '20-22 km, 900 m di salita, 8-9 ore', n: 10, m: 880 },
      { t: 'Valle del Francés', x: 'Catamarano sul lago Pehoé e a piedi fino al mirador Francés, sotto il ghiacciaio. Da incastrare fra le due corse.', cam: 'circa 19 km, 7 ore', n: 10, m: 450 },
      { k: 'r', t: 'Giorno di riserva', x: 'Per la giornata di vento peggiore. In alternativa il mirador Cóndor o la grotta del Milodonte.', n: 10, m: 250 } ] },
    { luogo: 'scl', titolo: 'Rientro', giorni: [
      { k: 'v', t: 'Puerto Natales o Punta Arenas, Santiago, Malpensa', x: 'Da Puerto Natales se c’è il volo, che è stagionale; altrimenti 3 ore di bus fino a Punta Arenas, dove si vola tutto l’anno. Da Santiago si rientra di sera via Madrid (LA706/IB6585 alle 19:00 o IB114 alle 23:15) oppure via Parigi; da evitare il rientro via San Paolo (LA8072 parte da GRU alle 17:50, troppo presto).', n: 0, m: 0 },
      { k: 'v', t: 'A casa', x: 'Arrivo domenica pomeriggio o sera a Malpensa, tre giorni pieni prima degli impegni del 15 aprile.', n: 0, m: 0 } ] }
  ],
  quota: 'Qui la quota non è un problema: si dorme sempre sotto i 500 metri e il punto più alto è il Pliegue Tumbado, 1.280.',
  costi: { volo: 1150, interni: 330, dormire: 700, mangiare: 480, ingressi: 280, auto: 160 },
  extra: [ { n: 'Minitrekking sul Perito Moreno', c: 290 }, { n: 'Tre notti nei rifugi del Paine al posto di Puerto Natales', c: 420 } ],
  prenota: [
    ['Adesso', 'Volo multitratta Malpensa–Buenos Aires / Santiago–Malpensa', 'Un solo biglietto (27 mar – 11 apr) con uno scalo: Iberia/LATAM via Madrid è l’incastro più pulito (andata IB676+IB103 serale, ritorno LA706 alle 19:00 o IB114 alle 23:15). Nota: ITA via Roma parte da Linate, non da Malpensa.'],
    ['Entro fine gennaio', 'El Chaltén, cinque notti (31 mar – 4 apr)', 'Cade a cavallo del ponte argentino del 2 aprile: gli alloggi con la cucina finiscono per primi.'],
    ['Entro fine gennaio', 'Auto a Puerto Natales, quattro giorni', 'Poche auto disponibili a inizio aprile.'],
    ['Febbraio', 'Voli Buenos Aires–El Calafate e rientro su Santiago', 'I voli da Puerto Natales sono stagionali e per aprile 2027 vanno confermati. Se non ci sono, si parte da Punta Arenas: conta arrivare a Santiago entro metà pomeriggio.'],
    ['Febbraio', 'Ingresso Torres del Paine', 'Solo online su pasesparques.cl. Il biglietto da 2 o più giorni vale fino a 10 giorni di fila.', 'https://www.pasesparques.cl'],
    ['Marzo', 'Ingresso ai sentieri di El Chaltén', 'Solo online anche questo. Il secondo giorno di solito è a metà prezzo.', 'https://www.argentina.gob.ar/parquesnacionales/losglaciares/tarifas'],
    ['Marzo', 'Polizza sanitaria', 'In Argentina è un requisito d’ingresso per gli stranieri (decreto 366/2025).']
  ],
  sapere: [
    ['Largo margine prima dell’inverno', 'Nel 2026 il parco delle Torres ha anticipato la stagione invernale al 27 aprile, rendendo obbligatoria la guida sui sentieri difficili. Qui saremmo lì il 5-9 aprile, con quasi tre settimane di margine.', 'El Mostrador', 'https://www.elmostrador.cl/datos-utiles/2026/06/10/torres-del-paine-nuevo-sistema-tarifario-1-mayo-2026-precios-como-funciona/'],
    ['Più luce di metà aprile', 'A El Chaltén il 1° aprile l’alba è alle 8:10 e il tramonto alle 19:40: quasi mezz’ora di luce in più rispetto a metà mese, anche se per i trekking lunghi la frontale resta utile.'],
    ['Non c’è un bus diretto', 'Si cambia a El Calafate: il bus delle 8 da El Chaltén arriva verso le 11 e serve una corsa pomeridiana per Puerto Natales, da confermare per aprile. Se non c’è, si dorme a El Calafate e si usa il giorno di riserva del 9.', 'Orari dei bus', 'https://www.elchalten.com/v4/en/busses-to-el-chalten.php']
  ]
},
/* ------------------------------------------------------------------ 2 */
{
  id: 'laghi', nome: 'Patagonia e laghi', breve: 'Patagonia e laghi',
  eroe: 'bariloche', clima: ['El Chaltén', 'Bariloche'], zaino: ['Patagonia'],
  colore: '#114B7D', testo: '#fff', scuro: '#114B7D',
  da: '2027-03-23', a: '2027-04-11', ferie: 13,
  luoghi: 'El Calafate, El Chaltén, Paine, Bariloche',
  perche: 'La Patagonia del giro rosso più quattro giorni a Bariloche, chiudendo tutto domenica 11 aprile prima degli impegni. Con Pasquetta scende a tredici giorni di ferie.',
  contro: 'Tredici giorni di ferie, una giornata intera di voli per arrivare a Bariloche e lì a inizio aprile i colori autunnali sono ancora agli inizi.',
  camera: { lat: -43.6, lon: -68.6, d: 29 },
  rotta: [['ba','calafate','volo'],['calafate','chalten','terra'],['chalten','calafate','terra'],['calafate','natales','terra'],['natales','paine','terra'],['calafate','ba','volo'],['ba','bariloche','volo']],
  tappe: [
    { luogo: 'ba', titolo: 'Buenos Aires', foto: 'telmo', giorni: [
      { k: 'v', t: 'Volo da Malpensa', x: 'Partenza martedì da Milano Malpensa con uno scalo: Iberia (IB676 alle 19:10 + IB103 via Madrid, arrivo 08:40), Air France via Parigi, Lufthansa via Francoforte o LATAM diretto su San Paolo (LA8073 alle 12:10).', n: 0, m: 0 },
      { t: 'Buenos Aires', x: 'Palermo, San Telmo e una parrilla. Vigilia del lungo weekend argentino di Semana Santa.', n: 25, m: 25 } ] },
    { luogo: 'calafate', titolo: 'Perito Moreno', foto: 'moreno', giorni: [
      { t: 'Volo a El Calafate', x: 'Tre ore abbondanti da Aeroparque. Laguna Nimez al tramonto.', n: 200, m: 200 },
      { t: 'Il ghiacciaio', x: 'Passerelle e barca sotto il fronte, oppure il minitrekking con i ramponi.', n: 200, m: 350 } ] },
    { luogo: 'chalten', titolo: 'El Chaltén', foto: 'torre', giorni: [
      { t: 'Bus e primo belvedere', x: 'Arrivo a metà giornata, salita ai Cóndores.', cam: '2,6 km, 100 m di salita', n: 400, m: 500 },
      { t: 'Laguna de los Tres', x: 'Il Fitz Roy da sotto. Va fatto il primo giorno di cielo pulito, spostando il resto.', cam: '25 km, 850 m di salita, 8-9 ore', n: 400, m: 1170 },
      { t: 'Laguna Torre', x: 'Bosco di lenga e iceberg sotto il Cerro Torre.', cam: '18 km, 7-8 ore', n: 400, m: 640 },
      { t: 'Loma del Pliegue Tumbado', x: 'Se il cielo è aperto. Altrimenti riposo.', cam: '17 km, 900 m di salita, 7-8 ore', n: 400, m: 1280 },
      { k: 'r', t: 'Giorno di riserva', x: 'Per il sentiero saltato con il vento.', n: 400, m: 500 } ] },
    { luogo: 'paine', titolo: 'Torres del Paine', foto: 'cuernos', foto2: 'torres', giorni: [
      { k: 'v', t: 'In Cile', x: 'Due bus e la frontiera, tutta la giornata.', n: 10, m: 400 },
      { t: 'Auto e lago Grey', x: 'Grey, Salto Grande e i Cuernos.', cam: '6 km, quasi in piano', n: 10, m: 250 },
      { t: 'Base Torres', x: 'La laguna sotto le tre torri, partendo con la frontale.', cam: '20-22 km, 900 m di salita, 8-9 ore', n: 10, m: 880 },
      { t: 'Valle del Francés', x: 'Catamarano e mirador Francés. È anche la riserva se la Base Torres salta.', cam: 'circa 19 km, 7 ore', n: 10, m: 450 },
      { k: 'v', t: 'Ritorno a El Calafate', x: 'Cinque o sei ore di bus con la frontiera.', n: 200, m: 400 } ] },
    { luogo: 'bariloche', titolo: 'Bariloche', foto: 'frey', giorni: [
      { k: 'v', t: 'Volo via Buenos Aires', x: 'Il diretto da El Calafate è stagionale e negli anni passati finiva a Pasqua, che nel 2027 è il 28 marzo.', n: 770, m: 770 },
      { t: 'Refugio Frey', x: 'Guglie di granito attorno a una laguna, attraverso il bosco di lenga.', cam: '20 km, 700 m di salita, 6-7 ore', n: 770, m: 1700 },
      { t: 'Strada dei Sette Laghi', x: 'In auto fino a San Martín de los Andes e ritorno.', n: 770, m: 1000 },
      { t: 'Circuito Chico', x: 'Mattina al Cerro Campanario, pomeriggio a piedi nel bosco del Llao Llao.', cam: '8 km, facile', n: 770, m: 1050 } ] },
    { luogo: 'ba', titolo: 'Rientro', giorni: [
      { k: 'v', t: 'Bariloche, Buenos Aires, Malpensa', x: 'Volo del mattino su Aeroparque/Ezeiza e trasferimento di 1h–1h30 se si cambia aeroporto. Da Ezeiza servono voli serali come Iberia IB106 (18:05) o IB108 (21:40) via Madrid oppure Air France AF411 (22:40) via Parigi: Air Europa UX42 (11:45) e IB102 (13:00) sono troppo presto.', n: 0, m: 0 },
      { k: 'v', t: 'A casa', x: 'Arrivo domenica pomeriggio a Malpensa, tre giorni pieni prima del 15 aprile.', n: 0, m: 0 } ] }
  ],
  quota: 'Nessun problema di quota: si dorme al massimo a 770 metri e il Refugio Frey è a 1.700.',
  costi: { volo: 1100, interni: 510, dormire: 900, mangiare: 610, ingressi: 290, auto: 240 },
  extra: [ { n: 'Minitrekking sul Perito Moreno', c: 290 }, { n: 'Una notte al Refugio Frey', c: 45 } ],
  prenota: [
    ['Adesso', 'Volo Malpensa–Buenos Aires andata e ritorno', 'Un A/R semplice (23 mar – 11 apr) con uno scalo: Iberia via Madrid (ritorno IB106 18:05 o IB108 21:40) o Air France via Parigi (AF411 22:40) permettono il rientro in giornata da Bariloche. Evitare Air Europa (UX42 parte alle 11:45) e LATAM via San Paolo (LA8072 alle 17:50 da GRU).'],
    ['Entro fine gennaio', 'Notti di Semana Santa (25-28 mar) a El Calafate ed El Chaltén', 'Settimana di Pasqua in Argentina: alloggi e voli interni si riempiono subito.'],
    ['Entro fine gennaio', 'El Chaltén, cinque notti (27-31 mar)', 'Gli alloggi con la cucina finiscono prima.'],
    ['Febbraio', 'Voli interni', 'Buenos Aires–El Calafate, El Calafate–Buenos Aires–Bariloche, Bariloche–Buenos Aires (preferibile volo mattutino diretto su EZE o presto su AEP).'],
    ['Febbraio', 'Auto a Puerto Natales e a Bariloche', 'Quattro giorni la prima, tre la seconda.'],
    ['Febbraio', 'Ingresso Torres del Paine', 'Solo online su pasesparques.cl.', 'https://www.pasesparques.cl'],
    ['Marzo', 'Ingresso ai sentieri di El Chaltén e polizza', 'La polizza sanitaria in Argentina è un requisito d’ingresso.', 'https://www.argentina.gob.ar/parquesnacionales/losglaciares/tarifas']
  ],
  sapere: [
    ['Il volo per Bariloche', 'L’ultima conferma trovata del diretto El Calafate-Bariloche è di una stagione passata. Il programma sopra conta un’intera giornata, così regge anche con lo scalo.', 'Diario Río Negro', 'https://www.rionegro.com.ar/?p=3160736'],
    ['Autunno agli inizi a Bariloche', 'Le lenga cambiano prima a sud e in alto. A Bariloche il rosso pieno arriva di solito nella seconda metà di aprile: il 6-9 aprile è inizio autunno, con giornate però più miti e asciutte.'],
    ['Pochi margini', 'Un solo giorno di riserva vero in venti, il 31 marzo. Se il tempo è brutto a sud, conviene tagliare i Sette Laghi e non El Chaltén.']
  ]
},
/* ------------------------------------------------------------------ 3 */
{
  id: 'deserto', nome: 'Deserto, salar e laghi', breve: 'Deserto e laghi',
  eroe: 'salar', clima: ['San Pedro de Atacama', 'Salar de Uyuni', 'Bariloche'], zaino: ['Alta quota', 'Patagonia'],
  colore: '#F0A093', testo: '#2C1018', scuro: '#A23C3A',
  da: '2027-03-24', a: '2027-04-11', ferie: 12,
  luoghi: 'Atacama, Uyuni, Bariloche',
  perche: 'Il più vario: deserto a 2.400 metri, quattro giorni in fuoristrada sull’altopiano boliviano, poi i laghi di Bariloche. A fine marzo sul salar è più facile trovare ancora l’acqua che fa da specchio, con sole dodici ferie grazie a Pasquetta.',
  contro: 'Due giornate intere di voli a metà viaggio, una salita in quota veloce e Semana Santa ad Atacama.',
  camera: { lat: -31.2, lon: -68.4, d: 34 },
  rotta: [['scl','sanpedro','volo'],['sanpedro','uyuni','terra'],['uyuni','sanpedro','terra'],['sanpedro','scl','volo'],['scl','ba','volo'],['ba','bariloche','volo']],
  tappe: [
    { luogo: 'sanpedro', titolo: 'Atacama', foto: 'luna', foto2: 'tatio', giorni: [
      { k: 'v', t: 'Volo da Malpensa per Santiago', x: 'Partenza mercoledì da Milano Malpensa via Madrid con Iberia (IB676 alle 19:10 + LA705 alle 23:25 o IB117 alle 23:59, arrivo a Santiago tra le 08:45 e le 09:20) oppure via Parigi con Air France.', n: 0, m: 0 },
      { k: 'v', t: 'San Pedro de Atacama', x: 'Coincidenza pomeridiana per Calama (2h10, LATAM/SKY/JetSMART) e un’ora e mezza di strada fino a San Pedro. Sera senza alcol e a letto presto.', n: 2440, m: 2440 },
      { t: 'Valle de la Luna', x: 'In bici, con partenza nel pomeriggio e tramonto sulle dune.', cam: '30 km in bici, facile', n: 2440, m: 2550 },
      { t: 'Lagune altiplaniche', x: 'Miscanti, Miñiques e Piedras Rojas. Prima giornata sopra i 4.000 metri, dormendo in basso.', n: 2440, m: 4200 },
      { t: 'Geyser del Tatio', x: 'Sveglia alle quattro: i vapori si vedono bene solo all’alba, sotto zero.', n: 2440, m: 4320 },
      { t: 'Riposo', x: 'Pomeriggio al salar, sera con il telescopio: è l’ultimo quarto di luna, che sorge dopo mezzanotte — prima serata buia per le stelle.', n: 2440, m: 2440 } ] },
    { luogo: 'uyuni', titolo: 'Salar de Uyuni', foto: 'colorada', foto2: 'cactus', giorni: [
      { t: 'Verso la Laguna Colorada', x: 'Laguna Verde sotto il Licancabur, deserto di Dalí, geyser Sol de Mañana.', n: 4100, m: 4850 },
      { t: 'Le valli di roccia', x: 'Árbol de Piedra e lagune con i fenicotteri. Notte in un albergo di sale.', n: 3680, m: 4550 },
      { t: 'Alba sul salar', x: 'Isla Incahuasi e i suoi cactus (se il livello dell’acqua lo permette), poi il cimitero dei treni a Uyuni.', n: 3700, m: 3750 },
      { t: 'Ritorno a San Pedro', x: 'Partenza prima dell’alba, frontiera a Hito Cajón, a San Pedro per pranzo.', n: 2440, m: 4500 } ] },
    { luogo: 'bariloche', titolo: 'Bariloche', foto: 'bariloche', giorni: [
      { k: 'v', t: 'Calama e Santiago', x: 'Un giorno per scendere, con una sera a Santiago.', n: 550, m: 2440 },
      { k: 'v', t: 'Santiago, Buenos Aires, Bariloche', x: 'Il diretto da Santiago è solo estivo, quindi due voli (SCL–AEP/EZE + BRC).', n: 770, m: 770 },
      { t: 'Circuito Chico', x: 'Cerro Campanario e bosco del Llao Llao.', cam: '8 km, facile', n: 770, m: 1050 },
      { t: 'Refugio Frey', x: 'La camminata migliore della zona, nel bosco di lenga.', cam: '20 km, 700 m di salita, 6-7 ore', n: 770, m: 1700 },
      { t: 'Strada dei Sette Laghi', x: 'Con calma, dormendo a San Martín de los Andes.', n: 640, m: 1000 },
      { t: 'Villa La Angostura', x: 'Il bosco di arrayán, a piedi o in barca, poi di nuovo Bariloche.', cam: '12 km, facile', n: 770, m: 900 },
      { k: 'r', t: 'Giorno di riserva', x: 'Se il tempo tiene, Laguna Negra.', cam: '20 km, 850 m di salita, 7-8 ore', n: 770, m: 1650 } ] },
    { luogo: 'ba', titolo: 'Rientro', giorni: [
      { k: 'v', t: 'Bariloche, Buenos Aires, Malpensa', x: 'Volo del mattino per Buenos Aires e intercontinentale serale da Ezeiza: Iberia IB106 (18:05) o IB108 (21:40) via Madrid, oppure Air France AF411 (22:40) via Parigi.', n: 0, m: 0 },
      { k: 'v', t: 'A casa', x: 'Arrivo domenica pomeriggio a Malpensa, prima degli impegni del 15 aprile.', n: 0, m: 0 } ] }
  ],
  quota: 'La salita al confine boliviano è il punto critico: dai 2.440 metri di San Pedro ai 4.100 della prima notte, più di tre volte il passo consigliato. Le due giornate sopra i 4.000 dormendo in basso aiutano, ma non bastano a tutti.',
  costi: { volo: 1150, interni: 480, dormire: 590, mangiare: 480, ingressi: 510, auto: 150 },
  extra: [ { n: 'Salita guidata al Cerro Toco, 5.600 m', c: 140 }, { n: 'Fuoristrada privato in Bolivia', c: 450 } ],
  prenota: [
    ['Adesso', 'Volo multitratta da Malpensa (24 mar – 11 apr)', 'Andata su Santiago, ritorno da Buenos Aires (1 scalo): Iberia via Madrid (andata IB676+IB117/LA705, ritorno IB106 18:05 o IB108 21:40) o Air France via Parigi.'],
    ['Entro fine gennaio', 'San Pedro de Atacama (25-30 mar)', 'Cade in piena Semana Santa in Cile: gli alloggi buoni si riempiono presto.'],
    ['Febbraio', 'Fuoristrada San Pedro-Uyuni-San Pedro, 4 giorni', 'Chiedere dove si dorme la prima notte e a che quota. Meglio Villamar che la Laguna Colorada.'],
    ['Febbraio', 'Quattro voli interni', 'Santiago–Calama e ritorno, Santiago–Buenos Aires, Buenos Aires–Bariloche e ritorno mattutino.'],
    ['Febbraio', 'Auto a Bariloche, cinque giorni', ''],
    ['Marzo', 'Polizza che copra l’alta quota', 'Molte si fermano a 3.000 metri. In Argentina è anche un requisito d’ingresso.'],
    ['Una settimana prima', 'Situazione in Bolivia', 'Blocchi stradali e carburante. Se è brutta si resta ad Atacama quattro giorni in più.', 'https://www.viaggiaresicuri.it']
  ],
  sapere: [
    ['Bolivia instabile', 'A gennaio 2026 un gruppo di turisti bloccato a Uyuni è stato portato via in aereo; a maggio i blocchi stradali nel Paese erano 59. Il giro torna a San Pedro apposta: se le strade chiudono non si resta bloccati dall’altra parte.', 'ANSA', 'https://www.ansa.it/sito/notizie/mondo/americalatina/2026/05/25/bolivia-59-blocchi-stradali-dopo-il-fallimento-dello-sgombero_e700c091-ecb1-48ea-bdee-11a41596f2f4.html'],
    ['Cambia l’ora', 'Nella notte tra il 3 e il 4 aprile il Cile torna all’ora solare: a Santiago si dorme un’ora in più, e da quel momento c’è un’ora di differenza con l’Argentina.', 'Pauta', 'https://www.pauta.cl/actualidad/2026/12/12/horario-de-invierno-2027-revisa-cuando-sera-el-proximo-cambio-de-hora-y-que-regiones-quedaran-exentas.html'],
    ['Lo specchio del salar', 'Serve un velo d’acqua, che di solito resta fino a fine marzo o inizio aprile. Con troppa acqua l’Isla Incahuasi non si raggiunge.'],
    ['Il volo per Bariloche', 'Il diretto da Santiago risulta solo per l’estate australe: il 4 aprile si passa da Buenos Aires.', 'Promociones Aéreas', 'https://promociones-aereas.com.ar/noticias/sky-airline-retomo-los-vuelos-entre-santiago-y-bariloche-horarios-frecuencias-y-hasta-cuando-operara-la-ruta']
  ]
},
/* ------------------------------------------------------------------ 4 */
{
  id: 'carretera', nome: 'Carretera Austral', breve: 'Carretera Austral',
  eroe: 'castillo', clima: ['Coyhaique'], zaino: ['Patagonia', 'Strada sterrata'],
  colore: '#0E6655', testo: '#fff', scuro: '#0E6655',
  da: '2027-03-27', a: '2027-04-11', ferie: 9,
  luoghi: 'Queulat, Cerro Castillo, Capillas de Mármol, Parque Patagonia',
  perche: 'La Patagonia cilena più selvaggia in road trip: bosco pluviale, guglie di granito, cattedrali di marmo e i colori autunnali della Valle Chacabuco senza la folla estiva. Nove ferie grazie a Pasquetta.',
  contro: 'Centinaia di chilometri su sterrato (ripio) e lunghi tratti senza distributori né segnale: ritmo da viaggio on the road.',
  camera: { lat: -45.7, lon: -72.2, d: 13 },
  rotta: [['scl','balmaceda','volo'],['balmaceda','coyhaique','terra'],['coyhaique','queulat','terra'],['queulat','coyhaique','terra'],['coyhaique','castillo','terra'],['castillo','tranquilo','terra'],['tranquilo','chacabuco','terra'],['chacabuco','castillo','terra'],['castillo','balmaceda','terra'],['balmaceda','scl','volo']],
  tappe: [
    { luogo: 'queulat', titolo: 'Queulat e Puyuhuapi', foto: 'queulat', giorni: [
      { k: 'v', t: 'Volo da Malpensa', x: 'Partenza sabato da Milano Malpensa via Madrid con Iberia (IB676 alle 19:10 + LA705 alle 23:35 o IB117 alle 23:59, arrivo a Santiago tra le 08:55 e le 09:20) oppure via Parigi con Air France.', n: 0, m: 0 },
      { k: 'v', t: 'Santiago, Balmaceda e Coyhaique', x: 'Volo interno diretto LATAM o SKY (2h25), ritiro del 4x4 e spesa per il road trip.', n: 310, m: 520 },
      { t: 'Verso Puyuhuapi', x: 'Tre ore e mezza sulla Carretera Austral nord, entrando nel bosco temperato pluviale fino al fiordo.', n: 10, m: 600 },
      { t: 'Ventisquero Colgante', x: 'Sentiero nella foresta umida fino al belvedere del ghiacciaio sospeso nel Parque Nacional Queulat. Di lunedì il parco è chiuso, qui si entra di martedì: meglio al mattino, l’ultimo ingresso al sentiero è nel primo pomeriggio.', cam: '6,6 km, 250 m di salita, 3 ore', n: 10, m: 350 } ] },
    { luogo: 'castillo', titolo: 'Cerro Castillo', foto: 'castillo', giorni: [
      { t: 'Discesa a Villa Cerro Castillo', x: 'Quattro ore di strada passando da Coyhaique e dalla Cuesta del Diablo, tra lenga che virano al rosso.', n: 360, m: 1100 },
      { t: 'Laguna Cerro Castillo', x: 'La salita classica fino alla laguna turchese sotto le guglie di granito e il ghiacciaio pensile.', cam: '14 km, 1.050 m di salita, 7 ore', n: 360, m: 1410 },
      { k: 'r', t: 'Giorno di riserva', x: 'Margine meteo per Cerro Castillo; se è già andata bene, cascate del Río Ibáñez e grotte con pitture rupestri.', n: 360, m: 600 } ] },
    { luogo: 'tranquilo', titolo: 'Marmo e ghiaccio', foto: 'marmol', giorni: [
      { t: 'Capillas de Mármol', x: 'Sterrato lungo il lago General Carrera fino a Puerto Río Tranquilo; barca o kayak tra le grotte di marmo.', n: 220, m: 420 },
      { t: 'Valle Exploradores', x: 'Strada nella valle glaciale e camminata al belvedere o sul ghiacciaio Exploradores.', cam: '8 km, 200 m di salita', n: 220, m: 550 },
      { t: 'Confluenza Baker–Neff e Cochrane', x: 'Sosta spettacolare dove il Río Neff incontra le acque turchesi del Río Baker, poi arrivo a Cochrane.', n: 180, m: 400 } ] },
    { luogo: 'chacabuco', titolo: 'Parque Patagonia', foto: 'chacabuco', giorni: [
      { t: 'Valle Chacabuco', x: 'Ingresso nel Parque Nacional Patagonia: guanachi liberi nella steppa e boschi autunnali rosso fuoco.', n: 420, m: 750 },
      { t: 'Sentiero Lagunas Altas', x: 'Anello panoramico sopra la valle Chacabuco tra lagune d’alta quota e vette andine.', cam: '23 km, 900 m di salita, 7-8 ore', n: 420, m: 1320 },
      { k: 'r', t: 'Mirador Avilés o riserva', x: 'Camminata al ponte sospeso del Río Avilés oppure giorno di recupero meteo.', cam: '12 km, 300 m di salita', n: 420, m: 780 },
      { k: 'v', t: 'Risalita a Villa Cerro Castillo', x: 'Circa sei ore di strada, con soste lungo il Baker e il lago General Carrera. Si dorme qui e non a Coyhaique: un’ora e mezza di guida in meno, e domattina l’aeroporto è a circa un’ora.', n: 360, m: 600 } ] },
    { luogo: 'scl', titolo: 'Rientro', giorni: [
      { k: 'v', t: 'Balmaceda, Santiago, Malpensa', x: 'Un’ora di strada, riconsegna dell’auto e volo diretto LATAM LA72 (sabato 10 aprile 10:48 → 12:11 a Santiago, o LA74 15:00 → 16:24). Coincidenza serale via Madrid con LA706/IB6585 (19:00 → 14:00) o IB114 (23:15 → 17:45) e volo su Malpensa.', n: 0, m: 1100 },
      { k: 'v', t: 'A casa', x: 'Arrivo domenica pomeriggio o sera a Malpensa, tre giorni pieni prima degli impegni del 15 aprile.', n: 0, m: 0 } ] }
  ],
  quota: 'Nessun problema di quota: si dorme sempre sotto i 500 metri e il punto più alto è la Laguna Cerro Castillo, 1.410.',
  costi: { volo: 1150, interni: 220, dormire: 680, mangiare: 470, ingressi: 180, auto: 500 },
  extra: [ { n: 'Trekking guidato con ramponi sul ghiacciaio Exploradores', c: 160 }, { n: 'Kayak privato alle Capillas de Mármol', c: 80 } ],
  prenota: [
    ['Adesso', 'Volo Malpensa–Santiago andata e ritorno', 'Un solo biglietto semplice (27 mar – 11 apr) con Iberia/LATAM via Madrid: all’andata IB676+LA705/IB117, al ritorno LA706 (19:00) o IB114 (23:15) per agganciare il volo da Balmaceda in giornata.'],
    ['Entro fine gennaio', '4x4 o SUV a Balmaceda, tredici giorni', 'Serve un mezzo alto con ruota di scorta vera per il ripio; le auto finiscono presto.'],
    ['Febbraio', 'Volo interno Santiago–Balmaceda A/R (LATAM/SKY)', 'Al ritorno di sabato 10 aprile il diretto LATAM LA72 (10:48 → 12:11) lascia quasi sette ore di margine su LA706 (19:00); evitare IB118 delle 10:40 e LATAM via San Paolo.'],
    ['Febbraio', 'Alloggi a Cerro Castillo e Puerto Río Tranquilo', 'Paesi minuscoli: le cabañas con stufa a legna vanno bloccate prima. A Cerro Castillo servono tre notti all’andata (31 mar – 2 apr) e una al ritorno (9 apr).'],
    ['Marzo', 'Ingressi parchi Queulat, Cerro Castillo e Patagonia', 'Prenotazione online su pasesparques.cl (Queulat ha ingressi contingentati).', 'https://www.pasesparques.cl']
  ],
  sapere: [
    ['Finestra perfetta prima delle piogge', 'Fine marzo – inizio aprile è il momento d’oro della Carretera Austral: poca folla, primi colori autunnali e clima ancora asciutto prima delle piogge di metà aprile.'],
    ['Laguna Cerro Castillo: serve la guida?', 'Una guida di viaggio del 2026 riporta che alcuni sentieri del parco si fanno solo con guida certificata. È una fonte sola e non ufficiale: conviene scrivere a CONAF prima di bloccare gli alloggi.', 'Patagonia Scout', 'https://patagoniascout.pages.dev/hikes/cerro-castillo'],
    ['Sterrato e rifornimenti', 'Tra Cerro Castillo e Cochrane i chilometri di ripio rallentano la media a 45–50 km/h. Fare pieno ogni volta che si trova un distributore (Coyhaique, Tranquilo, Cochrane).'],
    ['Mappa offline e contanti', 'Fuori dai centri abitati il segnale mobile sparisce spesso; portare pesos cileni per barche e piccoli alloggi.']
  ]
},
/* ------------------------------------------------------------------ 5 */
{
  id: 'ushuaia', nome: 'Terra del Fuoco e El Chaltén', breve: 'Ushuaia e Chaltén',
  eroe: 'esmeralda', clima: ['Ushuaia', 'El Chaltén'], zaino: ['Patagonia'],
  colore: '#7C2D50', testo: '#fff', scuro: '#7C2D50',
  da: '2027-03-27', a: '2027-04-11', ferie: 9,
  luoghi: 'Ushuaia, Perito Moreno, El Chaltén',
  perche: 'Tutto in Argentina, zero frontiere e zero giornate perse in bus verso il Cile. A fine marzo a Ushuaia i boschi cominciano ad accendersi sopra il mare e a Isla Martillo si trovano ancora gli ultimi pinguini, poi volo diretto per El Calafate ed El Chaltén.',
  contro: 'Si rinuncia alle Torres del Paine, e a Ushuaia il meteo cambia rapidamente tra sole, vento e pioggia.',
  camera: { lat: -51.6, lon: -70.4, d: 18 },
  rotta: [['ba','ushuaia','volo'],['ushuaia','calafate','volo'],['calafate','chalten','terra'],['chalten','calafate','terra'],['calafate','ba','volo']],
  tappe: [
    { luogo: 'ba', titolo: 'Buenos Aires', foto: 'telmo', giorni: [
      { k: 'v', t: 'Volo da Malpensa', x: 'Partenza sabato da Milano Malpensa con uno scalo: Iberia (IB676 alle 19:10 + IB103 via Madrid, arrivo 08:35), Air France via Parigi, Lufthansa via Francoforte o LATAM via San Paolo (LA8073 alle 12:10).', n: 0, m: 0 },
      { t: 'San Telmo di domenica', x: 'Domenica di Pasqua in città: fiera di strada a San Telmo, cena leggera e a letto presto.', n: 25, m: 25 } ] },
    { luogo: 'ushuaia', titolo: 'Terra del Fuoco', foto: 'pinguini', foto2: 'ushuaia', giorni: [
      { t: 'Volo a Ushuaia', x: 'Tre ore e mezza da Aeroparque (Aerolíneas o JetSMART) fino alla città più a sud del mondo. Passeggiata sul lungomare del Canale di Beagle.', n: 20, m: 20 },
      { t: 'Canale di Beagle e Isla Martillo', x: 'Navigazione al faro Les Éclaireurs e fino alla colonia di Isla Martillo: a fine marzo la colonia si sta svuotando, ma qualche pinguino di Magellano e Papua si vede ancora.', n: 20, m: 20 },
      { t: 'Laguna Esmeralda', x: 'Sentiero tra torbiere e boschi di lenga rosso acceso fino alla laguna glaciale color smeraldo.', cam: '9,5 km, 250 m di salita, 4 ore', n: 20, m: 470 },
      { t: 'Parco Tierra del Fuego', x: 'Senda Costera sul mare tra i boschi autunnali fino a Bahía Lapataia, oppure salita panoramica al Cerro Guanaco.', cam: '14 km, 400 m di salita, 5-6 ore', n: 20, m: 970 },
      { k: 'r', t: 'Glaciar Martial o riserva', x: 'Salita sopra Ushuaia con vista su tutto il Canale di Beagle, oppure giorno di recupero meteo.', cam: '7 km, 550 m di salita, 3-4 ore', n: 20, m: 1050 } ] },
    { luogo: 'calafate', titolo: 'Perito Moreno', foto: 'moreno', giorni: [
      { t: 'Volo diretto a El Calafate', x: 'Volo diretto Aerolíneas AR1895 (11:20 → 12:40, 1h20; secondo volo AR1897 alle 16:30): niente frontiere né bus infiniti. Nel pomeriggio laguna Nimez.', n: 200, m: 200 },
      { t: 'Il ghiacciaio', x: 'Mattina sulle passerelle davanti al fronte del Perito Moreno, poi barca o minitrekking con i ramponi.', n: 200, m: 350 } ] },
    { luogo: 'chalten', titolo: 'El Chaltén', foto: 'fitzroy', foto2: 'torre', giorni: [
      { t: 'Bus e primo belvedere', x: 'Meno di tre ore di strada da El Calafate. Al tramonto salita ai Cóndores.', cam: '2,6 km, 100 m di salita', n: 400, m: 500 },
      { t: 'Laguna de los Tres', x: 'Il sentiero del Fitz Roy. Gli ultimi due chilometri sono ripidi: meglio avere i ramponcini.', cam: '25 km, 850 m di salita, 8-9 ore', n: 400, m: 1170 },
      { t: 'Laguna Torre', x: 'Valle quasi piatta nel bosco di lenga, fino agli iceberg sotto il Cerro Torre.', cam: '18 km, 7-8 ore', n: 400, m: 640 },
      { t: 'Loma del Pliegue Tumbado', x: 'Il balcone su Fitz Roy e Torre insieme, solo con il cielo aperto.', cam: '17 km, 900 m di salita, 7-8 ore', n: 400, m: 1280 },
      { k: 'r', t: 'Riserva e bus per El Calafate', x: 'Mattina per il sentiero saltato con il vento, o per il Chorrillo del Salto. In serata bus per El Calafate: dormire lì toglie tre ore di strada dal giorno dei voli.', n: 200, m: 500 } ] },
    { luogo: 'ba', titolo: 'Rientro', giorni: [
      { k: 'v', t: 'El Calafate, Buenos Aires, Malpensa', x: 'L’aeroporto è a venti minuti. Volo del mattino per Buenos Aires e intercontinentale in tarda serata da Ezeiza: Iberia IB108 (21:40 → 14:30 a Madrid) o Air France AF411 (22:40 via Parigi).', n: 0, m: 200 },
      { k: 'v', t: 'A casa', x: 'Arrivo domenica pomeriggio a Malpensa, tre giorni pieni prima degli impegni del 15 aprile.', n: 0, m: 0 } ] }
  ],
  quota: 'Nessun problema di quota: si dorme sempre tra il livello del mare e 400 metri, con punto massimo a 1.280.',
  costi: { volo: 1100, interni: 380, dormire: 690, mangiare: 470, ingressi: 260, auto: 0 },
  extra: [ { n: 'Minitrekking sul Perito Moreno', c: 290 }, { n: 'Camminata a terra tra i pinguini a Isla Martillo (Piratour)', c: 210 } ],
  prenota: [
    ['Adesso', 'Volo Malpensa–Buenos Aires andata e ritorno', 'Un solo biglietto semplice A/R (27 mar – 11 apr): al rientro da El Calafate serve un volo tardo serale da Ezeiza come Iberia IB108 (21:40) o Air France AF411 (22:40), evitando UX42 (11:45), IB102 (13:00) e LATAM via San Paolo.'],
    ['Entro fine gennaio', 'Escursione Isla Martillo (fine marzo)', 'Le camminate a terra vanno in genere da ottobre a marzo: chiedere a Piratour se il 30 marzo è ancora in calendario. In alternativa si vede l’isola dal catamarano.'],
    ['Entro fine gennaio', 'El Chaltén, quattro notti (5-8 apr), e El Calafate (3-4 e 9 apr)', 'Gli alloggi con la cucina finiscono presto. L’ultima notte è a El Calafate, vicino all’aeroporto.'],
    ['Febbraio', 'Tre voli interni Aerolíneas', 'Buenos Aires–Ushuaia, diretto Ushuaia–El Calafate (AR1895 11:20 o AR1897 16:30, due al giorno), El Calafate–Buenos Aires.'],
    ['Marzo', 'Ingressi parchi Tierra del Fuego e Los Glaciares + polizza', 'In Argentina la polizza sanitaria è requisito d’ingresso (decreto 366/2025).', 'https://www.argentina.gob.ar/parquesnacionales/losglaciares/tarifas']
  ],
  sapere: [
    ['Stagione dei pinguini al limite', 'I pinguini di Magellano lasciano Isla Martillo tra marzo e aprile. Per questo Ushuaia sta all’inizio del viaggio: il 30 marzo è quasi l’ultima occasione utile.'],
    ['Autunno anticipato sul Beagle', 'Essendo cinque gradi più a sud di El Chaltén, a Ushuaia le lenga cambiano colore qualche giorno prima. Il rosso pieno arriva comunque ad aprile inoltrato.'],
    ['La veglia delle Malvinas', 'Nella notte tra l’1 e il 2 aprile Ushuaia ricorda la guerra del 1982 con una veglia molto sentita. Il 2, venerdì, è festa nazionale: weekend lungo, alloggi da fissare prima.', 'Parlamentario', 'https://www.parlamentario.com/2026/04/02/malvinas-vigilia-y-politica-fuerte-respaldo-del-congreso-en-ushuaia/'],
    ['Logistica semplicissima', 'Zero noleggio auto, zero dogane, e il diretto Ushuaia–El Calafate (AR1895/AR1897, 1h20) fa risparmiare due giornate intere di trasferimenti.']
  ]
},
/* ------------------------------------------------------------------ 6 */
{
  id: 'noa', nome: 'Nord-Ovest Argentino e Iguazú', breve: 'NOA e Iguazú',
  eroe: 'hornocal', clima: ['Cafayate', 'Iguazú'], zaino: ['Caldo e sole', 'Strada sterrata'],
  colore: '#E6A622', testo: '#261800', scuro: '#8C5600',
  da: '2027-03-27', a: '2027-04-11', ferie: 9,
  luoghi: 'Salta, Humahuaca, Cafayate, Iguazú',
  perche: 'Il contrasto più sorprendente e il giro che costa meno: montagne di quattordici colori, saline, Ruta 40 e vigneti in vendemmia nel Nord-Ovest, poi volo diretto verso la foresta subtropicale e le cascate di Iguazú.',
  contro: 'Meno trekking alpini lunghi rispetto alla Patagonia: si alternano guida panoramica, passeggiate brevi e giornate in quota.',
  camera: { lat: -27.4, lon: -63.6, d: 24 },
  rotta: [['ba','salta','volo'],['salta','humahuaca','terra'],['humahuaca','salta','terra'],['salta','cafayate','terra'],['cafayate','salta','terra'],['salta','iguazu','volo'],['iguazu','ba','volo']],
  tappe: [
    { luogo: 'ba', titolo: 'Buenos Aires', foto: 'telmo', giorni: [
      { k: 'v', t: 'Volo da Malpensa', x: 'Partenza sabato da Milano Malpensa con uno scalo: Iberia (IB676 alle 19:10 + IB103 via Madrid, arrivo 08:35), Air Europa (UX1062 alle 18:20 + UX41 via Madrid), Air France via Parigi, Lufthansa via Francoforte o LATAM via San Paolo (LA8073 alle 12:10).', n: 0, m: 0 },
      { t: 'San Telmo di domenica', x: 'Domenica di Pasqua in città: fiera di San Telmo, parrilla e serata tranquilla.', n: 25, m: 25 } ] },
    { luogo: 'humahuaca', titolo: 'Quebrada de Humahuaca', foto: 'purmamarca', giorni: [
      { t: 'Volo a Salta e Purmamarca', x: 'Volo mattutino da Aeroparque (2h05, Aerolíneas/JetSMART), ritiro auto e due ore fino al villaggio sotto il Cerro de los Siete Colores.', n: 2320, m: 2320 },
      { t: 'Salinas Grandes', x: 'Salita sulla Cuesta de Lipán fino a 4.170 m, salar bianco abbagliante e Paseo de los Colorados.', cam: '4 km, facile', n: 2320, m: 4170 },
      { t: 'Tilcara e la Quebrada', x: 'Pucará preincaico, camminata alla Garganta del Diablo di Tilcara e villaggi di adobe.', cam: '8 km, 250 m di salita', n: 2460, m: 2750 },
      { t: 'Serranía de Hornocal', x: 'Il Cerro de los 14 Colores sopra Humahuaca: luce perfetta nel tardo pomeriggio, a 4.350 m dormendo poi in basso.', cam: '3 km, in quota', n: 2460, m: 4350 },
      { t: 'Salta e i bambini del Llullaillaco', x: 'Circa tre ore di discesa e pomeriggio nel centro coloniale. Al MAAM, il museo di archeologia d’alta montagna, si vede una delle tre mummie inca trovate a 6.700 metri sul Llullaillaco. Di lunedì è chiuso, il venerdì no.', n: 1200, m: 2460 } ] },
    { luogo: 'cafayate', titolo: 'Valli Calchaquíes', foto: 'cafayate', giorni: [
      { t: 'Cuesta del Obispo e Cachi', x: 'Strada spettacolare nel Parque Nacional Los Cardones, tra migliaia di cactus giganti, fino a Cachi.', n: 2280, m: 3350 },
      { t: 'Ruta 40 fino a Cafayate', x: 'Una delle tappe più scenografiche della Ruta 40, attraverso la Quebrada de las Flechas.', n: 1680, m: 2300 },
      { t: 'Quebrada de las Conchas e Salta', x: 'Mattina tra le cantine di Cafayate in vendemmia, poi rientro lungo la RN68 dentro la Quebrada de las Conchas (Garganta del Diablo, Anfiteatro, Los Colorados) fino a Salta e riconsegna auto.', cam: '9 km, 250 m di salita', n: 1200, m: 1950 } ] },
    { luogo: 'iguazu', titolo: 'Cascate di Iguazú', foto: 'iguazu', giorni: [
      { t: 'Volo diretto Salta–Iguazú (martedì)', x: 'Aerolíneas AR1795 di martedì (~13:25 → 15:10, 1h45 diretto): dalle Ande aride alla giungla subtropicale senza passare da Buenos Aires.', n: 180, m: 180 },
      { t: 'Lato argentino', x: 'Giornata piena tra Circuito Superior, Inferior e la passerella sulla Garganta del Diablo.', cam: '14 km, in piano', n: 180, m: 220 },
      { t: 'Lato brasiliano', x: 'Passaggio di frontiera in giornata per la vista panoramica d’insieme sui 275 salti, più Parque das Aves.', cam: '6 km, facile', n: 180, m: 220 },
      { t: 'Selva misionera e volo a Buenos Aires', x: 'Mattina sul Sendero Macuco o giro in gommone sotto i salti, poi volo pomeridiano IGR–AEP (1h55) per dormire già a Buenos Aires.', cam: '7 km, facile', n: 25, m: 220 } ] },
    { luogo: 'ba', titolo: 'Rientro', giorni: [
      { k: 'v', t: 'Buenos Aires e volo per Malpensa', x: 'Dormendo già in città si prende senza stress qualsiasi volo da Ezeiza: Air Europa UX42 (11:45), Iberia IB102 (13:00), IB106 (18:05), IB108 (21:40), LATAM via San Paolo (LA8072 da GRU alle 17:50), Lufthansa o Air France.', n: 0, m: 25 },
      { k: 'v', t: 'A casa', x: 'Arrivo la domenica a Malpensa, tre giorni pieni prima del 15 aprile.', n: 0, m: 0 } ] }
  ],
  quota: 'Si dorme sempre sotto i 2.500 metri e sopra i 4.000 si sta solo qualche ora. Le Salinas Grandes arrivano però il giorno dopo l’atterraggio a Salta: lì si cammina poco e piano, e se la testa pesa si scambiano con Tilcara.',
  costi: { volo: 1100, interni: 340, dormire: 460, mangiare: 340, ingressi: 150, auto: 210 },
  extra: [ { n: 'Giro in gommone sotto i salti di Iguazú (Gran Aventura)', c: 75 }, { n: 'Notte in bodega di charme a Cafayate', c: 110 } ],
  prenota: [
    ['Adesso', 'Volo Malpensa–Buenos Aires andata e ritorno', 'Essendo già a Buenos Aires venerdì sera, qui vanno bene tutte le compagnie da Malpensa: anche Air Europa via Madrid (spesso la più economica, UX41/UX42) e LATAM via San Paolo (LA8073/LA8072), oltre a Iberia, Air France e Lufthansa.'],
    ['Entro fine gennaio', 'Alloggi a Purmamarca e Cafayate', 'Fine marzo – 2 aprile include Semana Santa e festa nazionale in Argentina: vanno bloccati presto.'],
    ['Febbraio', 'Voli interni (incluso diretto AR1795 Salta–Iguazú)', 'Il diretto Aerolíneas AR1795 opera solo 2–3 giorni a settimana (in orario OAG martedì ~13:25 e giovedì ~14:15): qui è agganciato al martedì 6 aprile.'],
    ['Febbraio', 'Auto a Salta, otto giorni', 'Per la Ruta 40 tra Cachi e Cafayate e la salita all’Hornocal meglio un’auto alta o SUV.'],
    ['Marzo', 'Ingressi Iguazú (Argentina + Brasile) e polizza', 'In Argentina la polizza sanitaria è requisito d’ingresso; controllare i biglietti online del parco.', 'https://ventaweb.apn.gob.ar']
  ],
  sapere: [
    ['Clima in miglioramento', 'Le piogge estive del Nord-Ovest terminano proprio a metà marzo: fine marzo – inizio aprile offre giornate miti (20–24 °C), vendemmia a Cafayate e cascate di Iguazú ricche d’acqua.'],
    ['Perché Iruya non c’è', 'Da Humahuaca sono due ore e mezza o tre di sterrato e tornanti, solo andata: non sta nello stesso giorno della discesa a Salta. Per vederla bisogna dormirci, togliendo le Salinas Grandes o Cachi.'],
    ['Zero rischi boliviani', 'Si toccano saline, canyon colorati e passi oltre i 4.300 m restando sempre in Argentina, senza i blocchi stradali della Bolivia.'],
    ['Volo diretto AR1795 e rientro comodo', 'Il diretto Aerolíneas AR1795 (1h45) evita lo scalo a Buenos Aires volando di martedì (6 aprile); rientrando poi da Iguazú il venerdì pomeriggio si dorme a Buenos Aires e si sbloccano anche i voli mattutini più economici per Malpensa.']
  ]
},
/* ------------------------------------------------------------------ 7 */
{
  id: 'rapanui', nome: 'Atacama, salar e Rapa Nui', breve: 'Atacama e Rapa Nui',
  eroe: 'moai', clima: ['San Pedro de Atacama', 'Salar de Uyuni', 'Rapa Nui'], zaino: ['Alta quota', 'Caldo e sole'],
  colore: '#15616D', testo: '#fff', scuro: '#15616D',
  da: '2027-03-25', a: '2027-04-11', ferie: 11,
  luoghi: 'Atacama, Uyuni, Isola di Pasqua',
  perche: 'Dall’altopiano andino a 4.800 metri direttamente nel mezzo del Pacifico: deserto di Atacama, specchio d’acqua del Salar de Uyuni a fine marzo e quattro notti a Rapa Nui tra Moai, vulcani e oceano a 24 °C.',
  contro: 'Il volo per Rapa Nui alza il budget e i giorni di viaggio aerei pesano; resta la salita rapida in quota verso la Bolivia.',
  camera: { lat: -27.2, lon: -73.4, d: 24 },
  rotta: [['scl','sanpedro','volo'],['sanpedro','uyuni','terra'],['uyuni','sanpedro','terra'],['sanpedro','scl','volo'],['scl','rapanui','volo'],['rapanui','scl','volo']],
  tappe: [
    { luogo: 'sanpedro', titolo: 'Atacama', foto: 'piedras', foto2: 'tatio', giorni: [
      { k: 'v', t: 'Volo da Malpensa per Santiago', x: 'Partenza giovedì 25 marzo da Milano Malpensa: via Madrid con Iberia+LATAM (IB676 alle 19:10 + LA705/IB6586 alle 23:35, arrivo 08:55; nota: IB117 non opera il giovedì) oppure LATAM via San Paolo (LA8073 alle 12:10).', n: 0, m: 0 },
      { k: 'v', t: 'San Pedro de Atacama', x: 'Coincidenza pomeridiana per Calama (2h10) e trasferimento nel deserto. Sera tranquilla senza alcol.', n: 2440, m: 2440 },
      { t: 'Valle de la Luna', x: 'In bici nel pomeriggio fino al tramonto sulle dune e sull’Anfiteatro.', cam: '30 km in bici, facile', n: 2440, m: 2550 },
      { t: 'Lagune altiplaniche', x: 'Miscanti, Miñiques e Piedras Rojas: prima giornata sopra i 4.000 m dormendo in basso.', n: 2440, m: 4200 },
      { t: 'Geyser del Tatio', x: 'Sveglia alle quattro per i vapori all’alba a 4.320 m, poi pomeriggio lento.', n: 2440, m: 4320 },
      { t: 'Riposo e stelle', x: 'Pomeriggio al salar di Atacama, sera al telescopio con la luna calante che sorge tardi.', n: 2440, m: 2440 } ] },
    { luogo: 'uyuni', titolo: 'Salar de Uyuni', foto: 'salar', foto2: 'colorada', giorni: [
      { t: 'Verso la Laguna Colorada', x: 'Laguna Verde sotto il Licancabur, deserto di Dalí e geyser Sol de Mañana.', n: 4100, m: 4850 },
      { t: 'Le valli di roccia', x: 'Árbol de Piedra, lagune con i fenicotteri e notte in albergo di sale.', n: 3680, m: 4550 },
      { t: 'Alba sul salar', x: 'Fine marzo/inizio aprile è il periodo migliore per lo specchio d’acqua; Isla Incahuasi se accessibile e cimitero dei treni.', n: 3700, m: 3750 },
      { t: 'Ritorno a San Pedro', x: 'Partenza prima dell’alba, frontiera a Hito Cajón, a San Pedro per pranzo.', n: 2440, m: 4500 } ] },
    { luogo: 'scl', titolo: 'Santiago', giorni: [
      { k: 'v', t: 'Calama e Santiago', x: 'Volo di rientro a Santiago e una sera a Lastarria prima del volo del mattino verso il Pacifico.', n: 550, m: 2440 } ] },
    { luogo: 'rapanui', titolo: 'Rapa Nui', foto: 'ranoraraku', giorni: [
      { t: 'Volo per l’Isola di Pasqua', x: 'Volo LATAM LA841 (lunedì 5 aprile 08:35 → 12:15, 5h40, 787-8; due ore di fuso in meno); pomeriggio e tramonto ai Moai di Ahu Tahai.', n: 50, m: 50 },
      { t: 'Rano Raraku e Ahu Tongariki', x: 'La cava vulcanica con centinaia di Moai scolpiti nella roccia e i 15 giganti davanti all’oceano.', cam: '8 km, facile', n: 50, m: 180 },
      { t: 'Orongo e Rano Kau', x: 'Il cratere vulcanico a picco sul mare e il villaggio cerimoniale dell’Uomo Uccello; pomeriggio snorkeling.', cam: '10 km, 320 m di salita', n: 50, m: 320 },
      { t: 'Anakena e vulcano Terevaka', x: 'Mattina salita al punto più alto dell’isola (vista a 360° sul Pacifico), pomeriggio spiaggia bianca di Anakena, Ahu Nau Nau e bagno a 24 °C.', cam: '12 km, 400 m di salita', n: 50, m: 507 } ] },
    { luogo: 'scl', titolo: 'Rientro', giorni: [
      { k: 'v', t: 'Alba a Tongariki e volo a Santiago', x: 'Alba dietro i 15 Moai e volo pomeridiano LATAM LA842 (~14:45 → 21:20 ora di Santiago, +2h di fuso). Notte obbligatoria a Santiago: atterrando dopo le 21 non si agganciano in sicurezza i voli per l’Europa.', n: 550, m: 550 },
      { k: 'v', t: 'Volo Santiago–Malpensa', x: 'Dormendo a Santiago funzionano tutti i collegamenti di sabato 10 aprile: Iberia IB118 (10:40 → 05:20 a Madrid, poi IB671 su Malpensa alle 09:40), LATAM LA706 (19:00 via Madrid) oppure LATAM via San Paolo (LA8072 da GRU alle 17:50).', n: 0, m: 550 },
      { k: 'v', t: 'A casa', x: 'Arrivo domenica mattina o pomeriggio a Malpensa, tre giorni pieni prima del 15 aprile.', n: 0, m: 0 } ] }
  ],
  quota: 'La salita al confine boliviano resta il punto critico (2.440 → 4.100 m la prima notte). Poi si scende letteralmente a livello del mare nel Pacifico.',
  costi: { volo: 1150, interni: 820, dormire: 690, mangiare: 540, ingressi: 700, auto: 110 },
  extra: [ { n: 'Immersione o snorkeling guidato con tartarughe a Rapa Nui', c: 95 }, { n: 'Fuoristrada privato in Bolivia', c: 450 } ],
  prenota: [
    ['Adesso', 'Volo Malpensa–Santiago + tratta LATAM Santiago–Rapa Nui', 'Unico biglietto LATAM via San Paolo (LA8073/LA8072) che copre anche SCL–IPC (LA841/LA842), oppure Iberia+LATAM via Madrid (giovedì 25 mar LA705 alle 23:35; ritorno sabato 10 apr IB118 10:40 o LA706 19:00).'],
    ['Entro fine gennaio', 'San Pedro (26-30 mar), Hanga Roa (5-9 apr) e notte a Santiago (9 apr)', 'Atacama cade in Semana Santa; a Rapa Nui l’alloggio registrato SERNATUR è obbligatorio per l’ingresso; la notte del 9 aprile a Santiago mette al sicuro il rientro.'],
    ['Febbraio', 'Fuoristrada San Pedro–Uyuni–San Pedro, 4 giorni', 'Chiedere dove si dorme la prima notte e a che quota (meglio Villamar).'],
    ['Marzo', 'Modulo FUI e ingresso Parco Nazionale Rapa Nui', 'Il Formulario Único de Ingreso si compila prima dell’imbarco. Il biglietto del parco costa 100 dollari agli stranieri, vale dieci giorni e si compra online; dentro serve una guida locale.', 'https://ingresorapanui.interior.gob.cl'],
    ['Una settimana prima', 'Situazione in Bolivia', 'Verificare eventuali blocchi stradali; in caso di problemi si allunga Atacama.', 'https://www.viaggiaresicuri.it']
  ],
  sapere: [
    ['Cambia l’ora', 'Nella notte tra il 3 e il 4 aprile il Cile torna all’ora solare. A Rapa Nui sono due ore in meno rispetto a Santiago.', 'Pauta', 'https://www.pauta.cl/actualidad/2026/12/12/horario-de-invierno-2027-revisa-cuando-sera-el-proximo-cambio-de-hora-y-que-regiones-quedaran-exentas.html'],
    ['Fine estate a Rapa Nui', 'A inizio aprile l’isola è calda (22–24 °C giorno e notte), con la decade più asciutta del periodo e molta meno folla rispetto a febbraio.'],
    ['Coincidenza obbligatoria a Santiago', 'Il volo di rientro LATAM LA842 da Rapa Nui atterra a Santiago tra le 21:10 e le 22:00 (+2h di fuso): rientrare il venerdì 9 aprile e dormire a Santiago evita di perdere l’intercontinentale del sabato.'],
    ['Regole di ingresso sull’isola', 'Servono biglietto A/R, prenotazione in struttura registrata SERNATUR, modulo FUI compilato e guida locale autorizzata per accedere a Rano Raraku e Orongo.']
  ]
}
];

const VOCI = [
  ['volo', 'Volo intercontinentale'], ['interni', 'Voli interni e bus'], ['dormire', 'Dormire'],
  ['mangiare', 'Mangiare'], ['ingressi', 'Ingressi, trekking e fuoristrada'], ['auto', 'Auto, metà a testa']
];

const FONTI = [
  ['Meteo: medie giornaliere 2015-2025, rianalisi ERA5 da Open-Meteo', 'https://open-meteo.com/en/docs/historical-weather-api'],
  ['Quota: Luks e coll., linee guida Wilderness Medical Society, aggiornamento 2024 (da PubMed)', 'https://doi.org/10.1016/j.wem.2023.05.013'],
  ['Quota: sintesi ad accesso libero delle stesse linee guida', 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11855094/'],
  ['Sentieri di El Chaltén: distanze, dislivelli, neve', 'https://www.elchalten.com/v4/en/laguna-de-los-tres-trek-el-chalten.php'],
  ['Tariffe del parco Los Glaciares', 'https://www.argentina.gob.ar/parquesnacionales/losglaciares/tarifas'],
  ['Prezzi del minitrekking 2026/27', 'https://www.iprofesional.com/actualidad/471006-perito-moreno-cuanto-cuestan-el-minitrekking-y-el-big-ice-en-2027'],
  ['Biglietti parchi nazionali cileni (Paine, Queulat, Patagonia)', 'https://www.pasesparques.cl'],
  ['Chiusure dell’aeroporto di Puerto Natales', 'https://chile.travel/blog/aerodromo-de-natales-tendra-cierres-parciales-entre-enero-y-marzo-de-2027/'],
  ['Requisiti di ingresso per Rapa Nui (FUI)', 'https://ingresorapanui.interior.gob.cl'],
  ['Orari OAG 2027 — LATAM diretto Malpensa–San Paolo (LA8073/LA8072)', 'https://flyteam.jp/en/flightnumber/LA8073'],
  ['Orari OAG 2027 — Iberia/LATAM/Air Europa via Madrid (EZE e SCL)', 'https://flyteam.jp/en/airline_route/scl_mad/flight_schedule/2027/04'],
  ['Orari OAG 2027 — Voli interni Rapa Nui (LA841/LA842), Balmaceda (LA72), Ushuaia (AR1895), Salta–Iguazú (AR1795)', 'https://flyteam.jp/en/airline_route/scl_ipc/flight_schedule/2027/04'],
  ['Cambio dell’ora in Cile, 3 aprile 2027', 'https://www.pauta.cl/actualidad/2026/12/12/horario-de-invierno-2027-revisa-cuando-sera-el-proximo-cambio-de-hora-y-que-regiones-quedaran-exentas.html'],
  ['Turisti evacuati da Uyuni, gennaio 2026', 'https://www.infobae.com/espana/agencias/2026/01/11/un-grupo-de-33-peruanos-es-evacuado-a-la-paz-tras-bloqueo-de-carreteras-en-uyuni/'],
  ['Strada per Iruya', 'https://www.ruta0.com/ruta/argentina/humahuaca-a-iruya/mas-corta/'],
  ['Distanze sulla Carretera Austral', 'https://www.ruta0.com/rota/chile/coyhaique-a-cochrane/'],
  ['Parque Queulat: giorni e orari', 'https://sallysees.com/queulat-national-park/'],
  ['Museo di archeologia d’alta montagna, Salta', 'https://maam.gob.ar/en/'],
  ['Biglietto del parco di Rapa Nui', 'https://www.easterisland.travel/blog/ticket-price-increase-at-rapa-nui-national-park-reasons-and-community-participation/'],
  ['Altitudini della mappa: Terrain Tiles (Mapzen, AWS Open Data)', 'https://registry.opendata.aws/terrain-tiles/']
];
