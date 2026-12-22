import {
  makePastSimpleQuestions,
  makePastSimpleBoard,
  makePastSimpleMemory,
  makePastSimpleTrain
} from './PastSimpleQuestions.js'

// ==========================================
// TENSE TOPICS
// ==========================================

export const tenseTopics = {
  pastTense: {
    title: 'Past Simple',
    icon: '📅',
    type: 'tense',
    unit: 'past simple'
  },

  presentSimple: {
    title: 'Present Simple',
    icon: '📅',
    type: 'tense',
    unit: 'present simple'
  },

  presentContinuous: {
    title: 'Present Continuous',
    icon: '🏃',
    type: 'tense',
    unit: 'present continuous'
  }
}

// ==========================================
// DIFFICULTY LEVELS
// ==========================================

export const difficultyLevels = [
  { id: 'easy', label: 'Easy' },
  { id: 'medium', label: 'Medium' },
  { id: 'hard', label: 'Hard' },
  { id: 'mixed', label: 'Mixed' }
]

// ==========================================
// SHARED VERB BANK
// Base verb, third person, -ing form,
// sentence ending, picture
// ==========================================

export const tenseVerbs = [
  ['play', 'plays', 'playing', 'football', '⚽'],
  ['eat', 'eats', 'eating', 'an apple', '🍎'],
  ['drink', 'drinks', 'drinking', 'water', '🥤'],
  ['read', 'reads', 'reading', 'a book', '📖'],
  ['write', 'writes', 'writing', 'a letter', '✍️'],
  ['run', 'runs', 'running', 'in the park', '🏃'],
  ['swim', 'swims', 'swimming', 'in the pool', '🏊'],
  ['walk', 'walks', 'walking', 'to school', '🚶'],
  ['sing', 'sings', 'singing', 'a song', '🎤'],
  ['dance', 'dances', 'dancing', 'on the stage', '💃'],
  ['cook', 'cooks', 'cooking', 'dinner', '🍳'],
  ['sleep', 'sleeps', 'sleeping', 'in bed', '😴'],
  ['draw', 'draws', 'drawing', 'a picture', '🎨'],
  ['jump', 'jumps', 'jumping', 'over a rope', '🪢'],
  ['wash', 'washes', 'washing', 'the dishes', '🧽'],
  ['watch', 'watches', 'watching', 'television', '📺'],
  ['clean', 'cleans', 'cleaning', 'the room', '🧹'],
  ['ride', 'rides', 'riding', 'a bicycle', '🚲'],
  ['study', 'studies', 'studying', 'English', '📚'],
  ['brush', 'brushes', 'brushing', 'their teeth', '🪥'],
  ['go', 'goes', 'going', 'to the market', '🛒'],
  ['do', 'does', 'doing', 'homework', '📝'],
  ['make', 'makes', 'making', 'a cake', '🎂'],
  ['fly', 'flies', 'flying', 'a kite', '🪁'],
  ['carry', 'carries', 'carrying', 'a bag', '🎒'],
  ['cry', 'cries', 'crying', 'quietly', '😢'],
  ['fix', 'fixes', 'fixing', 'a bicycle', '🔧'],
  ['teach', 'teaches', 'teaching', 'English', '👨‍🏫'],
  ['drive', 'drives', 'driving', 'a car', '🚗'],
  ['sit', 'sits', 'sitting', 'on a chair', '🪑'],
  ['shop', 'shops', 'shopping', 'at the mall', '🛍️'],
  ['stop', 'stops', 'stopping', 'at the crossing', '🛑'],
  ['clap', 'claps', 'clapping', 'their hands', '👏'],
  ['dig', 'digs', 'digging', 'a hole', '⛏️'],
  ['cut', 'cuts', 'cutting', 'some paper', '✂️'],
  ['tie', 'ties', 'tying', 'a rope', '🪢'],
  ['lie', 'lies', 'lying', 'on the sofa', '🛋️'],
  ['travel', 'travels', 'travelling', 'by train', '🚆'],
  ['prepare', 'prepares', 'preparing', 'a meal', '🍲'],
  ['practise', 'practises', 'practising', 'the piano', '🎹']
]

// ==========================================
// HELPER FUNCTIONS
// ==========================================

export function isTenseTopic(topicId) {
  return Object.prototype.hasOwnProperty.call(
    tenseTopics,
    topicId
  )
}

function shuffleTense(array) {
  const result = [...array]

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))

    ;[result[i], result[j]] = [
      result[j],
      result[i]
    ]
  }

  return result
}

const subjects = [
  { text: 'I', singular: false, be: 'am', possessive: 'my' },
  { text: 'You', singular: false, be: 'are', possessive: 'your' },
  { text: 'He', singular: true, be: 'is', possessive: 'his' },
  { text: 'She', singular: true, be: 'is', possessive: 'her' },
  { text: 'We', singular: false, be: 'are', possessive: 'our' },
  { text: 'They', singular: false, be: 'are', possessive: 'their' },
  { text: 'Tom', singular: true, be: 'is', possessive: 'his' },
  { text: 'Anna', singular: true, be: 'is', possessive: 'her' },
  { text: 'The children', singular: false, be: 'are', possessive: 'their' },
  { text: 'My brother', singular: true, be: 'is', possessive: 'his' },
  { text: 'My friends', singular: false, be: 'are', possessive: 'their' }
]

const simpleSignals = [
  'every day',
  'every morning',
  'every week',
  'on Mondays',
  'every afternoon'
]

const continuousSignals = [
  'now',
  'right now',
  'at the moment'
]

function getSentenceEnding(ending, subject) {
  return ending
    .replace('their teeth', `${subject.possessive} teeth`)
    .replace('their hands', `${subject.possessive} hands`)
}

function getLowerSubject(name) {
  if (['I', 'Tom', 'Anna'].includes(name)) {
    return name
  }

  return name.toLowerCase()
}

function capitalise(word) {
  return word[0].toUpperCase() + word.slice(1)
}

// ==========================================
// PRESENT SIMPLE QUESTION GENERATOR
// ==========================================

export function makePresentSimpleQuestions(
  difficulty = 'mixed'
) {
  const questions = []

  function add(level, prompt, answer, choices, picture = null) {
    questions.push({
      level,
      prompt,
      answer,
      choices: shuffleTense(
        [...new Set([answer, ...choices])]
      ),
      picture
    })
  }

  tenseVerbs.forEach(([base, third, ing, ending, picture], i) => {

    const subject = subjects[i % subjects.length]
    const name = subject.text

    const verb = subject.singular ? third : base
    const wrongVerb = subject.singular ? base : third

    const auxiliary = subject.singular ? 'does' : 'do'
    const negative = subject.singular ? "doesn't" : "don't"
    const wrongNegative = subject.singular ? "don't" : "doesn't"

    const signal = simpleSignals[i % simpleSignals.length]

    const object = getSentenceEnding(ending, subject)

    const lowerSubject = getLowerSubject(name)

    const capitalAux = capitalise(auxiliary)

    // ======================================
    // EASY QUESTIONS
    // ======================================

    // 1. Third-person verb forms

    add(
      'easy',
      `He / She / It + ${base}`,
      third,
      [base, ing, `to ${base}`]
    )

    // 2. Subject-verb agreement

    add(
      'easy',
      `${name} ______ ${object} ${signal}.`,
      verb,
      [wrongVerb, ing, `to ${base}`]
    )

    // 3. Picture and sentence questions

    add(
      'easy',
      `${name} ______ ${object} ${signal}.`,
      verb,
      [wrongVerb, ing, `to ${base}`],
      picture
    )

    // 4. Base verb identification

    add(
      'easy',
      `What is the base form of "${third}"?`,
      base,
      [third, ing, `to ${base}`]
    )

    // ======================================
    // MEDIUM QUESTIONS
    // ======================================

    // 5. Negative sentences

    add(
      'medium',
      `${name} ______ ${base} ${object}.`,
      negative,
      [wrongNegative, "isn't", "aren't"]
    )

    // 6. Do or does questions

    add(
      'medium',
      `______ ${lowerSubject} ${base} ${object}?`,
      capitalAux,
      [
        subject.singular ? 'Do' : 'Does',
        'Is',
        'Are'
      ]
    )

    // 7. Verb after do or does

    add(
      'medium',
      `${capitalAux} ${lowerSubject} ______ ${object}?`,
      base,
      [third, ing, `to ${base}`]
    )

    // 8. Verb after a negative

    add(
      'medium',
      `${name} ${negative} ______ ${object}.`,
      base,
      [third, ing, `to ${base}`]
    )

    // ======================================
    // HARD QUESTIONS
    // ======================================

    // 9. Choose the correct sentence

    add(
      'hard',
      'Which sentence is correct?',
      `${name} ${verb} ${object}.`,
      [
        `${name} ${wrongVerb} ${object}.`,
        `${name} ${ing} ${object}.`,
        `${name} to ${base} ${object}.`
      ]
    )

    // 10. Correct the mistake

    add(
      'hard',
      `Correct the verb: ${name} ${wrongVerb} ${object}.`,
      verb,
      [wrongVerb, ing, `to ${base}`]
    )

    // 11. Change to a negative sentence

    add(
      'hard',
      `Make negative: ${name} ${verb} ${object}.`,
      `${name} ${negative} ${base} ${object}.`,
      [
        `${name} ${wrongNegative} ${base} ${object}.`,
        `${name} ${negative} ${third} ${object}.`,
        `${name} ${negative} ${ing} ${object}.`
      ]
    )

    // 12. Change to a question

    add(
      'hard',
      `Make a question: ${name} ${verb} ${object}.`,
      `${capitalAux} ${lowerSubject} ${base} ${object}?`,
      [
        `${subject.singular ? 'Do' : 'Does'} ${lowerSubject} ${base} ${object}?`,
        `${capitalAux} ${lowerSubject} ${third} ${object}?`,
        `${capitalAux} ${lowerSubject} ${ing} ${object}?`
      ]
    )
  })

  // ========================================
  // SIGNAL WORD QUESTIONS
  // ========================================

  const signals = [
    'always',
    'usually',
    'often',
    'sometimes',
    'every day',
    'every week',
    'on Mondays',
    'every morning'
  ]

  signals.forEach(signal => {
    add(
      'medium',
      'Which is a common Present Simple signal word?',
      signal,
      ['yesterday', 'last week', 'two days ago']
    )
  })

  const filtered = difficulty === 'mixed'
    ? questions
    : questions.filter(q => q.level === difficulty)

  return shuffleTense(filtered)
}

// ==========================================
// PRESENT CONTINUOUS QUESTION GENERATOR
// ==========================================

export function makePresentContinuousQuestions(
  difficulty = 'mixed'
) {
  const questions = []

  function add(level, prompt, answer, choices, picture = null) {
    questions.push({
      level,
      prompt,
      answer,
      choices: shuffleTense(
        [...new Set([answer, ...choices])]
      ),
      picture
    })
  }

  tenseVerbs.forEach(([base, third, ing, ending, picture], i) => {

    const subject = subjects[i % subjects.length]
    const name = subject.text
    const be = subject.be

    const signal =
      continuousSignals[i % continuousSignals.length]

    const object = getSentenceEnding(ending, subject)

    const lowerSubject = getLowerSubject(name)

    const capitalBe = capitalise(be)

    const wrongBe =
      be === 'is' ? 'are' : 'is'

    // ======================================
    // EASY QUESTIONS
    // ======================================

    // 1. Verb-ing forms

    add(
      'easy',
      `What is the -ing form of "${base}"?`,
      ing,
      [base, third, `to ${base}`]
    )

    // 2. Am, is or are

    add(
      'easy',
      `${name} ______ ${ing} ${object}.`,
      be,
      ['am', 'is', 'are', 'be']
    )

    // 3. Complete the sentence

    add(
      'easy',
      `${name} ${be} ______ ${object} ${signal}.`,
      ing,
      [base, third, `to ${base}`]
    )

    // 4. Picture questions

    add(
      'easy',
      `${name} ______ ${object} ${signal}.`,
      `${be} ${ing}`,
      [
        `${wrongBe} ${ing}`,
        `${be} ${base}`,
        `${be} ${third}`
      ],
      picture
    )

    // ======================================
    // MEDIUM QUESTIONS
    // ======================================

    // 5. Negative sentences

    add(
      'medium',
      `${name} ______ ${ing} ${object}. (Negative)`,
      `${be} not`,
      [
        `${wrongBe} not`,
        'do not',
        'does not'
      ]
    )

    // 6. Question formation

    add(
      'medium',
      `______ ${lowerSubject} ${ing} ${object}?`,
      capitalBe,
      ['Am', 'Is', 'Are', 'Do']
    )

    // 7. Verb forms in questions

    add(
      'medium',
      `${capitalBe} ${lowerSubject} ______ ${object}?`,
      ing,
      [base, third, `to ${base}`]
    )

    // 8. Verb forms in negative sentences

    add(
      'medium',
      `${name} ${be} not ______ ${object}.`,
      ing,
      [base, third, `to ${base}`]
    )

    // ======================================
    // HARD QUESTIONS
    // ======================================

    // 9. Choose the correct sentence

    add(
      'hard',
      'Which sentence is correct?',
      `${name} ${be} ${ing} ${object}.`,
      [
        `${name} ${wrongBe} ${ing} ${object}.`,
        `${name} ${be} ${base} ${object}.`,
        `${name} ${ing} ${object}.`
      ]
    )

    // 10. Correct the mistake

    add(
      'hard',
      `Correct the helping verb: ${name} ${wrongBe} ${ing} ${object}.`,
      be,
      [wrongBe, 'do', 'does']
    )

    // 11. Change to a negative sentence

    add(
      'hard',
      `Make negative: ${name} ${be} ${ing} ${object}.`,
      `${name} ${be} not ${ing} ${object}.`,
      [
        `${name} ${wrongBe} not ${ing} ${object}.`,
        `${name} ${be} not ${base} ${object}.`,
        `${name} does not ${ing} ${object}.`
      ]
    )

    // 12. Change to a question

    add(
      'hard',
      `Make a question: ${name} ${be} ${ing} ${object}.`,
      `${capitalBe} ${lowerSubject} ${ing} ${object}?`,
      [
        `${capitalise(wrongBe)} ${lowerSubject} ${ing} ${object}?`,
        `${capitalBe} ${lowerSubject} ${base} ${object}?`,
        `Do ${lowerSubject} ${ing} ${object}?`
      ]
    )
  })

  // ========================================
  // SIGNAL WORD QUESTIONS
  // ========================================

  const signals = [
    'now',
    'right now',
    'at the moment',
    'currently',
    'Look!',
    'Listen!'
  ]

  signals.forEach(signal => {
    add(
      'medium',
      'Which is a common Present Continuous clue?',
      signal,
      [
        'every day',
        'last week',
        'two days ago'
      ]
    )
  })

  const filtered = difficulty === 'mixed'
    ? questions
    : questions.filter(q => q.level === difficulty)

  return shuffleTense(filtered)
}

// ==========================================
// SHARED TENSE QUESTION GENERATOR
// ==========================================

export function makeTenseQuestions(
  topicId,
  difficulty = 'mixed'
) {
  if (topicId === 'pastTense') {
    return makePastSimpleQuestions(difficulty)
  }

  if (topicId === 'presentSimple') {
    return makePresentSimpleQuestions(difficulty)
  }

  if (topicId === 'presentContinuous') {
    return makePresentContinuousQuestions(difficulty)
  }

  return []
}

// ==========================================
// SNAKES AND LADDERS
// ==========================================

export function makeTenseBoard(
  topicId,
  difficulty = 'mixed'
) {
  if (topicId === 'pastTense') {
    return makePastSimpleBoard(difficulty)
  }

  const topic = tenseTopics[topicId]

  if (!topic) return null

  const questions = makeTenseQuestions(
    topicId,
    difficulty
  ).slice(0, 30)

  return {
    title: topic.title,

    subtitle: 'Choose the correct answer!',

    question: 'Complete the challenge!',

    words: questions.map(() => '?'),

    sentences: questions.map(q =>
      [
        q.picture || '',
        q.prompt,
        q.choices.join(' / ')
      ].filter(Boolean).join('\n')
    ),

    answers: questions.map(q => q.answer)
  }
}

// ==========================================
// MEMORY MATCH
// ==========================================

export function makeTenseMemory(
  topicId,
  difficulty = 'mixed'
) {
  if (topicId === 'pastTense') {
    return makePastSimpleMemory(difficulty)
  }

  if (!isTenseTopic(topicId)) return []

  const pairCount =
    difficulty === 'easy' ? 6 :
    difficulty === 'hard' ? 16 : 10

  const pool =
    difficulty === 'easy'
      ? tenseVerbs.slice(0, 18)
      : difficulty === 'hard'
        ? tenseVerbs.slice(18)
        : tenseVerbs

  const selected = shuffleTense(pool)
    .slice(0, pairCount)

  return shuffleTense(
    selected.flatMap(([base, third, ing], i) => [
      {
        id: `base-${i}`,
        pair: i,
        text: base,
        isPicture: false
      },
      {
        id: `form-${i}`,
        pair: i,
        text: topicId === 'presentSimple'
          ? third
          : ing,
        isPicture: false
      }
    ])
  )
}

// ==========================================
// SENTENCE TRAIN
// ==========================================

export function makeTenseSentences(
  topicId,
  difficulty = 'mixed'
) {
  if (topicId === 'pastTense') {
    return makePastSimpleTrain(difficulty)
  }

  if (!isTenseTopic(topicId)) return []

  const pool =
    difficulty === 'easy'
      ? tenseVerbs.slice(0, 18)
      : difficulty === 'hard'
        ? tenseVerbs.slice(18)
        : tenseVerbs

  return shuffleTense(pool)
    .slice(0, 6)
    .map(([base, third, ing, ending], i) => {

      const subject = subjects[
        Math.floor(Math.random() * subjects.length)
      ]

      const name = subject.text

      const object = getSentenceEnding(ending, subject)

      const verb = subject.singular
        ? third
        : base

      const negative = subject.singular
        ? "doesn't"
        : "don't"

      const signal = topicId === 'presentSimple'
        ? simpleSignals[i % simpleSignals.length]
        : continuousSignals[i % continuousSignals.length]

      let sentence

      const negativeSentence =
        difficulty === 'hard' ||
        (
          difficulty === 'mixed' &&
          i % 2 === 0
        )

      if (topicId === 'presentSimple') {

        sentence = negativeSentence
          ? `${name} ${negative} ${base} ${object}`
          : `${name} ${verb} ${object}`

      } else {

        sentence = negativeSentence
          ? `${name} ${subject.be} not ${ing} ${object}`
          : `${name} ${subject.be} ${ing} ${object}`
      }

      if (difficulty !== 'easy') {
        sentence += ` ${signal}`
      }

      return `${sentence}.`.split(' ')
    })
}