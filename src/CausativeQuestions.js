export const causativeTopics = {
  causativeVerbs: {
    title: 'Causative Verbs',
    icon: '🗣️',
    type: 'causative',
    items: ['let', 'make', 'have', 'get']
  }
}

export function isCausativeTopic(id) {
  return id === 'causativeVerbs'
}

function shuffle(items) {
  const result = [...items]

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }

  return result
}

const causatives = [
  {
    base: 'let',
    third: 'lets',
    past: 'let',
    meaning: 'allow',
    clue: 'gave permission to'
  },
  {
    base: 'make',
    third: 'makes',
    past: 'made',
    meaning: 'force',
    clue: 'forced'
  },
  {
    base: 'have',
    third: 'has',
    past: 'had',
    meaning: 'instruct',
    clue: 'instructed'
  },
  {
    base: 'get',
    third: 'gets',
    past: 'got',
    meaning: 'persuade',
    clue: 'persuaded'
  }
]

const situations = [
  ['My mother', 'me', 'clean', 'cleaning', 'cleaned', 'my room'],
  ['The teacher', 'us', 'read', 'reading', 'read', 'a book'],
  ['My father', 'me', 'wash', 'washing', 'washed', 'the car'],
  ['The coach', 'them', 'run', 'running', 'ran', 'around the field'],
  ['My sister', 'me', 'carry', 'carrying', 'carried', 'her bag'],
  ['The teacher', 'him', 'write', 'writing', 'wrote', 'a story'],
  ['My brother', 'me', 'help', 'helping', 'helped', 'with his homework'],
  ['The manager', 'her', 'answer', 'answering', 'answered', 'the phone'],
  ['My grandmother', 'me', 'make', 'making', 'made', 'some tea'],
  ['The teacher', 'us', 'sing', 'singing', 'sang', 'a song'],
  ['My uncle', 'me', 'paint', 'painting', 'painted', 'the fence'],
  ['The coach', 'us', 'practise', 'practising', 'practised', 'every day'],
  ['My aunt', 'me', 'cook', 'cooking', 'cooked', 'dinner'],
  ['The teacher', 'them', 'draw', 'drawing', 'drew', 'a picture'],
  ['My father', 'him', 'fix', 'fixing', 'fixed', 'the bicycle'],
  ['The teacher', 'her', 'open', 'opening', 'opened', 'the window'],
  ['My mother', 'me', 'feed', 'feeding', 'fed', 'the dog'],
  ['The teacher', 'us', 'speak', 'speaking', 'spoke', 'English'],
  ['My grandfather', 'me', 'water', 'watering', 'watered', 'the plants'],
  ['The coach', 'him', 'kick', 'kicking', 'kicked', 'the ball'],
  ['My sister', 'me', 'buy', 'buying', 'bought', 'some bread'],
  ['The teacher', 'them', 'finish', 'finishing', 'finished', 'the exercise'],
  ['My mother', 'her', 'close', 'closing', 'closed', 'the door'],
  ['The teacher', 'him', 'put', 'putting', 'put', 'the books away']
]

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

export function makeEasyCausativeQuestions() {
  const questions = []

  causatives.forEach(c => {
    situations.forEach(([subject, person, verb, ing, past, ending]) => {
      questions.push(question(
        `${subject} ${c.clue} ${person} ${c.base === 'let' ? '' : 'to '}${verb} ${ending}.\n${subject} ______ ${person} ${c.base === 'get' ? 'to ' : ''}${verb} ${ending}.`,
        c.past,
        causatives.filter(x => x.base !== c.base).map(x => x.past),
        'easy'
      ))
    })
  })

  return shuffle(questions)
}

export function makeMediumCausativeQuestions() {
  const questions = []

  causatives.forEach(c => {
    situations.forEach(([subject, person, verb, ing, past, ending]) => {
      const answer = c.base === 'get'
        ? `to ${verb}`
        : verb

      questions.push(question(
        `${subject} ${c.past} ${person} ______ ${ending}.`,
        answer,
        [verb, `to ${verb}`, ing, `to ${ing}`],
        'medium'
      ))
    })
  })

  return shuffle(questions)
}

export function makeHardCausativeQuestions() {
  const questions = []

  causatives.forEach(c => {
    situations.forEach(([subject, person, verb, ing, past, ending]) => {
      const correctForm = c.base === 'get'
        ? `to ${verb}`
        : verb

      const sentence = form =>
        `${subject} ${c.past} ${person} ${form} ${ending}.`

      questions.push(question(
        'Which sentence is grammatically correct?',
        sentence(correctForm),
        [verb, `to ${verb}`, ing, `to ${ing}`]
          .map(sentence),
        'hard'
      ))
    })
  })

  return shuffle(questions)
}

export function makeCausativeQuestions(
  id,
  difficulty = 'mixed'
) {
  if (difficulty === 'easy') {
    return makeEasyCausativeQuestions()
  }

  if (difficulty === 'medium') {
    return makeMediumCausativeQuestions()
  }

  if (difficulty === 'hard') {
    return makeHardCausativeQuestions()
  }

  return shuffle([
    ...makeEasyCausativeQuestions(),
    ...makeMediumCausativeQuestions(),
    ...makeHardCausativeQuestions()
  ])
}

export function makeCausativeBoard(
  id,
  difficulty = 'mixed'
) {
  const questions = makeCausativeQuestions(
    id, difficulty
  ).slice(0, 30)

  return {
    title: 'Causative Verbs',
    subtitle: 'Let, Make, Have and Get',
    question: 'Choose the correct answer.',
    words: questions.map(() => '?'),
    sentences: questions.map(q =>
      q.prompt + '\n' + q.choices.join(' / ')
    ),
    answers: questions.map(q => q.answer)
  }
}

export function makeCausativeMemory(
  id,
  difficulty = 'mixed'
) {
  const cards = []

  causatives.forEach((c, i) => {
    const description = difficulty === 'easy'
      ? c.meaning
      : `${c.meaning} + person + ${c.base === 'get' ? 'to + V1' : 'V1'}`

    cards.push({
      id: `verb-${i}`,
      pair: i,
      text: c.base,
      isPicture: false
    })

    cards.push({
      id: `meaning-${i}`,
      pair: i,
      text: description,
      isPicture: false
    })
  })

  return shuffle(cards)
}

export function makeCausativeTrain(
  id,
  difficulty = 'mixed'
) {
  const selected = shuffle(situations).slice(0, 8)
  const verbs = shuffle([...causatives, ...causatives])

  return selected.map((situation, i) => {
    const [subject, person, verb, ing, past, ending] = situation
    const c = verbs[i]

    const form = c.base === 'get'
      ? `to ${verb}`
      : verb

    return `${subject} ${c.past} ${person} ${form} ${ending}.`
      .split(' ')
  })
}