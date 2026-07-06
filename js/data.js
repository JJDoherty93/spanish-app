// ============================================================================
//  DATA — the single source of truth for the whole app.
//
//  Editing this file changes everything: the units you see under "Aprender",
//  the flashcards under "Repasar", and the sentence-builder exercises.
//
//  To add content: append a unit (or add vocab/sentences to an existing one).
//  Every vocab item needs a UNIQUE `id`. `ALL_WORDS` and `wordById` are derived
//  automatically at the bottom — you don't touch those.
//
//  Field guide:
//    unit.grammar : { title, body }        plain-English lesson (body may use \n)
//    vocab item   : { id, es, en, example, exampleEn, note? }
//    sentence     : { id, promptEn, answer:[...tiles], distractors:[...], note? }
//                   tiles shown = shuffle(answer + distractors); tap to build.
// ============================================================================

export const UNITS = [
  // ---------------------------------------------------------------- Unit 1
  {
    id: 'u1-saludos',
    title: 'Greetings & Introductions',
    subtitle: 'Saludos y presentaciones',
    grammar: {
      title: 'Two ways to say "you"',
      body:
        'Spanish has a friendly "you" and a polite "you".\n\n' +
        '• tú — informal. Friends, family, kids, people your age.\n' +
        '• usted — formal/respectful. Strangers, elders, officials, your boss.\n\n' +
        'They change the verb ending, so it matters: "¿Cómo estás?" (tú) vs ' +
        '"¿Cómo está?" (usted) both mean "How are you?".\n\n' +
        'When in doubt with an adult stranger, start with usted — it is never rude.',
    },
    vocab: [
      { id: 'w-hola', es: 'hola', en: 'hello / hi', example: 'Hola, ¿qué tal?', exampleEn: 'Hi, how’s it going?' },
      { id: 'w-buenos-dias', es: 'buenos días', en: 'good morning', example: 'Buenos días, señora.', exampleEn: 'Good morning, ma’am.' },
      { id: 'w-buenas-tardes', es: 'buenas tardes', en: 'good afternoon', example: 'Buenas tardes a todos.', exampleEn: 'Good afternoon, everyone.' },
      { id: 'w-buenas-noches', es: 'buenas noches', en: 'good evening / night', example: 'Buenas noches, hasta mañana.', exampleEn: 'Good night, see you tomorrow.' },
      { id: 'w-adios', es: 'adiós', en: 'goodbye', example: 'Adiós, cuídate.', exampleEn: 'Bye, take care.' },
      { id: 'w-hasta-luego', es: 'hasta luego', en: 'see you later', example: 'Nos vemos, hasta luego.', exampleEn: 'See you, later.' },
      { id: 'w-por-favor', es: 'por favor', en: 'please', example: 'Un café, por favor.', exampleEn: 'A coffee, please.' },
      { id: 'w-gracias', es: 'gracias', en: 'thank you', example: 'Muchas gracias.', exampleEn: 'Thank you very much.' },
      { id: 'w-de-nada', es: 'de nada', en: "you're welcome", example: '—Gracias. —De nada.', exampleEn: '“Thanks.” “You’re welcome.”' },
      { id: 'w-como-estas', es: '¿cómo estás?', en: 'how are you?', example: 'Hola Ana, ¿cómo estás?', exampleEn: 'Hi Ana, how are you?' },
      { id: 'w-me-llamo', es: 'me llamo', en: 'my name is', example: 'Me llamo Josh.', exampleEn: 'My name is Josh.', note: 'Literally “I call myself”.' },
      { id: 'w-mucho-gusto', es: 'mucho gusto', en: 'nice to meet you', example: 'Mucho gusto, soy Ana.', exampleEn: 'Nice to meet you, I’m Ana.' },
    ],
    sentences: [
      { id: 's-u1-1', promptEn: 'My name is Josh.', answer: ['Me', 'llamo', 'Josh'], distractors: ['soy', 'tú'], note: 'Literally “I call myself Josh.”' },
      { id: 's-u1-2', promptEn: 'Good morning, how are you?', answer: ['Buenos', 'días', ',', '¿cómo', 'estás?'], distractors: ['noches', 'gracias'] },
      { id: 's-u1-3', promptEn: 'Thank you very much.', answer: ['Muchas', 'gracias'], distractors: ['por', 'favor'] },
    ],
  },

  // ---------------------------------------------------------------- Unit 2
  {
    id: 'u2-ser-estar',
    title: 'Pronouns & “to be” (ser / estar)',
    subtitle: 'Pronombres y ser / estar',
    grammar: {
      title: 'Spanish has TWO verbs for “to be”',
      body:
        'This trips up every beginner, so learn the rule of thumb early.\n\n' +
        '• ser — permanent, defining things: who/what you are, origin, personality.\n' +
        '   Soy Josh. Soy de Inglaterra. Ella es alta.\n' +
        '   (I am Josh. I am from England. She is tall.)\n\n' +
        '• estar — temporary states & location: how you feel, where you are.\n' +
        '   Estoy cansado. Estoy en casa. ¿Cómo estás?\n' +
        '   (I am tired. I am at home. How are you?)\n\n' +
        'Memory hook: ser = essence, estar = state (and loca­tion).\n\n' +
        'Subject pronouns: yo (I), tú (you), él/ella (he/she), ' +
        'nosotros (we), ellos/ellas (they). You can usually DROP them because the ' +
        'verb ending already tells you who — "soy" already means "I am".',
    },
    vocab: [
      { id: 'w-yo', es: 'yo', en: 'I', example: 'Yo soy Josh.', exampleEn: 'I am Josh.' },
      { id: 'w-tu', es: 'tú', en: 'you (informal)', example: '¿Tú eres de aquí?', exampleEn: 'Are you from here?' },
      { id: 'w-el', es: 'él', en: 'he', example: 'Él es mi amigo.', exampleEn: 'He is my friend.' },
      { id: 'w-ella', es: 'ella', en: 'she', example: 'Ella está feliz.', exampleEn: 'She is happy.' },
      { id: 'w-nosotros', es: 'nosotros', en: 'we', example: 'Nosotros somos amigos.', exampleEn: 'We are friends.' },
      { id: 'w-ellos', es: 'ellos', en: 'they', example: 'Ellos están aquí.', exampleEn: 'They are here.' },
      { id: 'w-soy', es: 'soy', en: 'I am (ser)', example: 'Soy inglés.', exampleEn: 'I am English.' },
      { id: 'w-eres', es: 'eres', en: 'you are (ser)', example: 'Eres muy amable.', exampleEn: 'You are very kind.' },
      { id: 'w-es', es: 'es', en: 'he/she/it is (ser)', example: 'Es importante.', exampleEn: 'It is important.' },
      { id: 'w-estoy', es: 'estoy', en: 'I am (estar)', example: 'Estoy bien.', exampleEn: 'I am well.' },
      { id: 'w-estas', es: 'estás', en: 'you are (estar)', example: '¿Dónde estás?', exampleEn: 'Where are you?' },
      { id: 'w-esta', es: 'está', en: 'he/she/it is (estar)', example: 'Está en casa.', exampleEn: 'He/She is at home.' },
    ],
    sentences: [
      { id: 's-u2-1', promptEn: 'I am from England.', answer: ['Soy', 'de', 'Inglaterra'], distractors: ['estoy', 'en'], note: 'Origin = permanent → ser.' },
      { id: 's-u2-2', promptEn: 'I am tired.', answer: ['Estoy', 'cansado'], distractors: ['soy', 'es'], note: 'A temporary state → estar.' },
      { id: 's-u2-3', promptEn: 'She is at home.', answer: ['Ella', 'está', 'en', 'casa'], distractors: ['es', 'de'], note: 'Location → estar.' },
      { id: 's-u2-4', promptEn: 'You are very kind.', answer: ['Eres', 'muy', 'amable'], distractors: ['estás', 'está'], note: 'Personality → ser.' },
    ],
  },

  // ---------------------------------------------------------------- Unit 3
  {
    id: 'u3-articulos',
    title: 'Articles, Nouns & Gender',
    subtitle: 'Artículos, sustantivos y género',
    grammar: {
      title: 'Every noun is “masculine” or “feminine”',
      body:
        'In Spanish, "the" and "a" change depending on the noun.\n\n' +
        'Rough rule: nouns ending in -o are usually masculine, -a usually feminine ' +
        '(lots of exceptions, but it gets you 80% there).\n\n' +
        '"the":  el (m.)  ·  la (f.)  ·  los (m. plural)  ·  las (f. plural)\n' +
        '"a/an": un (m.)  ·  una (f.)\n\n' +
        '   el libro / los libros    (the book / the books)\n' +
        '   la casa / las casas      (the house / the houses)\n\n' +
        'Making plurals: add -s after a vowel (gato → gatos), -es after a ' +
        'consonant (ciudad → ciudades). Adjectives match too: un coche rojo, ' +
        'una casa roja.',
    },
    vocab: [
      { id: 'w-el-art', es: 'el', en: 'the (m.)', example: 'el libro', exampleEn: 'the book' },
      { id: 'w-la-art', es: 'la', en: 'the (f.)', example: 'la casa', exampleEn: 'the house' },
      { id: 'w-un', es: 'un', en: 'a / an (m.)', example: 'un perro', exampleEn: 'a dog' },
      { id: 'w-una', es: 'una', en: 'a / an (f.)', example: 'una mesa', exampleEn: 'a table' },
      { id: 'w-casa', es: 'la casa', en: 'house / home', example: 'La casa es grande.', exampleEn: 'The house is big.' },
      { id: 'w-libro', es: 'el libro', en: 'book', example: 'Leo un libro.', exampleEn: 'I read a book.' },
      { id: 'w-agua', es: 'el agua', en: 'water', example: 'Quiero agua.', exampleEn: 'I want water.' },
      { id: 'w-comida', es: 'la comida', en: 'food / meal', example: 'La comida está lista.', exampleEn: 'The food is ready.' },
      { id: 'w-amigo', es: 'el amigo', en: 'friend (m.)', example: 'Es mi amigo.', exampleEn: 'He is my friend.' },
      { id: 'w-amiga', es: 'la amiga', en: 'friend (f.)', example: 'Es mi amiga.', exampleEn: 'She is my friend.' },
      { id: 'w-perro', es: 'el perro', en: 'dog', example: 'El perro es pequeño.', exampleEn: 'The dog is small.' },
      { id: 'w-ciudad', es: 'la ciudad', en: 'city', example: 'Vivo en la ciudad.', exampleEn: 'I live in the city.' },
    ],
    sentences: [
      { id: 's-u3-1', promptEn: 'The house is big.', answer: ['La', 'casa', 'es', 'grande'], distractors: ['el', 'un'] },
      { id: 's-u3-2', promptEn: 'I want a coffee.', answer: ['Quiero', 'un', 'café'], distractors: ['una', 'la'] },
      { id: 's-u3-3', promptEn: 'The books are here.', answer: ['Los', 'libros', 'están', 'aquí'], distractors: ['las', 'el'], note: 'Masculine plural → los.' },
    ],
  },

  // ---------------------------------------------------------------- Unit 4
  {
    id: 'u4-presente',
    title: 'Present Tense — Regular Verbs',
    subtitle: 'El presente — verbos regulares',
    grammar: {
      title: 'Three verb families: -ar, -er, -ir',
      body:
        'Spanish verbs end in -ar, -er, or -ir. To say WHO does the action, you ' +
        'chop off that ending and add a new one. This is “conjugation”.\n\n' +
        'hablar (to speak):  hablo · hablas · habla · hablamos · hablan\n' +
        'comer (to eat):     como · comes · come · comemos · comen\n' +
        'vivir (to live):    vivo · vives · vive · vivimos · viven\n\n' +
        'Notice -er and -ir are almost identical. The endings tell you the person, ' +
        'so "hablo" already means "I speak" — no "yo" needed.\n\n' +
        'Present tense covers both “I speak” and “I am speaking”.',
    },
    vocab: [
      { id: 'w-hablar', es: 'hablar', en: 'to speak', example: 'Hablo español.', exampleEn: 'I speak Spanish.' },
      { id: 'w-comer', es: 'comer', en: 'to eat', example: 'Como pan.', exampleEn: 'I eat bread.' },
      { id: 'w-vivir', es: 'vivir', en: 'to live', example: 'Vivo aquí.', exampleEn: 'I live here.' },
      { id: 'w-trabajar', es: 'trabajar', en: 'to work', example: 'Trabajo mucho.', exampleEn: 'I work a lot.' },
      { id: 'w-estudiar', es: 'estudiar', en: 'to study', example: 'Estudio español.', exampleEn: 'I study Spanish.' },
      { id: 'w-beber', es: 'beber', en: 'to drink', example: 'Bebo agua.', exampleEn: 'I drink water.' },
      { id: 'w-necesitar', es: 'necesitar', en: 'to need', example: 'Necesito ayuda.', exampleEn: 'I need help.' },
      { id: 'w-querer-inf', es: 'querer', en: 'to want', example: 'Quiero comer.', exampleEn: 'I want to eat.' },
      { id: 'w-hablo', es: 'hablo', en: 'I speak', example: 'Hablo un poco.', exampleEn: 'I speak a little.' },
      { id: 'w-comes', es: 'comes', en: 'you eat', example: '¿Qué comes?', exampleEn: 'What are you eating?' },
      { id: 'w-vive', es: 'vive', en: 'he/she lives', example: 'Ella vive en Madrid.', exampleEn: 'She lives in Madrid.' },
      { id: 'w-un-poco', es: 'un poco', en: 'a little', example: 'Hablo un poco de español.', exampleEn: 'I speak a little Spanish.' },
    ],
    sentences: [
      { id: 's-u4-1', promptEn: 'I speak a little Spanish.', answer: ['Hablo', 'un', 'poco', 'de', 'español'], distractors: ['como', 'mucho'] },
      { id: 's-u4-2', promptEn: 'She lives in Madrid.', answer: ['Ella', 'vive', 'en', 'Madrid'], distractors: ['vivo', 'vives'] },
      { id: 's-u4-3', promptEn: 'I want to eat.', answer: ['Quiero', 'comer'], distractors: ['como', 'bebo'], note: 'Two verbs in a row: conjugate the first, keep the second as -ar/-er/-ir.' },
      { id: 's-u4-4', promptEn: 'What are you eating?', answer: ['¿Qué', 'comes?'], distractors: ['come', 'como'] },
    ],
  },

  // ---------------------------------------------------------------- Unit 5
  {
    id: 'u5-preguntas',
    title: 'Questions & Saying No',
    subtitle: 'Preguntas y negación',
    grammar: {
      title: 'Asking questions is easy',
      body:
        'Two things make Spanish questions simple:\n\n' +
        '1. The upside-down "¿" opens every question. It just warns the reader ' +
        '(and you) that a question is coming: ¿Hablas inglés?\n\n' +
        '2. To make ANY statement a yes/no question, keep the same words and raise ' +
        'your voice: "Hablas inglés." → "¿Hablas inglés?"\n\n' +
        'Question words (note the accents):\n' +
        '   qué (what) · quién (who) · dónde (where) · cuándo (when)\n' +
        '   por qué (why) · cómo (how) · cuánto (how much)\n\n' +
        'To say NO, just put "no" before the verb: "No hablo francés." ' +
        '(I don’t speak French.) Double negatives are normal: "No hay nada."',
    },
    vocab: [
      { id: 'w-que', es: '¿qué?', en: 'what?', example: '¿Qué es esto?', exampleEn: 'What is this?' },
      { id: 'w-quien', es: '¿quién?', en: 'who?', example: '¿Quién eres?', exampleEn: 'Who are you?' },
      { id: 'w-donde', es: '¿dónde?', en: 'where?', example: '¿Dónde está el baño?', exampleEn: 'Where is the toilet?' },
      { id: 'w-cuando', es: '¿cuándo?', en: 'when?', example: '¿Cuándo llegas?', exampleEn: 'When do you arrive?' },
      { id: 'w-por-que', es: '¿por qué?', en: 'why?', example: '¿Por qué no?', exampleEn: 'Why not?' },
      { id: 'w-como-q', es: '¿cómo?', en: 'how?', example: '¿Cómo se dice…?', exampleEn: 'How do you say…?' },
      { id: 'w-cuanto', es: '¿cuánto?', en: 'how much?', example: '¿Cuánto cuesta?', exampleEn: 'How much does it cost?' },
      { id: 'w-no', es: 'no', en: 'no / not', example: 'No, gracias.', exampleEn: 'No, thanks.' },
      { id: 'w-si', es: 'sí', en: 'yes', example: 'Sí, por favor.', exampleEn: 'Yes, please.' },
      { id: 'w-tambien', es: 'también', en: 'also / too', example: 'Yo también.', exampleEn: 'Me too.' },
      { id: 'w-no-entiendo', es: 'no entiendo', en: "I don't understand", example: 'Perdón, no entiendo.', exampleEn: 'Sorry, I don’t understand.' },
      { id: 'w-como-se-dice', es: '¿cómo se dice?', en: 'how do you say?', example: '¿Cómo se dice “dog”?', exampleEn: 'How do you say “dog”?' },
    ],
    sentences: [
      { id: 's-u5-1', promptEn: 'Where is the toilet?', answer: ['¿Dónde', 'está', 'el', 'baño?'], distractors: ['dónde', 'es'] },
      { id: 's-u5-2', promptEn: "I don't speak French.", answer: ['No', 'hablo', 'francés'], distractors: ['sí', 'entiendo'] },
      { id: 's-u5-3', promptEn: 'How much does it cost?', answer: ['¿Cuánto', 'cuesta?'], distractors: ['cómo', 'qué'] },
    ],
  },

  // ---------------------------------------------------------------- Unit 6
  {
    id: 'u6-numeros',
    title: 'Numbers, Time & Dates',
    subtitle: 'Números, hora y fechas',
    grammar: {
      title: 'Counting and telling the time',
      body:
        '0-10: cero, uno, dos, tres, cuatro, cinco, seis, siete, ocho, nueve, diez.\n' +
        '11-15 are one-word: once, doce, trece, catorce, quince.\n' +
        '16-19 & 21-29 join up: dieciséis, diecisiete… veintiuno, veintidós…\n' +
        'Tens: diez, veinte, treinta, cuarenta, cincuenta.\n' +
        '   treinta y uno = 31 (literally “thirty and one”).\n\n' +
        'Telling time uses ser + "la/las":\n' +
        '   Es la una. (It’s one o’clock.)\n' +
        '   Son las dos. (It’s two o’clock — plural for 2+.)\n' +
        '   Son las tres y media. (It’s half past three.)',
    },
    vocab: [
      { id: 'w-uno', es: 'uno', en: 'one', example: 'Uno, dos, tres.', exampleEn: 'One, two, three.' },
      { id: 'w-dos', es: 'dos', en: 'two', example: 'Dos cafés, por favor.', exampleEn: 'Two coffees, please.' },
      { id: 'w-tres', es: 'tres', en: 'three', example: 'Tengo tres.', exampleEn: 'I have three.' },
      { id: 'w-cuatro', es: 'cuatro', en: 'four', example: 'Son las cuatro.', exampleEn: 'It’s four o’clock.' },
      { id: 'w-cinco', es: 'cinco', en: 'five', example: 'Cinco minutos.', exampleEn: 'Five minutes.' },
      { id: 'w-diez', es: 'diez', en: 'ten', example: 'Diez euros.', exampleEn: 'Ten euros.' },
      { id: 'w-veinte', es: 'veinte', en: 'twenty', example: 'Veinte años.', exampleEn: 'Twenty years.' },
      { id: 'w-cien', es: 'cien', en: 'one hundred', example: 'Cien por ciento.', exampleEn: 'One hundred percent.' },
      { id: 'w-hoy', es: 'hoy', en: 'today', example: 'Hoy es lunes.', exampleEn: 'Today is Monday.' },
      { id: 'w-manana', es: 'mañana', en: 'tomorrow / morning', example: 'Hasta mañana.', exampleEn: 'See you tomorrow.' },
      { id: 'w-que-hora', es: '¿qué hora es?', en: 'what time is it?', example: 'Perdón, ¿qué hora es?', exampleEn: 'Excuse me, what time is it?' },
      { id: 'w-son-las', es: 'son las', en: "it's … o'clock", example: 'Son las dos.', exampleEn: 'It’s two o’clock.' },
    ],
    sentences: [
      { id: 's-u6-1', promptEn: 'Two coffees, please.', answer: ['Dos', 'cafés', ',', 'por', 'favor'], distractors: ['dos', 'gracias'] },
      { id: 's-u6-2', promptEn: "It's three o'clock.", answer: ['Son', 'las', 'tres'], distractors: ['es', 'la'], note: '2+ o’clock → plural “son las”.' },
      { id: 's-u6-3', promptEn: 'What time is it?', answer: ['¿Qué', 'hora', 'es?'], distractors: ['cuándo', 'cómo'] },
    ],
  },

  // ---------------------------------------------------------------- Unit 7
  {
    id: 'u7-cotidiano',
    title: 'Everyday Needs — Food & Directions',
    subtitle: 'La vida diaria — comida y direcciones',
    grammar: {
      title: 'Being polite when you ask for things',
      body:
        'Two ready-made phrases do most of the work when speaking to people:\n\n' +
        '• Quisiera… — “I would like…” (softer than "quiero"). ' +
        'Quisiera un café. = I’d like a coffee.\n\n' +
        '• ¿Me puede…? — “Can you… (for me)?” (polite, usted). ' +
        '¿Me puede ayudar? = Can you help me?\n\n' +
        'Handy fillers: perdón (sorry / excuse me), disculpe (excuse me — to get ' +
        'attention), la cuenta (the bill). To ask where something is, reuse ' +
        'Unit 5: ¿Dónde está…?',
    },
    vocab: [
      { id: 'w-quisiera', es: 'quisiera', en: 'I would like', example: 'Quisiera la cuenta.', exampleEn: 'I’d like the bill.' },
      { id: 'w-la-cuenta', es: 'la cuenta', en: 'the bill / check', example: 'La cuenta, por favor.', exampleEn: 'The bill, please.' },
      { id: 'w-cafe', es: 'el café', en: 'coffee', example: 'Un café con leche.', exampleEn: 'A coffee with milk.' },
      { id: 'w-cerveza', es: 'la cerveza', en: 'beer', example: 'Una cerveza, por favor.', exampleEn: 'A beer, please.' },
      { id: 'w-pan', es: 'el pan', en: 'bread', example: 'Quiero pan.', exampleEn: 'I want bread.' },
      { id: 'w-perdon', es: 'perdón', en: 'sorry / excuse me', example: 'Perdón, ¿dónde está?', exampleEn: 'Excuse me, where is it?' },
      { id: 'w-disculpe', es: 'disculpe', en: 'excuse me (formal)', example: 'Disculpe, una pregunta.', exampleEn: 'Excuse me, a question.' },
      { id: 'w-ayuda', es: 'la ayuda', en: 'help', example: 'Necesito ayuda.', exampleEn: 'I need help.' },
      { id: 'w-izquierda', es: 'la izquierda', en: 'left', example: 'A la izquierda.', exampleEn: 'To the left.' },
      { id: 'w-derecha', es: 'la derecha', en: 'right', example: 'A la derecha.', exampleEn: 'To the right.' },
      { id: 'w-recto', es: 'todo recto', en: 'straight ahead', example: 'Siga todo recto.', exampleEn: 'Go straight ahead.' },
      { id: 'w-cuanto-cuesta', es: '¿cuánto cuesta?', en: 'how much is it?', example: '¿Cuánto cuesta esto?', exampleEn: 'How much is this?' },
    ],
    sentences: [
      { id: 's-u7-1', promptEn: 'The bill, please.', answer: ['La', 'cuenta', ',', 'por', 'favor'], distractors: ['el', 'gracias'] },
      { id: 's-u7-2', promptEn: 'Excuse me, where is the toilet?', answer: ['Perdón', ',', '¿dónde', 'está', 'el', 'baño?'], distractors: ['gracias', 'es'] },
      { id: 's-u7-3', promptEn: "I'd like a coffee with milk.", answer: ['Quisiera', 'un', 'café', 'con', 'leche'], distractors: ['quiero', 'una'] },
    ],
  },

  // ---------------------------------------------------------------- Unit 8
  {
    id: 'u8-irregulares',
    title: 'Key Irregular Verbs — tener, ir, hacer',
    subtitle: 'Verbos irregulares clave',
    grammar: {
      title: 'The three verbs you’ll use constantly',
      body:
        'A few super-common verbs break the rules — learn them as whole units.\n\n' +
        'tener (to have): tengo · tienes · tiene · tenemos · tienen\n' +
        'ir (to go):      voy · vas · va · vamos · van\n' +
        'hacer (to do/make): hago · haces · hace · hacemos · hacen\n\n' +
        'Two power patterns:\n' +
        '• tener que + verb = “to have to”. Tengo que trabajar. (I have to work.)\n' +
        '• ir a + verb = the easy future, “going to”. Voy a comer. (I’m going to eat.)\n\n' +
        'Bonus: Spanish uses "tener" for age and feelings where English uses “to be”: ' +
        'Tengo hambre (I’m hungry — literally “I have hunger”), Tengo 30 años ' +
        '(I’m 30 — “I have 30 years”).',
    },
    vocab: [
      { id: 'w-tengo', es: 'tengo', en: 'I have', example: 'Tengo un coche.', exampleEn: 'I have a car.' },
      { id: 'w-tienes', es: 'tienes', en: 'you have', example: '¿Tienes tiempo?', exampleEn: 'Do you have time?' },
      { id: 'w-tiene', es: 'tiene', en: 'he/she has', example: 'Ella tiene razón.', exampleEn: 'She is right.' },
      { id: 'w-voy', es: 'voy', en: 'I go / I am going', example: 'Voy a casa.', exampleEn: 'I’m going home.' },
      { id: 'w-vas', es: 'vas', en: 'you go', example: '¿A dónde vas?', exampleEn: 'Where are you going?' },
      { id: 'w-vamos', es: 'vamos', en: "we go / let's go", example: '¡Vamos!', exampleEn: 'Let’s go!' },
      { id: 'w-hago', es: 'hago', en: 'I do / make', example: 'Hago la comida.', exampleEn: 'I make the food.' },
      { id: 'w-hace', es: 'hace', en: 'he/she does; it is (weather)', example: 'Hace calor.', exampleEn: 'It’s hot.' },
      { id: 'w-tengo-que', es: 'tengo que', en: 'I have to', example: 'Tengo que irme.', exampleEn: 'I have to go.' },
      { id: 'w-voy-a', es: 'voy a', en: "I'm going to", example: 'Voy a estudiar.', exampleEn: 'I’m going to study.' },
      { id: 'w-tengo-hambre', es: 'tengo hambre', en: "I'm hungry", example: 'Tengo hambre.', exampleEn: 'I’m hungry.', note: 'Literally “I have hunger”.' },
      { id: 'w-tengo-anos', es: 'tengo … años', en: "I'm … years old", example: 'Tengo treinta años.', exampleEn: 'I’m thirty years old.' },
    ],
    sentences: [
      { id: 's-u8-1', promptEn: 'I have to work.', answer: ['Tengo', 'que', 'trabajar'], distractors: ['voy', 'a'], note: 'tener que + verb = have to.' },
      { id: 's-u8-2', promptEn: "I'm going to eat.", answer: ['Voy', 'a', 'comer'], distractors: ['tengo', 'que'], note: 'ir a + verb = going to (future).' },
      { id: 's-u8-3', promptEn: "I'm hungry.", answer: ['Tengo', 'hambre'], distractors: ['soy', 'estoy'], note: 'Hunger uses tener, not ser/estar.' },
      { id: 's-u8-4', promptEn: "Let's go to the beach.", answer: ['Vamos', 'a', 'la', 'playa'], distractors: ['voy', 'tengo'] },
    ],
  },
];

// --- Derived helpers (do not edit by hand) ----------------------------------

// Flat list of every vocab card, tagged with its unit — the SRS layer iterates
// this without needing to know the unit structure.
export const ALL_WORDS = UNITS.flatMap((unit) =>
  unit.vocab.map((w) => ({ ...w, unitId: unit.id, unitTitle: unit.title }))
);

// Quick id -> word / id -> unit lookups.
export const wordById = Object.fromEntries(ALL_WORDS.map((w) => [w.id, w]));
export const unitById = Object.fromEntries(UNITS.map((u) => [u.id, u]));
