// ==========================================
// PAST SIMPLE - COMPLETE QUESTION BANK
// ==========================================

const verbs = [
  ['play', 'played', 'playing', 'football', 'regular'],
  ['walk', 'walked', 'walking', 'to school', 'regular'],
  ['watch', 'watched', 'watching', 'a movie', 'regular'],
  ['clean', 'cleaned', 'cleaning', 'the classroom', 'regular'],
  ['wash', 'washed', 'washing', 'the dishes', 'regular'],
  ['cook', 'cooked', 'cooking', 'dinner', 'regular'],
  ['visit', 'visited', 'visiting', 'the museum', 'regular'],
  ['help', 'helped', 'helping', 'a friend', 'regular'],
  ['open', 'opened', 'opening', 'the window', 'regular'],
  ['close', 'closed', 'closing', 'the door', 'regular'],
  ['listen', 'listened', 'listening', 'to music', 'regular'],
  ['jump', 'jumped', 'jumping', 'over a rope', 'regular'],
  ['dance', 'danced', 'dancing', 'on the stage', 'regular'],
  ['paint', 'painted', 'painting', 'a picture', 'regular'],
  ['study', 'studied', 'studying', 'English', 'regular'],
  ['carry', 'carried', 'carrying', 'a bag', 'regular'],
  ['cry', 'cried', 'crying', 'quietly', 'regular'],
  ['stop', 'stopped', 'stopping', 'at the crossing', 'regular'],
  ['shop', 'shopped', 'shopping', 'at the mall', 'regular'],
  ['plan', 'planned', 'planning', 'a trip', 'regular'],
  ['finish', 'finished', 'finishing', 'the homework', 'regular'],
  ['start', 'started', 'starting', 'the lesson', 'regular'],
  ['need', 'needed', 'needing', 'some help', 'regular'],
  ['want', 'wanted', 'wanting', 'a new bicycle', 'regular'],
  ['live', 'lived', 'living', 'in Bangkok', 'regular'],

  ['go', 'went', 'going', 'to the market', 'irregular'],
  ['eat', 'ate', 'eating', 'an apple', 'irregular'],
  ['drink', 'drank', 'drinking', 'some milk', 'irregular'],
  ['write', 'wrote', 'writing', 'a letter', 'irregular'],
  ['read', 'read', 'reading', 'a book', 'irregular'],
  ['run', 'ran', 'running', 'in the park', 'irregular'],
  ['swim', 'swam', 'swimming', 'in the pool', 'irregular'],
  ['sing', 'sang', 'singing', 'a song', 'irregular'],
  ['sleep', 'slept', 'sleeping', 'on the sofa', 'irregular'],
  ['buy', 'bought', 'buying', 'a present', 'irregular'],
  ['bring', 'brought', 'bringing', 'a notebook', 'irregular'],
  ['take', 'took', 'taking', 'a photograph', 'irregular'],
  ['give', 'gave', 'giving', 'a present to Tom', 'irregular'],
  ['make', 'made', 'making', 'a cake', 'irregular'],
  ['see', 'saw', 'seeing', 'an elephant', 'irregular'],
  ['find', 'found', 'finding', 'some money', 'irregular'],
  ['come', 'came', 'coming', 'to school', 'irregular'],
  ['have', 'had', 'having', 'breakfast', 'irregular'],
  ['do', 'did', 'doing', 'the homework', 'irregular'],
  ['get', 'got', 'getting', 'a new bag', 'irregular'],
  ['teach', 'taught', 'teaching', 'English', 'irregular'],
  ['speak', 'spoke', 'speaking', 'Thai', 'irregular'],
  ['drive', 'drove', 'driving', 'a car', 'irregular'],
  ['ride', 'rode', 'riding', 'a bicycle', 'irregular'],
  ['fly', 'flew', 'flying', 'a kite', 'irregular'],
  ['draw', 'drew', 'drawing', 'a picture', 'irregular'],
  ['break', 'broke', 'breaking', 'a pencil', 'irregular'],
  ['choose', 'chose', 'choosing', 'a book', 'irregular'],
  ['catch', 'caught', 'catching', 'the ball', 'irregular'],
  ['begin', 'began', 'beginning', 'the lesson', 'irregular'],
  ['think', 'thought', 'thinking', 'about the answer', 'irregular'],
  ['tell', 'told', 'telling', 'a story', 'irregular'],
  ['meet', 'met', 'meeting', 'a friend', 'irregular'],
  ['lose', 'lost', 'losing', 'a pencil', 'irregular'],
  ['win', 'won', 'winning', 'the game', 'irregular'],
  ['sit', 'sat', 'sitting', 'on a chair', 'irregular'],
  ['stand', 'stood', 'standing', 'near the door', 'irregular'],
  ['cut', 'cut', 'cutting', 'some paper', 'irregular'],
  ['put', 'put', 'putting', 'a book on the table', 'irregular'],
  ['send', 'sent', 'sending', 'a message', 'irregular']
]

const subjects = [
  ['I', 'I', 'was'],
  ['You', 'you', 'were'],
  ['He', 'he', 'was'],
  ['She', 'she', 'was'],
  ['We', 'we', 'were'],
  ['They', 'they', 'were'],
  ['Tom', 'Tom', 'was'],
  ['Anna', 'Anna', 'was'],
  ['The children', 'the children', 'were'],
  ['My brother', 'my brother', 'was'],
  ['My friends', 'my friends', 'were']
]

const signals = [
  'yesterday',
  'last Monday',
  'last week',
  'two days ago',
  'last month',
  'yesterday afternoon',
  'three weeks ago',
  'last Saturday'
]

function shuffle(items) {
  const result = [...items]

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }

  return result
}

function capitalise(text) {
  return text[0].toUpperCase() + text.slice(1)
}

function makeQuestion(
  level,
  prompt,
  answer,
  wrong
) {
  const distractors = shuffle(
    [...new Set(wrong)].filter(v => v !== answer)
  ).slice(0, 3)

  return {
    level,
    difficulty: level,
    prompt,
    answer,
    choices: shuffle([answer, ...distractors]),
    picture: null
  }
}

function incorrectForms(base, past, ing) {
  return [
    base,
    ing,
    `to ${base}`,
    `${base}ed`,
    `${past}ed`
  ]
}

// ==========================================
// MAIN QUESTION GENERATOR
// ==========================================

export function makePastSimpleQuestions(
  difficulty = 'mixed'
) {
  const questions = []

  function add(level, prompt, answer, wrong) {
    questions.push(
      makeQuestion(level, prompt, answer, wrong)
    )
  }

  verbs.forEach(([base, past, ing, ending, type], i) => {
    const [name, lower] = subjects[i % subjects.length]

    const signal = signals[i % signals.length]
    const tail = `${ending} ${signal}`

    const positive = `${name} ${past} ${tail}.`
    const negative = `${name} didn't ${base} ${tail}.`
    const interrogative = `Did ${lower} ${base} ${tail}?`

    // ======================================
    // EASY - VERB FORMS
    // ======================================

    add(
      'easy',
      `What is the past simple (V2) of "${base}"?`,
      past,
      incorrectForms(base, past, ing)
    )

    add(
      'easy',
      `${name} ___ ${tail}.`,
      past,
      incorrectForms(base, past, ing)
    )

    add(
      'easy',
      `Is "${base} - ${past}" a regular or irregular verb?`,
      type === 'regular' ? 'Regular' : 'Irregular',
      ['Regular', 'Irregular']
    )

    add(
      'easy',
      `What is the base form (V1) of "${past}"?`,
      base,
      [past, ing, `to ${base}`, `${base}ed`]
    )

    // ======================================
    // MEDIUM - SENTENCE STRUCTURES
    // ======================================

    add(
      'medium',
      `${name} ___ ${base} ${tail}. (Negative)`,
      "didn't",
      ["doesn't", "don't", "wasn't"]
    )

    add(
      'medium',
      `___ ${lower} ${base} ${tail}?`,
      'Did',
      ['Do', 'Does', 'Was']
    )

    add(
      'medium',
      `${name} didn't ___ ${tail}.`,
      base,
      [past, ing, `to ${base}`, `${base}ed`]
    )

    add(
      'medium',
      `Did ${lower} ___ ${tail}?`,
      base,
      [past, ing, `to ${base}`, `${base}ed`]
    )

    add(
      'medium',
      `Make positive: ${negative}`,
      positive,
      [
        `${name} ${ing} ${tail}.`,
        `${name} to ${base} ${tail}.`,
        `${name} ${past}ed ${tail}.`
      ]
    )

    // ======================================
    // HARD - TRANSFORMATIONS
    // ======================================

    add(
      'hard',
      `Make negative: ${positive}`,
      negative,
      [
        `${name} doesn't ${base} ${tail}.`,
        `${name} didn't ${ing} ${tail}.`,
        `${name} didn't to ${base} ${tail}.`
      ]
    )

    add(
      'hard',
      `Make a question: ${positive}`,
      interrogative,
      [
        `Does ${lower} ${base} ${tail}?`,
        `Did ${lower} ${ing} ${tail}?`,
        `Did ${lower} to ${base} ${tail}?`
      ]
    )

    add(
      'hard',
      `Make a positive statement: ${interrogative}`,
      positive,
      [
        `${name} ${ing} ${tail}.`,
        `${name} to ${base} ${tail}.`,
        `${name} ${past}ed ${tail}.`
      ]
    )

    if (base !== past) {
      add(
        'hard',
        `Correct the verb: ${name} didn't ${past} ${tail}.`,
        base,
        [past, ing, `to ${base}`]
      )

      add(
        'hard',
        `Correct the verb: Did ${lower} ${past} ${tail}?`,
        base,
        [past, ing, `to ${base}`]
      )
    }

    add(
      'hard',
      `Which Past Simple sentence is correct?`,
      positive,
      [
        `${name} ${ing} ${tail}.`,
        `${name} did ${ing} ${tail}.`,
        `${name} to ${base} ${tail}.`
      ]
    )
  })

  // ========================================
  // WAS AND WERE
  // ========================================

  const states = [
    'happy',
    'tired',
    'at school',
    'at home',
    'hungry',
    'excited',
    'in the classroom',
    'at the park'
  ]

  subjects.forEach(([name, lower, be]) => {
    const wrongBe = be === 'was' ? 'were' : 'was'

    states.forEach((state, i) => {
      const tail = `${state} ${signals[i]}`

      add(
        'easy',
        `${name} ___ ${tail}.`,
        be,
        [wrongBe, 'is', 'are']
      )

      add(
        'medium',
        `${name} ___ ${tail}. (Negative)`,
        `${be}n't`,
        [`${wrongBe}n't`, "isn't", "aren't"]
      )

      add(
        'medium',
        `___ ${lower} ${tail}?`,
        capitalise(be),
        [capitalise(wrongBe), 'Is', 'Are']
      )

      add(
        'hard',
        `Make negative: ${name} ${be} ${tail}.`,
        `${name} ${be}n't ${tail}.`,
        [
          `${name} ${wrongBe}n't ${tail}.`,
          `${name} didn't be ${tail}.`,
          `${name} doesn't be ${tail}.`
        ]
      )

      add(
        'hard',
        `Make a question: ${name} ${be} ${tail}.`,
        `${capitalise(be)} ${lower} ${tail}?`,
        [
          `${capitalise(wrongBe)} ${lower} ${tail}?`,
          `Did ${lower} be ${tail}?`,
          `Does ${lower} be ${tail}?`
        ]
      )
    })
  })

  // ========================================
  // SIGNAL WORDS
  // ========================================

  signals.forEach(signal => {
    add(
      'medium',
      'Which time expression refers to the past?',
      signal,
      ['tomorrow', 'next week', 'right now']
    )
  })

  const filtered = difficulty === 'mixed'
    ? questions
    : questions.filter(q => q.level === difficulty)

  return shuffle(filtered)
}

// ==========================================
// SNAKES AND LADDERS
// ==========================================

export function makePastSimpleBoard(
  difficulty = 'mixed'
) {
  const questions = makePastSimpleQuestions(
    difficulty
  ).slice(0, 30)

  return {
    title: 'Past Simple',
    subtitle: 'Complete Past Simple revision',
    question: 'Choose the correct answer.',
    words: questions.map(() => '?'),
    sentences: questions.map(q =>
      q.prompt + '\n' + q.choices.join(' / ')
    ),
    answers: questions.map(q => q.answer)
  }
}

// ==========================================
// MEMORY MATCH - V1 AND V2
// ==========================================

export function makePastSimpleMemory(
  difficulty = 'mixed'
) {
  let pool = verbs

  if (difficulty === 'easy') {
    pool = verbs.filter(v => v[4] === 'regular')
  }

  if (difficulty === 'hard') {
    pool = verbs.filter(v => v[4] === 'irregular')
  }

  const selected = shuffle(pool).slice(0, 15)

  return shuffle(
    selected.flatMap(([base, past], pair) => [
      {
        id: `base-${pair}`,
        pair,
        text: `V1: ${base}`,
        isPicture: false
      },
      {
        id: `past-${pair}`,
        pair,
        text: `V2: ${past}`,
        isPicture: false
      }
    ])
  )
}

// ==========================================
// SENTENCE ORDERING TRAIN
// ==========================================

export function makePastSimpleTrain(
  difficulty = 'mixed'
) {
  return shuffle(verbs)
    .slice(0, 8)
    .map(([base, past, ing, ending], i) => {
      const [name, lower] =
        subjects[i % subjects.length]

      const tail =
        `${ending} ${signals[i % signals.length]}`

      let sentence

      if (difficulty === 'easy') {
        sentence = `${name} ${past} ${ending}.`
      } else if (difficulty === 'medium') {
        sentence = i % 2 === 0
          ? `${name} didn't ${base} ${tail}.`
          : `Did ${lower} ${base} ${tail}?`
      } else {
        sentence = [
          `${name} ${past} ${tail}.`,
          `${name} didn't ${base} ${tail}.`,
          `Did ${lower} ${base} ${tail}?`
        ][i % 3]
      }

      return sentence.split(' ')
    })
}