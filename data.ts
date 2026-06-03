/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface VerbConjugation {
  verb: string;
  type: 'AR' | 'ER' | 'IR' | 'IRREGULAR';
  translation: string;
  conjugations: {
    yo: string;
    tú: string;
    él: string; // él/ella/usted
    nosotros: string;
    vosotros: string;
    ellos: string; // ellos/ellas/ustedes
  };
  sentence: string;
  sentenceTranslation: string;
}

export interface SignalWord {
  word: string;
  translation: string;
  isImperfect: boolean; // true if imperfect, false if preterite/indefinido (to rally back key phrase)
  context: string;
}

export interface TranslationQuestion {
  id: number;
  english: string;
  russian: string;
  spanishCorrect: string;
  options: string[];
  explanation: string;
}

export interface ContextQuestion {
  id: number;
  sentence: string;
  translation: string;
  correctContext: 'habit' | 'description' | 'age' | 'time_weather' | 'simultaneous';
}

export interface GymnasticsJumble {
  id: number;
  jumbled: string[];
  correctOrder: string[];
  translation: string;
  russianTranslation: string;
}

export const THEORY_REGULAR_AR = {
  title: 'Regular Verbs -AR (hablar, entrenar, jugar)',
  endings: {
    yo: '-aba',
    tú: '-abas',
    él: '-aba',
    nosotros: '-ábamos',
    vosotros: '-abais',
    ellos: '-aban'
  },
  note: '¡Atención! The "nosotros" form has a written accent (tilde) on the "á": -ábamos.'
};

export const THEORY_REGULAR_ER_IR = {
  title: 'Regular Verbs -ER / -IR (comer, vivir, correr)',
  endings: {
    yo: '-ía',
    tú: '-ías',
    él: '-ía',
    nosotros: '-íamos',
    vosotros: '-íais',
    ellos: '-ían'
  },
  note: '¡Atención! All forms of -ER and -IR in the Imperfecto carry a tilde on the "í".'
};

export const REGULAR_VERBS: VerbConjugation[] = [
  {
    verb: 'entrenar',
    type: 'AR',
    translation: 'մարզվել (to train)',
    conjugations: {
      yo: 'entrenaba',
      tú: 'entrenabas',
      él: 'entrenaba',
      nosotros: 'entrenábamos',
      vosotros: 'entrenabais',
      ellos: 'entrenaban'
    },
    sentence: 'Pedro entrenaba en el gimnasio cada mañana.',
    sentenceTranslation: 'Պեդրոն մարզվում էր դահլիճում ամեն առավոտ:'
  },
  {
    verb: 'correr',
    type: 'ER',
    translation: 'վազել (to run)',
    conjugations: {
      yo: 'corría',
      tú: 'corrías',
      él: 'corría',
      nosotros: 'corríamos',
      vosotros: 'corríais',
      ellos: 'corrían'
    },
    sentence: 'Nosotros corríamos por la pista de atletismo.',
    sentenceTranslation: 'Մենք վազում էինք աթլետիկայի վազքուղով:'
  },
  {
    verb: 'jugar',
    type: 'AR',
    translation: 'խաղալ (to play)',
    conjugations: {
      yo: 'jugaba',
      tú: 'jugabas',
      él: 'jugaba',
      nosotros: 'jugábamos',
      vosotros: 'jugabais',
      ellos: 'jugaban'
    },
    sentence: 'De niño, yo jugaba al tenis con Pedro.',
    sentenceTranslation: 'Մանկությանս տարիներին ես թենիս էի խաղում Պեդրոյի հետ:'
  },
  {
    verb: 'escribir',
    type: 'IR',
    translation: 'գրել (to write)',
    conjugations: {
      yo: 'escribía',
      tú: 'escribías',
      él: 'escribía',
      nosotros: 'escribíamos',
      vosotros: 'escribíais',
      ellos: 'escribían'
    },
    sentence: 'El periodista escribía artículos sobre fútbol.',
    sentenceTranslation: 'Լրագրողը հոդվածներ էր գրում ֆուտբոլի մասին:'
  },
  {
    verb: 'subir',
    type: 'IR',
    translation: 'բարձրանալ (to climb/go up)',
    conjugations: {
      yo: 'subía',
      tú: 'subías',
      él: 'subía',
      nosotros: 'subíamos',
      vosotros: 'subíais',
      ellos: 'subían'
    },
    sentence: 'Vosotros subíais la montaña en bicicleta.',
    sentenceTranslation: 'Դուք հեծանիվներով բարձրանում էիք սարը:'
  },
  {
    verb: 'beber',
    type: 'ER',
    translation: 'խմել (to drink)',
    conjugations: {
      yo: 'bebía',
      tú: 'bebías',
      él: 'bebía',
      nosotros: 'bebíamos',
      vosotros: 'bebíais',
      ellos: 'bebían'
    },
    sentence: 'Los ciclistas bebían agua fría durante la carrera.',
    sentenceTranslation: 'Հեծանվորդները մրցարշավի ժամանակ սառը ջուր էին խմում:'
  }
];

export const IRREGULAR_VERBS: VerbConjugation[] = [
  {
    verb: 'ser',
    type: 'IRREGULAR',
    translation: 'լինել (to be)',
    conjugations: {
      yo: 'era',
      tú: 'eras',
      él: 'era',
      nosotros: 'éramos',
      vosotros: 'erais',
      ellos: 'eran'
    },
    sentence: 'Pedro era el mejor guardameta de España.',
    sentenceTranslation: 'Պեդրոն Իսպանիայի լավագույն դարպասապահն էր:'
  },
  {
    verb: 'ir',
    type: 'IRREGULAR',
    translation: 'գնալ (to go)',
    conjugations: {
      yo: 'iba',
      tú: 'ibas',
      él: 'iba',
      nosotros: 'íbamos',
      vosotros: 'ibais',
      ellos: 'iban'
    },
    sentence: 'Tú ibas al estadio todos los domingos.',
    sentenceTranslation: 'Դու ամեն կիրակի գնում էիր մարզադաշտ:'
  },
  {
    verb: 'ver',
    type: 'IRREGULAR',
    translation: 'տեսնել / նայել (to see)',
    conjugations: {
      yo: 'veía',
      tú: 'veías',
      él: 'veía',
      nosotros: 'veíamos',
      vosotros: 'veíais',
      ellos: 'veían'
    },
    sentence: 'Nosotros veíamos los partidos olímpicos en la televisión.',
    sentenceTranslation: 'Մենք հեռուստացույցով դիտում էինք Օլիմպիական խաղերը:'
  }
];

export const SIGNAL_WORDS: SignalWord[] = [
  // Imperfect trackers (Return these!)
  { word: 'siempre', translation: 'միշտ', isImperfect: true, context: 'Մատնանշում է գործողության մշտական բնույթը' },
  { word: 'a menudo', translation: 'հաճախ', isImperfect: true, context: 'Մատնանշում է կանոնավոր կրկնելիությունը' },
  { word: 'cada día', translation: 'ամեն օր', isImperfect: true, context: 'Պարբերական սովորական գործողություն անցյալում' },
  { word: 'frecuentemente', translation: 'հաճախ', isImperfect: true, context: 'Գործողությունների կանոնավոր հաճախականություն' },
  { word: 'los domingos', translation: 'կիրակի օրերին', isImperfect: true, context: 'Որոշակի օրերին կրկնվող սովորություն' },
  { word: 'mientras', translation: 'այն ժամանակ, երբ / մինչդեռ', isImperfect: true, context: 'Կապում է զուգահեռ երկարատև գործողությունները' },
  { word: 'generalmente', translation: 'սովորաբար', isImperfect: true, context: 'Անցյալի սովորությունների ընդհանրացում' },
  { word: 'muchas veces', translation: 'բազմիցս', isImperfect: true, context: 'Բազմակի կրկնություն' },
  { word: 'dos veces por semana', translation: 'շաբաթական երկու անգամ', isImperfect: true, context: 'Կանոնավոր կրկնելիություն անցյալում' },
  { word: 'de vez en cuando', translation: 'ժամանակ առ ժամանակ', isImperfect: true, context: 'Ինտերվալներով կրկնելիություն' },
  
  // Preterite/Indefinite trackers (DO NOT click these, they denote single completed actions!)
  { word: 'ayer', translation: 'երեկ (Indefinido!)', isImperfect: false, context: 'Մեկանգամյա ավարտված գործողություն երեկ' },
  { word: 'anoche', translation: 'երեկ երեկոյան (Indefinido!)', isImperfect: false, context: 'Մեկանգամյա գործողություն անցյալ գիշեր / երեկ երեկոյան' },
  { word: 'el lunes pasado', translation: 'անցյալ երկուշաբթի (Indefinido!)', isImperfect: false, context: 'Կոնկրետ անցյալ երկուշաբթի' },
  { word: 'una vez', translation: 'մեկ անգամ (Indefinido!)', isImperfect: false, context: 'Մեկանգամյա ավարտված գործողություն' },
  { word: 'en 2010', translation: '2010 թվականին (Indefinido!)', isImperfect: false, context: 'Ճշգրիտ ավարտված պատմական պահ' },
  { word: 'de repente', translation: 'հանկարծ (Indefinido!)', isImperfect: false, context: 'Հանկարծակի կետային գործողություն, որն ընդհատում է ֆոնը' }
];

export const RACER_QUESTIONS: TranslationQuestion[] = [
  {
    id: 1,
    english: 'We used to run together.',
    russian: 'Մենք միասին վազում էինք:',
    spanishCorrect: 'corríamos',
    options: ['corríamos', 'corrimos', 'correremos', 'corramos'],
    explanation: 'Corríamos es la primera persona del plural (nosotros) del verbo correr en imperfecto. Corrimos es indefinido.'
  },
  {
    id: 2,
    english: 'She was training in the park.',
    russian: 'Նա մարզվում էր այգում:',
    spanishCorrect: 'entrenaba',
    options: ['entrenó', 'entrena', 'entrenaba', 'entrenara'],
    explanation: 'Entrenaba describe una acción continua en el pasado (imperfecto). Entrenó es completada (indefinido).'
  },
  {
    id: 3,
    english: 'They used to play tennis.',
    russian: 'Նրանք թենիս էին խաղում:',
    spanishCorrect: 'jugaban',
    options: ['jugaron', 'juegan', 'jugaban', 'jugábamos'],
    explanation: 'Jugaban indica hábito en el pasado de ellos/ellas. Jugaron es pretérito indefinido.'
  },
  {
    id: 4,
    english: 'I always swam in public pools.',
    russian: 'Ես միշտ լողում էի հանրային լողավազաններում:',
    spanishCorrect: 'nadaba',
    options: ['nadé', 'nadaba', 'nado', 'nadaría'],
    explanation: 'Siempre indica hábito repetitivo en el pasado, requiriendo el uso de "nadaba" (imperfecto).'
  },
  {
    id: 5,
    english: 'You (tú) drank water every hour.',
    russian: 'Դու ամեն ժամ ջուր էիր խմում:',
    spanishCorrect: 'bebías',
    options: ['bebes', 'bebiste', 'bebías', 'beberías'],
    explanation: 'Bebías es la forma tú del verbo beber (-ER) en el imperfecto, con tilde obligatoria.'
  }
];

export const ARCHERY_QUESTIONS: ContextQuestion[] = [
  {
    id: 1,
    sentence: 'De niño, yo practicaba natación cada tarde.',
    translation: 'Մանկության տարիներին ես ամեն երեկո լողով էի զբաղվում:',
    correctContext: 'habit'
  },
  {
    id: 2,
    sentence: 'El estadio de fútbol era enorme y tenía luces blancas brillantes.',
    translation: 'Ֆուտբոլային մարզադաշտը հսկայական էր և ուներ վառ սպիտակ լուսարձակներ:',
    correctContext: 'description'
  },
  {
    id: 3,
    sentence: 'El jugador lesionado tenía solo 19 años cuando jugaba en España.',
    translation: 'Վնասվածք ստացած խաղացողը ընդամենը 19 տարեկան էր, երբ խաղում էր Իսպանիայում:',
    correctContext: 'age'
  },
  {
    id: 4,
    sentence: 'Eran las dos de la tarde y hacía un calor insoportable en la cancha.',
    translation: 'Կեսօրից հետո ժամը երկուսն էր, և կորտում անտանելի տապ էր:',
    correctContext: 'time_weather'
  },
  {
    id: 5,
    sentence: 'Mientras el árbitro pitaba, la afición gritaba con mucha fuerza.',
    translation: 'Մինչ մրցավարը սուլում էր, երկրպագուները բարձր գոռում էին:',
    correctContext: 'simultaneous'
  },
  {
    id: 6,
    sentence: 'El balón era de cuero clásico y pesaba bastante.',
    translation: 'Գնդակը դասական կաշվից էր և բավականին ծանր էր:',
    correctContext: 'description'
  }
];

export const GYMNASTICS_JUMBLES: GymnasticsJumble[] = [
  {
    id: 1,
    jumbled: ['siempre', 'Pedro', 'al', 'jugaba', 'fútbol'],
    correctOrder: ['Pedro', 'siempre', 'jugaba', 'al', 'fútbol'],
    translation: 'Pedro always played soccer.',
    russianTranslation: 'Պեդրոն միշտ ֆուտբոլ էր խաղում:'
  },
  {
    id: 2,
    jumbled: ['las', 'entrenamiento', 'diez', 'el', 'empezaba', 'a'],
    correctOrder: ['el', 'entrenamiento', 'empezaba', 'a', 'las', 'diez'],
    translation: 'The training used to start at ten o\'clock.',
    russianTranslation: 'Մարզումը սկսվում էր ժամը տասին:'
  },
  {
    id: 3,
    jumbled: ['yo', 'mientras', 'tenis', 'corría', 'Pedro', 'jugaba', 'al'],
    correctOrder: ['mientras', 'yo', 'corría', 'Pedro', 'jugaba', 'al', 'tenis'],
    translation: 'While I was running, Pedro was playing tennis.',
    russianTranslation: 'Մինչ ես վազում էի, Պեդրոն թենիս էր խաղում:'
  },
  {
    id: 4,
    jumbled: ['íbamos', 'estadio', 'nosotros', 'todos', 'al', 'los', 'días'],
    correctOrder: ['nosotros', 'íbamos', 'al', 'estadio', 'todos', 'los', 'días'],
    translation: 'We used to go to the stadium every day.',
    russianTranslation: 'Մենք ամեն օր մարզադաշտ էինք գնում:'
  }
];

export const CONTEXT_LABELS = {
  habit: { label: 'Սովորություն / Ռուտինա (Habit)', desc: 'Անցյալում կրկնվող գործողություններ:' },
  description: { label: 'Նկարագրություն (Description)', desc: 'Շրջապատը, իրերը կամ մարդիկ:' },
  age: { label: 'Տարիք (Age)', desc: 'Թե անցյալում քանի տարեկան էր ինչ-որ մեկը:' },
  time_weather: { label: 'Ժամանակ / Եղանակ (Time/Weather)', desc: 'Թե ժամը քանիսն էր կամ ինչպիսի եղանակ էր:' },
  simultaneous: { label: 'Զուգահեռ գործողություններ (Simultaneous)', desc: 'Միաժամանակ տեղի ունեցող իրադարձություններ:' }
};
