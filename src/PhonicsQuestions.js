export const phonicsTopics = {
  basicPhonics: {
    title: 'Basic Phonics',
    icon: '🔤',
    unit: 'phonics',
    type: 'phonics'
  },
  advancedPhonics: {
    title: 'Advanced Phonics',
    icon: '🔡',
    unit: 'phonics',
    type: 'phonics'
  }
}

export function isPhonicsTopic(id) {
  return Object.hasOwn(phonicsTopics, id)
}

function shuffle(array) {
  const result = [...array]

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }

  return result
}

// BASIC PHONICS PICTURE WORDS

export const basicWords = [
  ['apple', '🍎'],
  ['ball', '⚽'],
  ['cat', '🐱'],
  ['dog', '🐶'],
  ['egg', '🥚'],
  ['fish', '🐟'],
  ['goat', '🐐'],
  ['hat', '🎩'],
  ['igloo', '🧊'],
  ['jam', '🍓'],
  ['kite', '🪁'],
  ['lion', '🦁'],
  ['moon', '🌙'],
  ['nose', '👃'],
  ['octopus', '🐙'],
  ['pig', '🐷'],
  ['queen', '👸'],
  ['rabbit', '🐰'],
  ['sun', '☀️'],
  ['tiger', '🐯'],
  ['umbrella', '☂️'],
  ['van', '🚐'],
  ['web', '🕸️'],
  ['yo-yo', '🪀'],
  ['zebra', '🦓']
]

export const cvcWords = [
  ['cat', '🐱'],
  ['dog', '🐶'],
  ['pig', '🐷'],
  ['sun', '☀️'],
  ['hat', '🎩'],
  ['pen', '🖊️'],
  ['bus', '🚌'],
  ['cup', '☕'],
  ['bed', '🛏️'],
  ['fox', '🦊'],
  ['bat', '🦇'],
  ['rat', '🐀'],
  ['hen', '🐔'],
  ['bug', '🐛'],
  ['web', '🕸️'],
  ['net', '🥅'],
  ['box', '📦'],
  ['bag', '👜'],
  ['fan', '🪭'],
  ['nut', '🥜'],
  ['map', '🗺️'],
  ['key', '🔑'],
  ['pot', '🍲'],
  ['jet', '✈️']
].filter(([word]) =>
  /^[bcdfghjklmnpqrstvwxyz][aeiou][bcdfghjklmnpqrstvwxyz]$/.test(word)
)

const rhymeGroups = [
  ['cat', 'hat', 'bat', 'rat', 'mat', 'sat'],
  ['dog', 'log', 'fog', 'hog'],
  ['pen', 'hen', 'ten', 'men'],
  ['pig', 'big', 'dig', 'wig'],
  ['sun', 'fun', 'run', 'bun'],
  ['bed', 'red', 'fed', 'led'],
  ['cup', 'pup', 'up'],
  ['box', 'fox', 'socks'],
  ['cake', 'lake', 'make', 'take'],
  ['ball', 'wall', 'fall', 'tall'],
  ['light', 'night', 'right', 'bright'],
  ['boat', 'coat', 'goat'],
  ['moon', 'soon', 'spoon'],
  ['bee', 'tree', 'three', 'free'],
  ['book', 'look', 'cook', 'hook']
]

// COMMON CONSONANT DIGRAPHS

const commonPatterns = {
  sh: [
    'ship', 'shop', 'shell', 'shark',
    'fish', 'dish', 'brush', 'wash'
  ],
  ch: [
    'chair', 'cheese', 'chicken', 'cherry',
    'church', 'lunch', 'beach', 'peach'
  ],
  th: [
    'thin', 'thick', 'thumb', 'three',
    'bath', 'teeth', 'this', 'that'
  ],
  wh: [
    'whale', 'wheel', 'white', 'whistle',
    'when', 'where', 'what', 'which'
  ],
  ck: [
    'duck', 'sock', 'clock', 'rock',
    'neck', 'back', 'kick', 'stick'
  ],
  ng: [
    'ring', 'king', 'sing', 'wing',
    'long', 'song', 'strong', 'bring'
  ]
}

// HARDER CONSONANT PATTERNS AND BLENDS

const mediumPatterns = {
  ph: [
    'phone', 'photo', 'elephant',
    'dolphin', 'alphabet', 'graph'
  ],
  gh: [
    'ghost', 'laugh', 'cough',
    'night', 'light', 'right'
  ],
  kn: [
    'knee', 'knife', 'knock',
    'knot', 'know', 'knight'
  ],
  wr: [
    'write', 'wrong', 'wrist',
    'wrap', 'wreck', 'wrote'
  ],
  bl: ['black', 'blue', 'blanket', 'block'],
  cl: ['clap', 'clock', 'cloud', 'clean'],
  fl: ['flag', 'flower', 'fly', 'floor'],
  gl: ['glass', 'glove', 'glue', 'globe'],
  br: ['bread', 'brush', 'brick', 'brown'],
  cr: ['crab', 'crown', 'cry', 'cream'],
  dr: ['drum', 'dress', 'drink', 'dragon'],
  fr: ['frog', 'fruit', 'fridge', 'friend'],
  gr: ['grass', 'grape', 'green', 'grow'],
  pr: ['prize', 'prince', 'print', 'proud'],
  tr: ['train', 'tree', 'truck', 'track'],
  st: ['star', 'stone', 'stop', 'stick'],
  sp: ['spoon', 'spider', 'spin', 'spot'],
  sk: ['skate', 'skip', 'skin', 'sky'],
  str: ['street', 'strong', 'string', 'stripe'],
  spr: ['spring', 'spray', 'spread', 'sprout'],
  scr: ['screen', 'scratch', 'scrub', 'scream']
}

// VOWEL PATTERNS

const hardPatterns = {
  ai: ['rain', 'train', 'snail', 'tail', 'paint'],
  ay: ['day', 'play', 'stay', 'tray', 'way'],
  ee: ['bee', 'tree', 'feet', 'green', 'sheep'],
  ea: ['beach', 'leaf', 'bread', 'head', 'great'],
  oo: ['moon', 'book', 'food', 'foot', 'spoon'],
  oi: ['coin', 'soil', 'boil', 'oil', 'point'],
  oy: ['boy', 'toy', 'joy', 'enjoy', 'royal'],
  ou: ['house', 'mouse', 'cloud', 'soup', 'young'],
  ow: ['cow', 'snow', 'flower', 'grow', 'brown'],
  oa: ['boat', 'coat', 'goat', 'road', 'soap'],
  igh: ['night', 'light', 'right', 'bright', 'high'],
  eigh: ['eight', 'weight', 'neighbour', 'weigh'],
  ough: ['rough', 'though', 'through', 'cough'],
  au: ['August', 'autumn', 'sauce', 'pause'],
  aw: ['draw', 'straw', 'paw', 'claw'],
  ar: ['car', 'star', 'farm', 'park'],
  or: ['fork', 'horse', 'corn', 'storm'],
  er: ['her', 'fern', 'term', 'person'],
  ir: ['bird', 'girl', 'shirt', 'first'],
  ur: ['turn', 'burn', 'hurt', 'nurse']
}

const splitPatterns = [
  ['a_e', 'cake'],
  ['a_e', 'snake'],
  ['a_e', 'plane'],
  ['i_e', 'kite'],
  ['i_e', 'bike'],
  ['i_e', 'time'],
  ['o_e', 'home'],
  ['o_e', 'nose'],
  ['o_e', 'rope'],
  ['u_e', 'cube'],
  ['u_e', 'tube'],
  ['u_e', 'cute'],
  ['e_e', 'these'],
  ['e_e', 'theme']
]

// PICTURES FOR ADVANCED WORDS

const wordPictures = {
  ship: '🚢',
  shell: '🐚',
  shark: '🦈',
  fish: '🐟',
  brush: '🖌️',
  chair: '🪑',
  cheese: '🧀',
  chicken: '🐔',
  cherry: '🍒',
  church: '⛪',
  beach: '🏖️',
  peach: '🍑',
  thumb: '👍',
  three: '3️⃣',
  bath: '🛁',
  teeth: '🦷',
  whale: '🐋',
  wheel: '🛞',
  duck: '🦆',
  sock: '🧦',
  clock: '🕒',
  rock: '🪨',
  ring: '💍',
  king: '🤴',
  phone: '📱',
  elephant: '🐘',
  dolphin: '🐬',
  ghost: '👻',
  knife: '🔪',
  knot: '🪢',
  cloud: '☁️',
  flag: '🚩',
  flower: '🌷',
  glove: '🧤',
  globe: '🌍',
  bread: '🍞',
  brick: '🧱',
  crab: '🦀',
  crown: '👑',
  drum: '🥁',
  dress: '👗',
  dragon: '🐉',
  frog: '🐸',
  grass: '🌱',
  grape: '🍇',
  train: '🚂',
  tree: '🌳',
  truck: '🚚',
  star: '⭐',
  spoon: '🥄',
  spider: '🕷️',
  rain: '🌧️',
  snail: '🐌',
  bee: '🐝',
  sheep: '🐑',
  leaf: '🍃',
  moon: '🌙',
  book: '📕',
  foot: '🦶',
  coin: '🪙',
  boy: '👦',
  house: '🏠',
  mouse: '🐭',
  cow: '🐄',
  snow: '❄️',
  boat: '⛵',
  coat: '🧥',
  goat: '🐐',
  road: '🛣️',
  soap: '🧼',
  eight: '8️⃣',
  car: '🚗',
  fork: '🍴',
  horse: '🐎',
  corn: '🌽',
  bird: '🐦',
  girl: '👧',
  shirt: '👕',
  cake: '🍰',
  snake: '🐍',
  plane: '✈️',
  kite: '🪁',
  bike: '🚲',
  nose: '👃',
  rope: '🪢'
}

// QUESTION GENERATOR

export function makePhonicsQuestions(
  id,
  difficulty = 'mixed'
) {
  const questions = []

  function add(prompt, answer, wrong, level, picture) {
    const distractors = shuffle(
      [...new Set(wrong)].filter(x => x !== answer)
    ).slice(0, 3)

    if (distractors.length !== 3) return

    questions.push({
      prompt,
      answer,
      choices: shuffle([answer, ...distractors]),
      difficulty: level,
      picture
    })
  }

  const alphabet = 'abcdefghijklmnopqrstuvwxyz'.split('')
  const vowels = ['a', 'e', 'i', 'o', 'u']

  if (id === 'basicPhonics') {
    basicWords
      .filter(([word]) => !['igloo', 'jam'].includes(word))
      .forEach(([word, picture]) => {
        add(
          'Choose the first letter.',
          word[0],
          alphabet,
          'easy',
          picture
        )

        add(
          'Which letter does ' + word + ' begin with?',
          word[0],
          alphabet,
          'easy'
        )
      })

    alphabet.forEach(letter => {
      add(
        'Choose the lowercase letter for ' +
          letter.toUpperCase() + '.',
        letter,
        alphabet,
        'easy'
      )
    })

    cvcWords.forEach(([word, picture]) => {
      add(
        'Complete the word: ' + word[0] + '_' + word[2],
        word[1],
        vowels,
        'medium',
        picture
      )

      add(
        'Choose the correct word.',
        word,
        cvcWords.map(x => x[0]),
        'medium',
        picture
      )

      add(
        'Complete the word: _' + word.slice(1),
        word[0],
        alphabet,
        'medium',
        picture
      )

      add(
        'Complete the word: ' + word.slice(0, 2) + '_',
        word[2],
        alphabet,
        'hard',
        picture
      )

      add(
        'Choose the last letter of ' + word + '.',
        word[2],
        alphabet,
        'hard'
      )
    })

    rhymeGroups.forEach((group, index) => {
      const wrong = rhymeGroups
        .filter((_, i) => i !== index)
        .flat()

      group.forEach((word, i) => {
        const answer = group[(i + 1) % group.length]

        add(
          'Which word rhymes with ' + word + '?',
          answer,
          wrong,
          'hard'
        )
      })
    })
  }

  if (id === 'advancedPhonics') {
    function addPatterns(patterns, level) {
      const entries = Object.entries(patterns)

      entries.forEach(([pattern, words]) => {
        words.forEach(word => {
          const picture = wordPictures[word]

          add(
            'Which word contains ' + pattern + '?',
            word,
            entries
              .filter(([p]) => p !== pattern)
              .flatMap(([, list]) => list)
              .filter(w => !w.toLowerCase().includes(pattern)),
            level
          )

          add(
            'Which letter pattern is in ' + word + '?',
            pattern,
            Object.keys(patterns).filter(
              p => !word.toLowerCase().includes(p)
            ),
            level
          )

          if (picture) {
            const missing = word.replace(pattern, '__')

            if (missing !== word) {
              add(
                'Complete the word: ' + missing,
                pattern,
                Object.keys(patterns).filter(
                  p => p.length === pattern.length
                ),
                level,
                picture
              )
            }
          }
        })
      })
    }

    addPatterns(commonPatterns, 'easy')
    addPatterns(mediumPatterns, 'medium')
    addPatterns(hardPatterns, 'hard')

    splitPatterns.forEach(([pattern, word]) => {
      add(
        'Which split digraph is in ' + word + '?',
        pattern,
        ['a_e', 'e_e', 'i_e', 'o_e', 'u_e'],
        'hard'
      )
    })

    const soundQuestions = [
      ['Which word has the same ch sound as school?',
        'chorus', ['chair', 'chef', 'cheese']],

      ['Which word has the same ch sound as chef?',
        'machine', ['chair', 'school', 'cheese']],

      ['Which word has the same ch sound as chair?',
        'cheese', ['school', 'chef', 'chorus']],

      ['Which word has the same gh sound as laugh?',
        'cough', ['ghost', 'night', 'light']],

      ['Which word has a silent gh?',
        'night', ['laugh', 'ghost', 'cough']],

      ['Which word has the same ph sound as phone?',
        'photo', ['ghost', 'ship', 'chair']],

      ['Which word has the same oo sound as moon?',
        'food', ['book', 'foot', 'cook']],

      ['Which word has the same oo sound as book?',
        'cook', ['moon', 'food', 'pool']],

      ['Which word has a different oo sound?',
        'book', ['moon', 'food', 'pool']],

      ['Which word has the same ea sound as beach?',
        'leaf', ['bread', 'head', 'great']],

      ['Which word has the same ea sound as bread?',
        'head', ['beach', 'leaf', 'great']],

      ['Which word has a different ea sound?',
        'bread', ['beach', 'leaf', 'sea']],

      ['Which word has the same ow sound as cow?',
        'brown', ['snow', 'grow', 'show']],

      ['Which word has the same ow sound as snow?',
        'grow', ['cow', 'brown', 'flower']],

      ['Which word has the same ou sound as house?',
        'mouse', ['soup', 'young', 'touch']],

      ['Which word has the same sound as coin?',
        'boy', ['boat', 'bee', 'cow']],

      ['Which word rhymes with eight?',
        'weight', ['night', 'light', 'feet']],

      ['Which word rhymes with rough?',
        'tough', ['though', 'through', 'bough']],

      ['Which word rhymes with though?',
        'snow', ['rough', 'through', 'cow']],

      ['Which word rhymes with through?',
        'blue', ['rough', 'though', 'cow']],

      ['Which word has a silent k?',
        'knife', ['kite', 'king', 'kick']],

      ['Which word has a silent w?',
        'write', ['white', 'wheel', 'wet']],

      ['Which word has a different beginning sound?',
        'thin', ['this', 'that', 'these']],

      ['Which word has a different beginning sound?',
        'chef', ['chair', 'cheese', 'chicken']]
    ]

    soundQuestions.forEach(([prompt, answer, wrong]) => {
      add(prompt, answer, wrong, 'hard')
    })
  }

  return shuffle(
    difficulty === 'mixed'
      ? questions
      : questions.filter(q => q.difficulty === difficulty)
  )
}

export function makePhonicsBoard(
  id,
  difficulty = 'mixed'
) {
  const questions = makePhonicsQuestions(id, difficulty)

  const selected = Array.from(
    { length: 30 },
    (_, i) => questions[i % questions.length]
  )

  return {
    title: phonicsTopics[id].title,
    subtitle: 'Complete the phonics challenge!',
    question: 'Choose the correct answer',
    words: selected.map(() => '?'),
    sentences: selected.map(q =>
      (q.picture ? q.picture + ' ' : '') +
      q.prompt + '\n' + q.choices.join(' / ')
    ),
    answers: selected.map(q => q.answer),
    pictures: selected.map(q => q.picture || null)
  }
}

export function makePhonicsMemory(
  id,
  difficulty = 'mixed'
) {
  const count = difficulty === 'easy'
    ? 6
    : difficulty === 'hard'
      ? 16
      : 10

  let pool

  if (id === 'basicPhonics') {
    pool = difficulty === 'easy'
      ? basicWords.filter(
          ([word]) => !['igloo', 'jam'].includes(word)
        )
      : cvcWords
  } else {
    const patterns = difficulty === 'easy'
      ? commonPatterns
      : difficulty === 'medium'
        ? mediumPatterns
        : difficulty === 'hard'
          ? hardPatterns
          : {
              ...commonPatterns,
              ...mediumPatterns,
              ...hardPatterns
            }

    pool = Object.values(patterns)
      .flat()
      .filter(word => wordPictures[word])
      .map(word => [word, wordPictures[word]])
  }

  const usedWords = new Set()
  const usedPictures = new Set()

  const selected = shuffle(pool).filter(
    ([word, picture]) => {
      if (
        usedWords.has(word) ||
        usedPictures.has(picture)
      ) return false

      usedWords.add(word)
      usedPictures.add(picture)

      return true
    }
  ).slice(0, count)

  return shuffle(
    selected.flatMap(([word, picture], i) => [
      {
        id: `word-${i}`,
        pair: i,
        text: word,
        isPicture: false
      },
      {
        id: `picture-${i}`,
        pair: i,
        text: picture,
        isPicture: true
      }
    ])
  )
}


export function makePhonicsTrain(
  id,
  difficulty = 'mixed'
) {
  let pool = []

  if (id === 'basicPhonics') {
    const words = difficulty === 'easy'
      ? cvcWords.filter(([word]) => word.length === 3)
      : difficulty === 'medium'
        ? cvcWords
        : [...cvcWords, ...basicWords.filter(
            ([word]) =>
              word.length >= 4 &&
              word.length <= 8 &&
              !['igloo', 'jam', 'yo-yo'].includes(word)
          )]

    pool = words.map(([word, picture]) => ({
      word,
      picture,
      parts: word.split('')
    }))
  }

  if (id === 'advancedPhonics') {
    const patterns = difficulty === 'easy'
      ? commonPatterns
      : difficulty === 'medium'
        ? mediumPatterns
        : difficulty === 'hard'
          ? hardPatterns
          : {
              ...commonPatterns,
              ...mediumPatterns,
              ...hardPatterns
            }

    Object.entries(patterns).forEach(
      ([pattern, words]) => {
        words.forEach(word => {
          const picture = wordPictures[word]
          const index = word.indexOf(pattern)

          if (!picture || index < 0) return

          const parts = [
            ...word.slice(0, index).split(''),
            pattern,
            ...word.slice(
              index + pattern.length
            ).split('')
          ]

          pool.push({
            word,
            picture,
            parts
          })
        })
      }
    )
  }

  const used = new Set()

  return shuffle(pool).filter(item => {
    if (used.has(item.word)) return false
    used.add(item.word)
    return true
  }).slice(0, 8)
}
