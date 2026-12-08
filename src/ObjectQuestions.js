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

export function makeEasyObjectQuestions() {
  return makeSentences().map(s =>
    question(
      `${s.sentence}\nWhat is the direct object?`,
      s.direct,
      [s.subject, s.indirect, s.verb],
      'easy'
    )
  )
}

export function makeMediumObjectQuestions() {
  return makeSentences().map(s =>
    question(
      `${s.sentence}\nWhat is the indirect object?`,
      s.indirect,
      [s.subject, s.direct, s.verb],
      'medium'
    )
  )
}

export function makeHardObjectQuestions() {
  return makeSentences().map((s, i) => {
    if (i % 2 === 0) {
      return question(
        `${s.sentence}\nIdentify both objects.`,
        `DO: ${s.direct} | IO: ${s.indirect}`,
        [
          `DO: ${s.indirect} | IO: ${s.direct}`,
          `DO: ${s.subject} | IO: ${s.indirect}`,
          `DO: ${s.direct} | IO: ${s.subject}`
        ],
        'hard'
      )
    }

    return question(
      `${s.alternative}\nChoose the correct double-object sentence.`,
      s.sentence,
      [
        `${s.subject} ${s.verb} ${s.direct} ${s.indirect}.`,
        `${s.subject} ${s.indirect} ${s.verb} ${s.direct}.`,
        `${s.subject} ${s.direct} ${s.indirect} ${s.verb}.`
      ],
      'hard'
    )
  })
}

export function makeObjectQuestions(
  id,
  difficulty = 'mixed'
) {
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

export function makeObjectBoard(
  id,
  difficulty = 'mixed'
) {
  const questions = makeObjectQuestions(
    id, difficulty
  ).slice(0, 30)

  return {
    title: 'Direct and Indirect Objects',
    subtitle: 'Identify the objects in each sentence.',
    question: 'Choose the correct answer.',
    words: questions.map(() => '?'),
    sentences: questions.map(q =>
      q.prompt + '\n' + q.choices.join(' / ')
    ),
    answers: questions.map(q => q.answer)
  }
}

export function makeObjectMemory(
  id,
  difficulty = 'mixed'
) {
  const cards = []
  const used = new Set()
  const count = difficulty === 'easy' ? 4 : 6

  for (const s of makeSentences()) {
    const answer = difficulty === 'easy'
      ? `DO: ${s.direct}`
      : difficulty === 'medium'
      ? `IO: ${s.indirect}`
      : `DO: ${s.direct} | IO: ${s.indirect}`

    if (used.has(answer)) continue

    used.add(answer)

    const pair = used.size - 1

    cards.push({
      id: `sentence-${pair}`,
      pair,
      text: s.sentence,
      isPicture: false
    })

    cards.push({
      id: `answer-${pair}`,
      pair,
      text: answer,
      isPicture: false
    })

    if (used.size >= count) break
  }

  return shuffle(cards)
}

export function makeObjectTrain(
  id,
  difficulty = 'mixed'
) {
  return makeSentences()
    .slice(0, 8)
    .map(s => s.sentence.split(' '))
}