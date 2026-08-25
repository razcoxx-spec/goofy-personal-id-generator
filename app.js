/**
 * HUMAN ID GENERATOR // JAVASCRIPT ENGINE & CANVAS EXPORTER
 * Complete dual-sided 3D card generator, goofy randomizer, signature pad & high-res export
 */

(function () {
  'use strict';

  // =========================================================================
  // APP STATE
  // =========================================================================
  const state = {
    // Front Identity
    name: 'Tyler C. Okonma',
    alias: 'Baudelaire // Chief Chill Officer',
    species: 'Homo Sapiens Overthinkiensis',
    braincells: '1 (Shared with Cat)',
    dob: '1991-03-06',
    spawnPoint: 'Earth, Sector 3A (Bed)',
    vibe: '99% Vibing / 1% Panic',
    tier: 'Certified Living Meatbag',
    sectorCode: 'SOL-3 / TIER-1',
    stampText: 'VERIFIED HUMAN',
    stampSub: '100% SILLY',

    // Back Dossier
    superpower: 'Can Sleep In Any Posture & Quote Obscure Memes Under Pressure',
    kryptonite: 'Leaving Bed Before 11 AM & Unexpected Phone Calls',
    hyperfixation: 'Obscure 2000s R&B & Dinosaurs',
    fuel: 'Iced Vanilla Oat Latte (Extra Shot)',
    screenTime: '12.5 Hours of High-Grade Brainrot',
    emergency: 'Mom / Nearest Bodega Cat / The Void',
    warning: '"If found wandering aimlessly in public, provide a warm snack, direct toward a cozy couch with WiFi, and do not assign complex math tasks. Creature is powered mostly by spite and caffeine."',
    barcodeText: 'NO-CHIP-90210-SOL3',

    // Visual Theme & Finish
    theme: 'cmiygl-sand',
    texture: 'paper',
    customColors: {
      base: '#ebdcc2',
      accent: '#8eb6c7',
      text: '#211c18',
      stamp: '#ba3828'
    },

    // Photo
    photoSrc: '',
    photoZoom: 100,
    photoPanX: 0,
    photoPanY: 0,
    photoFilter: 'vintage',

    // Signature
    signatureImgData: null,
    hasDrawnSignature: false,

    // Stickers
    stickersFront: [],
    stickersBack: [],
    stickerTarget: 'front', // 'front' or 'back'

    // Interactive View State
    activeSide: 'front', // 'front' or 'back'
    isDualMode: false,
    audioEnabled: true
  };

  // =========================================================================
  // WEB AUDIO SYNTHESIZER (PROCEDURAL SOUND EFFECTS)
  // =========================================================================
  let audioCtx = null;

  function initAudio() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        audioCtx = new AudioContext();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  function playSfx(type) {
    if (!state.audioEnabled) return;
    try {
      initAudio();
      if (!audioCtx) return;

      const now = audioCtx.currentTime;

      if (type === 'click') {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(800, now);
        osc.frequency.exponentialRampToValueAtTime(400, now + 0.04);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.04);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.04);
      } else if (type === 'flip') {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(480, now + 0.12);
        osc.frequency.exponentialRampToValueAtTime(120, now + 0.22);
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.22);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.22);
      } else if (type === 'stamp') {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(140, now);
        osc.frequency.exponentialRampToValueAtTime(40, now + 0.09);
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.09);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.09);
      } else if (type === 'sticker') {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(1040, now + 0.08);
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.08);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.08);
      } else if (type === 'random') {
        [0, 0.05, 0.1, 0.15].forEach((delay, idx) => {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          const freqs = [523.25, 659.25, 783.99, 1046.5];
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freqs[idx], now + delay);
          gain.gain.setValueAtTime(0.1, now + delay);
          gain.gain.exponentialRampToValueAtTime(0.01, now + delay + 0.08);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now + delay);
          osc.stop(now + delay + 0.08);
        });
      }
    } catch (e) {
      console.warn('Audio play error:', e);
    }
  }

  // =========================================================================
  // GOOFY RANDOMIZER DICTIONARY
  // =========================================================================
  const RANDOM_DATA = {
    names: [
      'Tyler C. Okonma', 'Barnaby Q. Fizzle', 'Penelope V. Chaos', 'Sir Reginald Fluff',
      'Ziggy Stardog', 'Bartholomew Bean', 'Maximus Brainrot', 'Astrid Neon',
      'Clementine Spark', 'Felix Von Wiggle', 'Jasper D. Moon', 'Luna Buttercup',
      'Otto Von Snooze', 'Beatrix C. Goblin', 'Daphne Velvet', 'Milo McSilly',
      'Casper Wildflower', 'Wren V. Euphoria', 'Archibald D. Goose', 'Zephyr Void'
    ],
    aliases: [
      'Baudelaire // Chief Chill Officer', 'The Midnight Snack King', 'Certified Goblin',
      'Lord of Procrastination', '404 Brain Not Found', 'Captain Overthinker',
      'Lil Espresso', 'Professional Daydreamer', 'The Sofa Astronaut', 'WiFi Goblin',
      'Agent 00-Sleepy', 'The Vibe Wizard', 'Master of Unread Tabs', 'Lil Sourdough',
      'The Couch Connoisseur', 'Dr. Existential Dread', 'The Playlist Alchemist'
    ],
    species: [
      'Homo Sapiens Overthinkiensis', 'Caffeinated Meatbag', 'Mostly Water & Anxiety',
      'Biological Doughnut', 'Nocturnal Keyboard Sloth', 'Solar-Powered Goblin',
      'Organic Brainrot Host', 'Mildly Confused Hominid', 'Carbon-Based Daydreamer',
      'Homo Sapiens Sleepicus', 'Sentient Espresso Vessel', 'Bipedal Chaos Unit'
    ],
    braincells: [
      '1 (Shared with Cat)', '0.5 on Mondays', 'Peak Turbo Speed', '404 Not Found',
      '4.5 Floating in Soup', 'Overclocked (Smoking)', '1.5 (Tethered to WiFi)',
      '3.14159 (Pie)', 'Infinite Vibes / 0 Logic', 'Fluctuating with Coffee'
    ],
    spawnPoints: [
      'Earth, Sector 3A (Bed)', 'Planet Couch // Zone 9', 'Local Coffee Shop Corner',
      'Bedroom Floor 404', 'Dimension C-137', 'The Grocery Aisle (Snacks)',
      'Solar System / 3rd Rock', 'Cozy Blanket Fortress', 'Metropolis Sector 7G',
      'Neo Tokyo Corner Store', 'The Backseat of an Uber', 'Unknown Spawn Point'
    ],
    vibes: [
      '99% Vibing / 1% Panic', 'Chaotic Neutral // Sleepy', 'Hungry & Overdressed',
      'Vibing at 140 BPM', '100% Wholesome Mayhem', 'Radiating Mild Confusion',
      'Peacefully Unhinged', 'Existentially Groovy', '98% Caffeinated / 2% Sane',
      'Ascended to Goblin Mode', '404 Bad Mood Not Found', 'Certified Vibemaster'
    ],
    tiers: [
      'Certified Living Meatbag', 'Class-4 Daydreamer', 'Level 99 Snack Connoisseur',
      'Authorized Carbon Unit', 'Senior Couch Operator', 'Grand Master of Naps',
      'Level 7 Overthinker', 'Supreme Vibe Custodian', 'Top-Tier Organic Entity'
    ],
    superpowers: [
      'Can Sleep In Any Posture & Quote Obscure Memes Under Pressure',
      'Can Detect Unopened Snacks From 500m Away',
      'Immune To Sarcasm & Expert at 3-Hour Accidental Naps',
      'Can Make 30-Song Playlists In Under 2 Minutes',
      'Speaks Fluent Cat, Dog, & Microwave Beep Dialect',
      'Can Find The Cool Side Of The Pillow In Pitch Black',
      'Can Memorize Song Lyrics on 1st Listen But Forgets Where Keys Are',
      'Can Scroll 8 Miles Of Feed Without Touching Grass'
    ],
    kryptonites: [
      'Leaving Bed Before 11 AM & Unexpected Phone Calls',
      'Unread Notifications & Luke-Warm Coffee',
      'Having To Pick Where To Eat Dinner With Friends',
      'Eye Contact In Elevators & Small Talk With Baristas',
      'Low Battery at 1% When Playing Favorite Song',
      'Math With Letters In It & Complex Bureaucracy',
      'Sudden Loud Noises While Deep In Daydreams'
    ],
    hyperfixations: [
      'Obscure 2000s R&B & Dinosaurs',
      'Mechanical Keyboards & Sourdough Fermentation',
      'Deep Sea Creatures & Space Telescopes',
      'Unsolved 90s Mysteries & Vintage Sweaters',
      'Collecting Stickers I Will Never Actually Stick Anywhere',
      'Making Elaborate Life Plans at 3:00 AM',
      'The Roman Empire & High-End Olive Oil',
      'Capybaras Living Their Best Unbothered Lives'
    ],
    fuels: [
      'Iced Vanilla Oat Latte (Extra Shot)',
      'Boba & Pure Spite',
      '100% Ceremonial Grade Matcha Latte',
      'Diet Soda & Daydreams',
      'Electrolytes & High Hopes',
      'Sparkling Water & Crisp Chips',
      'Hot Cocoa with 4 Marshmallows'
    ],
    screenTimes: [
      '12.5 Hours of High-Grade Brainrot',
      'Yes',
      '25 Hours/Day (Time Traveler)',
      '8 Hours of Cat Videos & 4 Hours of Lo-Fi',
      '99% Doomscrolling / 1% Productive',
      'Until The Phone Drops On My Face'
    ],
    emergencies: [
      'Mom / Nearest Bodega Cat / The Void',
      'The Pizza Delivery Driver',
      'Nobody (I am Batman)',
      'Aliens in Area 51',
      'My Emotional Support Dog',
      'Local 24-Hour Convenience Store Clerk'
    ],
    warnings: [
      '"If found wandering aimlessly in public, provide a warm snack, direct toward a cozy couch with WiFi, and do not assign complex math tasks. Creature is powered mostly by spite and caffeine."',
      '"WARNING: Easily startled by adult responsibilities. Handle with gentle lo-fi music, warm pastries, and zero sudden expectations."',
      '"If lost, return to nearest cafe with iced coffee and sweet treats. Do not submerge in cold water. Do not expose to corporate meetings."',
      '"Caution: May begin explaining 45-minute deep lore unprompted. If creature starts rambling, nod approvingly and offer snacks."',
      '"CERTIFIED ORGANIC UNIT: Fragile emotional hardware. Keep away from bright Monday mornings and awkward social goodbyes."'
    ]
  };

  function getRandomItem(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  // =========================================================================
  // BUILT-IN AVATARS & SVG GENERATORS
  // =========================================================================
  const AVATAR_PRESETS = [
    {
      id: 'tyler',
      name: 'Tyler CMIYGL',
      svg: `<svg viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg">
        <rect width="200" height="240" fill="#90b8c6"/>
        <circle cx="100" cy="115" r="55" fill="#8d5524"/>
        <path d="M50 85 Q100 35 150 85 L155 75 Q100 20 45 75 Z" fill="#2b4c3f"/>
        <rect x="52" y="60" width="96" height="30" rx="6" fill="#3a5a40"/>
        <circle cx="100" cy="50" r="14" fill="#a44a3f"/>
        <circle cx="82" cy="110" r="6" fill="#1c1917"/>
        <circle cx="118" cy="110" r="6" fill="#1c1917"/>
        <path d="M88 135 Q100 145 112 135" stroke="#1c1917" stroke-width="4" fill="none" stroke-linecap="round"/>
        <rect x="75" y="125" width="50" height="6" rx="3" fill="#1c1917"/>
        <path d="M40 240 C40 180 160 180 160 240 Z" fill="#f4f1de"/>
        <path d="M85 180 L100 210 L115 180 Z" fill="#e07a5f"/>
      </svg>`
    },
    {
      id: 'derpy_cat',
      name: 'Derpy Cat',
      svg: `<svg viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg">
        <rect width="200" height="240" fill="#ffd166"/>
        <polygon points="50,90 70,30 100,70" fill="#f77f00"/>
        <polygon points="150,90 130,30 100,70" fill="#f77f00"/>
        <circle cx="100" cy="120" r="65" fill="#fcbf49"/>
        <ellipse cx="75" cy="115" rx="14" ry="18" fill="#fff"/>
        <ellipse cx="125" cy="115" rx="14" ry="18" fill="#fff"/>
        <circle cx="70" cy="115" r="7" fill="#000"/>
        <circle cx="130" cy="115" r="7" fill="#000"/>
        <polygon points="100,130 92,122 108,122" fill="#d62828"/>
        <path d="M92 132 Q100 142 100 142 Q100 142 108 132" stroke="#000" stroke-width="3" fill="none"/>
        <path d="M100 142 Q95 152 85 145" stroke="#000" stroke-width="3" fill="none"/>
        <path d="M100 142 Q105 152 115 145" stroke="#000" stroke-width="3" fill="none"/>
        <path d="M30 240 C30 170 170 170 170 240 Z" fill="#003049"/>
      </svg>`
    },
    {
      id: 'chill_alien',
      name: 'Chill Alien',
      svg: `<svg viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg">
        <rect width="200" height="240" fill="#70587c"/>
        <ellipse cx="100" cy="110" rx="60" ry="75" fill="#80ed99"/>
        <ellipse cx="70" cy="105" rx="20" ry="30" fill="#0b090a" transform="rotate(-15 70 105)"/>
        <ellipse cx="130" cy="105" rx="20" ry="30" fill="#0b090a" transform="rotate(15 130 105)"/>
        <circle cx="65" cy="98" r="5" fill="#fff"/>
        <circle cx="125" cy="98" r="5" fill="#fff"/>
        <circle cx="95" cy="135" r="2" fill="#000"/>
        <circle cx="105" cy="135" r="2" fill="#000"/>
        <path d="M85 155 Q100 170 115 155" stroke="#000" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M30 240 C30 180 170 180 170 240 Z" fill="#38b000"/>
        <circle cx="100" cy="205" r="10" fill="#ffea00"/>
      </svg>`
    },
    {
      id: 'capybara',
      name: 'Chill Capybara',
      svg: `<svg viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg">
        <rect width="200" height="240" fill="#a3b18a"/>
        <rect x="55" y="70" width="90" height="110" rx="35" fill="#8d5b4c"/>
        <circle cx="58" cy="75" r="12" fill="#58312a"/>
        <circle cx="142" cy="75" r="12" fill="#58312a"/>
        <circle cx="100" cy="35" r="20" fill="#ff9f1c"/>
        <circle cx="100" cy="22" r="3" fill="#2ec4b6"/>
        <line x1="70" y1="105" x2="85" y2="105" stroke="#1c1917" stroke-width="4" stroke-linecap="round"/>
        <line x1="115" y1="105" x2="130" y2="105" stroke="#1c1917" stroke-width="4" stroke-linecap="round"/>
        <ellipse cx="100" cy="140" rx="18" ry="12" fill="#58312a"/>
        <circle cx="94" cy="138" r="3" fill="#000"/>
        <circle cx="106" cy="138" r="3" fill="#000"/>
        <path d="M40 240 C40 180 160 180 160 240 Z" fill="#344e41"/>
      </svg>`
    },
    {
      id: 'fancy_duck',
      name: 'Fancy Duck',
      svg: `<svg viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg">
        <rect width="200" height="240" fill="#ffccd5"/>
        <circle cx="100" cy="110" r="55" fill="#ffb703"/>
        <rect x="75" y="40" width="50" height="35" fill="#000"/>
        <rect x="60" y="70" width="80" height="8" rx="3" fill="#000"/>
        <rect x="75" y="65" width="50" height="5" fill="#d90429"/>
        <circle cx="80" cy="105" r="6" fill="#000"/>
        <circle cx="115" cy="105" r="12" fill="none" stroke="#d4af37" stroke-width="3"/>
        <circle cx="115" cy="105" r="6" fill="#000"/>
        <polygon points="75,120 125,120 100,145" fill="#fb8500"/>
        <path d="M40 240 C40 170 160 170 160 240 Z" fill="#023047"/>
        <polygon points="90,180 110,180 100,195" fill="#d90429"/>
      </svg>`
    },
    {
      id: 'retro_smiley',
      name: 'Melting Pop',
      svg: `<svg viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg">
        <rect width="200" height="240" fill="#8ace00"/>
        <circle cx="100" cy="105" r="55" fill="#ff007f"/>
        <circle cx="75" cy="95" r="10" fill="#000"/>
        <circle cx="125" cy="95" r="10" fill="#000"/>
        <path d="M70 125 Q100 160 130 125" stroke="#000" stroke-width="6" fill="none" stroke-linecap="round"/>
        <path d="M90 145 C90 165 80 175 80 185 C80 190 85 195 90 195 C95 195 100 190 100 185 Z" fill="#ff007f"/>
        <path d="M110 140 C110 160 120 170 120 180 C120 185 115 190 110 190 C105 190 100 185 100 180 Z" fill="#ff007f"/>
        <path d="M40 240 C40 180 160 180 160 240 Z" fill="#000"/>
      </svg>`
    },
    {
      id: 'pixel_human',
      name: 'Pixel Dude',
      svg: `<svg viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg">
        <rect width="200" height="240" fill="#008080"/>
        <rect x="60" y="60" width="80" height="80" fill="#ffb703"/>
        <rect x="60" y="45" width="80" height="25" fill="#8338ec"/>
        <rect x="50" y="60" width="15" height="30" fill="#8338ec"/>
        <rect x="135" y="60" width="15" height="30" fill="#8338ec"/>
        <rect x="75" y="85" width="12" height="12" fill="#000"/>
        <rect x="113" y="85" width="12" height="12" fill="#000"/>
        <rect x="85" y="115" width="30" height="10" fill="#d90429"/>
        <rect x="40" y="160" width="120" height="80" fill="#3a86ff"/>
        <rect x="85" y="160" width="30" height="80" fill="#ff006e"/>
      </svg>`
    },
    {
      id: 'ghost_pal',
      name: 'Friendly Ghost',
      svg: `<svg viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg">
        <rect width="200" height="240" fill="#181820"/>
        <path d="M60 160 C60 80 140 80 140 160 Q130 150 120 160 Q110 170 100 160 Q90 150 80 160 Q70 170 60 160 Z" fill="#ffffff"/>
        <circle cx="85" cy="115" r="7" fill="#00f2fe"/>
        <circle cx="115" cy="115" r="7" fill="#00f2fe"/>
        <ellipse cx="100" cy="135" rx="6" ry="9" fill="#181820"/>
        <ellipse cx="75" cy="125" rx="5" ry="3" fill="#ff007f" opacity="0.6"/>
        <ellipse cx="125" cy="125" rx="5" ry="3" fill="#ff007f" opacity="0.6"/>
        <path d="M40 240 C40 190 160 190 160 240 Z" fill="#3a0ca3"/>
      </svg>`
    }
  ];

  // Convert SVG string to data URL
  function svgToDataUrl(svgString) {
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgString);
  }

  // =========================================================================
  // STICKERS REPERTOIRE
  // =========================================================================
  const STICKER_LIST = [
    { type: 'emoji', val: '🫠', name: 'Melting' },
    { type: 'emoji', val: '🛸', name: 'UFO' },
    { type: 'emoji', val: '✨', name: 'Sparkles' },
    { type: 'emoji', val: '☕', name: 'Coffee' },
    { type: 'emoji', val: '🍕', name: 'Pizza' },
    { type: 'emoji', val: '🔥', name: 'Chaos' },
    { type: 'emoji', val: '🐱', name: 'Cat' },
    { type: 'emoji', val: '👑', name: 'Crown' },
    { type: 'emoji', val: '💖', name: 'Heart' },
    { type: 'emoji', val: '🌈', name: 'Rainbow' },
    { type: 'emoji', val: '🕶️', name: 'Cool' },
    { type: 'emoji', val: '👽', name: 'Alien' },
    { type: 'emoji', val: '🌸', name: 'Flower' },
    { type: 'emoji', val: '⭐', name: 'Gold Star' },
    { type: 'emoji', val: '👀', name: 'Eyes' },
    { type: 'emoji', val: '🦖', name: 'Dino' },
    { type: 'badge', val: '100% SILLY', bg: '#ff0055' },
    { type: 'badge', val: 'NO THOUGHTS', bg: '#00cc88' },
    { type: 'badge', val: 'CERTIFIED', bg: '#0070f3' },
    { type: 'badge', val: 'CHAOTIC', bg: '#7928ca' },
    { type: 'badge', val: 'ORGANIC', bg: '#e07a5f' },
    { type: 'badge', val: 'DO NOT FEED', bg: '#d90429' },
    { type: 'badge', val: 'TIRED AF', bg: '#3a5a40' },
    { type: 'badge', val: 'VIBE GOD', bg: '#ff9f1c' }
  ];

  // =========================================================================
  // DOM ELEMENT CACHE
  // =========================================================================
  const DOM = {
    // Stage elements
    stageSection: document.getElementById('stageSection'),
    stageViewport: document.getElementById('stageViewport'),
    card3DWrapper: document.getElementById('card3DWrapper'),
    card3D: document.getElementById('card3D'),
    cardFront: document.getElementById('cardFront'),
    cardBack: document.getElementById('cardBack'),
    frontStickerLayer: document.getElementById('frontStickerLayer'),
    backStickerLayer: document.getElementById('backStickerLayer'),

    // Stage buttons
    btnViewFront: document.getElementById('btnViewFront'),
    btnViewBack: document.getElementById('btnViewBack'),
    btnStageFlip: document.getElementById('btnStageFlip'),
    btnViewDual: document.getElementById('btnViewDual'),
    btnResetTilt: document.getElementById('btnResetTilt'),
    btnClearStickers: document.getElementById('btnClearStickers'),

    // Header buttons
    btnRandomizeAll: document.getElementById('btnRandomizeAll'),
    btnFlipCardTop: document.getElementById('btnFlipCardTop'),
    btnToggleDualMode: document.getElementById('btnToggleDualMode'),
    btnToggleAudio: document.getElementById('btnToggleAudio'),
    audioIcon: document.getElementById('audioIcon'),
    audioLabel: document.getElementById('audioLabel'),
    btnQuickExport: document.getElementById('btnQuickExport'),

    // Front Card Display Elements
    dispOrgHeader: document.getElementById('dispOrgHeader'),
    dispOrgSub: document.getElementById('dispOrgSub'),
    dispSectorCode: document.getElementById('dispSectorCode'),
    dispPhoto: document.getElementById('dispPhoto'),
    dispHoloBadge: document.getElementById('dispHoloBadge'),
    dispPhotoCaption: document.getElementById('dispPhotoCaption'),
    dispName: document.getElementById('dispName'),
    dispAlias: document.getElementById('dispAlias'),
    dispSpecies: document.getElementById('dispSpecies'),
    dispBraincells: document.getElementById('dispBraincells'),
    dispDob: document.getElementById('dispDob'),
    dispSpawnPoint: document.getElementById('dispSpawnPoint'),
    dispVibe: document.getElementById('dispVibe'),
    dispTier: document.getElementById('dispTier'),
    dispSignatureArea: document.getElementById('dispSignatureArea'),
    dispSignatureImg: document.getElementById('dispSignatureImg'),
    dispSignatureText: document.getElementById('dispSignatureText'),
    dispStamp: document.getElementById('dispStamp'),
    dispStampText: document.getElementById('dispStampText'),
    dispSerialFront: document.getElementById('dispSerialFront'),

    // Back Card Display Elements
    dispBackDocId: document.getElementById('dispBackDocId'),
    dispSuperpower: document.getElementById('dispSuperpower'),
    dispKryptonite: document.getElementById('dispKryptonite'),
    dispHyperfixation: document.getElementById('dispHyperfixation'),
    dispFuel: document.getElementById('dispFuel'),
    dispScreenTime: document.getElementById('dispScreenTime'),
    dispEmergencyContact: document.getElementById('dispEmergencyContact'),
    dispWarning: document.getElementById('dispWarning'),
    dispMrzLine1: document.getElementById('dispMrzLine1'),
    dispMrzLine2: document.getElementById('dispMrzLine2'),

    // Inputs (Tab 1)
    inputName: document.getElementById('inputName'),
    inputAlias: document.getElementById('inputAlias'),
    inputSpecies: document.getElementById('inputSpecies'),
    inputBraincells: document.getElementById('inputBraincells'),
    inputDob: document.getElementById('inputDob'),
    inputSpawnPoint: document.getElementById('inputSpawnPoint'),
    inputVibe: document.getElementById('inputVibe'),
    inputTier: document.getElementById('inputTier'),
    stampSelector: document.getElementById('stampSelector'),
    sigCanvas: document.getElementById('sigCanvas'),
    btnSigAuto: document.getElementById('btnSigAuto'),
    btnSigClear: document.getElementById('btnSigClear'),

    // Inputs (Tab 2)
    inputSuperpower: document.getElementById('inputSuperpower'),
    inputKryptonite: document.getElementById('inputKryptonite'),
    inputHyperfixation: document.getElementById('inputHyperfixation'),
    inputFuel: document.getElementById('inputFuel'),
    inputScreenTime: document.getElementById('inputScreenTime'),
    inputEmergency: document.getElementById('inputEmergency'),
    inputWarning: document.getElementById('inputWarning'),
    inputBarcodeText: document.getElementById('inputBarcodeText'),

    // Inputs (Tab 3: Themes & Textures)
    themePresetGrid: document.getElementById('themePresetGrid'),
    textureSelector: document.getElementById('textureSelector'),
    colorCardBase: document.getElementById('colorCardBase'),
    colorCardAccent: document.getElementById('colorCardAccent'),
    colorCardText: document.getElementById('colorCardText'),
    colorCardStamp: document.getElementById('colorCardStamp'),

    // Inputs (Tab 4: Photo & Avatars)
    photoDropzone: document.getElementById('photoDropzone'),
    inputPhotoFile: document.getElementById('inputPhotoFile'),
    sliderPhotoZoom: document.getElementById('sliderPhotoZoom'),
    lblZoomVal: document.getElementById('lblZoomVal'),
    sliderPanX: document.getElementById('sliderPanX'),
    sliderPanY: document.getElementById('sliderPanY'),
    filterSelector: document.getElementById('filterSelector'),
    avatarPresetGrid: document.getElementById('avatarPresetGrid'),

    // Inputs (Tab 5: Stickers)
    btnStickerTargetFront: document.getElementById('btnStickerTargetFront'),
    btnStickerTargetBack: document.getElementById('btnStickerTargetBack'),
    stickerTray: document.getElementById('stickerTray'),
    btnClearStickersTab: document.getElementById('btnClearStickersTab'),

    // Inputs (Tab 6: Export)
    btnExportDual: document.getElementById('btnExportDual'),
    btnExportFront: document.getElementById('btnExportFront'),
    btnExportBack: document.getElementById('btnExportBack'),
    btnClipboardCopy: document.getElementById('btnClipboardCopy'),
    btnPrintCard: document.getElementById('btnPrintCard'),
    exportCanvas: document.getElementById('exportCanvas'),
    exportStatus: document.getElementById('exportStatus'),

    // Global
    toastContainer: document.getElementById('toastContainer'),
    studioSidebar: document.getElementById('studioSidebar')
  };

  // =========================================================================
  // TOAST NOTIFICATION SYSTEM
  // =========================================================================
  function showToast(message, icon = '✨') {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span>${icon}</span> <span>${message}</span>`;
    DOM.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(-10px)';
      setTimeout(() => toast.remove(), 300);
    }, 2800);
  }

  // =========================================================================
  // 3D CARD INTERACTION & PHYSICS
  // =========================================================================
  let isTilting = false;

  function handleStageMouseMove(e) {
    if (state.isDualMode) return;
    const rect = DOM.stageViewport.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const deltaX = (x - centerX) / (rect.width / 2);
    const deltaY = (y - centerY) / (rect.height / 2);

    // Max rotation angles: X: +/-14deg, Y: +/-18deg
    const rotX = -deltaY * 14;
    const rotY = deltaX * 18;

    DOM.card3DWrapper.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;

    // Hologram glint positioning
    const glints = document.querySelectorAll('.card-hologram-glint');
    glints.forEach(g => {
      g.style.opacity = '0.35';
      g.style.background = `radial-gradient(circle at ${((deltaX + 1) * 50).toFixed(0)}% ${((deltaY + 1) * 50).toFixed(0)}%, rgba(255,255,255,0.4) 0%, rgba(255,0,128,0.2) 30%, rgba(0,255,255,0.2) 60%, transparent 80%)`;
    });
  }

  function handleStageMouseLeave() {
    if (state.isDualMode) return;
    DOM.card3DWrapper.style.transform = `rotateX(0deg) rotateY(0deg)`;
    const glints = document.querySelectorAll('.card-hologram-glint');
    glints.forEach(g => {
      g.style.opacity = '0';
    });
  }

  function flipCard(targetSide) {
    if (state.isDualMode) return;
    if (targetSide) {
      state.activeSide = targetSide;
    } else {
      state.activeSide = state.activeSide === 'front' ? 'back' : 'front';
    }

    if (state.activeSide === 'back') {
      DOM.card3D.classList.add('is-flipped');
      DOM.btnViewBack.classList.add('active');
      DOM.btnViewFront.classList.remove('active');
    } else {
      DOM.card3D.classList.remove('is-flipped');
      DOM.btnViewFront.classList.add('active');
      DOM.btnViewBack.classList.remove('active');
    }

    playSfx('flip');
  }

  function setDualMode(enabled) {
    state.isDualMode = enabled;
    if (enabled) {
      DOM.stageViewport.classList.add('dual-view-active');
      DOM.card3D.classList.remove('is-flipped');
      DOM.btnViewDual.classList.add('active');
      DOM.btnViewFront.classList.remove('active');
      DOM.btnViewBack.classList.remove('active');
      DOM.btnToggleDualMode.classList.add('btn-primary-accent');
      showToast('Dual View Mode Activated (Side-by-Side)', '📑');
    } else {
      DOM.stageViewport.classList.remove('dual-view-active');
      DOM.btnViewDual.classList.remove('active');
      DOM.btnToggleDualMode.classList.remove('btn-primary-accent');
      flipCard(state.activeSide);
      showToast('3D Single View Mode', '🪪');
    }
    playSfx('click');
  }

  // =========================================================================
  // SIGNATURE STUDIO
  // =========================================================================
  let isDrawingSig = false;
  let sigCtx = null;

  function initSignaturePad() {
    const canvas = DOM.sigCanvas;
    sigCtx = canvas.getContext('2d');
    sigCtx.lineWidth = 3;
    sigCtx.lineCap = 'round';
    sigCtx.lineJoin = 'round';
    sigCtx.strokeStyle = state.customColors.text || '#1c1917';

    function getCanvasPos(e) {
      const rect = canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;
      return {
        x: (clientX - rect.left) * scaleX,
        y: (clientY - rect.top) * scaleY
      };
    }

    function startDraw(e) {
      isDrawingSig = true;
      const pos = getCanvasPos(e);
      sigCtx.beginPath();
      sigCtx.moveTo(pos.x, pos.y);
      state.hasDrawnSignature = true;
    }

    function moveDraw(e) {
      if (!isDrawingSig) return;
      e.preventDefault();
      const pos = getCanvasPos(e);
      sigCtx.lineTo(pos.x, pos.y);
      sigCtx.stroke();
    }

    function endDraw() {
      if (!isDrawingSig) return;
      isDrawingSig = false;
      sigCtx.closePath();
      syncSignatureToCard();
    }

    canvas.addEventListener('mousedown', startDraw);
    canvas.addEventListener('mousemove', moveDraw);
    window.addEventListener('mouseup', endDraw);

    canvas.addEventListener('touchstart', startDraw, { passive: false });
    canvas.addEventListener('touchmove', moveDraw, { passive: false });
    window.addEventListener('touchend', endDraw);
  }

  function clearSignaturePad() {
    if (!sigCtx) return;
    sigCtx.clearRect(0, 0, DOM.sigCanvas.width, DOM.sigCanvas.height);
    state.hasDrawnSignature = false;
    DOM.dispSignatureImg.style.display = 'none';
    DOM.dispSignatureText.style.display = 'block';
    DOM.dispSignatureText.textContent = state.name;
    playSfx('click');
    showToast('Signature Cleared', '🧹');
  }

  function syncSignatureToCard() {
    if (!state.hasDrawnSignature) return;
    const dataUrl = DOM.sigCanvas.toDataURL('image/png');
    state.signatureImgData = dataUrl;
    DOM.dispSignatureImg.src = dataUrl;
    DOM.dispSignatureImg.style.display = 'block';
    DOM.dispSignatureText.style.display = 'none';
  }

  function autoGenerateCursiveSignature() {
    clearSignaturePad();
    const name = state.name || 'Tyler Baudelaire';
    DOM.dispSignatureText.textContent = name;
    DOM.dispSignatureText.style.display = 'block';
    DOM.dispSignatureImg.style.display = 'none';
    state.hasDrawnSignature = false;
    playSfx('click');
    showToast('Auto-generated Cursive Script', '✍️');
  }

  // =========================================================================
  // PHOTO & AVATAR ENGINE
  // =========================================================================
  function setPhotoSource(src) {
    state.photoSrc = src;
    DOM.dispPhoto.src = src;
    updatePhotoTransform();
  }

  function updatePhotoTransform() {
    const scale = state.photoZoom / 100;
    const panX = state.photoPanX;
    const panY = state.photoPanY;
    DOM.dispPhoto.style.transform = `scale(${scale}) translate(${panX}px, ${panY}px)`;
  }

  function setPhotoFilter(filterName) {
    state.photoFilter = filterName;
    DOM.dispPhoto.className = `card-photo-img filter-${filterName}`;
    document.querySelectorAll('.filter-chip').forEach(c => {
      c.classList.toggle('active', c.dataset.filter === filterName);
    });
    playSfx('click');
  }

  function renderAvatarPresets() {
    const grid = DOM.avatarPresetGrid;
    grid.innerHTML = '';
    AVATAR_PRESETS.forEach(avatar => {
      const item = document.createElement('div');
      item.className = 'avatar-preset-item';
      item.title = avatar.name;
      item.innerHTML = avatar.svg;
      item.addEventListener('click', () => {
        const dataUrl = svgToDataUrl(avatar.svg);
        setPhotoSource(dataUrl);
        playSfx('click');
        showToast(`Applied "${avatar.name}" Avatar`, '📸');
      });
      grid.appendChild(item);
    });
  }

  function handlePhotoUpload(file) {
    if (!file || !file.type.startsWith('image/')) {
      showToast('Please upload a valid image file', '⚠️');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      setPhotoSource(e.target.result);
      playSfx('click');
      showToast('Custom Photo Uploaded', '📸');
    };
    reader.readAsDataURL(file);
  }

  // =========================================================================
  // STICKERS ENGINE (DRAG, ROTATE, SCALE, DELETE)
  // =========================================================================
  function renderStickerTray() {
    const tray = DOM.stickerTray;
    tray.innerHTML = '';
    STICKER_LIST.forEach((stk, idx) => {
      const item = document.createElement('div');
      item.className = 'sticker-tray-item';
      item.title = stk.name || stk.val;

      if (stk.type === 'emoji') {
        item.textContent = stk.val;
      } else {
        item.innerHTML = `<span style="background:${stk.bg}; color:#fff; font-size:9px; font-weight:800; padding:2px 4px; border-radius:3px;">${stk.val}</span>`;
      }

      item.addEventListener('click', () => {
        addStickerToCard(stk);
      });
      tray.appendChild(item);
    });
  }

  function addStickerToCard(stkConfig) {
    const isFront = state.stickerTarget === 'front';
    const targetLayer = isFront ? DOM.frontStickerLayer : DOM.backStickerLayer;
    const stickerArr = isFront ? state.stickersFront : state.stickersBack;

    const newSticker = {
      id: 'stk_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
      type: stkConfig.type,
      val: stkConfig.val,
      bg: stkConfig.bg || '#ff0055',
      x: 150 + (Math.random() * 200),
      y: 80 + (Math.random() * 140),
      rot: (Math.random() * 30) - 15,
      scale: 1
    };

    stickerArr.push(newSticker);
    renderStickerElement(newSticker, targetLayer, stickerArr);
    playSfx('sticker');
    showToast(`Slapped "${stkConfig.name || stkConfig.val}" sticker!`, '✨');
  }

  function renderStickerElement(stickerObj, parentLayer, listRef) {
    const el = document.createElement('div');
    el.className = 'card-sticker-item';
    el.id = stickerObj.id;
    el.style.left = `${stickerObj.x}px`;
    el.style.top = `${stickerObj.y}px`;
    el.style.transform = `rotate(${stickerObj.rot}deg) scale(${stickerObj.scale})`;

    if (stickerObj.type === 'emoji') {
      el.innerHTML = `<span class="sticker-emoji">${stickerObj.val}</span>`;
    } else {
      el.innerHTML = `<span class="sticker-badge" style="background:${stickerObj.bg};">${stickerObj.val}</span>`;
    }

    // Pointer Drag Physics
    let isDragging = false;
    let startX = 0, startY = 0;
    let initialX = 0, initialY = 0;

    function onPointerDown(e) {
      isDragging = true;
      startX = e.clientX;
      startY = e.clientY;
      initialX = stickerObj.x;
      initialY = stickerObj.y;
      el.setPointerCapture(e.pointerId);
      e.stopPropagation();
    }

    function onPointerMove(e) {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      stickerObj.x = initialX + dx;
      stickerObj.y = initialY + dy;
      el.style.left = `${stickerObj.x}px`;
      el.style.top = `${stickerObj.y}px`;
    }

    function onPointerUp(e) {
      if (!isDragging) return;
      isDragging = false;
      try {
        el.releasePointerCapture(e.pointerId);
      } catch (err) {}
    }

    // Click cycles rotation & scale
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      stickerObj.rot = (stickerObj.rot + 15) % 360;
      el.style.transform = `rotate(${stickerObj.rot}deg) scale(${stickerObj.scale})`;
      playSfx('click');
    });

    // Double click deletes sticker
    el.addEventListener('dblclick', (e) => {
      e.stopPropagation();
      const idx = listRef.findIndex(s => s.id === stickerObj.id);
      if (idx !== -1) {
        listRef.splice(idx, 1);
      }
      el.remove();
      playSfx('click');
      showToast('Sticker removed', '🗑️');
    });

    el.addEventListener('pointerdown', onPointerDown);
    el.addEventListener('pointermove', onPointerMove);
    el.addEventListener('pointerup', onPointerUp);

    parentLayer.appendChild(el);
  }

  function clearAllStickers() {
    state.stickersFront = [];
    state.stickersBack = [];
    DOM.frontStickerLayer.innerHTML = '';
    DOM.backStickerLayer.innerHTML = '';
    playSfx('click');
    showToast('All stickers cleared', '🧹');
  }

  // =========================================================================
  // THEME & FINISH MANAGEMENT
  // =========================================================================
  function setTheme(themeName) {
    state.theme = themeName;
    document.body.className = `theme-${themeName} texture-${state.texture}`;

    document.querySelectorAll('.theme-card').forEach(card => {
      card.classList.toggle('active', card.dataset.theme === themeName);
    });

    // Update signature ink color
    if (sigCtx) {
      const computedStyle = getComputedStyle(document.body);
      sigCtx.strokeStyle = computedStyle.getPropertyValue('--card-text').trim() || '#1c1917';
    }

    playSfx('click');
  }

  function setTexture(textureName) {
    state.texture = textureName;
    document.body.className = `theme-${state.theme} texture-${textureName}`;

    document.querySelectorAll('.texture-chip').forEach(chip => {
      chip.classList.toggle('active', chip.dataset.texture === textureName);
    });
    playSfx('click');
  }

  function updateCustomColors() {
    document.documentElement.style.setProperty('--card-base', state.customColors.base);
    document.documentElement.style.setProperty('--card-accent', state.customColors.accent);
    document.documentElement.style.setProperty('--card-text', state.customColors.text);
    document.documentElement.style.setProperty('--card-stamp', state.customColors.stamp);
  }

  // =========================================================================
  // LIVE CARD SYNC ENGINE
  // =========================================================================
  function syncAllCardFields() {
    // Front Identity
    DOM.dispName.textContent = state.name.toUpperCase();
    DOM.dispAlias.textContent = state.alias;
    DOM.dispSpecies.textContent = state.species;
    DOM.dispBraincells.textContent = state.braincells;
    DOM.dispDob.textContent = state.dob;
    DOM.dispSpawnPoint.textContent = state.spawnPoint;
    DOM.dispVibe.textContent = state.vibe;
    DOM.dispTier.textContent = state.tier;
    DOM.dispSectorCode.textContent = state.sectorCode;
    DOM.dispStampText.textContent = state.stampText;
    DOM.dispSerialFront.textContent = state.barcodeText;

    if (!state.hasDrawnSignature) {
      DOM.dispSignatureText.textContent = state.name;
    }

    // Back Dossier
    DOM.dispSuperpower.textContent = state.superpower;
    DOM.dispKryptonite.textContent = state.kryptonite;
    DOM.dispHyperfixation.textContent = state.hyperfixation;
    DOM.dispFuel.textContent = state.fuel;
    DOM.dispScreenTime.textContent = state.screenTime;
    DOM.dispEmergencyContact.textContent = state.emergency;
    DOM.dispWarning.textContent = state.warning;

    // MRZ code generator
    const cleanName = (state.name.replace(/[^a-zA-Z]/g, '') || 'HUMAN').toUpperCase();
    const cleanDob = (state.dob.replace(/[^0-9]/g, '') || '910306');
    DOM.dispMrzLine1.textContent = `I<HUMAN<<${cleanName}<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<`.slice(0, 36);
    DOM.dispMrzLine2.textContent = `${cleanDob}7M3012314SOL3<<<<<<<<<<<08CHIPLESS`.slice(0, 36);
    DOM.dispBackDocId.textContent = `DOC-ID: HMN-${Math.floor(Math.random() * 900 + 100)}-ORGANIC`;
  }

  // =========================================================================
  // RANDOMIZER ENGINE
  // =========================================================================
  function randomizeSingleField(target) {
    switch (target) {
      case 'name':
        state.name = getRandomItem(RANDOM_DATA.names);
        DOM.inputName.value = state.name;
        break;
      case 'alias':
        state.alias = getRandomItem(RANDOM_DATA.aliases);
        DOM.inputAlias.value = state.alias;
        break;
      case 'species':
        state.species = getRandomItem(RANDOM_DATA.species);
        DOM.inputSpecies.value = state.species;
        break;
      case 'braincells':
        state.braincells = getRandomItem(RANDOM_DATA.braincells);
        DOM.inputBraincells.value = state.braincells;
        break;
      case 'spawnPoint':
        state.spawnPoint = getRandomItem(RANDOM_DATA.spawnPoints);
        DOM.inputSpawnPoint.value = state.spawnPoint;
        break;
      case 'vibe':
        state.vibe = getRandomItem(RANDOM_DATA.vibes);
        DOM.inputVibe.value = state.vibe;
        break;
      case 'tier':
        state.tier = getRandomItem(RANDOM_DATA.tiers);
        DOM.inputTier.value = state.tier;
        break;
      case 'superpower':
        state.superpower = getRandomItem(RANDOM_DATA.superpowers);
        DOM.inputSuperpower.value = state.superpower;
        break;
      case 'kryptonite':
        state.kryptonite = getRandomItem(RANDOM_DATA.kryptonites);
        DOM.inputKryptonite.value = state.kryptonite;
        break;
      case 'hyperfixation':
        state.hyperfixation = getRandomItem(RANDOM_DATA.hyperfixations);
        DOM.inputHyperfixation.value = state.hyperfixation;
        break;
      case 'fuel':
        state.fuel = getRandomItem(RANDOM_DATA.fuels);
        DOM.inputFuel.value = state.fuel;
        break;
      case 'screenTime':
        state.screenTime = getRandomItem(RANDOM_DATA.screenTimes);
        DOM.inputScreenTime.value = state.screenTime;
        break;
      case 'emergency':
        state.emergency = getRandomItem(RANDOM_DATA.emergencies);
        DOM.inputEmergency.value = state.emergency;
        break;
      case 'warning':
        state.warning = getRandomItem(RANDOM_DATA.warnings);
        DOM.inputWarning.value = state.warning;
        break;
    }
    syncAllCardFields();
    playSfx('random');
  }

  function randomizeEverything() {
    state.name = getRandomItem(RANDOM_DATA.names);
    state.alias = getRandomItem(RANDOM_DATA.aliases);
    state.species = getRandomItem(RANDOM_DATA.species);
    state.braincells = getRandomItem(RANDOM_DATA.braincells);
    state.spawnPoint = getRandomItem(RANDOM_DATA.spawnPoints);
    state.vibe = getRandomItem(RANDOM_DATA.vibes);
    state.tier = getRandomItem(RANDOM_DATA.tiers);
    state.superpower = getRandomItem(RANDOM_DATA.superpowers);
    state.kryptonite = getRandomItem(RANDOM_DATA.kryptonites);
    state.hyperfixation = getRandomItem(RANDOM_DATA.hyperfixations);
    state.fuel = getRandomItem(RANDOM_DATA.fuels);
    state.screenTime = getRandomItem(RANDOM_DATA.screenTimes);
    state.emergency = getRandomItem(RANDOM_DATA.emergencies);
    state.warning = getRandomItem(RANDOM_DATA.warnings);

    // Sync input elements
    DOM.inputName.value = state.name;
    DOM.inputAlias.value = state.alias;
    DOM.inputSpecies.value = state.species;
    DOM.inputBraincells.value = state.braincells;
    DOM.inputSpawnPoint.value = state.spawnPoint;
    DOM.inputVibe.value = state.vibe;
    DOM.inputTier.value = state.tier;
    DOM.inputSuperpower.value = state.superpower;
    DOM.inputKryptonite.value = state.kryptonite;
    DOM.inputHyperfixation.value = state.hyperfixation;
    DOM.inputFuel.value = state.fuel;
    DOM.inputScreenTime.value = state.screenTime;
    DOM.inputEmergency.value = state.emergency;
    DOM.inputWarning.value = state.warning;

    // Pick random avatar
    const randomAvatar = getRandomItem(AVATAR_PRESETS);
    setPhotoSource(svgToDataUrl(randomAvatar.svg));

    // Pick random theme
    const themes = ['cmiygl-sand', 'brat-green', 'y2k-bubblegum', 'cosmic-lavender', 'retro-sunset', 'os-teal', 'matcha-sage', 'hologram-noir', 'lemon-sky', 'cherry-cola'];
    setTheme(getRandomItem(themes));

    syncAllCardFields();
    playSfx('random');
    showToast('Randomized Complete Human Identity!', '🎲');
  }

  // =========================================================================
  // HIGH-RESOLUTION CANVAS EXPORT ENGINE
  // =========================================================================
  function renderCardToCanvas(side, targetCanvas, width, height) {
    const ctx = targetCanvas.getContext('2d');
    targetCanvas.width = width;
    targetCanvas.height = height;

    const styles = getComputedStyle(document.body);
    const cardBase = styles.getPropertyValue('--card-base').trim() || '#ebdcc2';
    const cardAccent = styles.getPropertyValue('--card-accent').trim() || '#8eb6c7';
    const cardText = styles.getPropertyValue('--card-text').trim() || '#211c18';
    const cardTextMuted = styles.getPropertyValue('--card-text-muted').trim() || '#615850';
    const cardBorder = styles.getPropertyValue('--card-border').trim() || '#2e2824';
    const cardStamp = styles.getPropertyValue('--card-stamp').trim() || '#ba3828';

    ctx.clearRect(0, 0, width, height);

    // Rounded rectangle path helper
    function roundRect(x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    }

    // 1. Draw Card Outer Base
    roundRect(0, 0, width, height, 24);
    ctx.fillStyle = cardBase;
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = cardBorder;
    ctx.stroke();

    // 2. Guilloche / Texture Lines
    ctx.save();
    ctx.clip();
    ctx.strokeStyle = 'rgba(0,0,0,0.04)';
    ctx.lineWidth = 1.5;
    for (let i = 0; i < width + height; i += 18) {
      ctx.beginPath();
      ctx.arc(width / 2, height / 2, i, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();

    // 3. Inner Frame
    const framePad = 16;
    roundRect(framePad, framePad, width - (framePad * 2), height - (framePad * 2), 16);
    ctx.fillStyle = 'rgba(255,255,255,0.15)';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = cardBorder;
    ctx.stroke();

    if (side === 'front') {
      // ========================== FRONT CARD EXPORT ==========================

      // Header Band
      const headerH = 65;
      ctx.save();
      roundRect(framePad, framePad, width - (framePad * 2), headerH, 14);
      ctx.fillStyle = cardAccent;
      ctx.fill();
      ctx.strokeStyle = cardBorder;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Header Title
      ctx.fillStyle = cardText;
      ctx.font = `900 20px 'Archivo Black', sans-serif`;
      ctx.fillText(state.name.toUpperCase() ? 'PLANET EARTH // OFFICIAL HUMAN CITIZEN PASS' : 'HUMAN ID', framePad + 70, framePad + 32);

      ctx.fillStyle = cardTextMuted;
      ctx.font = `700 12px 'JetBrains Mono', monospace`;
      ctx.fillText('CERTIFIED ORGANIC CONSCIOUSNESS • NO SYNTHETIC CHIP DETECTED', framePad + 70, framePad + 50);

      // Globe / Star Crest
      ctx.font = `28px sans-serif`;
      ctx.fillText('🌍', framePad + 18, framePad + 44);

      // Sector Code Block
      ctx.textAlign = 'right';
      ctx.fillStyle = cardTextMuted;
      ctx.font = `700 10px 'JetBrains Mono', monospace`;
      ctx.fillText('SECTOR CODE', width - framePad - 16, framePad + 28);
      ctx.fillStyle = cardText;
      ctx.font = `900 16px 'Archivo Black', sans-serif`;
      ctx.fillText(state.sectorCode, width - framePad - 16, framePad + 48);
      ctx.textAlign = 'left';
      ctx.restore();

      // Photo Section
      const photoX = framePad + 20;
      const photoY = framePad + headerH + 20;
      const photoW = 200;
      const photoH = 240;

      // Photo Bezel
      roundRect(photoX, photoY, photoW, photoH, 8);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.strokeStyle = cardBorder;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Draw Photo Image
      const img = DOM.dispPhoto;
      if (img && img.complete && img.naturalWidth > 0) {
        ctx.save();
        roundRect(photoX + 8, photoY + 8, photoW - 16, photoH - 16, 4);
        ctx.clip();
        ctx.drawImage(img, photoX + 8, photoY + 8, photoW - 16, photoH - 16);
        ctx.restore();
      }

      // Photo caption
      ctx.fillStyle = cardTextMuted;
      ctx.font = `800 11px 'JetBrains Mono', monospace`;
      ctx.textAlign = 'center';
      ctx.fillText('SPECIES: HOMINID (AUTHENTIC)', photoX + (photoW / 2), photoY + photoH + 18);
      ctx.textAlign = 'left';

      // Identity Fields (Right Column)
      const dataX = photoX + photoW + 28;
      let curY = photoY + 24;

      function drawField(label, val, isBold = false, isHighlight = false) {
        ctx.fillStyle = cardTextMuted;
        ctx.font = `800 11px 'JetBrains Mono', monospace`;
        ctx.fillText(label, dataX, curY);
        curY += 18;

        ctx.fillStyle = isHighlight ? cardStamp : cardText;
        ctx.font = isBold ? `900 24px 'Archivo Black', sans-serif` : `700 16px 'JetBrains Mono', monospace`;
        ctx.fillText(val, dataX, curY);
        curY += 26;
      }

      drawField('OFFICIAL HUMAN NAME', state.name.toUpperCase(), true);
      drawField('KNOWN MONIKER / STREET ALIAS', state.alias);

      // Duo row 1
      const col2X = dataX + 260;
      const saveY = curY;
      drawField('SPECIES / SUBSPECIES', state.species);
      curY = saveY;
      ctx.fillStyle = cardTextMuted;
      ctx.font = `800 11px 'JetBrains Mono', monospace`;
      ctx.fillText('BRAINCELL COUNT', col2X, curY);
      curY += 18;
      ctx.fillStyle = cardStamp;
      ctx.font = `800 16px 'JetBrains Mono', monospace`;
      ctx.fillText(state.braincells, col2X, curY);
      curY += 26;

      // Duo row 2
      const saveY2 = curY;
      drawField('SPAWN DATE (DOB)', state.dob);
      curY = saveY2;
      ctx.fillStyle = cardTextMuted;
      ctx.font = `800 11px 'JetBrains Mono', monospace`;
      ctx.fillText('SPAWN POINT (ORIGIN)', col2X, curY);
      curY += 18;
      ctx.fillStyle = cardText;
      ctx.font = `700 16px 'JetBrains Mono', monospace`;
      ctx.fillText(state.spawnPoint, col2X, curY);
      curY += 26;

      // Front Footer (Signature & Stamp)
      const footerY = height - framePad - 80;
      ctx.save();
      roundRect(framePad, footerY, width - (framePad * 2), 80, 10);
      ctx.fillStyle = 'rgba(255,255,255,0.25)';
      ctx.fill();
      ctx.strokeStyle = cardBorder;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Signature area
      ctx.fillStyle = cardTextMuted;
      ctx.font = `800 10px 'JetBrains Mono', monospace`;
      ctx.fillText('HUMAN SIGNATURE (OR DOODLE)', framePad + 20, footerY + 22);

      if (state.hasDrawnSignature && DOM.dispSignatureImg.src) {
        ctx.drawImage(DOM.dispSignatureImg, framePad + 20, footerY + 30, 200, 40);
      } else {
        ctx.fillStyle = cardText;
        ctx.font = `32px 'Caveat', cursive`;
        ctx.fillText(state.name, framePad + 20, footerY + 54);
      }

      // Stamp
      ctx.save();
      ctx.translate(width / 2, footerY + 40);
      ctx.rotate(-0.1);
      ctx.strokeStyle = cardStamp;
      ctx.lineWidth = 2.5;
      ctx.strokeRect(-60, -22, 120, 44);
      ctx.fillStyle = cardStamp;
      ctx.font = `900 13px 'Archivo Black', sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText(state.stampText, 0, -2);
      ctx.font = `800 9px 'JetBrains Mono', monospace`;
      ctx.fillText(state.stampSub, 0, 14);
      ctx.restore();

      // Barcode
      ctx.textAlign = 'right';
      ctx.fillStyle = cardText;
      ctx.font = `18px 'VT323', monospace`;
      ctx.fillText(state.barcodeText, width - framePad - 20, footerY + 58);
      ctx.restore();

      // Draw Stickers
      state.stickersFront.forEach(stk => {
        ctx.save();
        ctx.translate((stk.x / 620) * width, (stk.y / 390) * height);
        ctx.rotate((stk.rot * Math.PI) / 180);
        ctx.font = `56px sans-serif`;
        ctx.fillText(stk.val, 0, 0);
        ctx.restore();
      });

    } else {
      // ========================== BACK CARD EXPORT ==========================

      // Magnetic / Holographic Foil Stripe
      const stripeH = 65;
      ctx.save();
      roundRect(framePad, framePad, width - (framePad * 2), stripeH, 12);
      ctx.fillStyle = '#181820';
      ctx.fill();

      // Foil text
      ctx.fillStyle = '#ffd700';
      ctx.font = `17px 'VT323', monospace`;
      ctx.fillText('PLANET EARTH INTERGALACTIC CUSTOMS & VIBE IMMIGRATION // PROOF OF HUMAN EXISTENCE', framePad + 20, framePad + 38);
      ctx.restore();

      // Confidential Banner
      const bannerY = framePad + stripeH + 10;
      ctx.fillStyle = cardAccent;
      roundRect(framePad, bannerY, width - (framePad * 2), 30, 6);
      ctx.fill();
      ctx.fillStyle = cardText;
      ctx.font = `900 13px 'Archivo Black', sans-serif`;
      ctx.fillText('CONFIDENTIAL HUMAN DOSSIER', framePad + 16, bannerY + 20);
      ctx.textAlign = 'right';
      ctx.fillText(DOM.dispBackDocId.textContent, width - framePad - 16, bannerY + 20);
      ctx.textAlign = 'left';

      // Dossier Details
      let curY = bannerY + 55;
      const dataX = framePad + 24;

      function drawBackField(label, val) {
        ctx.fillStyle = cardTextMuted;
        ctx.font = `800 11px 'JetBrains Mono', monospace`;
        ctx.fillText(label, dataX, curY);
        curY += 18;
        ctx.fillStyle = cardText;
        ctx.font = `700 15px 'JetBrains Mono', monospace`;
        ctx.fillText(val, dataX, curY);
        curY += 28;
      }

      drawBackField('CERTIFIED SUPERPOWER', state.superpower);
      drawBackField('FATAL KRYPTONITE / WEAKNESS', state.kryptonite);

      const saveDuoY = curY;
      drawBackField('CURRENT HYPERFIXATION', state.hyperfixation);
      curY = saveDuoY;
      ctx.fillStyle = cardTextMuted;
      ctx.font = `800 11px 'JetBrains Mono', monospace`;
      ctx.fillText('PRIMARY FUEL / LIQUID', dataX + 450, curY);
      curY += 18;
      ctx.fillStyle = cardText;
      ctx.font = `700 15px 'JetBrains Mono', monospace`;
      ctx.fillText(state.fuel, dataX + 450, curY);
      curY += 28;

      // Warning Box
      const warnBoxY = curY + 6;
      roundRect(dataX, warnBoxY, width - (framePad * 2) - 48, 80, 8);
      ctx.fillStyle = 'rgba(255,255,255,0.4)';
      ctx.fill();
      ctx.strokeStyle = cardStamp;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = cardStamp;
      ctx.font = `900 12px 'Archivo Black', sans-serif`;
      ctx.fillText('⚠️ HUMAN CARE & RETURN INSTRUCTIONS:', dataX + 14, warnBoxY + 22);

      ctx.fillStyle = cardText;
      ctx.font = `italic 13px 'JetBrains Mono', monospace`;
      ctx.fillText(state.warning.slice(0, 95), dataX + 14, warnBoxY + 44);
      if (state.warning.length > 95) {
        ctx.fillText(state.warning.slice(95, 190), dataX + 14, warnBoxY + 64);
      }

      // Back Footer (MRZ & Postmark)
      const footerY = height - framePad - 70;
      ctx.fillStyle = '#ffffff';
      roundRect(framePad + 180, footerY, width - (framePad * 2) - 180, 70, 8);
      ctx.fill();
      ctx.strokeStyle = cardBorder;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = '#000000';
      ctx.font = `20px 'VT323', monospace`;
      ctx.fillText(DOM.dispMrzLine1.textContent, framePad + 200, footerY + 28);
      ctx.fillText(DOM.dispMrzLine2.textContent, framePad + 200, footerY + 54);

      // Postmark
      ctx.save();
      ctx.translate(framePad + 80, footerY + 35);
      ctx.rotate(0.2);
      ctx.strokeStyle = cardStamp;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 32, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = cardStamp;
      ctx.font = `900 8px 'Archivo Black', sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText('PLANET EARTH', 0, -12);
      ctx.font = `900 11px 'Archivo Black', sans-serif`;
      ctx.fillText('APPROVED', 0, 2);
      ctx.font = `800 7px 'JetBrains Mono', monospace`;
      ctx.fillText('DEPT OF VIBES', 0, 16);
      ctx.restore();

      // Draw Back Stickers
      state.stickersBack.forEach(stk => {
        ctx.save();
        ctx.translate((stk.x / 620) * width, (stk.y / 390) * height);
        ctx.rotate((stk.rot * Math.PI) / 180);
        ctx.font = `56px sans-serif`;
        ctx.fillText(stk.val, 0, 0);
        ctx.restore();
      });
    }
  }

  function downloadCanvasAsPng(canvas, filename) {
    const link = document.createElement('a');
    link.download = filename;
    link.href = canvas.toDataURL('image/png');
    link.click();
    showToast(`Downloaded ${filename}`, '📥');
  }

  function exportFrontSide() {
    playSfx('click');
    const canvas = DOM.exportCanvas;
    renderCardToCanvas('front', canvas, 1600, 1000);
    const cleanName = state.name.replace(/\s+/g, '_');
    downloadCanvasAsPng(canvas, `Human_ID_Front_${cleanName}.png`);
  }

  function exportBackSide() {
    playSfx('click');
    const canvas = DOM.exportCanvas;
    renderCardToCanvas('back', canvas, 1600, 1000);
    const cleanName = state.name.replace(/\s+/g, '_');
    downloadCanvasAsPng(canvas, `Human_ID_Back_${cleanName}.png`);
  }

  function exportDualPassSheet() {
    playSfx('click');
    const canvas = DOM.exportCanvas;
    const ctx = canvas.getContext('2d');

    const totalW = 2400;
    const totalH = 1600;
    canvas.width = totalW;
    canvas.height = totalH;

    // Background poster
    ctx.fillStyle = '#0e1117';
    ctx.fillRect(0, 0, totalW, totalH);

    // Subtle grid pattern
    ctx.strokeStyle = 'rgba(255,255,255,0.04)';
    ctx.lineWidth = 2;
    for (let x = 0; x < totalW; x += 60) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, totalH);
      ctx.stroke();
    }
    for (let y = 0; y < totalH; y += 60) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(totalW, y);
      ctx.stroke();
    }

    // Poster Header
    ctx.fillStyle = '#ffffff';
    ctx.font = `900 48px 'Archivo Black', sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText('PLANET EARTH // OFFICIAL HUMAN CITIZEN IDENTIFICATION', totalW / 2, 110);

    ctx.fillStyle = '#8b949e';
    ctx.font = `700 24px 'JetBrains Mono', monospace`;
    ctx.fillText(`PRODUCED FOR: ${state.name.toUpperCase()} // NO-CHIP EDITION`, totalW / 2, 160);

    // Offscreen single card canvases
    const cFront = document.createElement('canvas');
    const cBack = document.createElement('canvas');
    renderCardToCanvas('front', cFront, 1000, 630);
    renderCardToCanvas('back', cBack, 1000, 630);

    // Draw Front with shadow
    ctx.shadowColor = 'rgba(0,0,0,0.6)';
    ctx.shadowBlur = 40;
    ctx.shadowOffsetY = 20;
    ctx.drawImage(cFront, 140, 260);

    // Draw Back with shadow
    ctx.drawImage(cBack, 1260, 260);
    ctx.shadowColor = 'transparent';

    // Front / Back Subtitles
    ctx.fillStyle = '#58a6ff';
    ctx.font = `900 24px 'Archivo Black', sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText('▲ FRONT SIDE: OFFICIAL CITIZEN PROFILE', 640, 950);
    ctx.fillText('▲ BACK SIDE: GOOFY VIBE & REGULATIONS DOSSIER', 1760, 950);

    // Bottom Decorative Bar
    ctx.fillStyle = 'rgba(255,255,255,0.06)';
    ctx.fillRect(140, 1420, 2120, 90);
    ctx.fillStyle = '#c7d5e8';
    ctx.font = `700 20px 'JetBrains Mono', monospace`;
    ctx.fillText('GENUINE ORGANIC MEATBAG AUTHENTICATION • VERIFIED HUMAN STATUS • CERTIFIED SILLY', totalW / 2, 1475);

    const cleanName = state.name.replace(/\s+/g, '_');
    downloadCanvasAsPng(canvas, `Human_ID_DualPass_${cleanName}.png`);
  }

  async function copyToClipboard() {
    playSfx('click');
    const canvas = DOM.exportCanvas;
    const totalW = 1800;
    const totalH = 1200;
    canvas.width = totalW;
    canvas.height = totalH;

    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#0e1117';
    ctx.fillRect(0, 0, totalW, totalH);

    const cFront = document.createElement('canvas');
    const cBack = document.createElement('canvas');
    renderCardToCanvas('front', cFront, 750, 470);
    renderCardToCanvas('back', cBack, 750, 470);

    ctx.drawImage(cFront, 100, 360);
    ctx.drawImage(cBack, 950, 360);

    ctx.fillStyle = '#ffffff';
    ctx.font = `900 36px 'Archivo Black', sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText('PLANET EARTH // OFFICIAL HUMAN CITIZEN PASS', totalW / 2, 140);
    ctx.fillStyle = '#8b949e';
    ctx.font = `700 18px 'JetBrains Mono', monospace`;
    ctx.fillText(`CITIZEN: ${state.name.toUpperCase()} // NO-CHIP PASS`, totalW / 2, 190);

    try {
      canvas.toBlob(async (blob) => {
        if (!blob) {
          showToast('Failed to create image blob', '⚠️');
          return;
        }
        await navigator.clipboard.write([
          new ClipboardItem({ 'image/png': blob })
        ]);
        showToast('Dual Pass Copied to Clipboard!', '📋');
      });
    } catch (err) {
      showToast('Clipboard access denied. Try downloading PNG instead.', '⚠️');
    }
  }

  function printCard() {
    playSfx('click');
    window.print();
  }

  // =========================================================================
  // EVENT LISTENERS INITIALIZATION
  // =========================================================================
  function bindEventListeners() {
    // 3D Stage tilt & interaction
    DOM.stageViewport.addEventListener('mousemove', handleStageMouseMove);
    DOM.stageViewport.addEventListener('mouseleave', handleStageMouseLeave);

    // Flip controls
    DOM.cardFront.addEventListener('click', (e) => {
      if (!e.target.closest('.card-sticker-item')) flipCard('back');
    });
    DOM.cardBack.addEventListener('click', (e) => {
      if (!e.target.closest('.card-sticker-item')) flipCard('front');
    });

    DOM.btnViewFront.addEventListener('click', () => flipCard('front'));
    DOM.btnViewBack.addEventListener('click', () => flipCard('back'));
    DOM.btnStageFlip.addEventListener('click', () => flipCard());
    DOM.btnFlipCardTop.addEventListener('click', () => flipCard());

    // Dual view toggle
    DOM.btnViewDual.addEventListener('click', () => setDualMode(!state.isDualMode));
    DOM.btnToggleDualMode.addEventListener('click', () => setDualMode(!state.isDualMode));

    // Reset tilt
    DOM.btnResetTilt.addEventListener('click', () => {
      DOM.card3DWrapper.style.transform = `rotateX(0deg) rotateY(0deg)`;
      playSfx('click');
    });

    // Clear stickers
    DOM.btnClearStickers.addEventListener('click', clearAllStickers);
    DOM.btnClearStickersTab.addEventListener('click', clearAllStickers);

    // Audio toggle
    DOM.btnToggleAudio.addEventListener('click', () => {
      state.audioEnabled = !state.audioEnabled;
      DOM.audioIcon.textContent = state.audioEnabled ? '🔊' : '🔇';
      DOM.audioLabel.textContent = state.audioEnabled ? 'SFX: ON' : 'SFX: OFF';
      DOM.btnToggleAudio.classList.toggle('btn-audio-active', state.audioEnabled);
      showToast(`Audio Sound Effects: ${state.audioEnabled ? 'ON' : 'OFF'}`, state.audioEnabled ? '🔊' : '🔇');
    });

    // Randomize button
    DOM.btnRandomizeAll.addEventListener('click', randomizeEverything);

    // Dice buttons for individual randomizers
    document.querySelectorAll('.btn-dice').forEach(btn => {
      btn.addEventListener('click', () => {
        randomizeSingleField(btn.dataset.target);
      });
    });

    // Tab switching in studio sidebar
    document.querySelectorAll('.nav-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
        tab.classList.add('active');
        const paneId = tab.dataset.tab;
        const targetPane = document.getElementById(paneId);
        if (targetPane) targetPane.classList.add('active');

        // Auto flip card to match tab context
        if (paneId === 'tabDossier' && state.activeSide !== 'back' && !state.isDualMode) {
          flipCard('back');
        } else if (paneId === 'tabPersona' && state.activeSide !== 'front' && !state.isDualMode) {
          flipCard('front');
        }

        playSfx('click');
      });
    });

    // Inputs Sync (Tab 1)
    DOM.inputName.addEventListener('input', (e) => {
      state.name = e.target.value;
      syncAllCardFields();
    });
    DOM.inputAlias.addEventListener('input', (e) => {
      state.alias = e.target.value;
      syncAllCardFields();
    });
    DOM.inputSpecies.addEventListener('input', (e) => {
      state.species = e.target.value;
      syncAllCardFields();
    });
    DOM.inputBraincells.addEventListener('input', (e) => {
      state.braincells = e.target.value;
      syncAllCardFields();
    });
    DOM.inputDob.addEventListener('input', (e) => {
      state.dob = e.target.value;
      syncAllCardFields();
    });
    DOM.inputSpawnPoint.addEventListener('input', (e) => {
      state.spawnPoint = e.target.value;
      syncAllCardFields();
    });
    DOM.inputVibe.addEventListener('input', (e) => {
      state.vibe = e.target.value;
      syncAllCardFields();
    });
    DOM.inputTier.addEventListener('input', (e) => {
      state.tier = e.target.value;
      syncAllCardFields();
    });

    // Stamp selection
    document.querySelectorAll('.stamp-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        document.querySelectorAll('.stamp-chip').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        state.stampText = chip.dataset.stamp;
        state.stampSub = chip.dataset.sub;
        DOM.dispStampText.textContent = state.stampText;
        const stampSub = DOM.dispStamp.querySelector('.stamp-sub');
        if (stampSub) stampSub.textContent = state.stampSub;
        playSfx('stamp');
      });
    });

    // Signature buttons
    DOM.btnSigClear.addEventListener('click', clearSignaturePad);
    DOM.btnSigAuto.addEventListener('click', autoGenerateCursiveSignature);

    // Inputs Sync (Tab 2)
    DOM.inputSuperpower.addEventListener('input', (e) => {
      state.superpower = e.target.value;
      syncAllCardFields();
    });
    DOM.inputKryptonite.addEventListener('input', (e) => {
      state.kryptonite = e.target.value;
      syncAllCardFields();
    });
    DOM.inputHyperfixation.addEventListener('input', (e) => {
      state.hyperfixation = e.target.value;
      syncAllCardFields();
    });
    DOM.inputFuel.addEventListener('input', (e) => {
      state.fuel = e.target.value;
      syncAllCardFields();
    });
    DOM.inputScreenTime.addEventListener('input', (e) => {
      state.screenTime = e.target.value;
      syncAllCardFields();
    });
    DOM.inputEmergency.addEventListener('input', (e) => {
      state.emergency = e.target.value;
      syncAllCardFields();
    });
    DOM.inputWarning.addEventListener('input', (e) => {
      state.warning = e.target.value;
      syncAllCardFields();
    });
    DOM.inputBarcodeText.addEventListener('input', (e) => {
      state.barcodeText = e.target.value;
      syncAllCardFields();
    });

    // Themes & Textures (Tab 3)
    document.querySelectorAll('.theme-card').forEach(card => {
      card.addEventListener('click', () => {
        setTheme(card.dataset.theme);
      });
    });

    document.querySelectorAll('.texture-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        setTexture(chip.dataset.texture);
      });
    });

    DOM.colorCardBase.addEventListener('input', (e) => {
      state.customColors.base = e.target.value;
      updateCustomColors();
    });
    DOM.colorCardAccent.addEventListener('input', (e) => {
      state.customColors.accent = e.target.value;
      updateCustomColors();
    });
    DOM.colorCardText.addEventListener('input', (e) => {
      state.customColors.text = e.target.value;
      updateCustomColors();
    });
    DOM.colorCardStamp.addEventListener('input', (e) => {
      state.customColors.stamp = e.target.value;
      updateCustomColors();
    });

    // Photo Controls (Tab 4)
    DOM.photoDropzone.addEventListener('click', () => DOM.inputPhotoFile.click());
    DOM.inputPhotoFile.addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) {
        handlePhotoUpload(e.target.files[0]);
      }
    });

    DOM.photoDropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      DOM.photoDropzone.style.borderColor = '#58a6ff';
    });
    DOM.photoDropzone.addEventListener('dragleave', () => {
      DOM.photoDropzone.style.borderColor = 'var(--border-ui)';
    });
    DOM.photoDropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      DOM.photoDropzone.style.borderColor = 'var(--border-ui)';
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        handlePhotoUpload(e.dataTransfer.files[0]);
      }
    });

    DOM.sliderPhotoZoom.addEventListener('input', (e) => {
      state.photoZoom = parseInt(e.target.value, 10);
      DOM.lblZoomVal.textContent = `${state.photoZoom}%`;
      updatePhotoTransform();
    });
    DOM.sliderPanX.addEventListener('input', (e) => {
      state.photoPanX = parseInt(e.target.value, 10);
      updatePhotoTransform();
    });
    DOM.sliderPanY.addEventListener('input', (e) => {
      state.photoPanY = parseInt(e.target.value, 10);
      updatePhotoTransform();
    });

    document.querySelectorAll('.filter-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        setPhotoFilter(chip.dataset.filter);
      });
    });

    // Sticker Target Selector (Tab 5)
    DOM.btnStickerTargetFront.addEventListener('click', () => {
      state.stickerTarget = 'front';
      DOM.btnStickerTargetFront.classList.add('active');
      DOM.btnStickerTargetBack.classList.remove('active');
      if (state.activeSide !== 'front' && !state.isDualMode) flipCard('front');
      playSfx('click');
    });
    DOM.btnStickerTargetBack.addEventListener('click', () => {
      state.stickerTarget = 'back';
      DOM.btnStickerTargetBack.classList.add('active');
      DOM.btnStickerTargetFront.classList.remove('active');
      if (state.activeSide !== 'back' && !state.isDualMode) flipCard('back');
      playSfx('click');
    });

    // Export buttons (Tab 6)
    DOM.btnExportDual.addEventListener('click', exportDualPassSheet);
    DOM.btnExportFront.addEventListener('click', exportFrontSide);
    DOM.btnExportBack.addEventListener('click', exportBackSide);
    DOM.btnClipboardCopy.addEventListener('click', copyToClipboard);
    DOM.btnPrintCard.addEventListener('click', printCard);
    DOM.btnQuickExport.addEventListener('click', () => {
      // Switch to export tab
      const exportTabBtn = document.querySelector('.nav-tab[data-tab="tabExport"]');
      if (exportTabBtn) exportTabBtn.click();
    });

    // Keyboard Shortcuts
    window.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.code === 'Space') {
        e.preventDefault();
        flipCard();
      } else if (e.key === 'r' || e.key === 'R') {
        randomizeEverything();
      }
    });
  }

  // =========================================================================
  // INITIALIZATION ON LOAD
  // =========================================================================
  function init() {
    renderAvatarPresets();
    renderStickerTray();
    initSignaturePad();
    bindEventListeners();

    // Set initial photo to Tyler CMIYGL preset
    const initialAvatar = AVATAR_PRESETS[0];
    setPhotoSource(svgToDataUrl(initialAvatar.svg));

    // Initial fields sync
    syncAllCardFields();

    console.log('Human ID Generator initialized successfully.');
  }

  window.addEventListener('DOMContentLoaded', init);
})();
