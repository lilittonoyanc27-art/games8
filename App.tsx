/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  Tv, 
  Gamepad2, 
  BookOpen, 
  Award, 
  ChevronRight, 
  Target, 
  AlertCircle, 
  CheckCircle2, 
  Play, 
  RotateCcw, 
  ArrowRight, 
  Volume2, 
  VolumeX, 
  Dribbble, 
  Sparkles, 
  Gauge, 
  Zap, 
  Flame,
  Undo,
  User,
  Crown
} from 'lucide-react';

import { 
  REGULAR_VERBS, 
  IRREGULAR_VERBS, 
  SIGNAL_WORDS, 
  RACER_QUESTIONS, 
  ARCHERY_QUESTIONS, 
  GYMNASTICS_JUMBLES, 
  CONTEXT_LABELS,
  THEORY_REGULAR_AR,
  THEORY_REGULAR_ER_IR,
  VerbConjugation,
  SignalWord
} from './data';

// --- SOUND SYNTHESIZER ---
// Generates instant high-quality sound effects using the Web Audio API without needing external assets!
class SoundEffects {
  private ctx: AudioContext | null = null;
  public enabled: boolean = true;

  private initCtx() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
  }

  playScore() {
    if (!this.enabled) return;
    this.initCtx();
    if (!this.ctx) return;
    
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    const now = this.ctx.currentTime;
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(330, now);
    osc.frequency.exponentialRampToValueAtTime(660, now + 0.15);
    osc.frequency.exponentialRampToValueAtTime(990, now + 0.3);
    
    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.45);
    
    osc.start(now);
    osc.stop(now + 0.45);
  }

  playWhistle() {
    if (!this.enabled) return;
    this.initCtx();
    if (!this.ctx) return;
    
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(this.ctx.destination);
    
    const now = this.ctx.currentTime;
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(2500, now);
    
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(2515, now); // subtle beating effect like real whistle ball!
    
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.12, now + 0.05);
    gain.gain.linearRampToValueAtTime(0.12, now + 0.25);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
    
    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.35);
    osc2.stop(now + 0.35);
  }

  playError() {
    if (!this.enabled) return;
    this.initCtx();
    if (!this.ctx) return;
    
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    const now = this.ctx.currentTime;
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(180, now);
    osc.frequency.linearRampToValueAtTime(120, now + 0.25);
    
    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
    
    osc.start(now);
    osc.stop(now + 0.25);
  }

  playBounce() {
    if (!this.enabled) return;
    this.initCtx();
    if (!this.ctx) return;
    
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    const now = this.ctx.currentTime;
    osc.type = 'sine';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(80, now + 0.15);
    
    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
    
    osc.start(now);
    osc.stop(now + 0.2);
  }

  playShoot() {
    if (!this.enabled) return;
    this.initCtx();
    if (!this.ctx) return;
    
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    const now = this.ctx.currentTime;
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(400, now);
    osc.frequency.exponentialRampToValueAtTime(1200, now + 0.15);
    
    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    
    osc.start(now);
    osc.stop(now + 0.15);
  }

  playEngine() {
    if (!this.enabled) return;
    this.initCtx();
    if (!this.ctx) return;
    
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    const now = this.ctx.currentTime;
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(80, now);
    osc.frequency.linearRampToValueAtTime(450, now + 0.4);
    
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
    
    osc.start(now);
    osc.stop(now + 0.45);
  }
}

const sounds = new SoundEffects();

// Pre-defined funny quotes from Pedro Ramirez de Garcia de Lopez Sanchez
const PEDRO_QUOTES_MATCH_START = [
  "¡Vamos! Դո՛ւրս արի նախավարժանքի, չեմպիո՛ն: Imperfecto-ն ինքն իրեն չի սովորվի!",
  "Եթե ես երիտասարդ տարիքում նույնքան ջանասիրաբար մարզվեի, կդառնայի լեգենդ... Ախր, սպասի՛ր, ես արդեն իսկ լեգենդ եմ:",
  "¡Puntazo! Արի՛ նախավարժանք անենք, իսկ հետո բարձրագույն դաս ցույց տանք ասպարեզում!",
  "Իսպանացիները պաշտում են Imperfecto-ն, չէ՞ որ մենք միշտ ժամանակ ունենք սիեստայի և հիշողությունների համար, թե որքան լավ էր երբեմնի անցյալում!"
];

const PEDRO_QUOTES_SUCCESS = [
  "¡Increíble! Իմ պապիկ Խոսեն Մադրիդից կանգնած ծափահարում է քեզ:",
  "¡Eso es, mi amigo! Իսկական ոսկե գոլ տգիտության դարպասին:",
  "¡Golazo! Շեշտադրումների շատ ճշգրիտ կիրառում: Հպարտանում եմ քեզնով:",
  "¡Toma ya! Դու արագ ես, ինչպես իսպանական կաշկառը վազքի ժամանակ:",
  "¡Golaaaazo! Գերազանց է: Քո արտասանությունը նույնքան քաղցր է, որքան տատիկիս պատրաստած գասպաչոն:"
];

const PEDRO_QUOTES_FAIL = [
  "Օյ-օյ-օյ... Կարմիր քարտ անուշադրության համար: Դե՛, հավաքվի՛ր:",
  "¡Madre mía! Պեդրոն տխուր է, բայց ոչ պարտված: Կրկին փորձի՛ր:",
  "Այսպիսի հարվածը թռավ տրիբունաներից հեռու: Մարզում ենք ճշգրտությունը:",
  "Ա՛յ, բասկետբոլի գնդակը խրվեց օղակի եզրից: Քեզ այլ խոնարհում է պետք:",
  "¡Cuidado! Հիշի՛ր, անկանոն բայերը ունեն ԻՐԵՆՑ սեփական մարզական կանոնները:"
];

// Achievements definition
interface Achievement {
  id: string;
  title: string;
  russian: string;
  description: string;
  icon: string;
  unlocked: boolean;
  reqText: string;
}

export default function App() {
  // Navigation
  const [activeTab, setActiveTab] = useState<'main' | 'theory' | 'games' | 'trophy'>('main');
  
  // Game states selection
  const [activeGame, setActiveGame] = useState<number | null>(null);

  // General user stats (loaded from LocalStorage if possible)
  const [points, setPoints] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [gamesPlayed, setGamesPlayed] = useState<Record<string, number>>({
    football: 0,
    basketball: 0,
    tennis: 0,
    racer: 0,
    archery: 0,
    gymnastics: 0
  });

  const [soundOn, setSoundOn] = useState(true);
  
  // Pedro interaction states
  const [pedroSpeech, setPedroSpeech] = useState<string>(
    "¡Hola amigo! Իմ անունն է Pedro Ramírez de García de López Sánchez: Ես քո անձնական իսպաներենի մարզիչն եմ։ Այսօր մենք ջախջախելու ենք Imperfecto ժամանակը հենց մարզադաշտում!"
  );
  const [pedroMood, setPedroMood] = useState<'normal' | 'happy' | 'sad' | 'excited' | 'coaching'>('normal');

  // Triggering Pedro speech bubbles
  const speakPedro = (text: string, mood: 'normal' | 'happy' | 'sad' | 'excited' | 'coaching' = 'normal') => {
    setPedroSpeech(text);
    setPedroMood(mood);
  };

  // Sound toggling helper
  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    sounds.enabled = next;
    speakPedro(next ? "¡Viva la música! Ձայները միացված են, լսո՞ւմ ես այս սուլիչը?!" : "Լռություն մարզադաշտում: Հասկանում եմ, մտքի լուռ աշխատանք!", 'coaching');
    sounds.playWhistle();
  };

  // Load / Save from LocalStorage
  useEffect(() => {
    const savedPoints = localStorage.getItem('pedro_imperfecto_points');
    const savedStreak = localStorage.getItem('pedro_imperfecto_streak');
    const savedPlayCount = localStorage.getItem('pedro_imperfecto_games_played');
    if (savedPoints) setPoints(parseInt(savedPoints));
    if (savedStreak) setStreak(parseInt(savedStreak));
    if (savedPlayCount) {
      try {
        setGamesPlayed(JSON.parse(savedPlayCount));
      } catch (e) {}
    }
  }, []);

  const updatePoints = (delta: number) => {
    setPoints(prev => {
      const next = Math.max(0, prev + delta);
      localStorage.setItem('pedro_imperfecto_points', next.toString());
      return next;
    });
    if (delta > 0) {
      setStreak(prev => {
        const next = prev + 1;
        localStorage.setItem('pedro_imperfecto_streak', next.toString());
        return next;
      });
    } else {
      setStreak(0);
      localStorage.setItem('pedro_imperfecto_streak', '0');
    }
  };

  const incrementGamePlayed = (gameKey: string) => {
    const nextGames = { ...gamesPlayed, [gameKey]: (gamesPlayed[gameKey] || 0) + 1 };
    setGamesPlayed(nextGames);
    localStorage.setItem('pedro_imperfecto_games_played', JSON.stringify(nextGames));
  };

  // Dynamic coach level based on points
  const getCoachRank = () => {
    if (points < 100) return { title: 'Պահեստայինների Նորեկ (Sub)', bg: 'bg-slate-100 text-slate-700 border-slate-300' };
    if (points < 300) return { title: 'Փոխանցման Վարպետ (Passing Master)', bg: 'bg-emerald-100 text-emerald-800 border-emerald-300' };
    if (points < 600) return { title: 'Հիմնական Կազմի Խաղացող (First Team)', bg: 'bg-blue-100 text-blue-800 border-blue-300' };
    if (points < 1000) return { title: 'Օլիմպիական Մրցանակակիր (Olympic Silver)', bg: 'bg-amber-100 text-amber-800 border-amber-300' };
    return { title: 'Պեդրոյի Մեծ Չեմպիոն (Grand Champion)', bg: 'bg-purple-100 text-purple-800 border-purple-300 font-bold animate-pulse' };
  };

  // Trophies checklist
  const getAchievements = (): Achievement[] => {
    return [
      {
        id: 'welcome',
        title: 'Primeros Pasos',
        russian: 'Առաջին Քայլեր',
        description: 'Ծանոթացի՛ր խոնարհման մարզական տեսությանը Պեդրոյի ակադեմիայում:',
        icon: '📖',
        unlocked: points >= 20,
        reqText: 'Հավաքի՛ր 20 միավոր հիմունքները բացելու համար'
      },
      {
        id: 'football',
        title: 'Pichichi de Imperfecto',
        russian: 'Պիչիչիի Ոսկե Խաղակոշիկ',
        description: 'Խաղա՛ ֆուտբոլ առնվազն 2 անգամ և խփիր գեղեցիկ 11-մետրանոցներ:',
        icon: '⚽',
        unlocked: (gamesPlayed['football'] || 0) >= 2,
        reqText: 'Խաղալ ֆուտբոլ 2 անգամ'
      },
      {
        id: 'basket',
        title: 'Triple Impresionante',
        russian: 'Եռակի Նետում',
        description: 'Խաղա՛ բասկետբոլային տիր անկանոն բայերով (ser, ir, ver):',
        icon: '🏀',
        unlocked: (gamesPlayed['basketball'] || 0) >= 1,
        reqText: 'Ավարտել բասկետբոլի խաղը 1 անգամ'
      },
      {
        id: 'tennis',
        title: 'Señor Rafel Nadal',
        russian: 'Կավե կորտերի վարպետ',
        description: 'Խաղա՛ ցուցիչ բառերի թենիսի մրցաղաղը:',
        icon: '🎾',
        unlocked: (gamesPlayed['tennis'] || 0) >= 1,
        reqText: 'Առնվազն մեկ անգամ խաղալ թենիսի մրցախաղը'
      },
      {
        id: 'grand_champ',
        title: 'Estrella de Pedro',
        russian: 'Սենյոր Պեդրոյի Սիրելին',
        description: 'Հասի՛ր լեզվի տիրապետման մեծ վարպետության մարզադաշտում:',
        icon: '👑',
        unlocked: points >= 500,
        reqText: 'Հավաքել 500 չեմպիոնական միավոր Ասպարեզում'
      }
    ];
  };

  // --- GAME 1: SOCCER CONJUGATION PENALTY ---
  const [footballStep, setFootballStep] = useState<number>(0);
  const [footballSelectedEnding, setFootballSelectedEnding] = useState<string | null>(null);
  const [footballAnim, setFootballAnim] = useState<'idle' | 'running' | 'kick' | 'goal' | 'saved'>('idle');
  const [footballQuestion, setFootballQuestion] = useState<{
    verb: string;
    translation: string;
    pronoun: string;
    correctEnding: string;
    options: string[];
    sentenceTemplate: string; // e.g. "Yo ____ mucho en la pista."
  }>({
    verb: 'entrenar',
    translation: 'тренироваться',
    pronoun: 'nosotros',
    correctEnding: '-ábamos',
    options: ['-ábamos', '-abais', '-ábamos', '-aban'], // duplicates trimmed or unique later
    sentenceTemplate: 'Cada lunes, nosotros ______ juntos con Pedro.'
  });

  const generateFootballQuestion = () => {
    // Pick standard verb
    const vIdx = Math.floor(Math.random() * REGULAR_VERBS.length);
    const verbObj = REGULAR_VERBS[vIdx];
    const pronouns = ['yo', 'tú', 'él (նա)', 'nosotros', 'vosotros', 'ellos (նրանք)'];
    const pKeys = ['yo', 'tú', 'él', 'nosotros', 'vosotros', 'ellos'];
    const randomPIdx = Math.floor(Math.random() * pronouns.length);
    const pronounKey = pKeys[randomPIdx];
    const pronounLabel = pronouns[randomPIdx];
    
    // get correct ending
    let correctStr = (verbObj.conjugations as any)[pronounKey];
    let stem = verbObj.type === 'AR' ? verbObj.verb.slice(0, -2) : verbObj.verb.slice(0, -2);
    // Let's make options based on possible endings for AR or ER/IR
    let endings = verbObj.type === 'AR' ? ['-aba', '-abas', '-ábamos', '-abais', '-aban'] : ['-ía', '-ías', '-íamos', '-íais', '-ían'];
    
    // Correct suffix
    let rawEnding = correctStr.substring(stem.length);
    if (!rawEnding.startsWith('-')) rawEnding = '-' + rawEnding;

    // Shuffle options
    let otherEndings = endings.filter(e => e !== rawEnding).sort(() => 0.5 - Math.random()).slice(0, 3);
    let options = [rawEnding, ...otherEndings].sort(() => 0.5 - Math.random());

    // Sentence builder
    let sentence = `Durante los partidos, ${pronounLabel} _________ (${verbObj.verb} - ${verbObj.translation}) con mucha energía.`;

    setFootballQuestion({
      verb: verbObj.verb,
      translation: verbObj.translation,
      pronoun: pronounLabel,
      correctEnding: rawEnding,
      options,
      sentenceTemplate: sentence
    });
    setFootballSelectedEnding(null);
    setFootballAnim('idle');
  };

  const handleShootFootball = (ending: string) => {
    if (footballAnim !== 'idle') return;
    setFootballSelectedEnding(ending);
    setFootballAnim('running');
    
    setTimeout(() => {
      setFootballAnim('kick');
      if (ending === footballQuestion.correctEnding) {
        sounds.playShoot();
        setTimeout(() => {
          setFootballAnim('goal');
          sounds.playScore();
          updatePoints(15);
          speakPedro(PEDRO_QUOTES_SUCCESS[Math.floor(Math.random() * PEDRO_QUOTES_SUCCESS.length)], 'excited');
        }, 600);
      } else {
        sounds.playError();
        setTimeout(() => {
          setFootballAnim('saved');
          updatePoints(-5);
          speakPedro(`¡Noooo! Դու հարվածեցիր ուղիղ իմ վստահելի ձեռքերի մեջ: Ճիշտ վերջավորությունն է՝ ${footballQuestion.correctEnding}: Արի՛ ևս մեկ փուլ փորձենք:`, 'sad');
        }, 600);
      }
    }, 800);
  };


  // --- GAME 2: BASKETBALL EXCEPTION HOOP ---
  const [basketScore, setBasketScore] = useState(0);
  const [basketTimeLeft, setBasketTimeLeft] = useState(15);
  const [basketActive, setBasketActive] = useState(false);
  const [basketVerb, setBasketVerb] = useState<{
    verb: string;
    pronoun: string;
    correctForm: string;
    options: { form: string; isCorrect: boolean }[];
  }>({
    verb: '',
    pronoun: '',
    correctForm: '',
    options: []
  });

  const [basketResult, setBasketResult] = useState<'idle' | 'swish' | 'miss'>('idle');

  const generateBasketQuestion = () => {
    // focus on SER (era), IR (iba), VER (veía)
    const irrIdx = Math.floor(Math.random() * IRREGULAR_VERBS.length);
    const verbObj = IRREGULAR_VERBS[irrIdx];
    const pKeys = ['yo', 'tú', 'él', 'nosotros', 'vosotros', 'ellos'];
    const pLabels = ['yo', 'tú', 'él/ella', 'nosotros', 'vosotros', 'ellos/ellas'];
    const randomPIdx = Math.floor(Math.random() * pKeys.length);
    const correctForm = (verbObj.conjugations as any)[pKeys[randomPIdx]];
    
    // make wrong forms (traps!)
    const wrongOptions = new Set<string>();
    // Trap 1: present indicative
    if (verbObj.verb === 'ser') {
      wrongOptions.add('somos'); wrongOptions.add('es'); wrongOptions.add('fui'); wrongOptions.add('fuimos');
    } else if (verbObj.verb === 'ir') {
      wrongOptions.add('voy'); wrongOptions.add('vamos'); wrongOptions.add('fui'); wrongOptions.add('fuimos');
    } else {
      wrongOptions.add('vemos'); wrongOptions.add('veo'); wrongOptions.add('vieron'); wrongOptions.add('vimos');
    }
    // Trap 2: spelling with/without accents
    wrongOptions.add(correctForm.normalize('NFD').replace(/[\u0300-\u036f]/g, "")); // strip accents
    
    // fallback random other forms of other irregular verbs
    while (wrongOptions.size < 3) {
      const altVerbObj = IRREGULAR_VERBS[(irrIdx + 1) % IRREGULAR_VERBS.length];
      const altPKey = pKeys[Math.floor(Math.random() * pKeys.length)];
      const altForm = (altVerbObj.conjugations as any)[altPKey];
      if (altForm !== correctForm) {
        wrongOptions.add(altForm);
      }
    }

    const compiledOptions = [
      { form: correctForm, isCorrect: true },
      ...Array.from(wrongOptions).slice(0, 3).map(f => ({ form: f, isCorrect: false }))
    ].sort(() => 0.5 - Math.random());

    setBasketVerb({
      verb: verbObj.verb,
      pronoun: pLabels[randomPIdx],
      correctForm,
      options: compiledOptions
    });
    setBasketResult('idle');
  };

  useEffect(() => {
    let interval: any;
    if (basketActive && basketTimeLeft > 0) {
      interval = setInterval(() => {
        setBasketTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (basketTimeLeft === 0 && basketActive) {
      setBasketActive(false);
      incrementGamePlayed('basketball');
      speakPedro(`Տայմաուտ, չեմպիո՛ն: Քո բասկետբոլային հաշիվն է՝ ${basketScore} զամբյուղ: Բացառությունների հիանալի մարզում:`, 'happy');
    }
    return () => clearInterval(interval);
  }, [basketActive, basketTimeLeft]);

  const startBasketball = () => {
    setBasketScore(0);
    setBasketTimeLeft(20);
    setBasketActive(true);
    generateBasketQuestion();
    speakPedro("Արա՛գ, վայրկյանաչափը հաշվում է: Գնդակը նետի՛ր այն օղակների մեջ, որոնք պարունակում են SER, IR կամ VER բայերի ճիշտ Imperfecto ձևերը:", 'excited');
    sounds.playWhistle();
  };

  const handleShootBasket = (option: { form: string; isCorrect: boolean }) => {
    if (!basketActive || basketResult !== 'idle') return;
    
    if (option.isCorrect) {
      sounds.playShoot();
      setBasketResult('swish');
      setBasketScore(prev => prev + 1);
      updatePoints(10);
      sounds.playScore();
      setTimeout(() => {
        generateBasketQuestion();
      }, 700);
    } else {
      setBasketResult('miss');
      sounds.playError();
      updatePoints(-3);
      speakPedro(`Ու՜պս, ցանցից շեղ: «${option.form}» ձևը սխալ է «${basketVerb.pronoun}»-ի համար «${basketVerb.verb.toUpperCase()}» բայից: Կրկին փորձի՛ր:`, 'sad');
      setTimeout(() => {
        generateBasketQuestion();
      }, 1400);
    }
  };


  // --- GAME 3: TENNIS KEY-PHRASE RALLY ---
  const [tennisStreak, setTennisStreak] = useState(0);
  const [tennisBall, setTennisBall] = useState<SignalWord | null>(null);
  const [tennisStatus, setTennisStatus] = useState<'serve' | 'flying' | 'hit' | 'miss' | 'out'>('serve');
  const [tennisScores, setTennisScores] = useState({ player: 0, pedro: 0 });

  const getNewTennisBall = () => {
    const randomBall = SIGNAL_WORDS[Math.floor(Math.random() * SIGNAL_WORDS.length)];
    setTennisBall(randomBall);
    setTennisStatus('flying');
    sounds.playBounce();
  };

  const handleTennisPlay = (choice: 'HIT' | 'PASS') => {
    if (tennisStatus !== 'flying' || !tennisBall) return;

    const isMarker = tennisBall.isImperfect;
    const correctDecision = (choice === 'HIT' && isMarker) || (choice === 'PASS' && !isMarker);

    if (correctDecision) {
      sounds.playShoot();
      setTennisStatus('hit');
      setTennisStreak(prev => prev + 1);
      setTennisScores(prev => ({ ...prev, player: prev.player + 1 }));
      updatePoints(12);
      speakPedro(`Գերազանց հարված ռակետով: «${tennisBall.word}» (${tennisBall.translation})֊ն իսկապես ${isMarker ? 'IMPERFECTO֊ի ցուցիչ է:' : 'INDEFINIDO֊ի ցուցիչ է, և դու այն իմաստնորեն բաց թողեցիր:'}`, 'happy');
      
      setTimeout(() => {
        setTennisStatus('serve');
      }, 1500);
    } else {
      sounds.playError();
      setTennisStatus(choice === 'HIT' ? 'out' : 'miss');
      setTennisStreak(0);
      setTennisScores(prev => ({ ...prev, pedro: prev.pedro + 1 }));
      updatePoints(-4);
      
      if (choice === 'HIT') {
        speakPedro(`Աուտ՛, ինչո՞ւ հետ մղեցիր «${tennisBall.word}»֊ը: Սա INDEFINIDO ժամանակի ցուցիչ է: Պեդրոն վերցնում է այս միավորը:`, 'sad');
      } else {
        speakPedro(`Դու բաց թողեցիր գնդակը: «${tennisBall.word}» (${tennisBall.translation}) ցուցիչը անչափ սիրում է Imperfecto-ն: Պեդրոն կարճեցված հարվածով միավոր է նվաճում:`, 'sad');
      }

      setTimeout(() => {
        setTennisStatus('serve');
      }, 2200);
    }
  };

  const startTennisGame = () => {
    setTennisScores({ player: 0, pedro: 0 });
    setTennisStreak(0);
    getNewTennisBall();
    incrementGamePlayed('tennis');
  };


  // --- GAME 4: F1 TRANSLATION RACER ---
  const [f1Step, setF1Step] = useState(0); // 0 to 4 questions
  const [f1Completed, setF1Completed] = useState(false);
  const [f1Corrects, setF1Corrects] = useState(0);
  const [playerCarPos, setPlayerCarPos] = useState(20); // visual percentage offset
  const [pedroCarPos, setPedroCarPos] = useState(30);

  const startF1Game = () => {
    setF1Step(0);
    setF1Completed(false);
    setF1Corrects(0);
    setPlayerCarPos(20);
    setPedroCarPos(30);
    incrementGamePlayed('racer');
    speakPedro("Ամրացրո՛ւ սաղավարտը: Սա Imperfecto-ի թարգմանության Գրան Պրին է: Քո ճիշտ թարգմանությունը արագացնում է քո բոլիդը 20 կմ/ժ-ով:", 'excited');
    sounds.playWhistle();
  };

  const handleF1Answer = (selected: string) => {
    const q = RACER_QUESTIONS[f1Step];
    const isCorrect = selected === q.spanishCorrect;

    if (isCorrect) {
      sounds.playEngine();
      setF1Corrects(prev => prev + 1);
      setPlayerCarPos(prev => prev + 25);
      setPedroCarPos(prev => prev + 10);
      updatePoints(15);
      speakPedro(`¡Vrrrrooom! Գերազանց փոխանցում: Բոլիդը սլանում է առաջ:`, 'happy');
    } else {
      sounds.playError();
      setPedroCarPos(prev => prev + 25);
      setPlayerCarPos(prev => Math.max(10, prev - 5));
      updatePoints(-5);
      speakPedro(`Վթար պիտ-ստոպում: «${selected}»-ը սխալ է: Ճիշտ ձևն է՝ «${q.spanishCorrect}»: Պեդրոն առաջ անցավ:`, 'sad');
    }

    setTimeout(() => {
      if (f1Step < RACER_QUESTIONS.length - 1) {
        setF1Step(prev => prev + 1);
      } else {
        setF1Completed(true);
        if (playerCarPos + (isCorrect ? 25 : -5) > pedroCarPos + (isCorrect ? 10 : 25)) {
          speakPedro("¡Victoria total! Դու ԱՌԱՋԻՆԸ հատեցիր եզրագիծը: Imperfecto Գրան Պրիի ոսկե գավաթը քո ձեռքերում է:", 'excited');
          sounds.playScore();
        } else {
          speakPedro("Ֆինիշ: Պեդրոն պատվո հարթակում շամպայնով տոնում է հաղթանակը, բայց դու շատ մոտ էիր: Փորձե՞նք ռևանշ:", 'normal');
        }
      }
    }, 1800);
  };


  // --- GAME 5: ARCHERY CONTEXT TARGET ---
  const [archeryIdx, setArcheryIdx] = useState(0);
  const [archeryArrowState, setArcheryArrowState] = useState<'idle' | 'shooting' | 'hit' | 'miss'>('idle');
  const [archerySelectedTarget, setArcherySelectedTarget] = useState<string | null>(null);

  const startArcheryGame = () => {
    setArcheryIdx(0);
    setArcheryArrowState('idle');
    setArcherySelectedTarget(null);
    incrementGamePlayed('archery');
    speakPedro("Ավելի դիպուկ նշան բռնիր, Ռոբին Հուդ: Imperfecto-ով յուրաքանչյուր նախադասություն ունի իր համատեքստը՝ նկարագրություն, տարիք, սովորություն, ժամանակ կամ զուգահեռ գործողություն: Ընտրի՛ր թիրախի ճիշտ հատվածը:", 'coaching');
  };

  const handleShootArrow = (contextKey: string) => {
    if (archeryArrowState !== 'idle') return;
    setArcherySelectedTarget(contextKey);
    setArcheryArrowState('shooting');
    sounds.playShoot();

    const correctContext = ARCHERY_QUESTIONS[archeryIdx].correctContext;

    setTimeout(() => {
      if (contextKey === correctContext) {
        setArcheryArrowState('hit');
        sounds.playScore();
        updatePoints(15);
        speakPedro("¡En el blanco! Նետը խրվեց ուղիղ տասնյակի մեջ: Սա բացարձակ կիրառությունն է՝ " + CONTEXT_LABELS[contextKey as keyof typeof CONTEXT_LABELS].label, 'excited');
      } else {
        setArcheryArrowState('miss');
        sounds.playError();
        updatePoints(-5);
        speakPedro(`Շեղում: Քո նետը թռավ դեպի «${CONTEXT_LABELS[contextKey as keyof typeof CONTEXT_LABELS]?.label || contextKey}» հատվածը: Իրականում դա համապատասխանում է՝ «${CONTEXT_LABELS[correctContext as keyof typeof CONTEXT_LABELS].label}»-ին:`, 'sad');
      }
    }, 1000);
  };

  const nextArchery = () => {
    if (archeryIdx < ARCHERY_QUESTIONS.length - 1) {
      setArcheryIdx(prev => prev + 1);
      setArcheryArrowState('idle');
      setArcherySelectedTarget(null);
    } else {
      speakPedro("Իսպանական աղեղից կրակոցների հիանալի շարք: Դու հրաշալիորեն զգում ես անցյալ ժամանակի հոգին:", 'happy');
      // Reset or return
      setArcheryIdx(0);
      setArcheryArrowState('idle');
      setArcherySelectedTarget(null);
    }
  };


  // --- GAME 6: GYMNASTICS WORD VAULT ---
  const [gIdx, setGIdx] = useState(0);
  const [gSelectedWords, setGSelectedWords] = useState<string[]>([]);
  const [gResult, setGResult] = useState<'typing' | 'perfect' | 'fall' | 'judging'>('typing');
  const [judgeScores, setJudgeScores] = useState<number[]>([]);

  const startGymnastics = () => {
    setGIdx(0);
    setGSelectedWords([]);
    setGResult('typing');
    setJudgeScores([]);
    incrementGamePlayed('gymnastics');
    speakPedro("Հավաքի՛ր ցրված բառերը կատարյալ հերթականությամբ, ինչպես մարմնամարզիկն է կատարում տարրերը օդում: Սխալները կհանգեցնեն ցավոտ անկման:", 'coaching');
  };

  const clickGymWord = (word: string) => {
    if (gResult !== 'typing') return;
    if (gSelectedWords.includes(word)) {
      setGSelectedWords(prev => prev.filter(w => w !== word));
    } else {
      setGSelectedWords(prev => [...prev, word]);
    }
  };

  const submitGymRoutine = () => {
    const currentJumble = GYMNASTICS_JUMBLES[gIdx];
    const isCorrect = JSON.stringify(gSelectedWords) === JSON.stringify(currentJumble.correctOrder);

    setGResult('judging');
    sounds.playWhistle();

    setTimeout(() => {
      if (isCorrect) {
        setGResult('perfect');
        sounds.playScore();
        // Dynamic funny judge scores
        const s1 = 9.8 + Math.random() * 0.2;
        const s2 = 9.5 + Math.random() * 0.4;
        const s3 = 9.9;
        setJudgeScores([parseFloat(s1.toFixed(1)), parseFloat(s2.toFixed(1)), parseFloat(s3.toFixed(1))]);
        updatePoints(20);
        speakPedro("¡Perfecto! Ինչպիսի՜ վայրէջք: Մրցավարները հիացած են: Քո մարմնամարզական նախադասությունը կատարելապես կառուցված է:", 'excited');
      } else {
        setGResult('fall');
        sounds.playError();
        const s1 = 4.0 + Math.random() * 1.5;
        const s2 = 3.5 + Math.random() * 1.0;
        const s3 = 5.0;
        setJudgeScores([parseFloat(s1.toFixed(1)), parseFloat(s2.toFixed(1)), parseFloat(s3.toFixed(1))]);
        updatePoints(-5);
        speakPedro(`Օյ-օյ-օյ... Ցավոտ անկում ներքնակների վրա: Սկզբում դնում ենք ենթական (Pedro), ապա ցուցիչը, բայը և լրացումը: Ճիշտ հերթականությունն է՝ ${currentJumble.correctOrder.join(' ')}`, 'sad');
      }
    }, 1200);
  };

  const nextGymnastic = () => {
    if (gIdx < GYMNASTICS_JUMBLES.length - 1) {
      setGIdx(prev => prev + 1);
      setGSelectedWords([]);
      setGResult('typing');
      setJudgeScores([]);
    } else {
      speakPedro("Դու հաղթահարեցիր իսպաներենի ձգողականության ուժը: Մարմնամարզության քո ոսկե մեդալները միանգամայն արժանի են:", 'happy');
      setGIdx(0);
      setGSelectedWords([]);
      setGResult('typing');
      setJudgeScores([]);
    }
  };

  const clearGymRoutine = () => {
    setGSelectedWords([]);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col antialiased" id="main_layout_container">
      
      {/* HEADER SECTION WITH BRANDING */}
      <header className="bg-slate-950/80 backdrop-blur-xl border-b border-white/5 sticky top-0 z-50 transition-all duration-300 shadow-[0_4px_30px_rgba(0,0,0,0.5)]" id="header_branding_section">
        <div className="max-w-7xl mx-auto px-4 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-emerald-500/10 border border-emerald-500/30 rounded-xl flex items-center justify-center text-emerald-400 shadow-md">
              <Trophy className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold font-display tracking-tight text-white flex items-center gap-1.5">
                Pedro's Spanish Imperfecto <span className="text-emerald-400 font-normal text-sm md:text-base hidden sm:inline">Sports Academy</span>
              </h1>
              <p className="text-[11px] text-slate-400 font-mono tracking-wider">
                by Pedro Ramirez de Garcia de Lopez Sanchez
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Streak & points counters */}
            <div className="bg-slate-900 border border-slate-800 px-3.5 py-1.5 rounded-full flex items-center gap-2 shadow-inner" id="streak_counter_badge">
              <Flame className={`w-4 h-4 text-orange-400 ${streak > 0 ? 'animate-bounce' : ''}`} />
              <span className="text-xs font-mono font-bold text-slate-300">Կոմբո՝ {streak}</span>
            </div>

            <div className="bg-slate-900 border-2 border-emerald-500/20 px-4 py-1.5 rounded-full flex items-center gap-2 shadow-inner" id="pts_counter_badge">
              <Crown className="w-4 h-4 text-emerald-400" />
              <span className="text-xs md:text-sm font-mono font-bold text-emerald-400">
                PTS: <span className="text-white text-base font-bold">{points}</span>
              </span>
            </div>

            {/* Sound Toggler */}
            <button 
              onClick={toggleSound}
              className="p-2.5 cursor-pointer bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl text-slate-300 hover:text-white transition-all flex items-center justify-center shadow-md active:scale-95"
              title="Toggle Sounds"
              id="sound_toggle_btn"
            >
              {soundOn ? <Volume2 className="w-5 h-5 text-emerald-400" /> : <VolumeX className="w-5 h-5 text-red-400" />}
            </button>
          </div>
        </div>
      </header>

      {/* COACH PEDRO STATIC PRESENTATION BAR */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950/80 border-b border-white/5 text-white py-7 px-4 shadow-2xl relative overflow-hidden" id="coach_pedro_presentation_bar">
        {/* Background stadium lines */}
        <div className="absolute inset-0 opacity-10 stadium-bg"></div>

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-6 relative z-10">
          
          {/* Pedro Coach Cartoon Avatar */}
          <div className="relative flex-shrink-0 animate-float" id="pedro_avatar_container">
            <div className="w-24 h-24 md:w-28 md:h-28 bg-amber-100 rounded-full border-4 border-slate-900 shadow-2xl relative overflow-hidden flex flex-col items-center justify-center">
              {/* Cap */}
              <div className="absolute top-0 w-full h-8 bg-red-600 flex items-center justify-center text-[10px] font-bold text-white uppercase tracking-wider">
                COACH
              </div>
              <div className="absolute top-7 w-12 h-2.5 bg-red-700 rounded-full"></div>
              
              {/* Face/Eyes */}
              <div className="flex gap-4 mt-8">
                <div className={`w-3 h-3 bg-slate-800 rounded-full transition-all duration-300 ${pedroMood === 'excited' ? 'scale-y-[0.3]' : pedroMood === 'sad' ? 'translate-y-1' : ''}`}></div>
                <div className={`w-3 h-3 bg-slate-800 rounded-full transition-all duration-300 ${pedroMood === 'excited' ? 'scale-y-[0.3]' : pedroMood === 'sad' ? 'translate-y-1' : ''}`}></div>
              </div>

              {/* Spectacular Spaniard MUSTACHE (Requested details intact!) */}
              <div className="w-16 h-3 bg-slate-900 rounded-full mt-2 relative">
                <div className="absolute -left-1 -top-1 w-3 h-3 bg-slate-900 rounded-full transform -rotate-45"></div>
                <div className="absolute -right-1 -top-1 w-3 h-3 bg-slate-900 rounded-full transform rotate-45"></div>
              </div>

              {/* Mouth/Whistle */}
              <div className="w-4 h-2 bg-red-400 rounded-full mt-1 relative flex items-center justify-center">
                <div className="absolute -right-3 w-3 h-2 bg-slate-300 rounded"></div> {/* Whistle hanging */}
              </div>
            </div>
            
            {/* Dynamic Status badge */}
            <span className="absolute -bottom-2 -right-1 px-2.5 py-0.5 bg-red-600 rounded-full text-[9px] font-mono tracking-widest font-black uppercase text-white shadow-lg border border-red-500">
              {pedroMood === 'excited' ? '¡VAMOS!' : pedroMood === 'sad' ? 'AY CARAMBA' : 'PEDRO'}
            </span>
          </div>

          {/* Dialog Bubble */}
          <div className="flex-grow text-center md:text-left">
            <h3 className="text-emerald-400 font-mono text-xs font-semibold uppercase tracking-widest">Հռչակավոր Սենյոր Պեդրոյի խոսքը՝</h3>
            <div className="bg-slate-950/60 p-4.5 rounded-2xl border border-white/5 mt-1 relative shadow-inner">
              <div className="absolute left-1/2 md:left-0 top-0 md:top-1/2 -translate-x-1/2 md:-translate-x-2 -translate-y-4 md:-translate-y-1/2 w-4 h-4 bg-slate-950 border-l border-t border-white/5 rotate-45 transform hidden md:block"></div>
              <p className="text-slate-100 text-sm md:text-base font-medium leading-relaxed">
                {pedroSpeech}
              </p>
            </div>
            <p className="text-slate-400 text-xs mt-2 italic">
              «Imperfecto-ն իմ փառահեղ անցյալի սովորությունների և հավերժական մարզական ռեկորդների ժամանակն է:»
            </p>
          </div>
        </div>
      </section>

      {/* NAVIGATION TABS BAR */}
      <nav className="bg-slate-950 py-3" id="main_navigation_tabs">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-slate-900/60 backdrop-blur-md border border-white/5 rounded-2xl p-1.5 flex justify-start gap-2.5 sm:gap-4 md:gap-6 overflow-x-auto shadow-md">
            <button
              onClick={() => { setActiveTab('main'); setActiveGame(null); }}
              className={`py-3 px-4 md:px-6 font-display text-xs md:text-sm font-bold uppercase tracking-wider rounded-xl transition-all flex items-center gap-2 cursor-pointer flex-shrink-0 whitespace-nowrap ${
                activeTab === 'main' 
                  ? 'bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 shadow-sm' 
                  : 'bg-transparent border border-transparent text-slate-400 hover:text-white hover:bg-white/5'
              }`}
              id="nav_tab_main"
            >
              <Gamepad2 className="w-4 h-4" />
              <span>Խաղերի մարզադաշտ</span>
            </button>

            <button
              onClick={() => { setActiveTab('theory'); setActiveGame(null); }}
              className={`py-3 px-4 md:px-6 font-display text-xs md:text-sm font-bold uppercase tracking-wider rounded-xl transition-all flex items-center gap-2 cursor-pointer flex-shrink-0 whitespace-nowrap ${
                activeTab === 'theory' 
                  ? 'bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 shadow-sm' 
                  : 'bg-transparent border border-transparent text-slate-400 hover:text-white hover:bg-white/5'
              }`}
              id="nav_tab_theory"
            >
              <BookOpen className="w-4 h-4" />
              <span>Տեսության ակադեմիա</span>
            </button>

            <button
              onClick={() => { setActiveTab('trophy'); setActiveGame(null); }}
              className={`py-3 px-4 md:px-6 font-display text-xs md:text-sm font-bold uppercase tracking-wider rounded-xl transition-all flex items-center gap-2 cursor-pointer flex-shrink-0 whitespace-nowrap ${
                activeTab === 'trophy' 
                  ? 'bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 shadow-sm' 
                  : 'bg-transparent border border-transparent text-slate-400 hover:text-white hover:bg-white/5'
              }`}
              id="nav_tab_trophy"
            >
              <Award className="w-4 h-4" />
              <span>Գավաթների սրահ</span>
            </button>
          </div>
        </div>
      </nav>

      {/* MAIN LAYOUT WRAPPER */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 py-8 relative">

        <AnimatePresence mode="wait">
          
          {/* 1. MAIN ARENA HUB */}
          {activeTab === 'main' && activeGame === null && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-8"
              id="main_arena_lobby"
            >
              <div className="glass-panel p-6 rounded-3xl border border-white/5 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  <h2 className="text-2xl font-bold font-display text-white">Բարի գալուստ Մարզումների ակադեմիա:</h2>
                  <p className="text-slate-300 mt-2 max-w-2xl text-sm md:text-base leading-relaxed">
                    Պեդրո Ռամիրես դե Գարսիա դե Լոպես Սանչեսը քեզ համար պատրաստել է <span className="font-bold text-emerald-400">6 մարզական ասպարեզ</span>: 
                    Յուրաքանչյուր մարզաձև զարգացնում է ժամանակաձևերի որոշակի հմտություն՝ կանոնավոր բայերի խոնարհում, բացառություններ, ցուցիչ բառեր կամ համատեքստ: 
                    Զարգացրո՛ւ ուժդ և հավաքի՛ր Սենյոր Պեդրոյի բոլոր ոսկե գավաթները:
                  </p>
                  <div className="flex flex-wrap gap-3 mt-5">
                    <span className="text-xs bg-slate-900 border border-slate-800 px-3.5 py-1.5 rounded-full text-slate-300 font-mono flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse"></span>
                      Մակարդակ՝ <strong className="text-white font-bold">{getCoachRank().title}</strong>
                    </span>
                    <span className="text-xs bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-1.5 rounded-full text-emerald-400 font-mono flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                      Միավորներ՝ <strong className="text-white font-bold">{points} PTS</strong>
                    </span>
                  </div>
                </div>
                <div className="flex-shrink-0 bg-emerald-500/10 p-5 rounded-2xl border border-emerald-500/20 flex items-center justify-center shadow-lg">
                  <Trophy className="w-12 h-12 text-amber-400 animate-float" />
                </div>
              </div>

              {/* THE 6 SPORTS ARENA GRID */}
              <div>
                <h3 className="text-sm font-bold font-display mb-6 text-slate-300 uppercase tracking-widest flex items-center gap-2">
                  <Play className="w-4 h-4 text-emerald-400" />
                  Ընտրի՛ր Մարզական Ասպարեզը (6 Խաղ)
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="games_grid_container">
                  
                  {/* Game 1: Soccer Penalty */}
                  <div className="glass-panel rounded-3xl overflow-hidden flex flex-col relative group transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl border border-white/5">
                    <div className="h-32 bg-emerald-950 p-4 flex items-end justify-between relative overflow-hidden">
                      <div className="absolute inset-0 opacity-40 soccer-grid"></div>
                      <span className="absolute top-3 right-3 bg-emerald-500/20 backdrop-blur-md text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider">
                        Խաղ 1 (11-մետրանոց)
                      </span>
                      <div className="z-10 text-emerald-400 font-serif text-3xl font-extrabold uppercase select-none opacity-20">GOAL!</div>
                      <span className="p-3 bg-slate-950/80 text-emerald-400 border border-emerald-500/25 rounded-full shadow-lg z-14 font-bold">⚽</span>
                    </div>
                    <div className="p-5 flex-grow flex flex-col justify-between">
                      <div>
                        <h4 className="text-lg font-bold font-display text-white">Խոնարհումների 11-մետրանոց</h4>
                        <p className="text-xs text-slate-400 font-mono mt-1">Կանոնավոր բայերի վերջավորություններ (-AR, -ER, -IR)</p>
                        <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                          Խփի՛ր հզոր գլաններ դարպասապահ Պեդրոյի դարպասին: Քեզ անհրաժեշտ է ճիշտ խոնարհել կանոնավոր բայերը Imperfecto-ում:
                        </p>
                      </div>
                      <button 
                        onClick={() => { setActiveGame(1); generateFootballQuestion(); }}
                        className="mt-5 w-full cursor-pointer py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 border-b-2 border-emerald-800 active:translate-y-0.5"
                      >
                        Խաղալ <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Game 2: Basketball Exception Hoop */}
                  <div className="glass-panel rounded-3xl overflow-hidden flex flex-col relative group transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl border border-white/5">
                    <div className="h-32 bg-amber-950 p-4 flex items-end justify-between relative overflow-hidden">
                      <div className="absolute inset-0 opacity-30 stadium-bg" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #ffedd5 1px, transparent 0)' }}></div>
                      <span className="absolute top-3 right-3 bg-amber-500/20 backdrop-blur-md text-amber-300 border border-amber-500/30 px-2 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider">
                        Խաղ 2 (Բասկետբոլ)
                      </span>
                      <div className="z-10 text-amber-400 font-serif text-3xl font-extrabold uppercase select-none opacity-20">SLAM!</div>
                      <span className="p-3 bg-slate-950/80 text-amber-400 border border-amber-500/25 rounded-full shadow-lg z-14 font-bold">🏀</span>
                    </div>
                    <div className="p-5 flex-grow flex flex-col justify-between">
                      <div>
                        <h4 className="text-lg font-bold font-display text-white">Բացառությունների Եռամիավոր</h4>
                        <p className="text-xs text-slate-400 font-mono mt-1">Երեք բացառություն՝ SER, IR, VER</p>
                        <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                          Արագ բասկետբոլային ստուգարք: Նետի՛ր գնդակները բացառությունների ճիշտ ձևերով օղակների մեջ, մինչև ժամանակի սպառվելը:
                        </p>
                      </div>
                      <button 
                        onClick={() => { setActiveGame(2); startBasketball(); }}
                        className="mt-5 w-full cursor-pointer py-3 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 border-b-2 border-amber-800 active:translate-y-0.5"
                      >
                        Խաղալ <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Game 3: Tennis Rally */}
                  <div className="glass-panel rounded-3xl overflow-hidden flex flex-col relative group transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl border border-white/5">
                    <div className="h-32 bg-lime-950 p-4 flex items-end justify-between relative overflow-hidden">
                      <span className="absolute top-3 right-3 bg-lime-500/20 backdrop-blur-md text-lime-300 border border-lime-500/30 px-2 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider">
                        Խաղ 3 (Թենիս)
                      </span>
                      <div className="z-10 text-lime-400 font-serif text-3xl font-extrabold uppercase select-none opacity-20">RALLY!</div>
                      <span className="p-3 bg-slate-950/80 text-lime-400 border border-lime-500/25 rounded-full shadow-lg z-14 font-bold">🎾</span>
                    </div>
                    <div className="p-5 flex-grow flex flex-col justify-between">
                      <div>
                        <h4 className="text-lg font-bold font-display text-white">Ցուցիչ Բառերի Թենիսի Մրցախաղ</h4>
                        <p className="text-xs text-slate-400 font-mono mt-1">Ցուցիչ բառեր՝ Siempre ընդդեմ Ayer</p>
                        <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                          Հետ մղի՛ր Imperfecto-ի ցուցիչ բառերի թենիսի հարվածները և բաց թող Pretérito Indefinido-ի կողմնակի բառերը:
                        </p>
                      </div>
                      <button 
                        onClick={() => { setActiveGame(3); startTennisGame(); }}
                        className="mt-5 w-full cursor-pointer py-3 bg-gradient-to-r from-lime-600 to-green-600 hover:from-lime-500 hover:to-green-500 text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 border-b-2 border-lime-800 active:translate-y-0.5"
                      >
                        Խաղալ <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Game 4: F1 Translation Racer */}
                  <div className="glass-panel rounded-3xl overflow-hidden flex flex-col relative group transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl border border-white/5">
                    <div className="h-32 bg-red-950 p-4 flex items-end justify-between relative overflow-hidden">
                      <span className="absolute top-3 right-3 bg-red-500/20 backdrop-blur-md text-red-300 border border-red-500/30 px-2 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider">
                        Խաղ 4 (Ֆորմուլա-1)
                      </span>
                      <div className="z-10 text-red-400 font-serif text-3xl font-extrabold uppercase select-none opacity-20">RACE!</div>
                      <span className="p-3 bg-slate-950/80 text-red-400 border border-red-500/25 rounded-full shadow-lg z-14 font-bold">🏎️</span>
                    </div>
                    <div className="p-5 flex-grow flex flex-col justify-between">
                      <div>
                        <h4 className="text-lg font-bold font-display text-white">Կատեգորիաների Առաջանցում (F1)</h4>
                        <p className="text-xs text-slate-400 font-mono mt-1">Թարգմանություն արագության և ճշգրտության համար</p>
                        <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                          Արագ բոլիդների մրցարշավ: Քո ճիշտ թարգմանությունը արագացնում է մրցարշավային բոլիդը: Անցի՛ր Պեդրոյից շրջադարձերում:
                        </p>
                      </div>
                      <button 
                        onClick={() => { setActiveGame(4); startF1Game(); }}
                        className="mt-5 w-full cursor-pointer py-3 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 border-b-2 border-red-800 active:translate-y-0.5"
                      >
                        Խաղալ <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Game 5: Archery Context */}
                  <div className="glass-panel rounded-3xl overflow-hidden flex flex-col relative group transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl border border-white/5">
                    <div className="h-32 bg-sky-950 p-4 flex items-end justify-between relative overflow-hidden">
                      <span className="absolute top-3 right-3 bg-sky-500/20 backdrop-blur-md text-sky-300 border border-sky-500/30 px-2 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider">
                        Խաղ 5 (Նետաձգություն)
                      </span>
                      <div className="z-10 text-sky-400 font-serif text-3xl font-extrabold uppercase select-none opacity-20">TARGET!</div>
                      <span className="p-3 bg-slate-950/80 text-sky-400 border border-sky-500/25 rounded-full shadow-lg z-14 font-bold">🎯</span>
                    </div>
                    <div className="p-5 flex-grow flex flex-col justify-between">
                      <div>
                        <h4 className="text-lg font-bold font-display text-white">Նետաձգություն</h4>
                        <p className="text-xs text-slate-400 font-mono mt-1">Ժամանակի 5 հիմնական համատեքստերը</p>
                        <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                          Որոշի՛ր կիրառման համատեքստերը` նկարագրություն, եղանակ, սովորություն, ֆոնային գործողություն կամ տարիք:
                        </p>
                      </div>
                      <button 
                        onClick={() => { setActiveGame(5); startArcheryGame(); }}
                        className="mt-5 w-full cursor-pointer py-3 bg-gradient-to-r from-sky-600 to-cyan-600 hover:from-sky-500 hover:to-cyan-500 text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 border-b-2 border-sky-800 active:translate-y-0.5"
                      >
                        Խաղալ <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Game 6: Gymnastics Word Vault */}
                  <div className="glass-panel rounded-3xl overflow-hidden flex flex-col relative group transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl border border-white/5">
                    <div className="h-32 bg-indigo-950 p-4 flex items-end justify-between relative overflow-hidden">
                      <span className="absolute top-3 right-3 bg-indigo-500/20 backdrop-blur-md text-indigo-300 border border-indigo-500/30 px-2 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider">
                        Խաղ 6 (Մարմնամարզություն)
                      </span>
                      <div className="z-10 text-indigo-400 font-serif text-3xl font-extrabold uppercase select-none opacity-20">FLIP!</div>
                      <span className="p-3 bg-slate-950/80 text-indigo-400 border border-indigo-500/25 rounded-full shadow-lg z-14 font-bold">🤸</span>
                    </div>
                    <div className="p-5 flex-grow flex flex-col justify-between">
                      <div>
                        <h4 className="text-lg font-bold font-display text-white">Բառերի Սալտո</h4>
                        <p className="text-xs text-slate-400 font-mono mt-1">Նախադասությունների կառուցվածքը Imperfecto-ում</p>
                        <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                          Կատարյալ սալտո արա՝ միացնելով իսպաներեն բառերի խառնաշփոթ հավաքածուն գեղեցիկ և ճիշտ նախադասության մեջ:
                        </p>
                      </div>
                      <button 
                        onClick={() => { setActiveGame(6); startGymnastics(); }}
                        className="mt-5 w-full cursor-pointer py-3 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 border-b-2 border-indigo-800 active:translate-y-0.5"
                      >
                        Խաղալ <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            </motion.div>
          )}

          {/* --- ACTIVE GAME PLAY INTERFACES --- */}
          {activeTab === 'main' && activeGame !== null && (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="glass-panel p-6 rounded-3xl border border-white/5 shadow-[0_4px_30px_rgba(0,0,0,0.4)] relative bg-slate-900/45 backdrop-blur-xl"
              id="active_game_arena_screen"
            >
              <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
                <button
                  onClick={() => { setActiveGame(null); speakPedro("Մարզաձևի փոփոխություն: Մարզումների գերազանց տեմպ:", "coaching"); }}
                  className="px-4 py-2 cursor-pointer bg-slate-900 hover:bg-slate-850 text-slate-300 rounded-xl font-medium text-xs flex items-center gap-1.5 border border-white/5 transition-all active:scale-95"
                  id="back_to_stadium_lobby_btn"
                >
                  <Undo className="w-3.5 h-3.5" /> Հետ գնալ Մարզադաշտ
                </button>
                <span className="text-sm font-bold font-mono tracking-wider text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full">
                  GAME {activeGame} / 6
                </span>
              </div>

              {/* ------ GAME 1 CONTENT: soccer penalty ----- */}
              {activeGame === 1 && (
                <div className="space-y-6" id="soccer_penalty_game_box">
                  <div className="text-center">
                    <span className="text-xs bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 font-bold px-3 py-1 rounded-full">
                      Ֆուտբոլային Խոնարհում ⚽
                    </span>
                    <h3 className="text-2xl font-bold font-display mt-3 text-white">Խփի՛ր խորամանկ 11-մետրանոցը!</h3>
                    <p className="text-sm text-slate-300 mt-1 max-w-lg mx-auto">
                      Ընտրի՛ր <strong className="text-emerald-400 font-mono text-base uppercase">{footballQuestion.verb}</strong> ({footballQuestion.translation}) բայի ճիշտ վերջավորությունը համապատասխան ձևով:
                    </p>
                  </div>

                  {/* Soccer Stadium Canvas Box */}
                  <div className="relative h-64 bg-slate-950 border border-white/5 rounded-3xl overflow-hidden shadow-2xl flex flex-col items-center justify-end font-mono" id="soccer_stadium_canvas">
                    {/* Visual grass field */}
                    <div className="absolute inset-0 soccer-grid opacity-80"></div>
                    
                    {/* Visual soccer goalpost */}
                    <div className="absolute top-4 w-5/6 h-28 border-4 border-b-0 border-white rounded-t-lg bg-emerald-950/40 flex items-center justify-around">
                      {/* Grid lines inside goal */}
                      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-[size:10px_10px]"></div>

                      {/* Goalkeeper Pedro avatar reacting */}
                      <div className={`transform transition-all duration-300 flex flex-col items-center relative z-20 ${
                        footballAnim === 'goal' ? 'translate-x-32 translate-y-4 rotate-12 opacity-80' :
                        footballAnim === 'saved' ? 'scale-110 translate-y-2 text-yellow-300' : 'animate-pulse'
                      }`}>
                        <div className="w-12 h-12 bg-amber-100 border-2 border-red-500 rounded-full flex flex-col items-center justify-center text-[8px] font-bold">
                          <span className="bg-red-500 text-white w-full text-center text-[7px] py-[1px]">GK</span>
                          <span>👨🏻‍💼</span>
                        </div>
                        <span className="bg-red-500 text-white py-0.5 px-1.5 rounded text-[8px] font-extrabold uppercase whitespace-nowrap">
                          {footballAnim === 'saved' ? 'ՍԵՅՎ!' : footballAnim === 'goal' ? 'ԲԱՑ ԹՈՂԵՑ...' : 'Պեդրո'}
                        </span>
                      </div>
                    </div>

                    {/* Soccer Ball animation relative */}
                    <div className="relative w-full h-full pointer-events-none z-30">
                      {footballAnim === 'idle' && (
                        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1">
                          <span className="text-xs bg-slate-950/80 text-white px-2 py-0.5 rounded-full font-bold">11-ՄԵՏՐԱՆՈՑԻ ԿԵՏ</span>
                          <span className="text-3xl animate-bounce">⚽</span>
                        </div>
                      )}
                      
                      {footballAnim === 'running' && (
                        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-2xl animate-spin transition-all duration-700" style={{ transform: 'translateY(-60px) rotate(360deg)' }}>
                          ⚽
                        </div>
                      )}

                      {footballAnim === 'kick' && (
                        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-3xl animate-ping text-white">
                          ⚡
                        </div>
                      )}

                      {footballAnim === 'goal' && (
                        <div className="absolute top-12 left-2/3 text-4xl animate-bounce flex flex-col items-center gap-1">
                          <span>⚽🥅</span>
                          <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full font-bold uppercase tracking-widest leading-none">
                            ¡ԳՈԼԼԼԼԼ! (+15 PTS)
                          </span>
                        </div>
                      )}

                      {footballAnim === 'saved' && (
                        <div className="absolute top-12 left-1/2 -translate-x-1/2 text-3xl flex flex-col items-center gap-1">
                          <span>🧤⚽</span>
                          <span className="bg-red-600 text-white text-xs px-2 py-1 rounded-full font-bold uppercase tracking-wider leading-none">
                            ՊԵԴՐՈՆ ՓՐԿԵՑ ԴԱՐՊԱՍԸ
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Current Active Sentence Prompt */}
                  <div className="p-4 bg-emerald-50 rounded-2xl border-2 border-emerald-100/80 text-center">
                    <p className="text-xs text-emerald-800 uppercase font-bold tracking-widest">Լրացրո՛ւ բացթողումը՝</p>
                    <p className="text-lg font-bold text-slate-800 font-display mt-1">
                      {footballQuestion.sentenceTemplate.replace('______', footballSelectedEnding ? `[ ${footballSelectedEnding.toUpperCase()} ]` : '__________________')}
                    </p>
                    <p className="text-xs text-slate-500 italic mt-1 font-mono">
                      ({footballQuestion.verb} բայը Imperfecto անցյալ ձևում՝ համապատասխան դեմքով)
                    </p>
                  </div>

                  {/* 4 Multi-choices represented as kicks */}
                  <div className="grid grid-cols-2 gap-4">
                    {footballQuestion.options.map((ending, idx) => (
                      <button
                        key={idx}
                        disabled={footballAnim !== 'idle'}
                        onClick={() => handleShootFootball(ending)}
                        className={`p-4 rounded-xl cursor-pointer font-bold font-mono transition-all duration-200 border text-center relative overflow-hidden flex flex-col items-center justify-center gap-1 ${
                          footballSelectedEnding === ending
                            ? ending === footballQuestion.correctEnding
                              ? 'bg-green-100 border-green-500 text-green-700 font-black'
                              : 'bg-red-100 border-red-500 text-red-700 font-black'
                            : 'bg-white hover:bg-slate-50 text-slate-800 border-slate-200 active:scale-95'
                        }`}
                        id={`soccer_option_btn_${idx}`}
                      >
                        <span className="text-lg md:text-xl font-black text-emerald-700">{ending}</span>
                        <span className="text-[10px] text-slate-400 font-sans font-normal uppercase">Հարվածել այս անկյունը</span>
                      </button>
                    ))}
                  </div>

                  {/* Next Question Control */}
                  {footballAnim !== 'idle' && (
                    <div className="flex justify-center pt-2">
                      <button
                        onClick={generateFootballQuestion}
                        className="px-6 py-3 cursor-pointer bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-sm flex items-center gap-2 shadow-md transition-all animate-bounce"
                        id="soccer_next_question_btn"
                      >
                        Հաջորդ 11-մետրանոցը <ArrowRight className="w-5 h-5" />
                      </button>
                    </div>
                  )}

                  {/* Live Coach Advice */}
                  <div className="bg-slate-100 p-3.5 rounded-xl border flex gap-3 text-xs text-slate-600">
                    <AlertCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                    <div>
                      <strong className="text-slate-900 block font-bold mb-0.5">⚽ Սեկրետ Պեդրոյից՝</strong>
                      Կանոնավոր <strong>-AR</strong> բայերի համար վերջավորությունը միշտ ավարտվում է <strong>-aba</strong>-ով (օրինակ՝ <em>yo jugaba, nosotros jugábamos</em>): Ուշադրությո՛ւն դարձրեք \"nosotros\" ձևի վրա պարտադիր շեշտին:
                    </div>
                  </div>
                </div>
              )}

              {/* ------ GAME 2 CONTENT: basketball shootout ----- */}
              {activeGame === 2 && (
                <div className="space-y-6" id="basketball_shootout_game_box">
                  <div className="flex flex-col sm:flex-row justify-between items-center bg-amber-50 p-4 rounded-2xl border border-amber-100 gap-4">
                    <div>
                      <span className="text-[10px] uppercase tracking-widest bg-amber-200 text-amber-900 px-2 py-0.5 rounded font-black font-mono">
                        Բասկետբոլային Տիր 🏀
                      </span>
                      <h4 className="text-lg font-bold font-display mt-1 text-slate-800">Նետումներ անկանոն բայերի վրա (Բացառություններ)</h4>
                      <p className="text-xs text-slate-500">
                        Իսպաներենում միայն երեք բայն ունեն անկանոն ձևեր Imperfecto-ում՝ <strong className="font-bold underline text-slate-700">SER</strong>, <strong className="font-bold underline text-slate-700">IR</strong> և <strong className="font-bold underline text-slate-700">VER</strong>:
                      </p>
                    </div>

                    <div className="flex gap-4">
                      <div className="bg-white px-3 py-1.5 rounded-xl text-center shadow-sm border border-amber-200 min-w-[70px]">
                        <p className="text-[9px] text-slate-400 font-mono uppercase">Ժամանակ</p>
                        <p className={`text-xl font-bold font-mono ${basketTimeLeft < 6 ? 'text-red-500 animate-pulse' : 'text-slate-800'}`}>
                          {basketTimeLeft}վ
                        </p>
                      </div>
                      <div className="bg-white px-3 py-1.5 rounded-xl text-center shadow-sm border border-amber-200 min-w-[70px]">
                        <p className="text-[9px] text-slate-400 font-mono uppercase">Զամբյուղներ</p>
                        <p className="text-xl font-bold font-mono text-emerald-600">
                          {basketScore}
                        </p>
                      </div>
                    </div>
                  </div>

                  {!basketActive ? (
                    <div className="text-center py-8 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 space-y-4">
                      <div className="text-5xl">🏀⚡</div>
                      <h3 className="text-xl font-bold font-display text-slate-900">Պատրա՞ստ ես Եռամիավորներին:</h3>
                      <p className="text-sm text-slate-600 max-w-sm mx-auto leading-relaxed">
                        Դու ունես <strong className="text-amber-600">20 վայրկյան</strong>: Յուրաքանչյուր ճիշտ նետում տալիս է +10 PTS: Սխալվելու դեպքում կորցնում ես 3 PTS և վայրկյաններ՝ ուղղելու համար:
                      </p>
                      <button
                        onClick={startBasketball}
                        className="px-6 py-3 cursor-pointer bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl shadow-lg transition-all"
                        id="start_basketball_game_btn"
                      >
                        ՍԿՍԵ՛Լ ՄԱՐՑՈՒՄԸ!
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      
                      {/* Interactive Hoops Court */}
                      <div className="p-4 bg-slate-950 rounded-2xl text-center relative overflow-hidden shadow-inner flex flex-col justify-between" id="basketball_hoop_court">
                        {/* Court background lines */}
                        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-500 via-transparent to-slate-950"></div>
                        
                        <p className="text-xs font-mono uppercase text-amber-400 relative z-10 tracking-widest font-black">
                          Ո՞ր օղակն է ճիշտ հետևյալի համար՝
                        </p>
                        
                        {/* Prompt Pronoun + Target Verb */}
                        <div className="my-3 relative z-10 flex flex-col items-center">
                          <span className="text-2xl font-mono text-white tracking-wide uppercase font-black bg-slate-800 px-5 py-2 rounded-2xl border border-slate-700 shadow-md">
                            {basketVerb.pronoun} <span className="text-amber-400">({basketVerb.verb.toUpperCase()})</span>
                          </span>
                        </div>

                        {/* Basketball goal illustration reaction */}
                        <div className="h-20 flex items-center justify-center relative z-20">
                          {basketResult === 'swish' && (
                            <motion.div initial={{ scale: 0.5 }} animate={{ scale: 1.2 }} className="text-emerald-400 text-lg font-bold font-mono">
                              ¡SWISH! Գերազանց նետում! +10
                            </motion.div>
                          )}
                          {basketResult === 'miss' && (
                            <motion.div initial={{ x: -25 }} animate={{ x: 0 }} className="text-red-400 text-lg font-bold font-mono">
                              ՑԱՎՈՏ ՎՐԻՊՈՒՄ (-3)
                            </motion.div>
                          )}
                          {basketResult === 'idle' && (
                            <span className="text-slate-500 text-xs font-mono">Ուշադիր նշան բռնի՛ր ճիշտ օղակին!</span>
                          )}
                        </div>

                        {/* Hoops Selection Grid */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 relative z-10">
                          {basketVerb.options.map((opt, idx) => (
                            <button
                              key={idx}
                              onClick={() => handleShootBasket(opt)}
                              className="p-3 bg-slate-900 border border-slate-700 rounded-xl hover:border-amber-500 cursor-pointer active:scale-95 text-white transition-all flex flex-col items-center justify-between min-h-[90px] hover:bg-slate-800"
                              id={`basket_option_btn_${idx}`}
                            >
                              <div className="w-10 h-1 bg-amber-500 rounded-full mx-auto mb-2"></div>
                              <span className="text-base font-bold font-mono tracking-tight text-amber-300">
                                {opt.form}
                              </span>
                              <div className="text-[8px] text-slate-400 font-sans uppercase mt-1">Նետել գնդակը</div>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Coach Rule Box */}
                      <div className="bg-slate-100 p-3 rounded-lg border flex gap-3 text-xs text-slate-600">
                        <AlertCircle className="w-5 h-5 text-amber-500 flex-shrink-0" />
                        <div>
                          <strong className="text-slate-900 block font-bold mb-0.5">🏀 Մարզիչ Պեդրոյի ցուցանակը՝</strong>
                          Անկանոն <strong>IR</strong> բայի ձևերն ունեն <em className="not-italic text-amber-700 font-bold font-mono">iba (iba, ibas, iba...)</em> սուֆիքսը: <strong>SER</strong>-ի համար դա <em className="not-italic text-amber-700 font-bold font-mono">era</em>-ն է: <strong>VER</strong>-ի համար դա <em className="not-italic text-amber-700 font-bold font-mono">veía</em>-ն է, մի՛ կորցրու \"e\" տառը:
                        </div>
                      </div>

                    </div>
                  )}
                </div>
              )}

              {/* ------ GAME 3 CONTENT: tennis marker word rally ----- */}
              {activeGame === 3 && (
                <div className="space-y-6" id="tennis_rally_game_box">
                  <div className="text-center">
                    <span className="text-xs bg-lime-100 text-lime-900 font-bold px-3 py-1 rounded-full">
                      Ցուցիչների Թենիսի Կորտ 🎾
                    </span>
                    <h3 className="text-2xl font-bold font-display mt-2 text-slate-900">Ընդունի՛ր Պեդրոյի մատուցումը!</h3>
                    <p className="text-sm text-slate-600 mt-1 max-w-lg mx-auto">
                      Պեդրոն հարվածում է գնդակին ժամանակային ցուցիչ բառերով: Ռակետով հետ մղի՛ր միայն այն գնդակները, որոնց բառերը պահանջում են <span className="font-bold text-lime-700 underline">Imperfecto</span>: Եթե տեսնում ես <span className="font-bold text-slate-500">Pretérito Indefinido</span> ցուցիչներ՝ բա՛ց թող:
                    </p>
                  </div>

                  {/* Tennis scoreboard */}
                  <div className="bg-slate-900 text-white rounded-xl p-3 flex justify-around items-center font-mono text-sm shadow-md">
                    <div className="text-center">
                      <span className="text-slate-400 text-xs block">ԽԱՂԱՑՈՂ</span>
                      <strong className="text-emerald-400 text-xl">{tennisScores.player}</strong>
                    </div>
                    <div className="text-xs text-slate-500">ՄԵԾ ՍԼԵՄԻ ԿՈՐՏ</div>
                    <div className="text-center">
                      <span className="text-slate-400 text-xs block">PEDRO</span>
                      <strong className="text-red-400 text-xl">{tennisScores.pedro}</strong>
                    </div>
                  </div>

                  {/* Tennis interactive court simulation */}
                  {tennisBall === null ? (
                    <div className="text-center py-6 bg-slate-50 rounded-2xl border-2 border-dashed">
                      <button
                        onClick={startTennisGame}
                        className="px-6 py-3 cursor-pointer bg-lime-700 hover:bg-lime-800 text-white font-bold rounded-xl shadow-lg"
                        id="start_tennis_rally_btn"
                      >
                        ՍԿՍԵ՛Լ ՄԱՐՑԱԽԱՂԸ
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      <div className="h-44 bg-lime-800 text-white rounded-2xl relative overflow-hidden border-2 border-slate-200/25 flex flex-col justify-between p-4" id="tennis_court_canvas">
                        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-white opacity-40"></div> {/* Tennis net line representation */}
                        
                        {/* Coach serving from top of screen */}
                        <div className="flex justify-center flex-col items-center">
                          <span className="text-xs text-lime-200 font-mono">ՍԵՆՅՈՐ ՊԵԴՐՈՅԻ ՄԱՏՈՒՑՈՒՄԸ</span>
                          <span className="text-xl animate-bounce">🧔🏻‍♂️🎾</span>
                        </div>

                        {/* Interactive Flying Ball state */}
                        <div className="h-16 flex items-center justify-center relative">
                          {tennisStatus === 'flying' && (
                            <motion.div 
                              initial={{ scale: 0.1, y: -40 }} 
                              animate={{ scale: 1.5, y: 0 }} 
                              className="bg-lime-400 text-slate-950 px-4 py-2 rounded-full font-mono font-bold shadow-lg flex flex-col items-center justify-center relative border-2 border-white"
                            >
                              <span className="text-sm md:text-base font-black tracking-wide">{tennisBall.word}</span>
                              <span className="text-[9px] text-slate-800 font-normal">({tennisBall.translation})</span>
                              <div className="absolute -bottom-2 w-3 h-3 bg-lime-400 rotate-45 transform"></div>
                            </motion.div>
                          )}

                          {tennisStatus === 'hit' && (
                            <span className="text-emerald-400 font-bold text-center text-sm md:text-base tracking-wider block bg-slate-900/80 px-4 py-2 rounded-xl border border-emerald-400">
                              🏆 ՀԶՈՐ ՀԱՐՎԱԾ! Ճիշտ է:
                            </span>
                          )}

                          {tennisStatus === 'out' && (
                            <span className="text-red-400 font-bold text-center text-sm md:text-base tracking-wide block bg-slate-900/80 px-4 py-2 rounded-xl border border-red-400">
                              ❌ ԽՈՇՈՐ ԱՈՒՏ! Սխա՛լ է:
                            </span>
                          )}

                          {tennisStatus === 'miss' && (
                            <span className="text-yellow-400 font-bold text-center text-sm md:text-base tracking-wide block bg-slate-900/80 px-4 py-2 rounded-xl border border-yellow-400">
                              🎾 ԲԱՑ ԹՈՂՆՎԱԾ! Պեդրոյի միավորը:
                            </span>
                          )}

                          {tennisStatus === 'serve' && (
                            <div className="text-center">
                              <button
                                onClick={getNewTennisBall}
                                className="px-5 py-1.5 cursor-pointer bg-slate-900 hover:bg-slate-850 text-lime-400 rounded-lg text-xs font-bold font-mono border border-lime-500/30 active:scale-95"
                                id="tennis_next_ball_btn"
                              >
                                Խաղարկել հաջորդ գնդակը ▶
                              </button>
                            </div>
                          )}
                        </div>

                        {/* Bottom net view */}
                        <div className="flex justify-center font-mono text-[10px] text-lime-200 uppercase">
                          Քո ռակետի գիծը
                        </div>
                      </div>

                      {/* Interactive Buttons: Return Hit or Let It Pass */}
                      {tennisStatus === 'flying' && (
                        <div className="flex gap-4">
                          <button
                            onClick={() => handleTennisPlay('HIT')}
                            className="flex-1 p-4 bg-emerald-600 hover:bg-emerald-700 cursor-pointer text-white font-bold rounded-2xl flex flex-col items-center justify-center gap-1 shadow-md border-b-4 border-emerald-800 active:translate-y-1 transition-all"
                            id="tennis_action_hit_btn"
                          >
                            <span className="text-lg">🎾 ՀԵՏ ՄՂԵԼ ՌԱԿԵՏՈՎ</span>
                            <span className="text-[10px] text-emerald-100 font-normal">Imperfecto-ի ցուցիչ</span>
                          </button>

                          <button
                            onClick={() => handleTennisPlay('PASS')}
                            className="flex-1 p-4 bg-slate-700 hover:bg-slate-800 cursor-pointer text-white font-bold rounded-2xl flex flex-col items-center justify-center gap-1 shadow-md border-b-4 border-slate-900 active:translate-y-1 transition-all"
                            id="tennis_action_pass_btn"
                          >
                            <span className="text-lg">💨 ԲԱՑ ԹՈՂՆԵԼ ԳՆԴԱԿԸ</span>
                            <span className="text-[10px] text-slate-300 font-normal">Indefinido-ի ցուցիչ</span>
                          </button>
                        </div>
                      )}

                      <div className="p-3 bg-emerald-50 rounded-xl border text-xs text-slate-600">
                        <strong className="text-slate-900 block font-bold mb-0.5">💡 Ցուցիչների հուշում՝</strong>
                        Մեկանգամյա ժամանակային ցուցիչները, ինչպիսիք են <em>ayer</em> (երեկ), <em>anoche</em> (երեկ երեկոյան), <em>una vez</em> (մեկ անգամ), միշտ պահանջում են Pretérito Indefinido: Կրկնվող ցուցիչները, ինչպիսիք են <em>todos los días</em>-ը, պահանջում են <strong>Imperfecto</strong>:
                      </div>
                    </div>
                  )}
                </div>
              )}


              {/* ------ GAME 4 CONTENT: F1 translation racing ----- */}
              {activeGame === 4 && (
                <div className="space-y-6" id="f1_racing_game_box">
                  <div className="text-center">
                    <span className="text-xs bg-red-100 text-red-900 font-bold px-3 py-1 rounded-full">
                      Թարգմանությունների Արագընթաց Մայրուղի 🏎️
                    </span>
                    <h3 className="text-2xl font-bold font-display mt-2 text-slate-900">Ֆորմուլա 1-ի Գրան պրի</h3>
                    <p className="text-sm text-slate-600 mt-1">
                      Թարգմանի՛ր նախադասությունը իսպաներեն: Քո ճշգրտությունը շրջադարձերում տալիս է նիտրո-արագացում: Օպերացրո՛ւ Պեդրոյին ուղիղ հատվածներում:
                    </p>
                  </div>

                  {/* F1 visual track layout */}
                  <div className="bg-slate-900 rounded-2xl p-4 h-32 relative overflow-hidden flex flex-col justify-between border-4 border-slate-700" id="f1_racetrack_simulation">
                    {/* Visual finish track marks */}
                    <div className="absolute right-6 top-0 bottom-0 w-2.5 bg-[repeating-linear-gradient(to_bottom,black,black_10px,white_10px,white_20px)] opacity-50"></div>
                     
                    {/* Road lanes */}
                    <div className="absolute top-1/2 left-0 w-full h-0.5 border-t border-dashed border-slate-500"></div>

                    {/* RED CAR PLAYER */}
                    <motion.div 
                      style={{ left: `${playerCarPos}%` }} 
                      className="absolute top-4 bg-red-600 text-white rounded p-1.5 flex items-center gap-1 text-[10px] font-bold shadow-md select-none transition-all duration-500"
                    >
                      🏎️ <span className="bg-slate-950 px-1 py-[1px] text-[8px] rounded uppercase">ԴՈՒՔ</span>
                    </motion.div>

                    {/* PEDRO'S TEAL SPORT CAR */}
                    <motion.div 
                      style={{ left: `${pedroCarPos}%` }} 
                      className="absolute bottom-4 bg-teal-600 text-white rounded p-1.5 flex items-center gap-1 text-[10px] font-bold shadow-md select-none transition-all duration-500"
                    >
                      🏎️ <span className="bg-slate-950 px-1 py-[1px] text-[8px] rounded uppercase">PEDRO</span>
                    </motion.div>
                  </div>

                  {!f1Completed ? (
                    <div className="space-y-4">
                      {/* Prompts info */}
                      <div className="bg-slate-100 p-4 rounded-xl border text-center">
                        <span className="text-[10px] uppercase font-mono bg-slate-700 text-white px-2 py-0.5 rounded">
                          Շրջան {f1Step + 1} / {RACER_QUESTIONS.length}
                        </span>
                        <h4 className="text-xl font-bold font-display mt-2 text-slate-900">
                          «{RACER_QUESTIONS[f1Step].russian}»
                        </h4>
                        <p className="text-slate-500 text-xs mt-1 font-mono">
                          (Անգլերեն համարժեքը՝ "{RACER_QUESTIONS[f1Step].english}")
                        </p>
                      </div>

                      {/* Multichoice options */}
                      <div className="grid grid-cols-2 gap-3">
                        {RACER_QUESTIONS[f1Step].options.map((option, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleF1Answer(option)}
                            className="p-3 bg-white hover:bg-red-50 text-slate-900 font-mono font-bold text-sm border-2 rounded-xl transition-all hover:scale-[1.01] active:scale-95 cursor-pointer text-center"
                            id={`f1_option_btn_${idx}`}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-6 bg-slate-50 rounded-2xl border space-y-4">
                      <h4 className="text-xl font-bold font-display text-slate-800">
                        Մրցարշավն ավարտվեց {f1Corrects}/{RACER_QUESTIONS.length} ճիշտ պատասխանով:
                      </h4>
                      <p className="text-sm text-slate-600">
                        Դու հիանալիորեն արագացրեցիր քո լեզվաբանական բոլիդը: Գրան պրիի յուրաքանչյուր անցում զարգացնում է խոսքի արագ կողմնորոշումը:
                      </p>
                      <button
                        onClick={startF1Game}
                        className="px-6 py-2.5 bg-red-600 text-white font-bold rounded-xl text-sm hover:bg-red-700 shadow transition-all cursor-pointer"
                        id="reset_f1_btn"
                      >
                        Մրցել ևս մեկ անգամ 🏎️
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* ------ GAME 5 CONTENT: archery target ----- */}
              {activeGame === 5 && (
                <div className="space-y-6" id="archery_target_game_box">
                  <div className="text-center">
                    <span className="text-xs bg-sky-100 text-sky-900 font-bold px-3 py-1 rounded-full">
                      Համատեքստային Նետաձգություն 🎯
                    </span>
                    <h3 className="text-2xl font-bold font-display mt-2 text-slate-900">Որտե՞ղ է կիրառվում Imperfecto-ն:</h3>
                    <p className="text-sm text-slate-600 mt-1 select-none">
                      Նշան բռնի՛ր և արձակի՛ր նետը համատեքստի ճիշտ սեկտորի վրա (թե ինչու է կիրառվում անցյալը):
                    </p>
                  </div>

                  <div className="bg-slate-900 text-white p-4 rounded-2xl text-center border-l-4 border-sky-400 relative overflow-hidden flex flex-col items-center">
                    <div className="text-[10px] text-sky-400 font-mono tracking-wider font-extrabold uppercase">
                      ՆԵՏՈՒՄ {archeryIdx + 1} / {ARCHERY_QUESTIONS.length}
                    </div>
                    <div className="text-lg md:text-xl font-bold text-white font-display mt-2 select-none">
                      « {ARCHERY_QUESTIONS[archeryIdx].sentence} »
                    </div>
                    <p className="text-slate-400 text-xs mt-1">
                      Թարգմանություն՝ {ARCHERY_QUESTIONS[archeryIdx].translation}
                    </p>
                  </div>

                  {/* Archery animation simulator state */}
                  <div className="p-3 bg-slate-100 rounded-xl relative flex items-center justify-around h-28 overflow-hidden" id="archery_animation_simulator">
                    <span className="text-2xl select-none relative z-10">🏹</span>
                    
                    {archeryArrowState === 'shooting' && (
                      <motion.div initial={{ x: -100 }} animate={{ x: 100 }} transition={{ duration: 0.8 }} className="text-slate-900 font-black text-xl z-20">
                        ➡───▶
                      </motion.div>
                    )}

                    {archeryArrowState === 'hit' && (
                      <span className="text-emerald-600 bg-emerald-50 text-xs px-3 py-1 border border-emerald-300 rounded-full font-bold animate-bounce z-10">
                        🎯 ՈՒՂԻՂ ԹԻՐԱԽԻՆ! ՀԱՄԱՏԵՔՍՏԸ ՃԻՇՏ Է: +15 PTS
                      </span>
                    )}

                    {archeryArrowState === 'miss' && (
                      <span className="text-red-600 bg-red-50 text-xs px-3 py-1 border border-red-300 rounded-full font-bold z-10">
                        ❌ ՆԵՏԸ ՇԵՂՎԵՑ ԹԻՐԱԽԻՑ (-5 PTS)
                      </span>
                    )}

                    {archeryArrowState === 'idle' && (
                      <span className="text-slate-500 text-xs italic font-mono font-medium">Ձգի՛ր աղեղի լարը՝ ընտրելով ճիշտ թիրախը ստորև:</span>
                    )}
                  </div>

                  {/* Shoot Category Targets */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3" id="archery_targets_selection">
                    {Object.entries(CONTEXT_LABELS).map(([key, item]) => (
                      <button
                        key={key}
                        disabled={archeryArrowState !== 'idle'}
                        onClick={() => handleShootArrow(key)}
                        className={`p-4 border-2 rounded-2xl text-left cursor-pointer transition-all hover:scale-[1.01] active:scale-95 ${
                          archerySelectedTarget === key 
                            ? key === ARCHERY_QUESTIONS[archeryIdx].correctContext
                              ? 'bg-green-100 border-green-500 text-green-700'
                              : 'bg-red-100 border-red-500 text-red-700'
                            : 'bg-white hover:bg-slate-50 border-slate-200'
                        }`}
                        id={`archery_target_btn_${key}`}
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-xl">🎯</span>
                          <div>
                            <strong className="text-sm font-semibold text-slate-900 block leading-tight">{item.label}</strong>
                            <span className="text-xs text-slate-500 leading-none">{item.desc}</span>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>

                  {archeryArrowState !== 'idle' && (
                    <div className="flex justify-center">
                      <button
                        onClick={nextArchery}
                        className="px-6 py-3 cursor-pointer bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-xl text-sm flex items-center gap-2 shadow"
                        id="archery_next_btn"
                      >
                        Հաջորդ թիրախը <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* ------ GAME 6 CONTENT: gymnastics sentences ----- */}
              {activeGame === 6 && (
                <div className="space-y-6" id="gymnastics_vault_game_box">
                  <div className="text-center">
                    <span className="text-xs bg-indigo-100 text-indigo-900 font-bold px-3 py-1 rounded-full">
                      Բառերի Մարմնամարզական Սալտո 🤸
                    </span>
                    <h3 className="text-2xl font-bold font-display mt-2 text-slate-900">Կառուցի՛ր Բառերի Կատարյալ Ժապավենը</h3>
                    <p className="text-sm text-slate-600 mt-1">
                      Հավաքի՛ր իսպաներեն նախասդասությունը ճիշտ հերթականությամբ: Պեդրոյի մրցավարական կազմը քեզ բարձր գնահատական կնշանակի:
                    </p>
                  </div>

                  {/* Prompt with English/Russian translation hints */}
                  <div className="bg-slate-100 p-4 rounded-2xl text-center border">
                    <span className="text-xs text-indigo-700 font-mono tracking-wider font-extrabold uppercase">Հավաքի՛ր նախադասությունը իսպաներեն՝</span>
                    <h4 className="text-lg md:text-xl font-bold font-display mt-1 text-slate-800">
                      « {GYMNASTICS_JUMBLES[gIdx].russianTranslation} »
                    </h4>
                    <span className="text-[11px] text-slate-400 font-mono block">English hint: "{GYMNASTICS_JUMBLES[gIdx].translation}"</span>
                  </div>

                  {/* Displaying Current Construction Line */}
                  <div className="p-4 bg-indigo-950/90 text-white rounded-2xl min-h-[70px] flex flex-wrap gap-2 items-center justify-center border-2 border-indigo-400 shadow-inner">
                    {gSelectedWords.length === 0 ? (
                      <span className="text-indigo-300 font-mono text-xs italic">Մարմնամարզական շղթայի բառերը կհայտնվեն այստեղ...</span>
                    ) : (
                      gSelectedWords.map((word, idx) => (
                        <span 
                          key={idx} 
                          onClick={() => clickGymWord(word)} 
                          className="px-3 py-1 bg-indigo-600 cursor-pointer text-white font-mono rounded-lg hover:bg-red-500 font-semibold border border-indigo-300 text-sm flex items-center gap-1 select-none"
                        >
                          {word}
                        </span>
                      ))
                    )}
                  </div>

                  {/* Source word buttons pool */}
                  <div className="space-y-3">
                    <p className="text-xs text-slate-400 font-sans uppercase font-bold text-center">Բառերի պաշար (սեղմի՛ր ընտրելու / հեռացնելու համար)՝</p>
                    <div className="flex flex-wrap gap-2.5 justify-center">
                      {GYMNASTICS_JUMBLES[gIdx].jumbled.map((word, idx) => {
                        const isSelected = gSelectedWords.includes(word);
                        return (
                          <button
                            key={idx}
                            disabled={gResult !== 'typing'}
                            onClick={() => clickGymWord(word)}
                            className={`px-4 py-2 cursor-pointer font-bold font-mono text-sm border-2 rounded-xl transition-all ${
                              isSelected 
                                ? 'bg-slate-200 text-slate-400 border-slate-300 scale-95 opacity-50' 
                                : 'bg-white hover:bg-indigo-50 text-indigo-950 border-slate-200 active:scale-95 shadow-sm'
                            }`}
                            id={`gym_pool_word_btn_${idx}`}
                          >
                            {word}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Action buttons bar */}
                  {gResult === 'typing' && (
                    <div className="flex justify-between items-center gap-4">
                      <button 
                        onClick={clearGymRoutine}
                        className="px-4 py-3 cursor-pointer bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-semibold text-xs"
                        id="gym_clear_btn"
                      >
                        Մաքրել Ժապավենը
                      </button>
                      
                      <button
                        onClick={submitGymRoutine}
                        disabled={gSelectedWords.length === 0}
                        className={`px-6 py-3 cursor-pointer text-white font-bold rounded-xl text-sm shadow-md transition-all flex-grow text-center ${
                          gSelectedWords.length > 0 ? 'bg-indigo-600 hover:bg-indigo-700' : 'bg-slate-300 pointer-events-none'
                        }`}
                        id="gym_submit_btn"
                      >
                        Կատարել Սալտո՛: 🤸
                      </button>
                    </div>
                  )}

                  {/* Dynamic Judge score representation */}
                  {gResult === 'judging' && (
                    <div className="text-center py-4 text-indigo-700 font-mono font-bold text-sm animate-pulse">
                      ¡ՄՐՑԱՎԱՐՆԵՐԸ ԴԻՏՈՒՄ ԵՆ ԿՐԿՆԱՊԱՏԿԵՐԸ... ԳՆԱՀԱՏՈՒՄ ԵՆՔ ՏԵԽՆԻԿԱՆ! 🎖️
                    </div>
                  )}

                  {(gResult === 'perfect' || gResult === 'fall') && (
                    <div className="bg-slate-900 text-white rounded-2xl p-4 text-center space-y-3 shadow-lg">
                      <p className="text-xs uppercase tracking-wider font-mono text-indigo-400">ՄԱՐԶԱԿԱՆ ՄՐՑԱՎԱՐՆԵՐԻ ԳՆԱՀԱՏԱԿԱՆՆԵՐԸ՝</p>
                      
                      <div className="flex justify-center gap-6">
                        {judgeScores.map((score, idx) => (
                          <div key={idx} className="bg-slate-800 p-2.5 rounded-xl border border-slate-700 min-w-[70px]">
                            <span className="text-[10px] text-slate-400 block font-mono">Մրցավար {idx + 1}</span>
                            <strong className="text-xl text-yellow-400 font-bold">{score}</strong>
                          </div>
                        ))}
                      </div>

                      <p className="text-xs italic text-slate-400">
                        Միջին միավոր՝ {((judgeScores.reduce((a,b)=>a+b, 0)) / 3).toFixed(2)} / 10
                      </p>

                      <button
                        onClick={nextGymnastic}
                        className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs transition-colors"
                        id="gym_next_btn"
                      >
                        Անցնել հաջորդ մարմնամարզիկին ▶
                      </button>
                    </div>
                  )}
                </div>
              )}

            </motion.div>
          )}

          {/* 2. SYSTEM ACADEMY / THEORY */}
          {activeTab === 'theory' && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-6"
              id="academy_theory_screen"
            >
              <div className="bg-indigo-900 text-white p-6 rounded-3xl relative overflow-hidden shadow-md">
                <div className="absolute inset-0 opacity-10 stadium-bg"></div>
                <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
                  <div>
                    <span className="bg-indigo-500/50 border border-indigo-400 text-emerald-300 text-xs font-mono px-3 py-1 rounded-full uppercase font-bold">
                      Դասախոսություն Սենյոր Պեդրոյից
                    </span>
                    <h2 className="text-3xl font-bold font-display mt-2">Մարզական Imperfecto-ի հիմունքները:</h2>
                    <p className="text-indigo-100 text-sm md:text-base mt-2 max-w-xl">
                      <strong>Pretérito Imperfecto de Indicativo</strong> — դա անցյալում երկարատև տոկունության մարզման պես մի բան է: Մենք այն օգտագործում ենք անցյալում կանոնավոր կերպով տեղի ունեցող գործողությունների, սովորությունների մասին խոսելիս, մարզադաշտի հիանալի եղանակը նկարագրելիս կամ մեր հին օլիմպիական մարզավիճակը հիշելիս:
                    </p>
                  </div>
                  <div className="text-5xl select-none animate-bounce">
                    📚
                  </div>
                </div>
              </div>

              {/* Grid with regular conjugation details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* AR Regular box */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="text-lg bg-emerald-100 text-emerald-800 p-2 rounded-xl font-bold">AR</span>
                    <h3 className="text-lg font-bold text-slate-900 font-display">{THEORY_REGULAR_AR.title}</h3>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm font-mono text-center">
                    {Object.entries(THEORY_REGULAR_AR.endings).map(([key, item]) => (
                      <div key={key} className="p-2 bg-slate-50 border rounded-lg">
                        <span className="text-slate-500 text-xs block font-sans">{key}</span>
                        <strong className="text-emerald-700 text-base">{item}</strong>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-rose-600 bg-rose-50 p-2.5 rounded-lg font-mono">
                    {THEORY_REGULAR_AR.note}
                  </p>
                </div>

                {/* ER / IR Regular Box */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="text-lg bg-indigo-100 text-indigo-800 p-2 rounded-xl font-bold">ER/IR</span>
                    <h3 className="text-lg font-bold text-slate-900 font-display">{THEORY_REGULAR_ER_IR.title}</h3>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm font-mono text-center">
                    {Object.entries(THEORY_REGULAR_ER_IR.endings).map(([key, item]) => (
                      <div key={key} className="p-2 bg-slate-50 border rounded-lg">
                        <span className="text-slate-500 text-xs block font-sans">{key}</span>
                        <strong className="text-indigo-700 text-base">{item}</strong>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-indigo-600 bg-indigo-50 p-2.5 rounded-lg font-mono">
                    {THEORY_REGULAR_ER_IR.note}
                  </p>
                </div>

              </div>

              {/* IRREGULARS BOARD (THE ONLY THREE EXCEPTIONS!) */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold font-display text-slate-900 font-medium">Միակ ԵՐԵՔ բացառությունները մարզադաշտում:</h3>
                  <span className="text-xs font-mono text-red-600 bg-red-50 px-2 py-0.5 rounded font-bold uppercase">Critical info</span>
                </div>
                <p className="text-xs text-slate-500">
                  Վստա՛հ եղիր՝ իսպաներենի բացարձակապես բոլոր մյուս հազարավոր բայերը Imperfecto-ում խոնարհվում են կանոնավոր կերպով: Միայն երեք հսկաներն են խմբագրվում այլ կերպ՝
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {IRREGULAR_VERBS.map(v => (
                    <div key={v.verb} className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                      <h4 className="text-base font-bold text-indigo-950 uppercase font-mono flex items-center gap-1.5">
                        <span className="text-lg">⭐</span> {v.verb.toUpperCase()} <span className="text-xs text-slate-500 font-normal">({v.translation})</span>
                      </h4>
                      <div className="grid grid-cols-2 gap-1 text-[11px] font-mono">
                        <div>yo: <strong>{v.conjugations.yo}</strong></div>
                        <div>tú: <strong>{v.conjugations.tú}</strong></div>
                        <div>él: <strong>{v.conjugations.él}</strong></div>
                        <div>nosotros: <strong>{v.conjugations.nosotros}</strong></div>
                        <div>vosotros: <strong>{v.conjugations.vosotros}</strong></div>
                        <div>ellos: <strong>{v.conjugations.ellos}</strong></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* TRIGGER KEYS EXPLAINER */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <h3 className="text-lg font-bold font-display text-slate-900 font-medium">Ժամանակային ցուցիչ ընդգծված բառեր (Trigger Words)</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {SIGNAL_WORDS.filter(w => w.isImperfect).map(s => (
                    <div key={s.word} className="p-2.5 bg-emerald-50 text-emerald-950 rounded-lg text-xs flex flex-col justify-between border border-emerald-100">
                      <strong className="font-mono text-sm block">{s.word}</strong>
                      <span className="text-slate-500 italic font-normal mt-0.5">{s.translation}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-slate-900 text-white rounded-2xl p-5 flex flex-col md:flex-row items-center gap-4">
                <span className="text-3xl">🏁</span>
                <div>
                  <h4 className="font-bold text-sm md:text-base font-display">Նախավարժանքն ավարտվե՞ց։ Դե՛պի ասպարեզ՝ ոսկե մեդալի հետևից:</h4>
                  <p className="text-xs text-slate-300 mt-1">
                    Անցի՛ր «Խաղերի մարզադաշտ» էջին, խփի՛ր տասնմեկ մետրանոցներ, նետի՛ր երեք միավորանոցներ կամ հետ մղիր թենիսի գնդակները:
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab('main')}
                  className="px-5 py-2 cursor-pointer bg-emerald-500 text-slate-950 font-bold rounded-lg text-xs md:text-sm whitespace-nowrap"
                >
                  Սկսել խաղերը ▶
                </button>
              </div>
            </motion.div>
          )}

          {/* 3. TROPHY BOX / PROGRESSION ROOM */}
          {activeTab === 'trophy' && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-6"
              id="trophy_room_screen"
            >
              <div className="bg-slate-900 text-white p-6 rounded-3xl text-center space-y-2 border-b-4 border-amber-500">
                <h2 className="text-2xl font-bold font-display text-amber-400">Գավաթների անձնական սրահ</h2>
                <p className="text-xs text-slate-400 font-mono">
                  Սենյոր Պեդրոն այստեղ է կախում քո անձնական մեդալները՝ ըստ մարզաձևերում քո նվաճումների:
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" id="achievements_list_grid">
                {getAchievements().map(ach => (
                  <div
                    key={ach.id}
                    className={`p-5 rounded-2xl border transition-all flex flex-col justify-between ${
                      ach.unlocked 
                        ? 'bg-amber-50/50 border-amber-300 shadow-md ring-2 ring-amber-400/20' 
                        : 'bg-white border-slate-200 opacity-60'
                    }`}
                  >
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-3xl">{ach.icon}</span>
                        <span className={`text-[9px] font-mono uppercase px-2 py-0.5 rounded ${
                          ach.unlocked ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-500'
                        }`}>
                          {ach.unlocked ? 'ՆՎԱՃՎԱԾ Է՛' : 'ՓԱԿ Է'}
                        </span>
                      </div>
                      <h4 className="text-base font-bold text-slate-900 font-display leading-snug">
                        {ach.title}
                      </h4>
                      <p className="text-xs text-slate-500 font-mono mb-2">{ach.russian}</p>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {ach.description}
                      </p>
                    </div>
                    
                    {!ach.unlocked && (
                      <p className="text-[10px] text-amber-700 font-bold uppercase mt-3 pt-2 border-t font-mono">
                        Պահանջ՝ {ach.reqText}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              {/* Progression Reset Option */}
              <div className="p-4 bg-slate-100 rounded-2xl flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono text-slate-500">
                <div>
                  Ձեր առջև Պեդրոյի պաշտոնական սուլիչն է: Ցանկանո՞ւմ ես ջնջել ողջ առաջընթացն ու միավորները՝ մարզադաշտը նորից անցնելու համար:
                </div>
                <button
                  onClick={() => {
                    if (window.confirm("Համոզվա՞ծ ես, որ ցանկանում ես ջնջել չեմպիոնական գավաթները:")) {
                      localStorage.clear();
                      setPoints(0);
                      setStreak(0);
                      setGamesPlayed({
                        football: 0,
                        basketball: 0,
                        tennis: 0,
                        racer: 0,
                        archery: 0,
                        gymnastics: 0
                      });
                      speakPedro("Մաքուր էջից: Պատրաստում ենք սուլիչը նոր օլիմպիական նվաճումների համար:", 'coaching');
                    }
                  }}
                  className="px-4 py-2 bg-rose-100 hover:bg-rose-200 cursor-pointer text-rose-700 font-extrabold rounded-lg text-[10px] uppercase tracking-wider"
                  id="reset_progress_btn"
                >
                  Ջնջել առաջընթացը
                </button>
              </div>

            </motion.div>
          )}

        </AnimatePresence>

      </main>

      {/* FOOTER METADATA AND AUTHOR INFO */}
      <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-6 px-4 mt-auto font-mono text-xs text-center" id="application_footer_branding">
        <div className="max-w-7xl mx-auto space-y-2">
          <p className="font-semibold text-slate-300">
            Pedro Ramirez de Garcia de Lopez Sanchez — Քո մարզական ստուգարքը Imperfecto-ից
          </p>
          <p className="text-slate-500 text-[11px]">
            Created with absolute pure JS visual craftsmanship. Flat codebase architecture.
          </p>
        </div>
      </footer>

    </div>
  );
}
