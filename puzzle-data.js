// Crucigrama — Conocimiento General
// Pistas accesibles, cultura general mundial

const WORD_BANK = [
  // Geografía mundial
  { word: "PARIS", clue: "Capital de Francia, ciudad de la Torre Eiffel." },
  { word: "ROMA", clue: "Capital de Italia, ciudad eterna del Coliseo." },
  { word: "TOKIO", clue: "Capital de Japón, la metrópolis más poblada del mundo." },
  { word: "CAIRO", clue: "Capital de Egipto, junto a las pirámides de Guiza." },
  { word: "LIMA", clue: "Capital del Perú, fundada por Pizarro." },
  { word: "ATENAS", clue: "Cuna de la democracia y la filosofía griega." },
  { word: "PRAGA", clue: "Capital checa, la 'ciudad de las cien torres'." },
  { word: "OSLO", clue: "Capital noruega, sede del Nobel de la Paz." },
  { word: "BERLIN", clue: "Capital alemana, dividida por un muro hasta 1989." },
  { word: "VIENA", clue: "Capital austríaca, cuna de Mozart y Freud." },
  { word: "NILO", clue: "Río más largo del mundo, atraviesa Egipto." },
  { word: "SAHARA", clue: "Desierto más grande del mundo, en África." },
  { word: "ALPES", clue: "Cadena montañosa europea, famosa por el esquí." },
  { word: "ANDES", clue: "Cordillera más larga del mundo, en Sudamérica." },
  { word: "AMAZONAS", clue: "Río más caudaloso del mundo, en la selva tropical." },
  { word: "EVEREST", clue: "Montaña más alta del planeta, 8.849 metros." },
  { word: "TIBET", clue: "Meseta asiática conocida como el techo del mundo." },
  { word: "ISLA", clue: "Porción de tierra rodeada de agua." },
  { word: "CANAL", clue: "Vía artificial de agua; el de Panamá une dos océanos." },
  { word: "DELTA", clue: "Desembocadura ramificada de un río." },
  { word: "GOLFO", clue: "Entrada del mar en la costa, mayor que una bahía." },
  { word: "CABO", clue: "Punta de tierra que se adentra en el mar." },
  { word: "COSTA", clue: "Orilla del mar, franja litoral." },
  { word: "POLO", clue: "Extremo del eje terrestre, norte o sur." },
  { word: "OASIS", clue: "Zona fértil en medio del desierto." },

  // Ciencia
  { word: "ATOMO", clue: "Unidad básica de la materia." },
  { word: "CELULA", clue: "Unidad fundamental de los seres vivos." },
  { word: "PLANETA", clue: "Cuerpo celeste que orbita una estrella." },
  { word: "LUNAR", clue: "Relativo a la Luna, nuestro satélite natural." },
  { word: "SOLAR", clue: "Relativo al Sol, nuestra estrella." },
  { word: "ASTRO", clue: "Cuerpo celeste luminoso en el firmamento." },
  { word: "ORBITA", clue: "Trayectoria de un cuerpo alrededor de otro." },
  { word: "LASER", clue: "Haz de luz amplificada, invento del siglo XX." },
  { word: "RADAR", clue: "Sistema de detección por ondas electromagnéticas." },
  { word: "RADIO", clue: "Medio de comunicación por ondas sonoras." },
  { word: "MOTOR", clue: "Máquina que convierte energía en movimiento." },
  { word: "VACUNA", clue: "Preparado biológico para prevenir enfermedades." },
  { word: "VIRUS", clue: "Microorganismo que necesita un huésped para replicarse." },
  { word: "ACIDO", clue: "Sustancia de pH menor a 7, opuesta a base." },
  { word: "HELIO", clue: "Segundo elemento de la tabla periódica, gas noble." },
  { word: "PLOMO", clue: "Metal pesado de símbolo Pb, usado en la antigüedad." },
  { word: "COBRE", clue: "Metal rojizo, excelente conductor eléctrico." },

  // Historia y cultura
  { word: "CESAR", clue: "Julio ___, dictador romano asesinado en los idus de marzo." },
  { word: "NAPOLEON", clue: "Emperador francés derrotado en Waterloo." },
  { word: "CLEOPATRA", clue: "Última reina del Egipto ptolemaico." },
  { word: "MOZART", clue: "Compositor austríaco, genio de la música clásica." },
  { word: "DARWIN", clue: "Naturalista inglés, autor de la teoría de la evolución." },
  { word: "EDISON", clue: "Inventor de la bombilla eléctrica y el fonógrafo." },
  { word: "TESLA", clue: "Ingeniero de la corriente alterna, rival de Edison." },
  { word: "FRIDA", clue: "___ Kahlo, pintora mexicana de autorretratos icónicos." },
  { word: "PICASSO", clue: "Pintor español, creador del cubismo." },
  { word: "BEETHOVEN", clue: "Compositor alemán que creó sinfonías siendo sordo." },
  { word: "HOMERO", clue: "Poeta griego autor de la Ilíada y la Odisea." },
  { word: "DANTE", clue: "Autor de la Divina Comedia, poeta florentino." },
  { word: "PLATON", clue: "Filósofo griego, discípulo de Sócrates." },
  { word: "ATLAS", clue: "Titán condenado a sostener el cielo; colección de mapas." },
  { word: "MITO", clue: "Relato fabuloso de dioses y héroes." },
  { word: "EPICA", clue: "Género literario de la Ilíada y la Odisea." },
  { word: "PROSA", clue: "Forma de escritura opuesta al verso." },
  { word: "VERSO", clue: "Cada línea de un poema." },
  { word: "RIMA", clue: "Coincidencia de sonidos al final de un verso." },
  { word: "OPERA", clue: "Género musical que combina canto, música y teatro." },
  { word: "FLAUTA", clue: "Instrumento de viento de la orquesta." },
  { word: "PIANO", clue: "Instrumento de teclas inventado en Italia." },
  { word: "VIOLIN", clue: "Instrumento de cuerdas frotadas, el más agudo." },
  { word: "ARPA", clue: "Instrumento de cuerdas pulsadas, símbolo de Irlanda." },
  { word: "LIRA", clue: "Instrumento de la Grecia antigua, atributo de Apolo." },

  // Naturaleza y animales
  { word: "LEON", clue: "Rey de la selva, gran felino africano." },
  { word: "TIGRE", clue: "Felino rayado, el más grande del mundo." },
  { word: "AGUILA", clue: "Ave rapaz de gran envergadura, símbolo de poder." },
  { word: "DELFIN", clue: "Mamífero marino inteligente y sociable." },
  { word: "CORAL", clue: "Organismo marino que forma arrecifes." },
  { word: "ROBLE", clue: "Árbol robusto y longevo, símbolo de fortaleza." },
  { word: "OLIVO", clue: "Árbol mediterráneo del que se extrae aceite." },
  { word: "TULIPAN", clue: "Flor originaria de Turquía, símbolo de Holanda." },
  { word: "ROSA", clue: "Flor de pétalos fragantes, símbolo del amor." },
  { word: "SELVA", clue: "Bosque tropical denso y húmedo." },
  { word: "LAVA", clue: "Roca fundida que expulsa un volcán." },
  { word: "PERLA", clue: "Gema que se forma dentro de una ostra." },
  { word: "AMBAR", clue: "Resina fósil que puede contener insectos prehistóricos." },

  // Vida cotidiana
  { word: "RELOJ", clue: "Instrumento para medir el paso del tiempo." },
  { word: "BRUJULA", clue: "Instrumento que señala el norte magnético." },
  { word: "ANCLA", clue: "Objeto pesado para fijar un barco al fondo." },
  { word: "VELA", clue: "Cilindro de cera con mecha, o tela de barco." },
  { word: "RUEDA", clue: "Invento circular fundamental para el transporte." },
  { word: "PUENTE", clue: "Estructura que permite cruzar un río o un valle." },
  { word: "TORRE", clue: "Construcción alta y estrecha; la Eiffel es la más famosa." },
  { word: "MURAL", clue: "Pintura de gran tamaño sobre una pared." },
  { word: "ESPEJO", clue: "Superficie que refleja imágenes." },
  { word: "LIBRO", clue: "Conjunto de hojas impresas, encuadernadas." },
  { word: "MAPA", clue: "Representación gráfica de un territorio." },
  { word: "CLASE", clue: "Lección educativa o categoría social." },
  { word: "NORMA", clue: "Regla que rige una conducta o actividad." },
  { word: "TESIS", clue: "Trabajo de investigación para obtener un título." },
  { word: "RITUAL", clue: "Ceremonia solemne, acto que se repite." },
  { word: "FIESTA", clue: "Celebración social con música y alegría." },
  { word: "HOTEL", clue: "Establecimiento de alojamiento para viajeros." },
  { word: "VIAJE", clue: "Desplazamiento a un lugar distante." },
  { word: "PLAYA", clue: "Ribera de arena a orillas del mar." },
  { word: "CENA", clue: "Última comida del día." },
  { word: "TORTA", clue: "Pastel dulce de celebración." },

  // Deportes y entretenimiento
  { word: "AJEDREZ", clue: "Juego de estrategia con 64 casillas y 32 piezas." },
  { word: "TENIS", clue: "Deporte de raqueta jugado en arcilla o césped." },
  { word: "RUGBY", clue: "Deporte con balón ovalado y tackles." },
  { word: "GOLES", clue: "Anotaciones en el fútbol." },
  { word: "PENAL", clue: "Tiro desde los doce pasos en el fútbol." },
  { word: "ACTOR", clue: "Intérprete de personajes en cine o teatro." },
  { word: "DRAMA", clue: "Género teatral serio, opuesto a la comedia." },
  { word: "SERIE", clue: "Producción televisiva de episodios continuos." },
  { word: "FINAL", clue: "Último partido de un torneo deportivo." },

  // Palabras útiles para cruces
  { word: "IDEA", clue: "Pensamiento, concepto de la mente." },
  { word: "AMOR", clue: "Sentimiento profundo de afecto." },
  { word: "ALMA", clue: "Esencia espiritual del ser humano." },
  { word: "MESA", clue: "Mueble con superficie plana para comer o trabajar." },
  { word: "SILLA", clue: "Asiento con respaldo para una persona." },
  { word: "CALLE", clue: "Vía pública urbana para el tránsito." },
  { word: "PLAZA", clue: "Espacio público abierto en una ciudad." },
  { word: "CIELO", clue: "Bóveda azul que vemos sobre nosotros." },
  { word: "NOCHE", clue: "Período del día sin luz solar." },
  { word: "FUEGO", clue: "Resultado de la combustión, llama." },
  { word: "ARENA", clue: "Partículas finas de roca en la playa." },
  { word: "PIEDRA", clue: "Fragmento sólido de roca." },
  { word: "NUBE", clue: "Masa de vapor de agua en el cielo." },
  { word: "RAYO", clue: "Descarga eléctrica durante una tormenta." },
  { word: "SOL", clue: "Estrella que ilumina nuestro sistema solar." },
  { word: "MAR", clue: "Gran extensión de agua salada." },
  { word: "RIO", clue: "Corriente natural de agua dulce." },
  { word: "LAGO", clue: "Masa de agua rodeada de tierra." },
  { word: "PINO", clue: "Árbol de hoja perenne con forma cónica." },
  { word: "LOBO", clue: "Cánido salvaje que vive en manada." },
  { word: "OSO", clue: "Mamífero grande, plantígrado, hay pardos y polares." },
  { word: "GATO", clue: "Felino doméstico, compañero del hogar." },
  { word: "PATO", clue: "Ave acuática de pico ancho y plano." },
  { word: "MIEL", clue: "Sustancia dulce producida por las abejas." },
  { word: "CAFÉ", clue: "Bebida estimulante preparada con granos tostados." },
  { word: "VINO", clue: "Bebida alcohólica elaborada con uvas." },
  { word: "PAN", clue: "Alimento básico hecho con harina y levadura." },
  { word: "SAL", clue: "Mineral que da sabor, cloruro de sodio." },
  { word: "ORO", clue: "Metal precioso de color amarillo, símbolo de riqueza." },
  { word: "HORA", clue: "Unidad de tiempo equivalente a 60 minutos." },
  { word: "NOTA", clue: "Sonido musical o calificación escolar." },
  { word: "CERO", clue: "Número que representa la ausencia de cantidad." },
  { word: "CINCO", clue: "Número de dedos en una mano." },
  { word: "DIEZ", clue: "Número base del sistema decimal." },
];

// Seeded PRNG (Mulberry32)
function createRNG(seed) {
  return function() {
    let t = seed += 0x6D2B79F5;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

function dateSeed(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) { h = ((h << 5) - h) + s.charCodeAt(i); h |= 0; }
  return Math.abs(h);
}

function shuffle(a, rng) {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

class CrosswordGen {
  constructor(sz = 13) { this.sz = sz; this.grid = []; this.placed = []; }

  generate(wordList, rng) {
    this.grid = Array.from({length: this.sz}, () => Array(this.sz).fill(null));
    this.placed = [];
    const cands = shuffle(wordList, rng)
      .sort((a,b) => b.word.length - a.word.length)
      .filter(w => w.word.length <= this.sz && w.word.length >= 3);
    if (!cands.length) return this.result();

    const f = cands[0];
    const sr = Math.floor(this.sz / 2);
    const sc = Math.floor((this.sz - f.word.length) / 2);
    this.place(f, sr, sc, 'across');

    for (let i = 1; i < cands.length && this.placed.length < 22; i++) {
      this.tryPlace(cands[i], rng);
    }
    return this.result();
  }

  place(wo, r, c, dir) {
    const cells = [];
    for (let i = 0; i < wo.word.length; i++) {
      const rr = dir === 'across' ? r : r + i;
      const cc = dir === 'across' ? c + i : c;
      this.grid[rr][cc] = wo.word[i];
      cells.push({ row: rr, col: cc });
    }
    this.placed.push({ ...wo, row: r, col: c, direction: dir, cells, length: wo.word.length });
  }

  tryPlace(wo, rng) {
    const positions = [];
    for (const p of this.placed) {
      for (let i = 0; i < wo.word.length; i++) {
        for (let j = 0; j < p.word.length; j++) {
          if (wo.word[i] === p.word[j]) {
            const pr = p.row + (p.direction === 'down' ? j : 0);
            const pc = p.col + (p.direction === 'across' ? j : 0);
            const nd = p.direction === 'across' ? 'down' : 'across';
            const nr = nd === 'across' ? pr : pr - i;
            const nc = nd === 'across' ? pc - i : pc;
            if (this.canPlace(wo.word, nr, nc, nd)) positions.push({ row: nr, col: nc, direction: nd });
          }
        }
      }
    }
    if (positions.length) {
      const pos = positions[Math.floor(rng() * positions.length)];
      this.place(wo, pos.row, pos.col, pos.direction);
      return true;
    }
    return false;
  }

  canPlace(word, r, c, dir) {
    for (let i = 0; i < word.length; i++) {
      const rr = dir === 'across' ? r : r + i;
      const cc = dir === 'across' ? c + i : c;
      if (rr < 0 || rr >= this.sz || cc < 0 || cc >= this.sz) return false;
      const ex = this.grid[rr][cc];
      if (ex !== null && ex !== word[i]) return false;
      if (ex === null) {
        if (dir === 'across') {
          if (rr > 0 && this.grid[rr-1][cc] !== null && !this.partOf(rr-1, cc, 'across')) return false;
          if (rr < this.sz-1 && this.grid[rr+1][cc] !== null && !this.partOf(rr+1, cc, 'across')) return false;
        } else {
          if (cc > 0 && this.grid[rr][cc-1] !== null && !this.partOf(rr, cc-1, 'down')) return false;
          if (cc < this.sz-1 && this.grid[rr][cc+1] !== null && !this.partOf(rr, cc+1, 'down')) return false;
        }
      }
    }
    const br = dir === 'across' ? r : r - 1, bc = dir === 'across' ? c - 1 : c;
    if (br >= 0 && bc >= 0 && this.grid[br]?.[bc] !== null) return false;
    const ar = dir === 'across' ? r : r + word.length, ac = dir === 'across' ? c + word.length : c;
    if (ar < this.sz && ac < this.sz && this.grid[ar]?.[ac] !== null) return false;
    return true;
  }

  partOf(r, c, exDir) {
    return this.placed.some(w => w.direction !== exDir && w.cells.some(cc => cc.row === r && cc.col === c));
  }

  result() {
    let minR = this.sz, maxR = 0, minC = this.sz, maxC = 0;
    for (const w of this.placed) for (const c of w.cells) {
      minR = Math.min(minR, c.row); maxR = Math.max(maxR, c.row);
      minC = Math.min(minC, c.col); maxC = Math.max(maxC, c.col);
    }
    const rows = maxR - minR + 1, cols = maxC - minC + 1;
    const cells = [];
    for (let r = minR; r <= maxR; r++) { const row = []; for (let c = minC; c <= maxC; c++) row.push(this.grid[r][c]); cells.push(row); }
    const words = this.placed.map(w => ({ ...w, row: w.row - minR, col: w.col - minC, cells: w.cells.map(c => ({ row: c.row - minR, col: c.col - minC })) }));
    return { cells, words, rows, cols };
  }
}

function generatePuzzle(dateStr) {
  const seed = dateSeed(dateStr);
  const rng = createRNG(seed);
  const gen = new CrosswordGen(15);
  const res = gen.generate(WORD_BANK, rng);

  let num = 1;
  const numMap = {};
  const across = [], down = [];
  const sorted = [...res.words].sort((a, b) => a.row !== b.row ? a.row - b.row : a.col - b.col);
  for (const w of sorted) {
    const k = `${w.row},${w.col}`;
    if (!numMap[k]) numMap[k] = num++;
    const n = numMap[k];
    (w.direction === 'across' ? across : down).push({ number: n, clue: w.clue, word: w.word, cells: w.cells, direction: w.direction });
  }
  return { grid: res.cells, rows: res.rows, cols: res.cols, across, down, numberMap: numMap, totalWords: sorted.length, date: dateStr };
}
