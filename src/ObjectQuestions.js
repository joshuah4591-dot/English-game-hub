export const objectTopics = {
  directIndirectObjects: {
    title: 'Direct and Indirect Objects',
    icon: '📝',
    type: 'objects',
    items: ['Direct Object', 'Indirect Object']
  }
}

export function isObjectTopic(id) {
  return id === 'directIndirectObjects'
}

function shuffle(items) {
  const result = [...items]

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }

  return result
}

const subjects = [
  'The teacher',
  'My mother',
  'My father',
  'Sarah',
  'Tom',
  'My grandmother',
  'The boy',
  'The girl',
  'My brother',
  'My sister'
]

const actions = [
  ['gave', 'a pencil', 'to'],
  ['sent', 'a letter', 'to'],
  ['showed', 'a picture', 'to'],
  ['told', 'a story', 'to'],
  ['taught', 'a new song', 'to'],
  ['bought', 'a present', 'for'],
  ['brought', 'a glass of water', 'to'],
  ['lent', 'a ruler', 'to'],
  ['offered', 'some cake', 'to'],
  ['made', 'a sandwich', 'for'],
  ['wrote', 'a message', 'to'],
  ['read', 'a book', 'to'],
  ['passed', 'the ball', 'to'],
  ['handed', 'the notebook', 'to'],
  ['cooked', 'dinner', 'for'],
  ['sold', 'a bicycle', 'to'],
  ['paid', 'ten baht', 'to'],
  ['threw', 'the keys', 'to'],
  ['saved', 'a seat', 'for'],
  ['ordered', 'a pizza', 'for']
]

const recipients = [
  'me',
  'him',
  'her',
  'us',
  'them',
  'the children',
  'the students',
  'his friend',
  'her friend',
  'the neighbours',
  'the twins',
  'the visitors'
]

function makeSentences() {
  const sentences = []

  actions.forEach(([verb, direct, prep], actionIndex) => {
    for (let i = 0; i < 6; i++) {
      const subject =
        subjects[(actionIndex + i) % subjects.length]

      const indirect =
        recipients[(actionIndex * 3 + i) % recipients.length]

      sentences.push({
        subject,
        verb,
        direct,
        indirect,
        prep,
        sentence: `${subject} ${verb} ${indirect} ${direct}.`,
        alternative: `${subject} ${verb} ${direct} ${prep} ${indirect}.`
      })
    }
  })

  return shuffle(sentences)
}

function question(prompt, answer, wrong, difficulty) {
  return {
    prompt,
    answer,
    choices: shuffle([
      answer,
      ...shuffle([...new Set(wrong)]
        .filter(value => value !== answer)).slice(0, 3)
    ]),
    difficulty
  }
}

// ==========================================
// COMPLETE OBJECTS REVISION
// ==========================================

const namedRecipients = [
  ['Tom', 'him'],
  ['Anna', 'her'],
  ['the boys', 'them'],
  ['the girls', 'them'],
  ['my classmates', 'them'],
  ['his brother', 'him'],
  ['her sister', 'her'],
  ['the children', 'them'],
  ['my father', 'him'],
  ['my mother', 'her'],
  ['the twins', 'them'],
  ['the students', 'them']
]

const singleObjects = [
  ['The boy opened the door.', 'the door'],
  ['Sarah read a book.', 'a book'],
  ['Tom kicked the ball.', 'the ball'],
  ['My mother washed the dishes.', 'the dishes'],
  ['The teacher closed the window.', 'the window'],
  ['The girl drew a picture.', 'a picture'],
  ['My brother cleaned his room.', 'his room'],
  ['The children watched a movie.', 'a movie'],
  ['The dog chased the cat.', 'the cat'],
  ['My father repaired the bicycle.', 'the bicycle'],
  ['Anna ate an apple.', 'an apple'],
  ['The students finished their homework.', 'their homework'],
  ['Jack carried the box.', 'the box'],
  ['Lucy found her keys.', 'her keys'],
  ['The farmer planted some trees.', 'some trees'],
  ['The baby dropped the toy.', 'the toy'],
  ['The man painted the wall.', 'the wall'],
  ['The woman bought a dress.', 'a dress'],
  ['The boy broke his pencil.', 'his pencil'],
  ['The girl opened her bag.', 'her bag']
]

function revisionSentences() {
  const result = []

  actions.forEach(([verb, direct, prep], a) => {
    namedRecipients.forEach(([indirect, pronoun], r) => {
      const subject = subjects[(a + r) % subjects.length]

      // Avoid a subject giving something to itself.
      if (subject.toLowerCase() === indirect.toLowerCase()) {
        return
      }

      result.push({
        subject,
        verb,
        direct,
        indirect,
        pronoun,
        prep,
        sentence:
          `${subject} ${verb} ${indirect} ${direct}.`,
        alternative:
          `${subject} ${verb} ${direct} ${prep} ${indirect}.`,
        pronounSentence:
          `${subject} ${verb} ${pronoun} ${direct}.`
      })
    })
  })

  return shuffle(result)
}

function balanced(groups, count = 30) {
  return shuffle(
    groups.flatMap(group =>
      shuffle(group).slice(0, count)
    )
  )
}

// ==========================================
// EASY
// ==========================================

export function makeEasyObjectQuestions() {
  const sentences = revisionSentences()

  const direct = sentences.map(s =>
    question(
      `${s.sentence} What is the direct object?`,
      s.direct,
      [s.subject, s.indirect, s.verb],
      'easy'
    )
  )

  const indirect = sentences.map(s =>
    question(
      `${s.sentence} What is the indirect object?`,
      s.indirect,
      [s.subject, s.direct, s.verb],
      'easy'
    )
  )

  const both = sentences.map(s =>
    question(
      `${s.sentence} Identify both objects.`,
      `DO: ${s.direct} | IO: ${s.indirect}`,
      [
        `DO: ${s.indirect} | IO: ${s.direct}`,
        `DO: ${s.subject} | IO: ${s.indirect}`,
        `DO: ${s.direct} | IO: ${s.subject}`
      ],
      'easy'
    )
  )

  const oneOrTwo = [
    ...singleObjects.map(([sentence]) =>
      question(
        `${sentence} How many objects are there?`,
        'One object',
        ['Two objects', 'No objects'],
        'easy'
      )
    ),

    ...sentences.slice(0, 20).map(s =>
      question(
        `${s.sentence} How many objects are there?`,
        'Two objects',
        ['One object', 'No objects'],
        'easy'
      )
    )
  ]

  const single = singleObjects.map(
    ([sentence, direct]) =>
      question(
        `${sentence} What is the indirect object?`,
        'There is no indirect object.',
        [direct, 'The subject', 'The verb'],
        'easy'
      )
  )

  return balanced([
    direct,
    indirect,
    both,
    oneOrTwo,
    single
  ])
}

// ==========================================
// MEDIUM
// ==========================================

export function makeMediumObjectQuestions() {
  const sentences = revisionSentences()

  const pronouns = sentences.map(s =>
    question(
      `${s.sentence} Replace "${s.indirect}" with an object pronoun.`,
      s.pronoun,
      ['him', 'her', 'them', 'it'],
      'medium'
    )
  )

  const prepositions = sentences
    .filter(s => [
      'gave', 'sent', 'showed', 'told',
      'lent', 'handed', 'passed',
      'bought', 'made', 'cooked', 'saved'
    ].includes(s.verb))
    .map(s =>
      question(
        `${s.subject} ${s.verb} ${s.direct} ___ ${s.indirect}. Choose the preposition that keeps the meaning of: "${s.sentence}"`,
        s.prep,
        ['to', 'for', 'at', 'on'],
        'medium'
      )
    )

  const pronounSentences = sentences.map(s =>
    question(
      `${s.sentence} Replace "${s.indirect}" with the correct object pronoun.`,
      s.pronounSentence,
      [
        `${s.subject} ${s.verb} ${s.pronoun === 'him' ? 'he' : s.pronoun === 'her' ? 'she' : 'they'} ${s.direct}.`,
        `${s.subject} ${s.verb} it ${s.direct}.`,
        `${s.subject} ${s.verb} ${s.pronoun === 'him' ? 'her' : 'him'} ${s.direct}.`
      ],
      'medium'
    )
  )

  const structure = sentences.map(s =>
    question(
      `${s.alternative} Rewrite without "${s.prep}".`,
      s.sentence,
      [
        `${s.subject} ${s.verb} ${s.direct} ${s.indirect}.`,
        `${s.subject} ${s.indirect} ${s.verb} ${s.direct}.`,
        `${s.subject} ${s.verb} ${s.prep} ${s.indirect} ${s.direct}.`
      ],
      'medium'
    )
  )

  return balanced([
    pronouns,
    prepositions,
    pronounSentences,
    structure
  ])
}

// ==========================================
// HARD
// ==========================================

export function makeHardObjectQuestions() {
  const sentences = revisionSentences()

  const rewriteTo = sentences
    .filter(s => s.prep === 'to')
    .map(s =>
      question(
        `${s.sentence} Rewrite using "to".`,
        s.alternative,
        [
          `${s.subject} ${s.verb} ${s.indirect} to ${s.direct}.`,
          `${s.subject} ${s.verb} ${s.direct} to ${s.indirect} to.`,
          `${s.subject} ${s.verb} to ${s.direct} ${s.indirect}.`
        ],
        'hard'
      )
    )

  const rewriteFor = sentences
    .filter(s => s.prep === 'for')
    .map(s =>
      question(
        `${s.sentence} Rewrite using "for".`,
        s.alternative,
        [
          `${s.subject} ${s.verb} ${s.indirect} for ${s.direct}.`,
          `${s.subject} ${s.verb} for ${s.direct} ${s.indirect}.`,
          `${s.subject} ${s.verb} ${s.direct} ${s.indirect} for.`
        ],
        'hard'
      )
    )

  const corrections = sentences.map(s =>
    question(
      `Correct the word order: ${s.subject} ${s.verb} ${s.prep} ${s.indirect} ${s.direct}.`,
      s.alternative,
      [
        `${s.subject} ${s.verb} ${s.direct} ${s.indirect}.`,
        `${s.subject} ${s.verb} ${s.prep} ${s.direct} ${s.indirect}.`,
        `${s.subject} ${s.verb} ${s.direct} ${s.indirect} ${s.prep}.`
      ],
      'hard'
    )
  )

  const wordOrder = sentences.map(s =>
    question(
      `Arrange correctly: ${s.direct} | ${s.verb} | ${s.indirect} | ${s.subject}`,
      s.sentence,
      [
        `${s.subject} ${s.verb} ${s.direct} ${s.indirect}.`,
        `${s.subject} ${s.indirect} ${s.verb} ${s.direct}.`,
        `${s.subject} ${s.direct} ${s.indirect} ${s.verb}.`
      ],
      'hard'
    )
  )

  const directPronouns = sentences
    .filter(s => s.direct !== 'ten baht')
    .map(s => {
      const pronoun = s.direct === 'the keys'
        ? 'them'
        : 'it'

      const answer =
        `${s.subject} ${s.verb} ${pronoun} ${s.prep} ${s.indirect}.`

      return question(
        `${s.alternative} Replace "${s.direct}" with the correct object pronoun.`,
        answer,
        [
          `${s.subject} ${s.verb} ${pronoun === 'it' ? 'them' : 'it'} ${s.prep} ${s.indirect}.`,
          `${s.subject} ${s.verb} ${pronoun === 'it' ? 'he' : 'they'} ${s.prep} ${s.indirect}.`,
          `${s.subject} ${s.verb} ${pronoun} ${s.prep} ${s.indirect} ${pronoun}.`
        ],
        'hard'
      )
    })

  return balanced([
    rewriteTo,
    rewriteFor,
    corrections,
    wordOrder,
    directPronouns
  ])
}

// ==========================================
// QUESTION SELECTOR
// ==========================================

export function makeObjectQuestions(
  id,
  difficulty = 'mixed'
) {
  if (!isObjectTopic(id)) return []

  if (difficulty === 'easy') {
    return makeEasyObjectQuestions()
  }

  if (difficulty === 'medium') {
    return makeMediumObjectQuestions()
  }

  if (difficulty === 'hard') {
    return makeHardObjectQuestions()
  }

  return shuffle([
    ...makeEasyObjectQuestions(),
    ...makeMediumObjectQuestions(),
    ...makeHardObjectQuestions()
  ])
}

// ==========================================
// SNAKES AND LADDERS
// ==========================================

export function makeObjectBoard(
  id,
  difficulty = 'mixed'
) {
  const questions = makeObjectQuestions(
    id, difficulty
  ).slice(0, 30)

  return {
    title: 'Direct and Indirect Objects',
    subtitle: 'Complete unit revision',
    question: 'Choose the correct answer.',
    words: questions.map(() => '?'),
    sentences: questions.map(q =>
      q.prompt + '\n' + q.choices.join(' / ')
    ),
    answers: questions.map(q => q.answer)
  }
}

// ==========================================
// MEMORY MATCH
// GUARANTEED 15 UNIQUE PAIRS
// ==========================================

export function makeObjectMemory(
  id,
  difficulty = 'mixed'
) {
  if (!isObjectTopic(id)) return []

  const unique = new Map()

  for (const s of revisionSentences()) {
    if (!unique.has(s.direct)) {
      unique.set(s.direct, s)
    }
  }

  const selected = shuffle(
    [...unique.values()]
  ).slice(0, 15)

  const cards = []

  selected.forEach((s, pair) => {
    const mode = difficulty === 'mixed'
      ? ['easy', 'medium', 'hard'][pair % 3]
      : difficulty

    let first
    let second

    if (mode === 'easy') {
      first = `Find the DO: ${s.sentence}`
      second = `DO: ${s.direct}`
    } else if (mode === 'medium') {
      first = s.sentence
      second = s.pronounSentence
    } else {
      first = s.sentence
      second = s.alternative
    }

    cards.push({
      id: `sentence-${pair}`,
      pair,
      text: first,
      isPicture: false
    })

    cards.push({
      id: `answer-${pair}`,
      pair,
      text: second,
      isPicture: false
    })
  })

  return shuffle(cards)
}

// ==========================================
// SENTENCE ORDERING TRAIN
// ==========================================

export function makeObjectTrain(
  id,
  difficulty = 'mixed'
) {
  if (!isObjectTopic(id)) return []

  return revisionSentences()
    .slice(0, 8)
    .map((s, i) => {
      let sentence

      if (difficulty === 'easy') {
        sentence = s.sentence
      } else if (difficulty === 'medium') {
        sentence = s.pronounSentence
      } else if (difficulty === 'hard') {
        sentence = s.alternative
      } else {
        sentence = [
          s.sentence,
          s.pronounSentence,
          s.alternative
        ][i % 3]
      }

      return sentence.split(' ')
    })
}