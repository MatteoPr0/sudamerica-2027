/* Tutti i contenuti del sito stanno qui: per cambiare una data, un testo o un prezzo basta questo file.
   Quota: n = metri a cui si dorme, m = punto più alto della giornata. */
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
    { nome: 'Cafayate (NOA)', quota: '1.680 m', v: [[24,14,41],[23,13,45],[22,12,31],[23,12,34]], luce: ['12,0','11,7','11,5','11,2'] },
    { nome: 'Iguazú', quota: '180 m', v: [[29,20,37],[29,20,30],[28,19,33],[27,18,27]], luce: ['12,0','11,7','11,5','11,2'] },
    { nome: 'Rapa Nui', quota: '50 m', v: [[23,21,45],[22,21,38],[22,20,53],[21,19,55]], luce: ['12,0','11,7','11,4','11,2'] }
  ]
};

const VIAGGI = [
/* ------------------------------------------------------------------ 1 */
{
  id: 'patagonia', nome: 'Patagonia d’autunno', breve: 'Patagonia',
  colore: '#B3201C', testo: '#fff', scuro: '#B3201C',
  da: '2027-03-27', a: '2027-04-11', ferie: 9,
  luoghi: 'El Calafate, El Chaltén, Torres del Paine',
  perche: 'I boschi di lenga iniziano a tingersi di rosso, con giornate più lunghe e meno fredde di metà aprile. Sedici giorni con sole nove di ferie grazie a Pasquetta, e si rientra domenica 11 aprile con quattro giorni di respiro prima del 15.',
  contro: 'Vento e pioggia vanno messi in conto, e la prima settimana cade tra Pasqua e il ponte argentino del 2 aprile.',
  camera: { lat: -45.2, lon: -69.4, d: 27 },
  rotta: [['ba','calafate','volo'],['calafate','chalten','terra'],['chalten','calafate','terra'],['calafate','natales','terra'],['natales','paine','terra'],['natales','scl','volo']],
  tappe: [
    { luogo: 'ba', titolo: 'Buenos Aires', foto: 'telmo', giorni: [
      { t: 'Volo da Malpensa', x: 'Partenza il sabato pomeriggio/sera da Milano Malpensa con uno scalo (Madrid, Roma, Parigi o San Paolo) e arrivo all’alba.', n: 0, m: 0 },
      { t: 'San Telmo di domenica', x: 'È domenica di Pasqua e c’è la fiera di strada a San Telmo. Passeggiata tranquilla e a letto presto.', n: 25, m: 25 } ] },
    { luogo: 'calafate', titolo: 'Perito Moreno', foto: 'moreno', giorni: [
      { t: 'Volo a El Calafate', x: 'Dall’aeroporto cittadino, tre ore abbondanti. Nel pomeriggio a piedi alla laguna Nimez, tra i fenicotteri.', n: 200, m: 200 },
      { t: 'Il ghiacciaio', x: 'Mattina sulle passerelle davanti al fronte. Poi un’ora di barca, oppure il minitrekking con i ramponi.', n: 200, m: 350 } ] },
    { luogo: 'chalten', titolo: 'El Chaltén', foto: 'fitzroy', giorni: [
      { t: 'Bus e primo belvedere', x: 'Meno di tre ore di strada. Al tramonto si sale ai Cóndores, sopra il paese.', cam: '2,6 km, 100 m di salita', n: 400, m: 500 },
      { t: 'Laguna de los Tres', x: 'Il sentiero del Fitz Roy. Gli ultimi due chilometri sono ripidi e a inizio aprile possono avere ghiaccio o neve: meglio i ramponcini.', cam: '25 km, 850 m di salita, 8-9 ore', n: 400, m: 1170 },
      { t: 'Laguna Torre', x: 'Valle quasi piatta nel bosco di lenga, fino agli iceberg sotto il Cerro Torre. È il 2 aprile, festa nazionale: sentiero un po’ più frequentato.', cam: '18 km, 7-8 ore', n: 400, m: 640 },
      { t: 'Loma del Pliegue Tumbado', x: 'Il balcone su Fitz Roy e Torre insieme. Solo con il cielo aperto.', cam: '17 km, 900 m di salita, 7-8 ore', n: 400, m: 1280 },
      { t: 'Giorno di riserva', x: 'Serve a rifare la giornata persa per il vento. Se è andato tutto bene, Chorrillo del Salto e birra.', n: 400, m: 500 } ] },
    { luogo: 'paine', titolo: 'Torres del Paine', foto: 'torres', foto2: 'autunno', giorni: [
      { t: 'In Cile', x: 'Bus per El Calafate, poi bus per Puerto Natales. Giornata intera di strada e frontiera: niente frutta, formaggi o salumi nello zaino.', n: 10, m: 400 },
      { t: 'Auto e lago Grey', x: 'Ritiro dell’auto. Iceberg sulla spiaggia del Grey, Salto Grande e Cuernos al pomeriggio.', cam: '6 km, quasi in piano', n: 10, m: 250 },
      { t: 'Base Torres', x: 'La salita alla laguna sotto le tre torri. L’ultimo tratto è una pietraia: si parte con la frontale.', cam: '20-22 km, 900 m di salita, 8-9 ore', n: 10, m: 880 },
      { t: 'Valle del Francés', x: 'Catamarano sul lago Pehoé e a piedi fino al mirador Francés, sotto il ghiacciaio. Da incastrare fra le due corse.', cam: 'circa 19 km, 7 ore', n: 10, m: 450 },
      { t: 'Giorno di riserva', x: 'Per la giornata di vento peggiore. In alternativa il mirador Cóndor o la grotta del Milodonte.', n: 10, m: 250 } ] },
    { luogo: 'scl', titolo: 'Rientro', giorni: [
      { t: 'Puerto Natales o Punta Arenas, Santiago, Malpensa', x: 'Il 10 aprile l’aeroporto di Puerto Natales ha già concluso le chiusure di marzo; in alternativa tre ore di bus fino a Punta Arenas. Da Santiago si vola di sera verso Malpensa con uno scalo.', n: 0, m: 0 },
      { t: 'A casa', x: 'Arrivo la domenica, tre giorni pieni prima degli impegni del 15 aprile.', n: 0, m: 0 } ] }
  ],
  quota: 'Qui la quota non è un problema: si dorme sempre sotto i 500 metri e il punto più alto è il Pliegue Tumbado, 1.280.',
  costi: { volo: 1150, interni: 330, dormire: 700, mangiare: 480, ingressi: 280, auto: 160 },
  extra: [ { n: 'Minitrekking sul Perito Moreno', c: 290 }, { n: 'Tre notti nei rifugi del Paine al posto di Puerto Natales', c: 420 } ],
  prenota: [
    ['Adesso', 'Volo Malpensa–Buenos Aires e ritorno da Santiago', 'Un solo biglietto multitratta (27 mar – 11 apr) con uno scalo (es. Iberia via Madrid o LATAM via San Paolo): si evita di tornare indietro fino a Buenos Aires.'],
    ['Entro fine gennaio', 'El Chaltén, cinque notti (31 mar – 4 apr)', 'Cade a cavallo del ponte argentino del 2 aprile: gli alloggi con la cucina finiscono per primi.'],
    ['Entro fine gennaio', 'Auto a Puerto Natales, quattro giorni', 'Poche auto disponibili a inizio aprile.'],
    ['Febbraio', 'Voli Buenos Aires-El Calafate e rientro su Santiago', 'Il 10 aprile Puerto Natales è di nuovo operativo dopo le chiusure parziali fino al 31 marzo: confrontarlo con Punta Arenas.'],
    ['Febbraio', 'Ingresso Torres del Paine', 'Solo online su pasesparques.cl. Il biglietto da 2 o più giorni vale fino a 10 giorni di fila.', 'https://www.pasesparques.cl'],
    ['Marzo', 'Ingresso ai sentieri di El Chaltén', 'Solo online anche questo. Il secondo giorno di solito è a metà prezzo.', 'https://www.argentina.gob.ar/parquesnacionales/losglaciares/tarifas'],
    ['Marzo', 'Polizza sanitaria', 'In Argentina è un requisito d’ingresso per gli stranieri (decreto 366/2025).']
  ],
  sapere: [
    ['Largo margine prima dell’inverno', 'Nel 2026 il parco delle Torres ha anticipato la stagione invernale al 27 aprile, rendendo obbligatoria la guida sui sentieri difficili. Qui saremmo lì il 5-9 aprile, con quasi tre settimane di margine.', 'El Mostrador', 'https://www.elmostrador.cl/datos-utiles/2026/06/10/torres-del-paine-nuevo-sistema-tarifario-1-mayo-2026-precios-como-funciona/'],
    ['Più luce di metà aprile', 'A El Chaltén il 1° aprile l’alba è alle 8:10 e il tramonto alle 19:40: quasi mezz’ora di luce in più rispetto a metà mese, anche se per i trekking lunghi la frontale resta utile.'],
    ['Non c’è un bus diretto', 'Da El Chaltén a Puerto Natales si cambia a El Calafate. Va calcolata tutta la giornata.', 'Orari dei bus', 'https://www.elchalten.com/v4/en/busses-to-el-chalten.php']
  ]
},
/* ------------------------------------------------------------------ 2 */
{
  id: 'laghi', nome: 'Patagonia e laghi', breve: 'Patagonia e laghi',
  colore: '#114B7D', testo: '#fff', scuro: '#114B7D',
  da: '2027-03-23', a: '2027-04-11', ferie: 13,
  luoghi: 'El Calafate, El Chaltén, Paine, Bariloche',
  perche: 'La Patagonia del giro rosso più quattro giorni a Bariloche, chiudendo tutto domenica 11 aprile prima degli impegni. Con Pasquetta scende a tredici giorni di ferie.',
  contro: 'Tredici giorni di ferie, una giornata intera di voli per arrivare a Bariloche e lì a inizio aprile i colori autunnali sono ancora agli inizi.',
  camera: { lat: -43.6, lon: -68.6, d: 29 },
  rotta: [['ba','calafate','volo'],['calafate','chalten','terra'],['chalten','calafate','terra'],['calafate','natales','terra'],['natales','paine','terra'],['calafate','ba','volo'],['ba','bariloche','volo']],
  tappe: [
    { luogo: 'ba', titolo: 'Buenos Aires', foto: 'telmo', giorni: [
      { t: 'Volo da Malpensa', x: 'Partenza martedì pomeriggio/sera da Milano Malpensa con uno scalo, prima della settimana di Pasqua.', n: 0, m: 0 },
      { t: 'Buenos Aires', x: 'Palermo, San Telmo e una parrilla. Vigilia del lungo weekend argentino di Semana Santa.', n: 25, m: 25 } ] },
    { luogo: 'calafate', titolo: 'Perito Moreno', foto: 'moreno', giorni: [
      { t: 'Volo a El Calafate', x: 'Tre ore abbondanti. Laguna Nimez al tramonto.', n: 200, m: 200 },
      { t: 'Il ghiacciaio', x: 'Passerelle e barca sotto il fronte, oppure il minitrekking con i ramponi.', n: 200, m: 350 } ] },
    { luogo: 'chalten', titolo: 'El Chaltén', foto: 'torre', giorni: [
      { t: 'Bus e primo belvedere', x: 'Arrivo a metà giornata, salita ai Cóndores.', cam: '2,6 km, 100 m di salita', n: 400, m: 500 },
      { t: 'Laguna de los Tres', x: 'Il Fitz Roy da sotto. Va fatto il primo giorno di cielo pulito, spostando il resto.', cam: '25 km, 850 m di salita, 8-9 ore', n: 400, m: 1170 },
      { t: 'Laguna Torre', x: 'Bosco di lenga e iceberg sotto il Cerro Torre.', cam: '18 km, 7-8 ore', n: 400, m: 640 },
      { t: 'Loma del Pliegue Tumbado', x: 'Se il cielo è aperto. Altrimenti riposo.', cam: '17 km, 900 m di salita, 7-8 ore', n: 400, m: 1280 },
      { t: 'Giorno di riserva', x: 'Per il sentiero saltato con il vento.', n: 400, m: 500 } ] },
    { luogo: 'paine', titolo: 'Torres del Paine', foto: 'cuernos', giorni: [
      { t: 'In Cile', x: 'Due bus e la frontiera, tutta la giornata.', n: 10, m: 400 },
      { t: 'Auto e lago Grey', x: 'Grey, Salto Grande e i Cuernos.', cam: '6 km, quasi in piano', n: 10, m: 250 },
      { t: 'Base Torres', x: 'La laguna sotto le tre torri, partendo con la frontale.', cam: '20-22 km, 900 m di salita, 8-9 ore', n: 10, m: 880 },
      { t: 'Valle del Francés', x: 'Catamarano e mirador Francés. È anche la riserva se la Base Torres salta.', cam: 'circa 19 km, 7 ore', n: 10, m: 450 },
      { t: 'Ritorno a El Calafate', x: 'Cinque o sei ore di bus con la frontiera.', n: 200, m: 400 } ] },
    { luogo: 'bariloche', titolo: 'Bariloche', foto: 'bariloche', foto2: 'frey', giorni: [
      { t: 'Volo via Buenos Aires', x: 'Il diretto da El Calafate è stagionale e negli anni passati finiva a Pasqua, che nel 2027 è il 28 marzo.', n: 770, m: 770 },
      { t: 'Refugio Frey', x: 'Guglie di granito attorno a una laguna, attraverso il bosco di lenga.', cam: '20 km, 700 m di salita, 6-7 ore', n: 770, m: 1700 },
      { t: 'Strada dei Sette Laghi', x: 'In auto fino a San Martín de los Andes e ritorno.', n: 770, m: 1000 },
      { t: 'Circuito Chico', x: 'Mattina al Cerro Campanario, pomeriggio a piedi nel bosco del Llao Llao.', cam: '8 km, facile', n: 770, m: 1050 } ] },
    { luogo: 'ba', titolo: 'Rientro', giorni: [
      { t: 'Bariloche, Buenos Aires, Malpensa', x: 'Volo del mattino, almeno cinque ore di margine a Buenos Aires se cambia l’aeroporto prima del rientro via scalo su Malpensa.', n: 0, m: 0 },
      { t: 'A casa', x: 'Arrivo la domenica, tre giorni pieni prima del 15 aprile.', n: 0, m: 0 } ] }
  ],
  quota: 'Nessun problema di quota: si dorme al massimo a 770 metri e il Refugio Frey è a 1.700.',
  costi: { volo: 1100, interni: 510, dormire: 900, mangiare: 610, ingressi: 290, auto: 240 },
  extra: [ { n: 'Minitrekking sul Perito Moreno', c: 290 }, { n: 'Una notte al Refugio Frey', c: 45 } ],
  prenota: [
    ['Adesso', 'Volo Malpensa–Buenos Aires andata e ritorno', 'Entrando e uscendo da Buenos Aires basta un A/R semplice (23 mar – 11 apr) con uno scalo via Madrid, Roma o San Paolo.'],
    ['Entro fine gennaio', 'Notti di Semana Santa (25-28 mar) a El Calafate ed El Chaltén', 'Settimana di Pasqua in Argentina: alloggi e voli interni si riempiono subito.'],
    ['Entro fine gennaio', 'El Chaltén, cinque notti (27-31 mar)', 'Gli alloggi con la cucina finiscono prima.'],
    ['Febbraio', 'Voli interni', 'Buenos Aires-El Calafate, El Calafate-Buenos Aires-Bariloche, Bariloche-Buenos Aires.'],
    ['Febbraio', 'Auto a Puerto Natales e a Bariloche', 'Quattro giorni la prima, tre la seconda.'],
    ['Febbraio', 'Ingresso Torres del Paine', 'Solo online su pasesparques.cl.', 'https://www.pasesparques.cl'],
    ['Marzo', 'Ingresso ai sentieri di El Chaltén e polizza', 'La polizza sanitaria in Argentina è un requisito d’ingresso.', 'https://www.argentina.gob.ar/parquesnacionales/losglaciares/tarifas']
  ],
  sapere: [
    ['Il volo per Bariloche', 'L’ultima conferma trovata del diretto El Calafate-Bariloche è di una stagione passata. Il programma sopra conta un’intera giornata, così regge anche con lo scalo.', 'Diario Río Negro', 'https://www.rionegro.com.ar/?p=3160736'],
    ['Autunno agli inizi a Bariloche', 'Le lenga cambiano prima a sud e in alto. A Bariloche il rosso pieno arriva di solito nella seconda metà di aprile: il 6-9 aprile è inizio autunno, con giornate però più miti e asciutte.'],
    ['Pochi margini', 'Due soli giorni di riserva in venti. Se il tempo è brutto a sud, conviene tagliare i Sette Laghi e non El Chaltén.']
  ]
},
/* ------------------------------------------------------------------ 3 */
{
  id: 'deserto', nome: 'Deserto, salar e laghi', breve: 'Deserto e laghi',
  colore: '#F0A093', testo: '#2C1018', scuro: '#A23C3A',
  da: '2027-03-24', a: '2027-04-11', ferie: 12,
  luoghi: 'Atacama, Uyuni, Bariloche',
  perche: 'Il più vario: deserto a 2.400 metri, quattro giorni in fuoristrada sull’altopiano boliviano, poi i laghi di Bariloche. A fine marzo sul salar è più facile trovare ancora l’acqua che fa da specchio, con sole dodici ferie grazie a Pasquetta.',
  contro: 'Due giornate intere di voli a metà viaggio, una salita in quota veloce e Semana Santa ad Atacama.',
  camera: { lat: -31.2, lon: -68.4, d: 34 },
  rotta: [['scl','sanpedro','volo'],['sanpedro','uyuni','terra'],['uyuni','sanpedro','terra'],['sanpedro','scl','volo'],['scl','ba','volo'],['ba','bariloche','volo']],
  tappe: [
    { luogo: 'sanpedro', titolo: 'Atacama', foto: 'luna', foto2: 'tatio', giorni: [
      { t: 'Volo da Malpensa per Santiago', x: 'Partenza mercoledì pomeriggio/sera da Milano Malpensa con uno scalo, notte in aereo.', n: 0, m: 0 },
      { t: 'San Pedro de Atacama', x: 'Volo per Calama e un’ora e mezza di strada. Sera senza alcol e a letto presto.', n: 2440, m: 2440 },
      { t: 'Valle de la Luna', x: 'In bici, con partenza nel pomeriggio e tramonto sulle dune.', cam: '30 km in bici, facile', n: 2440, m: 2550 },
      { t: 'Lagune altiplaniche', x: 'Miscanti, Miñiques e Piedras Rojas. Prima giornata sopra i 4.000 metri, dormendo in basso.', n: 2440, m: 4200 },
      { t: 'Geyser del Tatio', x: 'Sveglia alle quattro: i vapori si vedono bene solo all’alba, sotto zero.', n: 2440, m: 4320 },
      { t: 'Riposo', x: 'Pomeriggio al salar, sera con il telescopio: è l’ultimo quarto di luna, che sorge dopo mezzanotte — prima serata buia per le stelle.', n: 2440, m: 2440 } ] },
    { luogo: 'uyuni', titolo: 'Salar de Uyuni', foto: 'salar', foto2: 'colorada', giorni: [
      { t: 'Verso la Laguna Colorada', x: 'Laguna Verde sotto il Licancabur, deserto di Dalí, geyser Sol de Mañana.', n: 4100, m: 4850 },
      { t: 'Le valli di roccia', x: 'Árbol de Piedra e lagune con i fenicotteri. Notte in un albergo di sale.', n: 3680, m: 4550 },
      { t: 'Alba sul salar', x: 'Isla Incahuasi e i suoi cactus (se il livello dell’acqua lo permette), poi il cimitero dei treni a Uyuni.', n: 3700, m: 3750 },
      { t: 'Ritorno a San Pedro', x: 'Partenza prima dell’alba, frontiera a Hito Cajón, a San Pedro per pranzo.', n: 2440, m: 4500 } ] },
    { luogo: 'bariloche', titolo: 'Bariloche', foto: 'bariloche', giorni: [
      { t: 'Calama e Santiago', x: 'Un giorno per scendere, con una sera a Santiago.', n: 550, m: 2440 },
      { t: 'Santiago, Buenos Aires, Bariloche', x: 'Il diretto da Santiago è solo estivo, quindi due voli.', n: 770, m: 770 },
      { t: 'Circuito Chico', x: 'Cerro Campanario e bosco del Llao Llao.', cam: '8 km, facile', n: 770, m: 1050 },
      { t: 'Refugio Frey', x: 'La camminata migliore della zona, nel bosco di lenga.', cam: '20 km, 700 m di salita, 6-7 ore', n: 770, m: 1700 },
      { t: 'Strada dei Sette Laghi', x: 'Con calma, dormendo a San Martín de los Andes.', n: 640, m: 1000 },
      { t: 'Villa La Angostura', x: 'Il bosco di arrayán, a piedi o in barca, poi di nuovo Bariloche.', cam: '12 km, facile', n: 770, m: 900 },
      { t: 'Giorno di riserva', x: 'Se il tempo tiene, Laguna Negra.', cam: '20 km, 850 m di salita, 7-8 ore', n: 770, m: 1650 } ] },
    { luogo: 'ba', titolo: 'Rientro', giorni: [
      { t: 'Bariloche, Buenos Aires, Malpensa', x: 'Volo del mattino e intercontinentale la sera verso Malpensa con uno scalo.', n: 0, m: 0 },
      { t: 'A casa', x: 'Arrivo la domenica, prima degli impegni del 15 aprile.', n: 0, m: 0 } ] }
  ],
  quota: 'La salita al confine boliviano è il punto critico: dai 2.440 metri di San Pedro ai 4.100 della prima notte, più di tre volte il passo consigliato. Le due giornate sopra i 4.000 dormendo in basso aiutano, ma non bastano a tutti.',
  costi: { volo: 1150, interni: 480, dormire: 590, mangiare: 480, ingressi: 510, auto: 150 },
  extra: [ { n: 'Salita guidata al Cerro Toco, 5.600 m', c: 140 }, { n: 'Fuoristrada privato in Bolivia', c: 450 } ],
  prenota: [
    ['Adesso', 'Volo multitratta da Malpensa (24 mar – 11 apr)', 'Andata su Santiago, ritorno da Buenos Aires (uno scalo, es. Madrid o San Paolo).'],
    ['Entro fine gennaio', 'San Pedro de Atacama (25-30 mar)', 'Cade in piena Semana Santa in Cile: gli alloggi buoni si riempiono presto.'],
    ['Febbraio', 'Fuoristrada San Pedro-Uyuni-San Pedro, 4 giorni', 'Chiedere dove si dorme la prima notte e a che quota. Meglio Villamar che la Laguna Colorada.'],
    ['Febbraio', 'Quattro voli interni', 'Santiago-Calama e ritorno, Santiago-Buenos Aires, Buenos Aires-Bariloche.'],
    ['Febbraio', 'Auto a Bariloche, cinque giorni', ''],
    ['Marzo', 'Polizza che copra l’alta quota', 'Molte si fermano a 3.000 metri. In Argentina è anche un requisito d’ingresso.'],
    ['Una settimana prima', 'Situazione in Bolivia', 'Blocchi stradali e carburante. Se è brutta si resta ad Atacama quattro giorni in più.', 'https://www.viaggiaresicuri.it']
  ],
  sapere: [
    ['Bolivia instabile', 'Nel maggio 2026 c’erano 59 blocchi stradali nel Paese, con benzina e cibo che scarseggiavano. Il giro torna a San Pedro apposta: se le strade chiudono non si resta bloccati dall’altra parte.', 'ANSA', 'https://www.ansa.it/sito/notizie/mondo/americalatina/2026/05/25/bolivia-59-blocchi-stradali-dopo-il-fallimento-dello-sgombero_e700c091-ecb1-48ea-bdee-11a41596f2f4.html'],
    ['Lo specchio del salar', 'Serve un velo d’acqua, che di solito resta fino a fine marzo o inizio aprile. Con troppa acqua l’Isla Incahuasi non si raggiunge.'],
    ['Il volo per Bariloche', 'Il diretto da Santiago risulta solo per l’estate australe.', 'Promociones Aéreas', 'https://promociones-aereas.com.ar/noticias/sky-airline-retomo-los-vuelos-entre-santiago-y-bariloche-horarios-frecuencias-y-hasta-cuando-operara-la-ruta']
  ]
},
/* ------------------------------------------------------------------ 4 */
{
  id: 'carretera', nome: 'Carretera Austral', breve: 'Carretera Austral',
  colore: '#0E6655', testo: '#fff', scuro: '#0E6655',
  da: '2027-03-27', a: '2027-04-11', ferie: 9,
  luoghi: 'Queulat, Cerro Castillo, Capillas de Mármol, Parque Patagonia',
  perche: 'La Patagonia cilena più selvaggia in road trip: bosco pluviale, guglie di granito, cattedrali di marmo e i colori autunnali della Valle Chacabuco senza la folla estiva. Nove ferie grazie a Pasquetta.',
  contro: 'Centinaia di chilometri su sterrato (ripio) e lunghi tratti senza distributori né segnale: ritmo da viaggio on the road.',
  camera: { lat: -45.7, lon: -72.2, d: 13 },
  rotta: [['scl','coyhaique','volo'],['coyhaique','queulat','terra'],['queulat','coyhaique','terra'],['coyhaique','castillo','terra'],['castillo','tranquilo','terra'],['tranquilo','chacabuco','terra'],['chacabuco','coyhaique','terra'],['coyhaique','scl','volo']],
  tappe: [
    { luogo: 'queulat', titolo: 'Queulat e Puyuhuapi', foto: 'queulat', giorni: [
      { t: 'Volo da Malpensa', x: 'Partenza sabato pomeriggio/sera da Milano Malpensa con uno scalo (es. Madrid, Parigi o San Paolo), notte in aereo per Santiago.', n: 0, m: 0 },
      { t: 'Santiago, Balmaceda e Coyhaique', x: 'Volo interno di due ore e mezza, ritiro del 4x4 e spesa per il road trip.', n: 310, m: 520 },
      { t: 'Verso Puyuhuapi', x: 'Tre ore e mezza sulla Carretera Austral nord, entrando nel bosco temperato pluviale fino al fiordo.', n: 10, m: 600 },
      { t: 'Ventisquero Colgante', x: 'Sentiero nella foresta umida fino al belvedere del ghiacciaio sospeso nel Parque Nacional Queulat.', cam: '6,6 km, 250 m di salita, 3 ore', n: 10, m: 350 } ] },
    { luogo: 'castillo', titolo: 'Cerro Castillo', foto: 'castillo', giorni: [
      { t: 'Discesa a Villa Cerro Castillo', x: 'Quattro ore di strada passando da Coyhaique e dalla Cuesta del Diablo, tra lenga che virano al rosso.', n: 360, m: 1100 },
      { t: 'Laguna Cerro Castillo', x: 'La salita classica fino alla laguna turchese sotto le guglie di granito e il ghiacciaio pensile.', cam: '14 km, 1.050 m di salita, 7 ore', n: 360, m: 1410 },
      { t: 'Giorno di riserva', x: 'Margine meteo per Cerro Castillo; se è già andata bene, cascate del Río Ibáñez e grotte con pitture rupestri.', n: 360, m: 600 } ] },
    { luogo: 'tranquilo', titolo: 'Marmo e ghiaccio', foto: 'marmol', giorni: [
      { t: 'Capillas de Mármol', x: 'Sterrato lungo il lago General Carrera fino a Puerto Río Tranquilo; barca o kayak tra le grotte di marmo.', n: 220, m: 420 },
      { t: 'Valle Exploradores', x: 'Strada nella valle glaciale e camminata al belvedere o sul ghiacciaio Exploradores.', cam: '8 km, 200 m di salita', n: 220, m: 550 },
      { t: 'Confluenza Baker–Neff e Cochrane', x: 'Sosta spettacolare dove il Río Neff incontra le acque turchesi del Río Baker, poi arrivo a Cochrane.', n: 180, m: 400 } ] },
    { luogo: 'chacabuco', titolo: 'Parque Patagonia', foto: 'chacabuco', giorni: [
      { t: 'Valle Chacabuco', x: 'Ingresso nel Parque Nacional Patagonia: guanachi liberi nella steppa e boschi autunnali rosso fuoco.', n: 420, m: 750 },
      { t: 'Sentiero Lagunas Altas', x: 'Anello panoramico sopra la valle Chacabuco tra lagune d’alta quota e vette andine.', cam: '23 km, 900 m di salita, 7-8 ore', n: 420, m: 1320 },
      { t: 'Mirador Avilés o riserva', x: 'Camminata al ponte sospeso del Río Avilés oppure giorno di recupero meteo.', cam: '12 km, 300 m di salita', n: 420, m: 780 },
      { t: 'Risalita verso Coyhaique', x: 'Giornata di guida panoramica rientrando verso nord per avvicinarsi all’aeroporto.', n: 310, m: 1100 } ] },
    { luogo: 'scl', titolo: 'Rientro', giorni: [
      { t: 'Balmaceda, Santiago, Malpensa', x: 'Riconsegna auto in aeroporto, volo per Santiago e intercontinentale di sera verso Malpensa.', n: 0, m: 520 },
      { t: 'A casa', x: 'Arrivo la domenica, tre giorni pieni prima degli impegni del 15 aprile.', n: 0, m: 0 } ] }
  ],
  quota: 'Nessun problema di quota: si dorme sempre sotto i 500 metri e il punto più alto è la Laguna Cerro Castillo, 1.410.',
  costi: { volo: 1150, interni: 220, dormire: 680, mangiare: 470, ingressi: 180, auto: 460 },
  extra: [ { n: 'Trekking guidato con ramponi sul ghiacciaio Exploradores', c: 160 }, { n: 'Kayak privato alle Capillas de Mármol', c: 80 } ],
  prenota: [
    ['Adesso', 'Volo Malpensa–Santiago andata e ritorno', 'Un solo biglietto semplice (27 mar – 11 apr) con uno scalo, senza multitratta.'],
    ['Entro fine gennaio', '4x4 o SUV a Balmaceda, tredici giorni', 'Serve un mezzo alto con ruota di scorta vera per il ripio; le auto finiscono presto.'],
    ['Febbraio', 'Volo interno Santiago-Balmaceda A/R', 'Conviene avere largo margine di coincidenza al rientro su Santiago.'],
    ['Febbraio', 'Alloggi a Cerro Castillo e Puerto Río Tranquilo', 'Paesi minuscoli: le cabañas con stufa a legna vanno bloccate prima.'],
    ['Marzo', 'Ingressi parchi Queulat, Cerro Castillo e Patagonia', 'Prenotazione online su pasesparques.cl (Queulat ha ingressi contingentati).', 'https://www.pasesparques.cl']
  ],
  sapere: [
    ['Finestra perfetta prima delle piogge', 'Fine marzo – inizio aprile è il momento d’oro della Carretera Austral: poca folla, primi colori autunnali e clima ancora asciutto prima delle piogge di metà aprile.'],
    ['Sterrato e rifornimenti', 'Tra Cerro Castillo e Cochrane i chilometri di ripio rallentano la media a 45–50 km/h. Fare pieno ogni volta che si trova un distributore (Coyhaique, Tranquilo, Cochrane).'],
    ['Mappa offline e contanti', 'Fuori dai centri abitati il segnale mobile sparisce spesso; portare pesos cileni per barche e piccoli alloggi.']
  ]
},
/* ------------------------------------------------------------------ 5 */
{
  id: 'ushuaia', nome: 'Terra del Fuoco e El Chaltén', breve: 'Ushuaia e Chaltén',
  colore: '#7C2D50', testo: '#fff', scuro: '#7C2D50',
  da: '2027-03-27', a: '2027-04-11', ferie: 9,
  luoghi: 'Ushuaia, Perito Moreno, El Chaltén',
  perche: 'Tutto in Argentina, zero frontiere e zero giornate perse in bus verso il Cile. A fine marzo a Ushuaia l’autunno è già rosso fuoco sul mare e ci sono ancora gli ultimi pinguini a Isla Martillo, poi volo diretto per El Calafate ed El Chaltén.',
  contro: 'Si rinuncia alle Torres del Paine, e a Ushuaia il meteo cambia rapidamente tra sole, vento e pioggia.',
  camera: { lat: -51.6, lon: -70.4, d: 18 },
  rotta: [['ba','ushuaia','volo'],['ushuaia','calafate','volo'],['calafate','chalten','terra'],['chalten','calafate','terra'],['calafate','ba','volo']],
  tappe: [
    { luogo: 'ba', titolo: 'Buenos Aires', foto: 'telmo', giorni: [
      { t: 'Volo da Malpensa', x: 'Partenza sabato pomeriggio/sera da Milano Malpensa con uno scalo (Madrid, Roma o San Paolo), notte in aereo.', n: 0, m: 0 },
      { t: 'San Telmo di domenica', x: 'Domenica di Pasqua in città: fiera di strada a San Telmo, cena leggera e a letto presto.', n: 25, m: 25 } ] },
    { luogo: 'ushuaia', titolo: 'Terra del Fuoco', foto: 'esmeralda', foto2: 'pinguini', giorni: [
      { t: 'Volo a Ushuaia', x: 'Tre ore e mezza fino alla città più a sud del mondo. Passeggiata sul lungomare del Canale di Beagle.', n: 20, m: 20 },
      { t: 'Canale di Beagle e Isla Martillo', x: 'Navigazione al faro Les Éclaireurs e fino alla colonia di Isla Martillo: a fine marzo si incontrano ancora gli ultimi pinguini di Magellano e Papua.', n: 20, m: 20 },
      { t: 'Laguna Esmeralda', x: 'Sentiero tra torbiere e boschi di lenga rosso acceso fino alla laguna glaciale color smeraldo.', cam: '9,5 km, 250 m di salita, 4 ore', n: 20, m: 470 },
      { t: 'Parco Tierra del Fuego', x: 'Senda Costera sul mare tra i boschi autunnali fino a Bahía Lapataia, oppure salita panoramica al Cerro Guanaco.', cam: '14 km, 400 m di salita, 5-6 ore', n: 20, m: 970 },
      { t: 'Glaciar Martial o riserva', x: 'Salita sopra Ushuaia con vista su tutto il Canale di Beagle, oppure giorno di recupero meteo.', cam: '7 km, 550 m di salita, 3-4 ore', n: 20, m: 1050 } ] },
    { luogo: 'calafate', titolo: 'Perito Moreno', foto: 'moreno', giorni: [
      { t: 'Volo diretto a El Calafate', x: 'Un’ora e venti diretta da Ushuaia: niente frontiere né bus infiniti. Nel pomeriggio laguna Nimez.', n: 200, m: 200 },
      { t: 'Il ghiacciaio', x: 'Mattina sulle passerelle davanti al fronte del Perito Moreno, poi barca o minitrekking con i ramponi.', n: 200, m: 350 } ] },
    { luogo: 'chalten', titolo: 'El Chaltén', foto: 'fitzroy', foto2: 'torre', giorni: [
      { t: 'Bus e primo belvedere', x: 'Meno di tre ore di strada da El Calafate. Al tramonto salita ai Cóndores.', cam: '2,6 km, 100 m di salita', n: 400, m: 500 },
      { t: 'Laguna de los Tres', x: 'Il sentiero del Fitz Roy. Gli ultimi due chilometri sono ripidi: meglio avere i ramponcini.', cam: '25 km, 850 m di salita, 8-9 ore', n: 400, m: 1170 },
      { t: 'Laguna Torre', x: 'Valle quasi piatta nel bosco di lenga, fino agli iceberg sotto il Cerro Torre.', cam: '18 km, 7-8 ore', n: 400, m: 640 },
      { t: 'Loma del Pliegue Tumbado', x: 'Il balcone su Fitz Roy e Torre insieme, solo con il cielo aperto.', cam: '17 km, 900 m di salita, 7-8 ore', n: 400, m: 1280 },
      { t: 'Giorno di riserva', x: 'Serve per il vento. Se tutto è andato bene, Chorrillo del Salto e rientro rilassato.', n: 400, m: 500 } ] },
    { luogo: 'ba', titolo: 'Rientro', giorni: [
      { t: 'El Calafate, Buenos Aires, Malpensa', x: 'Bus mattutino per l’aeroporto, volo per Buenos Aires e intercontinentale serale verso Malpensa.', n: 0, m: 200 },
      { t: 'A casa', x: 'Arrivo la domenica, tre giorni pieni prima degli impegni del 15 aprile.', n: 0, m: 0 } ] }
  ],
  quota: 'Nessun problema di quota: si dorme sempre tra il livello del mare e 400 metri, con punto massimo a 1.280.',
  costi: { volo: 1100, interni: 380, dormire: 690, mangiare: 470, ingressi: 260, auto: 0 },
  extra: [ { n: 'Minitrekking sul Perito Moreno', c: 290 }, { n: 'Camminata a terra tra i pinguini a Isla Martillo (Piratour)', c: 210 } ],
  prenota: [
    ['Adesso', 'Volo Malpensa–Buenos Aires andata e ritorno', 'Un solo biglietto semplice A/R (27 mar – 11 apr) con uno scalo.'],
    ['Entro fine gennaio', 'Escursione Isla Martillo (fine marzo)', 'A fine stagione i posti a terra con Piratour sono pochissimi; in alternativa catamarano dal porto.'],
    ['Entro fine gennaio', 'El Chaltén, cinque notti (5-9 apr)', 'Gli alloggi con cucina finiscono presto.'],
    ['Febbraio', 'Tre voli interni Aerolíneas', 'Buenos Aires-Ushuaia, diretto Ushuaia-El Calafate, El Calafate-Buenos Aires.'],
    ['Marzo', 'Ingressi parchi Tierra del Fuego e Los Glaciares + polizza', 'In Argentina la polizza sanitaria è requisito d’ingresso (decreto 366/2025).', 'https://www.argentina.gob.ar/parquesnacionales/losglaciares/tarifas']
  ],
  sapere: [
    ['Stagione dei pinguini al limite', 'I pinguini di Magellano e Papua restano su Isla Martillo fino a fine marzo / primissimi di aprile. Mettere Ushuaia all’inizio del viaggio (30 marzo) massimizza le probabilità.'],
    ['Autunno anticipato sul Beagle', 'Essendo cinque gradi più a sud di El Chaltén, a Ushuaia le lenga diventano rosse già tra fine marzo e i primi di aprile.'],
    ['Logistica semplicissima', 'Zero noleggio auto, zero dogane, e il diretto Ushuaia–El Calafate fa risparmiare due giornate intere di trasferimenti.']
  ]
},
/* ------------------------------------------------------------------ 6 */
{
  id: 'noa', nome: 'Nord-Ovest Argentino e Iguazú', breve: 'NOA e Iguazú',
  colore: '#E6A622', testo: '#261800', scuro: '#8C5600',
  da: '2027-03-27', a: '2027-04-11', ferie: 9,
  luoghi: 'Salta, Humahuaca, Cafayate, Iguazú',
  perche: 'Il contrasto più sorprendente e il giro che costa meno: montagne di quattordici colori, saline, Ruta 40 e vigneti in vendemmia nel Nord-Ovest, poi volo diretto verso la foresta subtropicale e le cascate di Iguazú.',
  contro: 'Meno trekking alpini lunghi rispetto alla Patagonia: si alternano guida panoramica, passeggiate brevi e giornate in quota.',
  camera: { lat: -25.4, lon: -61.2, d: 17 },
  rotta: [['ba','salta','volo'],['salta','humahuaca','terra'],['humahuaca','salta','terra'],['salta','cafayate','terra'],['cafayate','salta','terra'],['salta','iguazu','volo'],['iguazu','ba','volo']],
  tappe: [
    { luogo: 'ba', titolo: 'Buenos Aires', foto: 'telmo', giorni: [
      { t: 'Volo da Malpensa', x: 'Partenza sabato pomeriggio/sera da Milano Malpensa con uno scalo (Madrid, Roma o San Paolo), notte in aereo.', n: 0, m: 0 },
      { t: 'San Telmo di domenica', x: 'Domenica di Pasqua in città: fiera di San Telmo, parrilla e serata tranquilla.', n: 25, m: 25 } ] },
    { luogo: 'humahuaca', titolo: 'Quebrada de Humahuaca', foto: 'hornocal', foto2: 'purmamarca', giorni: [
      { t: 'Volo a Salta e Purmamarca', x: 'Volo mattutino, ritiro auto e due ore fino al villaggio sotto il Cerro de los Siete Colores.', n: 2320, m: 2320 },
      { t: 'Salinas Grandes', x: 'Salita sulla Cuesta de Lipán fino a 4.170 m, salar bianco abbagliante e Paseo de los Colorados.', cam: '4 km, facile', n: 2320, m: 4170 },
      { t: 'Tilcara e la Quebrada', x: 'Pucará preincaico, camminata alla Garganta del Diablo di Tilcara e villaggi di adobe.', cam: '8 km, 250 m di salita', n: 2460, m: 2750 },
      { t: 'Serranía de Hornocal', x: 'Il Cerro de los 14 Colores sopra Humahuaca: luce perfetta nel tardo pomeriggio, a 4.350 m dormendo poi in basso.', cam: '3 km, in quota', n: 2460, m: 4350 },
      { t: 'Iruya o rientro a Salta', x: 'Deviazione panoramica verso il borgo sospeso di Iruya oppure discesa tranquilla verso Salta.', n: 1200, m: 4000 } ] },
    { luogo: 'cafayate', titolo: 'Valli Calchaquíes', foto: 'cafayate', giorni: [
      { t: 'Cuesta del Obispo e Cachi', x: 'Strada spettacolare nel Parque Nacional Los Cardones, tra migliaia di cactus giganti, fino a Cachi.', n: 2280, m: 3350 },
      { t: 'Ruta 40 fino a Cafayate', x: 'Una delle tappe più scenografiche della Ruta 40, attraverso la Quebrada de las Flechas.', n: 1680, m: 2300 },
      { t: 'Quebrada de las Conchas', x: 'Garganta del Diablo, Anfiteatro, Los Castillos e camminata a Los Colorados; pomeriggio tra le cantine in vendemmia.', cam: '9 km, 250 m di salita', n: 1680, m: 1950 },
      { t: 'Rientro a Salta', x: 'Due ore e mezza di strada, riconsegna auto e serata nel centro coloniale di Salta.', n: 1200, m: 1680 } ] },
    { luogo: 'iguazu', titolo: 'Cascate di Iguazú', foto: 'iguazu', giorni: [
      { t: 'Volo diretto Salta–Iguazú', x: 'Un’ora e quarantacinque diretto con Aerolíneas Argentinas: dalle Ande aride alla giungla subtropicale.', n: 180, m: 180 },
      { t: 'Lato argentino', x: 'Giornata piena tra Circuito Superior, Inferior, Sendero Macuco e la passerella sulla Garganta del Diablo.', cam: '14 km, in piano', n: 180, m: 220 },
      { t: 'Lato brasiliano', x: 'Passaggio di frontiera in giornata per la vista panoramica d’insieme sui 275 salti, più Parque das Aves.', cam: '6 km, facile', n: 180, m: 220 } ] },
    { luogo: 'ba', titolo: 'Rientro', giorni: [
      { t: 'Iguazú, Buenos Aires, Malpensa', x: 'Volo mattutino per Buenos Aires e intercontinentale serale verso Malpensa.', n: 0, m: 180 },
      { t: 'A casa', x: 'Arrivo la domenica, tre giorni pieni prima del 15 aprile.', n: 0, m: 0 } ] }
  ],
  quota: 'Acclimatamento facilissimo: si dorme sempre sotto i 2.500 metri (Purmamarca, Tilcara, Cachi) salendo sopra i 4.000 solo per poche ore di giorno.',
  costi: { volo: 1100, interni: 340, dormire: 460, mangiare: 340, ingressi: 150, auto: 210 },
  extra: [ { n: 'Giro in gommone sotto i salti di Iguazú (Gran Aventura)', c: 75 }, { n: 'Notte in bodega di charme a Cafayate', c: 110 } ],
  prenota: [
    ['Adesso', 'Volo Malpensa–Buenos Aires andata e ritorno', 'Un solo biglietto semplice A/R (27 mar – 11 apr) con uno scalo.'],
    ['Entro fine gennaio', 'Alloggi a Purmamarca e Cafayate', 'Fine marzo – 2 aprile include Semana Santa e festa nazionale in Argentina: vanno bloccati presto.'],
    ['Febbraio', 'Voli interni (incluso diretto Salta–Iguazú)', 'Il diretto Aerolíneas Salta–Iguazú opera 4–5 giorni a settimana: incastrare il giorno esatto.'],
    ['Febbraio', 'Auto a Salta, nove giorni', 'Per la Ruta 40 tra Cachi e Cafayate e la salita all’Hornocal meglio un’auto alta o SUV.'],
    ['Marzo', 'Ingressi Iguazú (Argentina + Brasile) e polizza', 'In Argentina la polizza sanitaria è requisito d’ingresso; controllare i biglietti online del parco.', 'https://ventaweb.apn.gob.ar']
  ],
  sapere: [
    ['Clima in miglioramento', 'Le piogge estive del Nord-Ovest terminano proprio a metà marzo: fine marzo – inizio aprile offre giornate miti (20–24 °C), vendemmia a Cafayate e cascate di Iguazú ricche d’acqua.'],
    ['Zero rischi boliviani', 'Si toccano saline, canyon colorati e passi oltre i 4.300 m restando sempre in Argentina, senza i blocchi stradali della Bolivia.'],
    ['Volo diretto Salta–Iguazú', 'Aerolíneas Argentinas collega Salta e Puerto Iguazú senza passare da Buenos Aires in 1h45 (4–5 frequenze settimanali).']
  ]
},
/* ------------------------------------------------------------------ 7 */
{
  id: 'rapanui', nome: 'Atacama, salar e Rapa Nui', breve: 'Atacama e Rapa Nui',
  colore: '#15616D', testo: '#fff', scuro: '#15616D',
  da: '2027-03-25', a: '2027-04-11', ferie: 11,
  luoghi: 'Atacama, Uyuni, Isola di Pasqua',
  perche: 'Dall’altopiano andino a 4.800 metri direttamente nel mezzo del Pacifico: deserto di Atacama, specchio d’acqua del Salar de Uyuni a fine marzo e cinque giorni a Rapa Nui tra Moai, vulcani e oceano a 24 °C.',
  contro: 'Il volo per Rapa Nui alza il budget e i giorni di viaggio aerei pesano; resta la salita rapida in quota verso la Bolivia.',
  camera: { lat: -27.2, lon: -73.4, d: 24 },
  rotta: [['scl','sanpedro','volo'],['sanpedro','uyuni','terra'],['uyuni','sanpedro','terra'],['sanpedro','scl','volo'],['scl','rapanui','volo'],['rapanui','scl','volo']],
  tappe: [
    { luogo: 'sanpedro', titolo: 'Atacama', foto: 'piedras', foto2: 'tatio', giorni: [
      { t: 'Volo da Malpensa per Santiago', x: 'Partenza giovedì pomeriggio/sera da Milano Malpensa con uno scalo, notte in aereo.', n: 0, m: 0 },
      { t: 'San Pedro de Atacama', x: 'Volo per Calama e trasferimento nel deserto. Sera tranquilla senza alcol.', n: 2440, m: 2440 },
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
      { t: 'Calama e Santiago', x: 'Volo di rientro a Santiago e una sera a Lastarria prima di volare nel Pacifico.', n: 550, m: 2440 } ] },
    { luogo: 'rapanui', titolo: 'Rapa Nui', foto: 'moai', foto2: 'ranoraraku', giorni: [
      { t: 'Volo per l’Isola di Pasqua', x: 'Cinque ore e mezza sull’oceano con LATAM (due ore di fuso in meno); tramonto ai Moai di Ahu Tahai.', n: 50, m: 50 },
      { t: 'Rano Raraku e Ahu Tongariki', x: 'La cava vulcanica con centinaia di Moai scolpiti nella roccia e i 15 giganti davanti all’oceano.', cam: '8 km, facile', n: 50, m: 180 },
      { t: 'Orongo e Rano Kau', x: 'Il cratere vulcanico a picco sul mare e il villaggio cerimoniale dell’Uomo Uccello; pomeriggio snorkeling.', cam: '10 km, 320 m di salita', n: 50, m: 320 },
      { t: 'Spiaggia di Anakena', x: 'Ahu Nau Nau con i Moai sulla sabbia bianca, bagno nell’oceano a 24 °C e tramonto a Puna Pau.', cam: '7 km, facile', n: 50, m: 150 },
      { t: 'Alba a Tongariki e Terevaka', x: 'Alba dietro i 15 Moai e salita al punto più alto dell’isola, vista a 360° sul Pacifico.', cam: '12 km, 400 m di salita', n: 50, m: 507 } ] },
    { luogo: 'scl', titolo: 'Rientro', giorni: [
      { t: 'Rapa Nui, Santiago, Malpensa', x: 'Volo di rientro a Santiago (attenzione alle +2 ore di fuso) e intercontinentale la sera verso Malpensa.', n: 0, m: 550 },
      { t: 'A casa', x: 'Arrivo la domenica, tre giorni pieni prima del 15 aprile.', n: 0, m: 0 } ] }
  ],
  quota: 'La salita al confine boliviano resta il punto critico (2.440 → 4.100 m la prima notte). Poi si scende letteralmente a livello del mare nel Pacifico.',
  costi: { volo: 1150, interni: 820, dormire: 690, mangiare: 540, ingressi: 620, auto: 110 },
  extra: [ { n: 'Immersione o snorkeling guidato con tartarughe a Rapa Nui', c: 95 }, { n: 'Fuoristrada privato in Bolivia', c: 450 } ],
  prenota: [
    ['Adesso', 'Volo Malpensa–Santiago + tratta LATAM Santiago–Rapa Nui', 'Da Malpensa conviene guardare LATAM (diretto MXP–San Paolo + coincidenza per Santiago e Rapa Nui) oppure Iberia via Madrid (25 mar – 11 apr).'],
    ['Entro fine gennaio', 'San Pedro de Atacama (26-30 mar) e Hanga Roa (5-10 apr)', 'Atacama cade in Semana Santa; a Rapa Nui l’alloggio registrato SERNATUR è obbligatorio per l’ingresso.'],
    ['Febbraio', 'Fuoristrada San Pedro–Uyuni–San Pedro, 4 giorni', 'Chiedere dove si dorme la prima notte e a che quota (meglio Villamar).'],
    ['Marzo', 'Modulo FUI e ingresso Parco Nazionale Rapa Nui', 'Obbligatorio compilare il Formulario Único de Ingreso prima dell’imbarco; nei siti principali serve guida locale.', 'https://ingresorapanui.interior.gob.cl'],
    ['Una settimana prima', 'Situazione in Bolivia', 'Verificare eventuali blocchi stradali; in caso di problemi si allunga Atacama.', 'https://www.viaggiaresicuri.it']
  ],
  sapere: [
    ['Fine estate a Rapa Nui', 'A inizio aprile l’isola è calda (22–24 °C giorno e notte), con la decade più asciutta del periodo e molta meno folla rispetto a febbraio.'],
    ['Regole di ingresso sull’isola', 'Servono biglietto A/R, prenotazione in struttura registrata SERNATUR, modulo FUI compilato e guida locale autorizzata per accedere a Rano Raraku e Orongo.'],
    ['3.700 km a ovest', 'Sulla mappa 3D la rotta punta verso ovest sul Pacifico per mantenere leggibile la scala delle Ande: Rapa Nui si trova cinque ore e mezza di volo a ovest di Santiago.']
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
  ['Voli Milano Malpensa–Sudamerica (1 scalo: LATAM via San Paolo, Iberia via Madrid, ITA via Roma)', 'https://www.latamairlines.com/it/it'],
  ['Altitudini della mappa: Terrain Tiles (Mapzen, AWS Open Data)', 'https://registry.opendata.aws/terrain-tiles/']
];
