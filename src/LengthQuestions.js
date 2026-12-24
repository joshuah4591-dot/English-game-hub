export const lengthTopics = {
  metreConversions: {
    title: 'Length - m and cm Conversions',
    icon: '📏',
    type: 'length',
    items: ['Metres and Centimetres']
  },
  lengthConversions: {
    title: 'Length - cm and mm Conversions',
    icon: '📏',
    type: 'length',
    items: ['Length Conversions']
  }
}

export function isLengthTopic(id) {
  return id === 'lengthConversions' || id === 'metreConversions'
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
  if (id === 'metreConversions') {
    return makeMetreQuestions(difficulty)
  }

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
  if (id === 'metreConversions') {
    return makeMetreMemory(difficulty)
  }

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

// ==========================================
// METRES AND CENTIMETRES
// ==========================================

function metresFromCm(cm) {
  return String(Number((cm / 100).toFixed(2)))
}

function mixedMetres(cm) {
  return `${Math.floor(cm / 100)} m ${cm % 100} cm`
}

function metreQuestion(prompt, answer, alternatives, difficulty) {
  const choices = [...new Set([answer, ...alternatives])]

  if (choices.length < 4) {
    throw new Error(`Not enough unique answers: ${prompt}`)
  }

  return {
    prompt,
    answer,
    choices: shuffle([answer, ...choices.slice(1, 4)]),
    difficulty,
    picture: null
  }
}

// EASY: WHOLE NUMBER CONVERSIONS

function makeEasyMetreQuestions() {
  const questions = []

  for (let m = 1; m <= 100; m++) {
    const cm = m * 100

    questions.push(
      metreQuestion(
        `${m} m = ? cm`,
        `${cm} cm`,
        [
          `${m * 10} cm`,
          `${m * 1000} cm`,
          `${cm + 100} cm`
        ],
        'easy'
      )
    )

    questions.push(
      metreQuestion(
        `${cm} cm = ? m`,
        `${m} m`,
        [
          `${m * 10} m`,
          `${m * 100} m`,
          `${m + 1} m`
        ],
        'easy'
      )
    )
  }

  return shuffle(questions)
}

// MEDIUM: DECIMAL CONVERSIONS

function makeMediumMetreQuestions() {
  const questions = []

  for (let i = 1; i <= 200; i++) {
    const whole = Math.floor((i - 1) / 4)
    const extra = ((i * 17) % 99) + 1
    const cm = whole * 100 + extra
    const m = metresFromCm(cm)

    questions.push(
      metreQuestion(
        `${cm} cm = ? m`,
        `${m} m`,
        [
          `${Number((cm / 10).toFixed(2))} m`,
          `${Number((cm / 1000).toFixed(3))} m`,
          `${metresFromCm(cm + 100)} m`
        ],
        'medium'
      )
    )

    questions.push(
      metreQuestion(
        `${m} m = ? cm`,
        `${cm} cm`,
        [
          `${cm * 10} cm`,
          `${cm / 10} cm`,
          `${cm + 100} cm`
        ],
        'medium'
      )
    )
  }

  return shuffle(questions)
}

// HARD: MIXED UNITS

function makeHardMetreQuestions() {
  const questions = []

  for (let i = 1; i <= 150; i++) {
    const m = ((i * 7) % 50) + 1
    const extra = ((i * 13) % 350) + 1
    const total = m * 100 + extra

    questions.push(
      metreQuestion(
        `${m} m ${extra} cm = ? m`,
        `${metresFromCm(total)} m`,
        [
          `${metresFromCm(total + 100)} m`,
          `${metresFromCm(m * 100 + extra * 10)} m`,
          `${metresFromCm(total + 10)} m`
        ],
        'hard'
      )
    )

    questions.push(
      metreQuestion(
        `${m} m ${extra} cm = ? cm`,
        `${total} cm`,
        [
          `${m * 10 + extra} cm`,
          `${total + 100} cm`,
          `${total + 10} cm`
        ],
        'hard'
      )
    )

    questions.push(
      metreQuestion(
        `${total} cm = ? m ? cm`,
        mixedMetres(total),
        [
          mixedMetres(total + 100),
          mixedMetres(total + 10),
          mixedMetres(total + 1)
        ],
        'hard'
      )
    )

    questions.push(
      metreQuestion(
        `${metresFromCm(total)} m = ? m ? cm`,
        mixedMetres(total),
        [
          mixedMetres(total + 100),
          mixedMetres(total + 10),
          mixedMetres(total + 1)
        ],
        'hard'
      )
    )
  }

  return shuffle(questions)
}

// SELECT DIFFICULTY

export function makeMetreQuestions(difficulty = 'mixed') {
  if (difficulty === 'easy') {
    return makeEasyMetreQuestions()
  }

  if (difficulty === 'medium') {
    return makeMediumMetreQuestions()
  }

  if (difficulty === 'hard') {
    return makeHardMetreQuestions()
  }

  return shuffle([
    ...makeEasyMetreQuestions().slice(0, 80),
    ...makeMediumMetreQuestions().slice(0, 80),
    ...makeHardMetreQuestions().slice(0, 80)
  ])
}


// ==========================================
// METRES AND CENTIMETRES MEMORY MATCH
// ==========================================

export function makeMetreMemory(difficulty = 'mixed') {
  const values = shuffle(range(2, 50)).slice(0, 15)
  const cards = []

  values.forEach((m, i) => {
    const level = difficulty === 'mixed'
      ? ['easy', 'medium', 'hard'][i % 3]
      : difficulty

    let first
    let second

    if (level === 'easy') {
      first = `${m} m`
      second = `${m * 100} cm`
    } else if (level === 'medium') {
      const extra = ((i * 17) % 99) + 1
      const total = m * 100 + extra

      first = `${metresFromCm(total)} m`
      second = `${total} cm`
    } else {
      const extra = 101 + ((i * 19) % 190)
      const total = m * 100 + extra

      first = `${m} m ${extra} cm`
      second = `${metresFromCm(total)} m`
    }

    cards.push({
      id: `metre-a-${i}`,
      pair: i,
      text: first,
      isPicture: false
    })

    cards.push({
      id: `metre-b-${i}`,
      pair: i,
      text: second,
      isPicture: false
    })
  })

  // Avoid equivalent values belonging to different pairs.
  const totals = new Set()

  for (let i = 0; i < cards.length; i += 2) {
    const text = cards[i].text
    const match = text.match(/^(\d+(?:\.\d+)?) m(?: (\d+) cm)?$/)

    const total = Math.round(Number(match[1]) * 100)
      + Number(match[2] || 0)

    if (totals.has(total)) {
      return makeMetreMemory(difficulty)
    }

    totals.add(total)
  }

  return shuffle(cards)
}
