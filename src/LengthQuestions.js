export const lengthTopics = {
  lengthConversions: {
    title: 'Length - cm and mm Conversions',
    icon: '📏',
    type: 'length',
    items: ['Length Conversions']
  }
}

export function isLengthTopic(id) {
  return id === 'lengthConversions'
}

function shuffle(items) {
  const result = [...items]

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }

  return result
}

function range(start, end) {
  return Array.from(
    { length: end - start + 1 },
    (_, i) => start + i
  )
}

function mixedLength(mm) {
  return `${Math.floor(mm / 10)} cm ${mm % 10} mm`
}

function question(prompt, answer, alternatives, difficulty) {
  return {
    prompt,
    answer,
    choices: shuffle(
      [...new Set([answer, ...alternatives])]
    ).slice(0, 4),
    difficulty,
    picture: null
  }
}

// ==========================================
// EASY: CM TO MM
// ==========================================

export function makeEasyLengthQuestions() {
  return shuffle(
    range(1, 100).map(cm => {
      const mm = cm * 10

      return question(
        `${cm} cm = ? mm`,
        `${mm} mm`,
        [
          `${mm + 10} mm`,
          `${cm} mm`,
          `${mm + 5} mm`
        ],
        'easy'
      )
    })
  )
}

// ==========================================
// MEDIUM: MM TO CM
// ==========================================

export function makeMediumLengthQuestions() {
  return shuffle(
    range(1, 100).map(cm => {
      const mm = cm * 10

      return question(
        `${mm} mm = ? cm`,
        `${cm} cm`,
        [
          `${cm + 1} cm`,
          `${mm} cm`,
          `${cm + 10} cm`
        ],
        'medium'
      )
    })
  )
}

// ==========================================
// HARD: MIXED UNITS
// ==========================================

export function makeHardLengthQuestions() {
  const questions = []

  for (let cm = 1; cm <= 30; cm++) {
    for (let mm = 1; mm <= 9; mm++) {
      const total = cm * 10 + mm

      questions.push(question(
        `${cm} cm ${mm} mm = ? mm`,
        `${total} mm`,
        [
          `${total + 10} mm`,
          `${cm * 10} mm`,
          `${total + 1} mm`
        ],
        'hard'
      ))

      questions.push(question(
        `${total} mm = ? cm ? mm`,
        `${cm} cm ${mm} mm`,
        [
          `${cm + 1} cm ${mm} mm`,
          `${cm} cm 0 mm`,
          `${cm} cm ${(mm + 1) % 10} mm`
        ],
        'hard'
      ))
    }
  }

  return shuffle(questions)
}

// ==========================================
// COMPARISON AND TRUE OR FALSE
// ==========================================

function makeComparisonQuestions() {
  const questions = []

  for (let cm = 2; cm <= 30; cm++) {
    const total = cm * 10

    for (const offset of [-5, 0, 5]) {
      const other = total + offset

      const first = `${cm} cm`
      const second = `${other} mm`

      const longer = total === other
        ? 'They are equal'
        : total > other
        ? first
        : second

      const shorter = total === other
        ? 'They are equal'
        : total < other
        ? first
        : second

      questions.push(question(
        `Which is longer: ${first} or ${second}?`,
        longer,
        [first, second, 'They are equal'],
        'mixed'
      ))

      questions.push(question(
        `Which is shorter: ${first} or ${second}?`,
        shorter,
        [first, second, 'They are equal'],
        'mixed'
      ))

      questions.push(question(
        `${first} = ${second}. True or false?`,
        total === other ? 'True' : 'False',
        ['True', 'False'],
        'mixed'
      ))
    }
  }

  return shuffle(questions)
}

// ==========================================
// QUESTION SELECTOR
// ==========================================

export function makeLengthQuestions(
  id,
  difficulty = 'mixed'
) {
  if (!isLengthTopic(id)) return []

  if (difficulty === 'easy') {
    return makeEasyLengthQuestions()
  }

  if (difficulty === 'medium') {
    return makeMediumLengthQuestions()
  }

  if (difficulty === 'hard') {
    return makeHardLengthQuestions()
  }

  return shuffle([
    ...makeEasyLengthQuestions().slice(0, 60),
    ...makeMediumLengthQuestions().slice(0, 60),
    ...makeHardLengthQuestions().slice(0, 60),
    ...makeComparisonQuestions().slice(0, 60)
  ])
}

// ==========================================
// SNAKES AND LADDERS
// ==========================================

export function makeLengthBoard(
  id,
  difficulty = 'mixed'
) {
  const questions = makeLengthQuestions(
    id,
    difficulty
  ).slice(0, 30)

  return {
    title: lengthTopics.lengthConversions.title,
    subtitle: 'Practise centimetres and millimetres',
    question: 'Convert or compare the lengths.',
    words: questions.map(() => '?'),
    sentences: questions.map(q =>
      q.prompt + '\n' + q.choices.join(' / ')
    ),
    answers: questions.map(q => q.answer),
    pictures: questions.map(q => q.picture)
  }
}

// ==========================================
// MEMORY MATCH: 15 UNIQUE PAIRS
// ==========================================

export function makeLengthMemory(
  id,
  difficulty = 'mixed'
) {
  if (!isLengthTopic(id)) return []

  const values = shuffle(
    range(1, 30)
  ).slice(0, 15)

  const cards = []

  values.forEach((cm, i) => {
    const useMixed =
      difficulty === 'hard' ||
      (difficulty === 'mixed' && i % 2 === 0)

    const mm = useMixed
      ? (i % 9) + 1
      : 0

    const total = cm * 10 + mm

    const first = useMixed
      ? mixedLength(total)
      : `${cm} cm`

    const second = `${total} mm`

    cards.push({
      id: `length-a-${i}`,
      pair: i,
      text: first,
      isPicture: false
    })

    cards.push({
      id: `length-b-${i}`,
      pair: i,
      text: second,
      isPicture: false
    })
  })

  return shuffle(cards)
}

// ==========================================
// TRAIN CARD ILLUSTRATION
// ==========================================

function textPicture(text) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg"
      width="300" height="140"
      viewBox="0 0 300 140">

      <rect width="300" height="140"
        rx="12" fill="white"/>

      <text x="150" y="82"
        text-anchor="middle"
        font-family="Arial, sans-serif"
        font-size="38"
        font-weight="bold"
        fill="#1e293b">${text}</text>

    </svg>
  `

  return 'data:image/svg+xml;charset=UTF-8,' +
    encodeURIComponent(svg)
}

// ==========================================
// LENGTH ORDERING TRAIN
// ==========================================

export function makeLengthTrain(
  id,
  difficulty = 'mixed'
) {
  if (!isLengthTopic(id)) return []

  return Array.from({ length: 8 }, (_, i) => {
    const ascending = difficulty === 'easy'
      ? true
      : difficulty === 'hard'
      ? false
      : i % 2 === 0

    const values = shuffle(
      range(1, 30)
    ).slice(0, 3)

    const items = values.map((cm, j) => {
      const extra =
        difficulty === 'hard' ||
        (difficulty === 'mixed' && j === 2)
          ? ((i + j) % 9) + 1
          : 0

      const total = cm * 10 + extra

      let label

      if (difficulty === 'easy') {
        label = `${cm} cm`
      } else if (extra && j % 2 === 0) {
        label = mixedLength(total)
      } else if (j === 0 && !extra) {
        label = `${cm} cm`
      } else {
        label = `${total} mm`
      }

      return {
        id: `item-${j}`,
        size: label,
        value: total,
        picture: textPicture(label)
      }
    })

    const ordered = [...items].sort(
      (a, b) => ascending
        ? a.value - b.value
        : b.value - a.value
    )

    return {
      prompt: ascending
        ? 'Arrange from shortest to longest.'
        : 'Arrange from longest to shortest.',
      items: shuffle(items),
      answer: ordered.map(item => item.id)
    }
  })
}