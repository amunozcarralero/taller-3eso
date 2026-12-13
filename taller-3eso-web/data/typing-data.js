// 50 ejercicios muy progresivos para el Gimnàs Mecanogràfic (3º ESO)
const FINGER_COLORS = {
  'l-pinky': { color: '#ff595e', label: 'Meñique Izq.' },
  'l-ring': { color: '#ff9f1c', label: 'Anular Izq.' },
  'l-middle': { color: '#ffca3a', label: 'Corazón Izq.' },
  'l-index': { color: '#8ac926', label: 'Índice Izq.' },
  'thumb': { color: '#00bbf9', label: 'Pulgar (Espacio)' },
  'r-index': { color: '#1982c4', label: 'Índice Der.' },
  'r-middle': { color: '#6a4c93', label: 'Corazón Der.' },
  'r-ring': { color: '#ff70a6', label: 'Anular Der.' },
  'r-pinky': { color: '#fb5607', label: 'Meñique Der.' }
};

const KEY_FINGER_MAP = {
  q: 'l-pinky', a: 'l-pinky', z: 'l-pinky', '1': 'l-pinky',
  w: 'l-ring', s: 'l-ring', x: 'l-ring', '2': 'l-ring',
  e: 'l-middle', d: 'l-middle', c: 'l-middle', '3': 'l-middle',
  r: 'l-index', f: 'l-index', v: 'l-index', t: 'l-index', g: 'l-index', b: 'l-index', '4': 'l-index', '5': 'l-index',
  ' ': 'thumb',
  y: 'r-index', h: 'r-index', n: 'r-index', u: 'r-index', j: 'r-index', m: 'r-index', '6': 'r-index', '7': 'r-index',
  i: 'r-middle', k: 'r-middle', ',': 'r-middle', '8': 'r-middle',
  o: 'r-ring', l: 'r-ring', '.': 'r-ring', '9': 'r-ring',
  p: 'r-pinky', 'ñ': 'r-pinky', '-': 'r-pinky', '0': 'r-pinky'
};

const KEYBOARD_ROWS = [
  ['1','2','3','4','5','6','7','8','9','0'],
  ['q','w','e','r','t','y','u','i','o','p'],
  ['a','s','d','f','g','h','j','k','l','ñ'],
  ['z','x','c','v','b','n','m',',','.','-']
];

const TYPING_EXERCISES = [
  // BLOQUE 1: FILA BASE (1-14)
  { id: 1, level: 'Fila Base', title: '1. Posición inicial (F y J)', guide: 'Coloca los índices sobre F y J (notarás un relieve). Pulsa F J F J, retira las manos del teclado y vuelve a colocarlas.', text: 'fj fj fj fj' },
  { id: 2, level: 'Fila Base', title: '2. Solo índices: F y J', guide: 'Usa el índice izquierdo para F y el derecho para J. Pulgar derecho para el espacio.', text: 'f j fj jf ff jj fjf jfj fff jjj' },
  { id: 3, level: 'Fila Base', title: '3. Dedos corazón: D y K', guide: 'Añadimos D (corazón izquierdo) y K (corazón derecho) manteniendo los índices en F y J.', text: 'dk dk kd fd jk df kj dfk kjd' },
  { id: 4, level: 'Fila Base', title: '4. Combinando F, J, D, K', guide: 'No mires el teclado: siente las marcas de F y J.', text: 'fjdk djfk kdfj jfkd fdkj jkfd' },
  { id: 5, level: 'Fila Base', title: '5. Dedos anulares: S y L', guide: 'Anular izquierdo en S, anular derecho en L.', text: 'sl sl ls fs jl ds kl sldf jkl' },
  { id: 6, level: 'Fila Base', title: '6. Palabras con S, D, F, J, K, L', guide: 'Mantén las muñecas rectas y los dedos relajados.', text: 'sal las dal falda salda fajas' },
  { id: 7, level: 'Fila Base', title: '7. Meñiques: A y Ñ', guide: 'Meñique izquierdo en A, meñique derecho en Ñ.', text: 'a ñ añ ña fa jñ da kñ sa lñ' },
  { id: 8, level: 'Fila Base', title: '8. Toda la fila base (ASDF JKLÑ)', guide: 'Ya dominas los 8 dedos en su posición de descanso.', text: 'asdf ñlkj asdfg ñlkjh fdsa jklñ' },
  { id: 9, level: 'Fila Base', title: '9. Índices hacia el centro: G y H', guide: 'El índice izquierdo se estira a G y vuelve a F. El derecho va a H y vuelve a J.', text: 'fg jh fgf jhj gfh hfg ggg hhh' },
  { id: 10, level: 'Fila Base', title: '10. Palabras en fila base I', guide: 'Escribe con ritmo constante sin acelerar demasiado.', text: 'hada gala saga faja llaga falla' },
  { id: 11, level: 'Fila Base', title: '11. Palabras en fila base II', guide: 'Recuerda volver siempre a F y J tras pulsar G o H.', text: 'ala sala asa lasa gafa jala' },
  { id: 12, level: 'Fila Base', title: '12. Ritmo en fila base', guide: 'Concéntrate en la precisión (0 fallos).', text: 'la gala falsa da sal a la hada' },
  { id: 13, level: 'Fila Base', title: '13. Velocidad suave en fila base', guide: 'Intenta no mirar las teclas ni una sola vez.', text: 'las gafas de la sala dan gala' },
  { id: 14, level: 'Fila Base', title: '14. Prueba final Fila Base', guide: 'Último reto de la fila base antes de subir.', text: 'la faja añil salda la saga' },

  // BLOQUE 2: FILA SUPERIOR (15-28)
  { id: 15, level: 'Fila Superior', title: '15. Índices arriba: R y U', guide: 'Índice izquierdo sube a R; índice derecho sube a U.', text: 'fr ju frf juj rfr uju fur jur' },
  { id: 16, level: 'Fila Superior', title: '16. Palabras con R y U', guide: 'Vuelve siempre a la fila base después de cada letra.', text: 'ruta sur dura rusa fuga juga' },
  { id: 17, level: 'Fila Superior', title: '17. Corazón arriba: E y I', guide: 'Corazón izquierdo sube a E; corazón derecho sube a I.', text: 'de ki ded kik ede iki dei kid' },
  { id: 18, level: 'Fila Superior', title: '18. Palabras con E e I', guide: 'Combina la fila base con E, I, R, U.', text: 'dia risa vida aire idea fiel' },
  { id: 19, level: 'Fila Superior', title: '19. Anulares arriba: W y O', guide: 'Anular izquierdo sube a W; anular derecho sube a O.', text: 'sw lo sws lol wsw olo dos sol' },
  { id: 20, level: 'Fila Superior', title: '20. Palabras con O y W', guide: 'Mantén los meñiques cerca de A y Ñ.', text: 'oso loro ojo flojo rojo wifi' },
  { id: 21, level: 'Fila Superior', title: '21. Meñiques arriba: Q y P', guide: 'Meñique izquierdo sube a Q; meñique derecho sube a P.', text: 'aq ñp aqa ñpñ qaq pñp que par' },
  { id: 22, level: 'Fila Superior', title: '22. Palabras con Q y P', guide: 'Usa el meñique con suavidad.', text: 'papa queso sopa lupa pelo piso' },
  { id: 23, level: 'Fila Superior', title: '23. Índices centro arriba: T y Y', guide: 'Índice izquierdo a T; índice derecho a Y.', text: 'ft jy ftf jyj tft yjy tuyo rey' },
  { id: 24, level: 'Fila Superior', title: '24. Palabras con T y Y', guide: 'Combina toda la fila superior y la fila base.', text: 'tarta yate ruta puerta fiesta' },
  { id: 25, level: 'Fila Superior', title: '25. Frases cortas I', guide: 'Lee dos palabras por adelantado mientras escribes.', text: 'el perro salta por la puerta' },
  { id: 26, level: 'Fila Superior', title: '26. Frases cortas II', guide: 'Cuida la separación con el pulgar.', text: 'quiero jugar otro rato hoy' },
  { id: 27, level: 'Fila Superior', title: '27. Frases cortas III', guide: 'Mantén un ritmo estable.', text: 'la radio suena fuerte en clase' },
  { id: 28, level: 'Fila Superior', title: '28. Prueba final Fila Superior', guide: 'Supera este texto para pasar a la fila inferior.', text: 'pedro estudia historia y arte' },

  // BLOQUE 3: FILA INFERIOR (29-40)
  { id: 29, level: 'Fila Inferior', title: '29. Índices abajo: V y M', guide: 'Índice izquierdo baja a V; índice derecho baja a M.', text: 'fv jm fvf jmj vfv mjm uva mar' },
  { id: 30, level: 'Fila Inferior', title: '30. Palabras con V y M', guide: 'No despegues los demás dedos de la fila base.', text: 'mano vaso vida mesa suma fama' },
  { id: 31, level: 'Fila Inferior', title: '31. Corazón abajo: C y ,', guide: 'Corazón izquierdo baja a C; corazón derecho baja a coma (,).', text: 'dc k, dcd k,k casa, cosa, foco,' },
  { id: 32, level: 'Fila Inferior', title: '32. Palabras con C y coma', guide: 'Practica el uso de la coma seguida de espacio.', text: 'cama, coche, clase, pico, roca,' },
  { id: 33, level: 'Fila Inferior', title: '33. Anulares abajo: X y .', guide: 'Anular izquierdo baja a X; anular derecho baja a punto (.).', text: 'sx l. sxs l.l taxi. exito. fin.' },
  { id: 34, level: 'Fila Inferior', title: '34. Palabras con X y punto', guide: 'Cada frase termina con punto.', text: 'examen. texto. pixel. sexto.' },
  { id: 35, level: 'Fila Inferior', title: '35. Meñiques abajo: Z y -', guide: 'Meñique izquierdo baja a Z; meñique derecho baja a guion (-).', text: 'az ñ- aza ñ-ñ azul-luz-paz' },
  { id: 36, level: 'Fila Inferior', title: '36. Índices centro abajo: B y N', guide: 'Índice izquierdo baja a B; índice derecho baja a N.', text: 'fb jn fbf jnj nube bien bono' },
  { id: 37, level: 'Fila Inferior', title: '37. Todas las letras I', guide: 'Ya usas las tres filas de letras del teclado.', text: 'el viento mueve las nubes grises' },
  { id: 38, level: 'Fila Inferior', title: '38. Todas las letras II', guide: 'Respira y mantén la postura recta.', text: 'un buen teclado ayuda mucho.' },
  { id: 39, level: 'Fila Inferior', title: '39. Todas las letras III', guide: 'Evita mirar tus manos.', text: 'escribir rapido es cuestion de practica.' },
  { id: 40, level: 'Fila Inferior', title: '40. Prueba final Fila Inferior', guide: 'Excelente progreso hasta aquí.', text: 'zapatos, bufanda, gorro y guantes.' },

  // BLOQUE 4: MAESTRÍA (41-50)
  { id: 41, level: 'Maestría', title: '41. Números 1 al 5', guide: 'Sube los dedos de la mano izquierda a la fila numérica.', text: '1 2 3 4 5 12 34 45 51 234' },
  { id: 42, level: 'Maestría', title: '42. Números 6 al 0', guide: 'Sube los dedos de la mano derecha a la fila numérica.', text: '6 7 8 9 0 67 89 90 780 654' },
  { id: 43, level: 'Maestría', title: '43. Fechas y códigos', guide: 'Combina números con palabras.', text: 'curso 2026 aula 304 grupo 3 eso' },
  { id: 44, level: 'Maestría', title: '44. Tecnología y Redes', guide: 'Vocabulario del taller de informática.', text: 'internet, nube, archivo, carpeta, clave.' },
  { id: 45, level: 'Maestría', title: '45. Seguridad Digital', guide: 'Precisión al escribir conceptos clave.', text: 'no compartas tu password con nadie.' },
  { id: 46, level: 'Maestría', title: '46. Hoja de Cálculo', guide: 'Practica símbolos y texto técnico.', text: 'suma, media, maximo y minimo en calc.' },
  { id: 47, level: 'Maestría', title: '47. Edición con GIMP', guide: 'Texto fluido sobre diseño gráfico.', text: 'capas, pincel, clonar y exportar en png.' },
  { id: 48, level: 'Maestría', title: '48. Velocidad Media', guide: 'Intenta superar las 25 palabras por minuto.', text: 'la practica diaria mejora tu velocidad.' },
  { id: 49, level: 'Maestría', title: '49. Velocidad Alta', guide: 'Mantén la precisión por encima del 95%.', text: 'dominar el teclado ahorra tiempo cada dia.' },
  { id: 50, level: 'Maestría', title: '50. Gran Reto Final', guide: '¡Último ejercicio del Gimnàs Mecanogràfic!', text: 'enhorabuena, ya escribes con todos los dedos.' }
];
