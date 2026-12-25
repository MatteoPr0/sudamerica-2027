/* Tutti i contenuti del sito stanno qui: per cambiare una data, un testo o un prezzo basta questo file.
   Quota: n = metri a cui si dorme, m = punto più alto della giornata. */
const LUOGHI = {
  ba:       { nome: 'Buenos Aires', lat: -34.60, lon: -58.40 },
  scl:      { nome: 'Santiago', lat: -33.45, lon: -70.67 },
  calafate: { nome: 'El Calafate', lat: -50.34, lon: -72.26 },
  chalten:  { nome: 'El Chaltén', lat: -49.33, lon: -72.89 },
  natales:  { nome: 'Puerto Natales', lat: -51.73, lon: -72.49 },
  paine:    { nome: 'Torres del Paine', lat: -50.98, lon: -72.95 },
  bariloche:{ nome: 'Bariloche', lat: -41.13, lon: -71.31 },
  sanpedro: { nome: 'San Pedro de Atacama', lat: -22.91, lon: -68.20 },
  uyuni:    { nome: 'Salar de Uyuni', lat: -20.20, lon: -67.50 },
  lapaz:    { nome: 'La Paz', lat: -16.50, lon: -68.15 },
  cusco:    { nome: 'Cusco', lat: -13.52, lon: -71.97 },
  machu:    { nome: 'Machu Picchu', lat: -13.16, lon: -72.54 },
  huaraz:   { nome: 'Huaraz', lat: -9.53, lon: -77.53 },
  lima:     { nome: 'Lima', lat: -12.05, lon: -77.04 }
};

const IMPEGNI = [
  { da: '2027-04-15', a: '2027-04-15', nome: '15, 17–18 apr', etichettaDa: '2027-04-15', etichettaA: '2027-04-18' },
  { da: '2027-04-17', a: '2027-04-18', nome: '' },
  { da: '2027-04-24', a: '2027-04-26', nome: 'Congresso Milano' },
  { da: '2027-05-07', a: '2027-05-08', nome: 'Congresso Siena' }
];

const FESTIVI = [
  { data: '2027-03-29', nome: 'Pasquetta' }
];

/* Medie 2015-2025, decade per decade: [massima, minima, % di giorni con almeno 1 mm di pioggia o neve] */
const CLIMA = {
  colonne: ['21-31 mar', '1-10 apr', '11-20 apr', '21-30 apr', '1-10 mag', '11-20 mag', '21-31 mag'],
  righe: [
    { nome: 'El Chaltén', quota: '400 m', v: [[13,5,45],[10,3,54],[11,3,53],[8,2,55],[8,1,41],[7,0,52],[5,-1,50]], luce: ['11,8','11,2','10,6','10,0','9,4','8,8','8,3'] },
    { nome: 'Bariloche', quota: '770 m', v: [[18,8,17],[16,7,30],[14,7,34],[12,5,36],[11,5,41],[10,4,44],[8,2,46]], luce: ['11,9','11,3','10,9','10,5','10,1','9,7','9,4'] },
    { nome: 'San Pedro de Atacama', quota: '2.440 m', v: [[26,10,7],[25,10,1],[24,8,3],[23,7,1],[22,6,0],[21,5,1],[20,4,6]], luce: ['12,0','11,7','11,6','11,4','11,2','11,0','10,8'] },
    { nome: 'Salar de Uyuni', quota: '3.670 m', v: [[17,2,17],[17,2,5],[16,0,4],[16,0,2],[15,-1,0],[13,-3,0],[12,-3,0]], luce: ['12,0','11,8','11,6','11,4','11,3','11,1','11,0'] },
    { nome: 'Cusco', quota: '3.380 m', v: [[16,8,82],[16,7,80],[16,7,61],[17,6,48],[16,6,45],[17,6,32],[17,5,20]], luce: ['12,0','11,9','11,8','11,7','11,6','11,5','11,4'] },
    { nome: 'Huaraz', quota: '3.050 m', v: [[19,9,86],[19,9,95],[20,8,74],[20,9,76],[20,8,64],[19,8,49],[20,8,32]], luce: ['12,1','12,0','11,9','11,8','11,7','11,7','11,6'] }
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
      { t: 'Volo da Roma', x: 'Il diretto parte il sabato sera e arriva all’alba. Da Milano serve una coincidenza.', n: 0, m: 0 },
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
      { t: 'Puerto Natales o Punta Arenas, Santiago, Europa', x: 'Il 10 aprile l’aeroporto di Puerto Natales ha già concluso le chiusure di marzo; in alternativa tre ore di bus fino a Punta Arenas. Da Santiago si vola di sera.', n: 0, m: 0 },
      { t: 'A casa', x: 'Arrivo la domenica, tre giorni pieni prima degli impegni del 15 aprile.', n: 0, m: 0 } ] }
  ],
  quota: 'Qui la quota non è un problema: si dorme sempre sotto i 500 metri e il punto più alto è il Pliegue Tumbado, 1.280.',
  costi: { volo: 1150, interni: 330, dormire: 700, mangiare: 480, ingressi: 280, auto: 160 },
  extra: [ { n: 'Minitrekking sul Perito Moreno', c: 290 }, { n: 'Tre notti nei rifugi del Paine al posto di Puerto Natales', c: 420 } ],
  prenota: [
    ['Adesso', 'Volo Roma-Buenos Aires e ritorno da Santiago', 'Un solo biglietto multitratta (27 mar – 11 apr): si evita di tornare indietro fino a Buenos Aires.'],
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
      { t: 'Volo da Roma', x: 'Si parte il martedì sera, prima della settimana di Pasqua.', n: 0, m: 0 },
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
      { t: 'Bariloche, Buenos Aires, Roma', x: 'Volo del mattino, almeno cinque ore di margine a Buenos Aires se cambia l’aeroporto.', n: 0, m: 0 },
      { t: 'A casa', x: 'Arrivo la domenica, tre giorni pieni prima del 15 aprile.', n: 0, m: 0 } ] }
  ],
  quota: 'Nessun problema di quota: si dorme al massimo a 770 metri e il Refugio Frey è a 1.700.',
  costi: { volo: 1100, interni: 510, dormire: 900, mangiare: 610, ingressi: 290, auto: 240 },
  extra: [ { n: 'Minitrekking sul Perito Moreno', c: 290 }, { n: 'Una notte al Refugio Frey', c: 45 } ],
  prenota: [
    ['Adesso', 'Volo Roma-Buenos Aires andata e ritorno', 'Entrando e uscendo da Buenos Aires basta il biglietto semplice (23 mar – 11 apr), con il diretto.'],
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
      { t: 'Volo per Santiago', x: 'Partenza di mercoledì sera, notte in aereo.', n: 0, m: 0 },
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
      { t: 'Bariloche, Buenos Aires, Roma', x: 'Volo del mattino e diretto la sera.', n: 0, m: 0 },
      { t: 'A casa', x: 'Arrivo la domenica, prima degli impegni del 15 aprile.', n: 0, m: 0 } ] }
  ],
  quota: 'La salita al confine boliviano è il punto critico: dai 2.440 metri di San Pedro ai 4.100 della prima notte, più di tre volte il passo consigliato. Le due giornate sopra i 4.000 dormendo in basso aiutano, ma non bastano a tutti.',
  costi: { volo: 1150, interni: 480, dormire: 590, mangiare: 480, ingressi: 510, auto: 150 },
  extra: [ { n: 'Salita guidata al Cerro Toco, 5.600 m', c: 140 }, { n: 'Fuoristrada privato in Bolivia', c: 450 } ],
  prenota: [
    ['Adesso', 'Volo multitratta (24 mar – 11 apr)', 'Andata su Santiago, ritorno da Buenos Aires.'],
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
  id: 'peru', nome: 'Perù d’alta quota', breve: 'Perù',
  colore: '#0B6655', testo: '#fff', scuro: '#0B6655',
  da: '2027-05-09', a: '2027-05-23', ferie: 10,
  luoghi: 'Valle Sacra, Salkantay, Machu Picchu, Huaraz',
  perche: 'Il trekking più bello e quello che costa meno. A metà maggio la stagione delle piogge è finita e la folla di luglio non è ancora arrivata.',
  contro: 'Programma stretto, senza un giorno di riserva, e dal quinto giorno si sta quasi sempre sopra i 3.000 metri.',
  camera: { lat: -13.6, lon: -72.6, d: 21 },
  rotta: [['lima','cusco','volo'],['cusco','machu','terra'],['machu','cusco','terra'],['cusco','lima','volo'],['lima','huaraz','volo'],['huaraz','lima','volo']],
  tappe: [
    { luogo: 'cusco', titolo: 'Valle Sacra', foto: 'sacra', giorni: [
      { t: 'Volo per Lima', x: 'Si parte la domenica, il giorno dopo Siena, con uno scalo in Europa. Si arriva in serata.', n: 150, m: 150 },
      { t: 'Cusco e subito giù', x: 'Dall’aeroporto direttamente a Ollantaytambo: 600 metri più in basso di Cusco, si dorme meglio.', n: 2800, m: 3400 },
      { t: 'Moray, Maras, Ollantaytambo', x: 'I terrazzamenti rotondi, le saline e la fortezza.', cam: '7 km, in discesa', n: 2800, m: 3500 },
      { t: 'Pisac e Cusco', x: 'Rovine la mattina, Cusco nel pomeriggio.', n: 3400, m: 3400 },
      { t: 'Cusco', x: 'Sacsayhuamán e San Blas. Controllo dell’attrezzatura con l’agenzia.', cam: '5 km', n: 3400, m: 3700 } ] },
    { luogo: 'machu', titolo: 'Salkantay', foto: 'salkantay', foto2: 'machu', giorni: [
      { t: 'Laguna Humantay', x: 'Trasferimento a Soraypampa e salita alla laguna.', cam: '4 km, 350 m di salita', n: 3900, m: 4250 },
      { t: 'Il passo', x: 'La giornata dura: 4.630 metri davanti al Salkantay, poi giù fino al bosco umido.', cam: '21 km, 750 m di salita, 8-9 ore', n: 2900, m: 4630 },
      { t: 'La selva', x: 'Orchidee, piantagioni di caffè e granadiglia.', cam: '16 km, in discesa', n: 2050, m: 2900 },
      { t: 'Llactapata', x: 'Il colle da cui si vede Machu Picchu di fronte, poi Aguas Calientes lungo i binari.', cam: '18 km, 700 m di salita', n: 2050, m: 2750 },
      { t: 'Machu Picchu', x: 'Ingresso presto. Treno e bus per Cusco nel pomeriggio.', cam: '4 km', n: 3400, m: 2430 } ] },
    { luogo: 'huaraz', titolo: 'Cordillera Blanca', foto: 'paron', foto2: 'l69', giorni: [
      { t: 'Cusco, Lima, Huaraz', x: 'Due voli. Se la coincidenza salta c’è il bus notturno, otto ore.', n: 3050, m: 3400 },
      { t: 'Laguna Parón', x: 'La laguna più grande della cordillera, con il Garcilaso in fondo.', cam: '6 km, facile', n: 3050, m: 4200 },
      { t: 'Laguna 69', x: 'La salita classica. Partenza alle cinque.', cam: '14 km, 750 m di salita, 6-7 ore', n: 3050, m: 4600 },
      { t: 'Huaraz, Lima, Europa', x: 'Volo o bus la mattina, intercontinentale la sera.', n: 0, m: 3050 },
      { t: 'A casa', x: 'Arrivo la domenica.', n: 0, m: 0 } ] }
  ],
  quota: 'La prima notte in valle serve a questo: da Lima si sale a 2.800 e non ai 3.400 di Cusco. Il passo di 4.630 metri arriva al settimo giorno.',
  costi: { volo: 950, interni: 320, dormire: 250, mangiare: 230, ingressi: 820, auto: 0 },
  extra: [ { n: 'Rifugi con cupole di vetro sul Salkantay', c: 180 }, { n: 'Tre giorni in più a Huaraz', c: 190 } ],
  prenota: [
    ['Adesso', 'Machu Picchu', 'Dal 15 dicembre si compra fino a un anno prima. Per la visita classica serve il circuito 2.', 'https://tuboleto.cultura.pe'],
    ['Adesso', 'Volo per Lima', 'Dall’Italia non ci sono diretti: si passa da Madrid o Parigi.'],
    ['Febbraio', 'Salkantay, cinque giorni', 'Chiedere se l’ingresso a Machu Picchu e il treno sono compresi, prima di comprarli a parte.'],
    ['Febbraio', 'Voli per Cusco e per Huaraz', 'Con un solo biglietto Cusco-Lima-Huaraz, se la compagnia lo vende.'],
    ['Aprile', 'Laguna 69', 'Si entra solo con un’agenzia autorizzata.', 'https://gestion.pe/peru/parque-nacional-huascaran-dos-atractivos-solo-podran-ser-visitados-con-agencias-autorizadas-noticia/'],
    ['Aprile', 'Polizza che copra l’alta quota', 'Fino a 5.000 metri, con soccorso e rientro sanitario.']
  ],
  sapere: [
    ['Machu Picchu nel 2027', 'Il biglietto per gli stranieri passa da 152 a 163 soles, circa 44 euro.', 'El Universo', 'https://eluniverso.com/larevista/turismo/machu-picchu-tendra-nuevas-tarifas-de-ingreso-en-2027-nota/'],
    ['I treni si fermano', 'Le proteste bloccano ogni tanto la ferrovia di Machu Picchu. La giornata a Huaraz più sacrificabile è la Laguna Parón.', 'Foreign Office', 'https://www.gov.uk/foreign-travel-advice/peru/regional-risks'],
    ['La pioggia non è zero', 'Sul Salkantay a metà maggio il modello dà ancora un po’ di pioggia quattro giorni su dieci. Spostando tutto di dieci giorni si scende a tre.']
  ]
},
/* ------------------------------------------------------------------ 5 */
{
  id: 'ande', nome: 'Dall’Atacama a Cusco', breve: 'Atacama-Cusco',
  colore: '#F0B323', testo: '#2A1C00', scuro: '#8A5B00',
  da: '2027-05-09', a: '2027-05-28', ferie: 15,
  luoghi: 'Atacama, Uyuni, Valle Sacra, Machu Picchu',
  perche: 'La traversata: tre Paesi via terra e in quota, con l’acclimatamento fatto per gradi. Si chiude a Cusco il 27 maggio, il giorno del Corpus Domini, con le statue dei santi portate in piazza.',
  contro: 'Quindici giorni di ferie e un passaggio obbligato in Bolivia, che nel 2026 è stata bloccata più volte.',
  camera: { lat: -19.6, lon: -69.6, d: 26 },
  rotta: [['scl','sanpedro','volo'],['sanpedro','uyuni','terra'],['uyuni','lapaz','volo'],['lapaz','cusco','volo'],['cusco','machu','terra'],['machu','cusco','terra'],['cusco','lima','volo']],
  tappe: [
    { luogo: 'sanpedro', titolo: 'Atacama', foto: 'piedras', giorni: [
      { t: 'Volo per Santiago', x: 'Partenza la domenica, notte in aereo.', n: 0, m: 0 },
      { t: 'San Pedro de Atacama', x: 'Volo per Calama e strada nel deserto.', n: 2440, m: 2440 },
      { t: 'Valle de la Luna', x: 'In bici, tramonto sulle dune.', cam: '30 km in bici, facile', n: 2440, m: 2550 },
      { t: 'Lagune altiplaniche', x: 'Miscanti, Miñiques e Piedras Rojas.', n: 2440, m: 4200 },
      { t: 'Geyser del Tatio', x: 'All’alba, con dieci gradi sotto zero possibili.', n: 2440, m: 4320 },
      { t: 'Riposo e stelle', x: 'La luna è al primo quarto e tramonta dopo mezzanotte: telescopio tardi.', n: 2440, m: 2440 } ] },
    { luogo: 'uyuni', titolo: 'Salar de Uyuni', foto: 'colorada', foto2: 'cactus', giorni: [
      { t: 'Verso la Laguna Colorada', x: 'Laguna Verde, deserto di Dalí, Sol de Mañana.', n: 4100, m: 4850 },
      { t: 'Le valli di roccia', x: 'Lagune con i fenicotteri. Notte in un albergo di sale.', n: 3680, m: 4550 },
      { t: 'Alba sul salar', x: 'A maggio è asciutto e bianco. Isla Incahuasi, poi notte a Uyuni.', n: 3670, m: 3750 } ] },
    { luogo: 'cusco', titolo: 'Valle Sacra', foto: 'maras', giorni: [
      { t: 'Uyuni, La Paz, Cusco', x: 'Due voli e poi giù in valle a dormire.', n: 2800, m: 4060 },
      { t: 'Moray, Maras, Ollantaytambo', x: 'Terrazzamenti, saline e fortezza.', cam: '7 km, in discesa', n: 2800, m: 3500 },
      { t: 'Pisac e Cusco', x: 'Rovine la mattina, Cusco nel pomeriggio.', n: 3400, m: 3400 } ] },
    { luogo: 'machu', titolo: 'Salkantay e Machu Picchu', foto: 'machu', foto2: 'humantay', giorni: [
      { t: 'Laguna Humantay', x: 'Soraypampa e salita alla laguna. Ormai si è acclimatati.', cam: '4 km, 350 m di salita', n: 3900, m: 4250 },
      { t: 'Il passo', x: '4.630 metri, poi giù nel bosco umido.', cam: '21 km, 750 m di salita, 8-9 ore', n: 2900, m: 4630 },
      { t: 'La selva', x: 'Caffè, orchidee e terme a Santa Teresa.', cam: '16 km, in discesa', n: 2050, m: 2900 },
      { t: 'Llactapata', x: 'Vista su Machu Picchu dal colle di fronte.', cam: '18 km, 700 m di salita', n: 2050, m: 2750 },
      { t: 'Machu Picchu', x: 'Ingresso presto, treno nel pomeriggio.', cam: '4 km', n: 3400, m: 2430 } ] },
    { luogo: 'lima', titolo: 'Corpus Domini a Cusco', foto: 'corpus', giorni: [
      { t: 'Giorno di riserva', x: 'Vigilia della festa: le statue dei santi arrivano in città dalle parrocchie.', n: 3400, m: 3700 },
      { t: 'La processione, poi il volo', x: 'Mattina in Plaza de Armas. Volo per Lima nel pomeriggio e intercontinentale la sera.', n: 0, m: 3400 },
      { t: 'A casa', x: 'Arrivo il venerdì.', n: 0, m: 0 } ] }
  ],
  quota: 'La salita al confine boliviano è il punto critico: dai 2.440 metri di San Pedro ai 4.100 della prima notte. Superata quella, il Salkantay si affronta già acclimatati.',
  costi: { volo: 1100, interni: 540, dormire: 390, mangiare: 340, ingressi: 1230, auto: 0 },
  extra: [ { n: 'Salita guidata al Cerro Toco, 5.600 m', c: 140 }, { n: 'Rifugi con cupole di vetro sul Salkantay', c: 180 } ],
  prenota: [
    ['Adesso', 'Machu Picchu per il 25 maggio', 'Dal 15 dicembre si compra fino a un anno prima. Serve il circuito 2.', 'https://tuboleto.cultura.pe'],
    ['Adesso', 'Volo multitratta', 'Andata su Santiago, ritorno da Lima.'],
    ['Entro fine gennaio', 'Cusco dal 25 al 27 maggio', 'Per il Corpus Domini gli alberghi in centro si riempiono.'],
    ['Febbraio', 'Salkantay e fuoristrada per Uyuni', 'Chiedere la quota della prima notte in Bolivia.'],
    ['Febbraio', 'Voli Uyuni-La Paz e La Paz-Cusco', 'Sul secondo c’è una sola compagnia con il diretto.'],
    ['Marzo', 'Polizza e vaccinazioni', 'Leggere la scheda Bolivia sulla febbre gialla.', 'https://www.viaggiaresicuri.it'],
    ['Una settimana prima', 'Situazione in Bolivia', 'Con le strade chiuse si salta Uyuni e si vola Calama-Santiago-Lima-Cusco.', 'https://www.viaggiaresicuri.it']
  ],
  sapere: [
    ['Bolivia instabile', 'Nel maggio 2026, proprio in questo periodo, c’erano 59 blocchi stradali nel Paese. Conviene comprare tariffe modificabili per La Paz.', 'ANSA', 'https://www.ansa.it/sito/notizie/mondo/americalatina/2026/05/25/bolivia-59-blocchi-stradali-dopo-il-fallimento-dello-sgombero_e700c091-ecb1-48ea-bdee-11a41596f2f4.html'],
    ['Il Corpus Domini', 'La data viene dalla Pasqua: 60 giorni dopo il 28 marzo, giovedì 27 maggio. Il programma ufficiale del 2027 non è ancora uscito.'],
    ['Freddo di notte', 'Sull’altopiano a metà maggio si dorme con 3 gradi sotto zero in media, e i rifugi non sono riscaldati. Sacco a pelo pesante.']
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
  ['Biglietti di Torres del Paine', 'https://www.pasesparques.cl'],
  ['Chiusure dell’aeroporto di Puerto Natales', 'https://chile.travel/blog/aerodromo-de-natales-tendra-cierres-parciales-entre-enero-y-marzo-de-2027/'],
  ['Vendita dei biglietti per Machu Picchu', 'https://www.pauta.cl/actualidad/2026/12/05/machu-picchu-modifica-su-sistema-de-venta-de-entradas-conoce-las-nuevas-condiciones-de-acceso-para-2027.html'],
  ['Voli Roma-Buenos Aires, da 1.057 euro', 'https://www.ita-airways.com/lhg/it/it/o-d/cy-cy/roma-buenos-aires'],
  ['Altitudini della mappa: Terrain Tiles (Mapzen, AWS Open Data)', 'https://registry.opendata.aws/terrain-tiles/']
];
