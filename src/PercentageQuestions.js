import { fractionTextPicture } from './FractionQuestions.js'

export const percentageTopics = {
  percentages: {
    title: 'Percentages',
    icon: '💯',
    type: 'percentages',
    items: ['Percentages']
  }
}

export function isPercentageTopic(id) {
  return id === 'percentages'
}

function shuffle(items) {
  const result = [...items]

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }

  return result
}

function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function pick(items) {
  return items[rand(0, items.length - 1)]
}

function number(n) {
  return String(Number(n.toFixed(4)))
}

function gcd(a, b) {
  while (b) {
    ;[a, b] = [b, a % b]
  }

  return a || 1
}

function fraction(n, d) {
  const g = gcd(n, d)
  return `${n / g}/${d / g}`
}

function choices(answer, alternatives, suffix = '') {
  const correct = number(answer) + suffix
  const result = [correct]

  for (const candidate of alternatives) {
    if (!Number.isFinite(candidate) || candidate < 0) {
      continue
    }

    const text = number(candidate) + suffix

    if (!result.includes(text)) {
      result.push(text)
    }

    if (result.length === 4) break
  }

  let offset = 1

  while (result.length < 4) {
    const text = number(answer + offset) + suffix

    if (!result.includes(text)) {
      result.push(text)
    }

    offset++
  }

  return shuffle(result)
}

function question(
  prompt,
  answer,
  options,
  difficulty,
  picture = null
) {
  return {
    prompt,
    answer,
    choices: options,
    difficulty,
    picture
  }
}

// ==========================================
// PERCENTAGE GRID
// ==========================================

export function percentagePicture(percent) {
  let cells = ''

  for (let i = 0; i < 100; i++) {
    const x = 25 + (i % 10) * 25
    const y = 25 + Math.floor(i / 10) * 25

    cells += `
      <rect
        x="${x}"
        y="${y}"
        width="25"
        height="25"
        fill="${i < percent ? '#60a5fa' : '#ffffff'}"
        stroke="#334155"
        stroke-width="1.2"
      />
    `
  }

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg"
      width="300" height="300"
      viewBox="0 0 300 300">
      <rect width="300" height="300"
        rx="14" fill="white"/>
      ${cells}
    </svg>
  `

  return 'data:image/svg+xml;charset=UTF-8,' +
    encodeURIComponent(svg)
}

// ==========================================
// EASY QUESTIONS
// ==========================================

export function makeEasyPercentageQuestions() {
  const questions = []

  for (let p = 0; p <= 100; p += 5) {
    questions.push(question(
      'What percentage is shaded?',
      `${p}%`,
      choices(p, [
        100 - p,
        (p + 10) % 101,
        (p + 20) % 101,
        (p + 30) % 101
      ], '%'),
      'easy',
      percentagePicture(p)
    ))
  }

  for (let i = 0; i < 60; i++) {
    const p = rand(1, 100)

    questions.push(question(
      `${p} out of 100 is what percentage?`,
      `${p}%`,
      choices(p, [
        100 - p,
        (p + 10) % 101,
        (p + 20) % 101,
        (p + 30) % 101
      ], '%'),
      'easy'
    ))
  }

  for (let i = 0; i < 40; i++) {
    const p = pick([10, 20, 25, 50, 75, 100])

    questions.push(question(
      `How many squares should be shaded to show ${p}% of 100 squares?`,
      String(p),
      choices(p, [
        100 - p,
        (p + 5) % 101,
        (p + 10) % 101,
        (p + 15) % 101
      ]),
      'easy'
    ))
  }

  return shuffle(questions)
}

// ==========================================
// MEDIUM QUESTIONS
// ==========================================

export function makeMediumPercentageQuestions() {
  const questions = []

  const common = [
    [1, 2], [1, 4], [3, 4],
    [1, 5], [2, 5], [3, 5], [4, 5],
    [1, 10], [3, 10], [7, 10],
    [1, 20], [3, 20], [7, 20],
    [9, 20], [11, 20], [17, 20]
  ]

  for (let i = 0; i < 120; i++) {
    const mode = i % 4

    if (mode === 0) {
      const [n, d] = pick(common)
      const answer = n / d * 100

      questions.push(question(
        `Convert ${n}/${d} to a percentage.`,
        number(answer) + '%',
        choices(answer, [
          answer / 10,
          100 - answer,
          answer + 10,
          answer * 2
        ], '%'),
        'medium'
      ))
    }

    if (mode === 1) {
      const p = rand(1, 100)
      const decimal = number(p / 100)

      questions.push(question(
        `Convert ${decimal} to a percentage.`,
        `${p}%`,
        choices(p, [
          p / 10,
          p * 10,
          100 - p,
          p + 5
        ], '%'),
        'medium'
      ))
    }

    if (mode === 2) {
      const p = rand(1, 100)
      const answer = p / 100

      questions.push(question(
        `Convert ${p}% to a decimal.`,
        number(answer),
        choices(answer, [
          p / 10,
          p / 1000,
          p,
          answer + 0.1
        ]),
        'medium'
      ))
    }

    if (mode === 3) {
      const p = pick([5, 10, 20, 25, 30, 40, 50, 75])
      const total = rand(2, 30) * 20
      const answer = total * p / 100

      questions.push(question(
        `What is ${p}% of ${total}?`,
        number(answer),
        choices(answer, [
          total - answer,
          answer * 2,
          answer + 10,
          answer / 2
        ]),
        'medium'
      ))
    }
  }

  return shuffle(questions)
}

// ==========================================
// HARD QUESTIONS
// ==========================================

export function makeHardPercentageQuestions() {
  const questions = []

  for (let i = 0; i < 120; i++) {
    const mode = i % 5
    const p = pick([5, 10, 15, 20, 25, 30, 40, 50])
    const price = rand(2, 50) * 100
    const change = price * p / 100

    if (mode === 0) {
      const answer = price - change
      const item = pick([
        'school bag', 'pair of shoes',
        'jacket', 'bicycle', 'watch'
      ])

      questions.push(question(
        `A ${item} costs ${price} baht. It has a ${p}% discount. What is the sale price?`,
        number(answer) + ' baht',
        choices(answer, [
          change,
          price + change,
          price,
          answer + 50
        ], ' baht'),
        'hard'
      ))
    }

    if (mode === 1) {
      const answer = price + change

      questions.push(question(
        `A product costs ${price} baht. Its price increases by ${p}%. What is the new price?`,
        number(answer) + ' baht',
        choices(answer, [
          price - change,
          change,
          price,
          answer + 100
        ], ' baht'),
        'hard'
      ))
    }

    if (mode === 2) {
      const sale = price - change

      questions.push(question(
        `After a ${p}% discount, an item costs ${sale} baht. What was its original price?`,
        number(price) + ' baht',
        choices(price, [
          sale,
          sale + sale * p / 100,
          price + change,
          price + 100
        ], ' baht'),
        'hard'
      ))
    }

    if (mode === 3) {
      const total = rand(2, 10) * 20
      const percent = pick([10, 20, 25, 40, 50, 75])
      const part = total * percent / 100

      questions.push(question(
        `${part} out of ${total} students walk to school. What percentage of the students walk to school?`,
        `${percent}%`,
        choices(percent, [
          100 - percent,
          percent + 10,
          percent / 2,
          percent + 5
        ], '%'),
        'hard'
      ))
    }

    if (mode === 4) {
      const total = rand(2, 30) * 100
      const answer = total * p / 100

      questions.push(question(
        `You have ${total} baht and save ${p}% of it. How much money do you save?`,
        number(answer) + ' baht',
        choices(answer, [
          total - answer,
          answer * 2,
          answer + 100,
          answer / 2
        ], ' baht'),
        'hard'
      ))
    }
  }

  return shuffle(questions)
}

// ==========================================
// QUESTION SELECTOR
// ==========================================

export function makePercentageQuestions(
  id,
  difficulty = 'mixed'
) {
  if (!isPercentageTopic(id)) return []

  if (difficulty === 'easy') {
    return makeEasyPercentageQuestions()
  }

  if (difficulty === 'medium') {
    return makeMediumPercentageQuestions()
  }

  if (difficulty === 'hard') {
    return makeHardPercentageQuestions()
  }

  return shuffle([
    ...makeEasyPercentageQuestions(),
    ...makeMediumPercentageQuestions(),
    ...makeHardPercentageQuestions()
  ])
}

// ==========================================
// SNAKES AND LADDERS
// ==========================================

export function makePercentageBoard(
  id,
  difficulty = 'mixed'
) {
  const questions = makePercentageQuestions(
    id, difficulty
  ).slice(0, 30)

  return {
    title: 'Percentages',
    subtitle: 'Practise percentages',
    question: 'Solve the percentage question.',
    words: questions.map(() => '?'),
    sentences: questions.map(q =>
      q.prompt + '\n' + q.choices.join(' / ')
    ),
    answers: questions.map(q => q.answer),
    pictures: questions.map(q => q.picture)
  }
}

// ==========================================
// MEMORY MATCH
// ==========================================

export function makePercentageMemory(
  id,
  difficulty = 'mixed'
) {
  const count = difficulty === 'easy'
    ? 4
    : difficulty === 'hard'
    ? 8
    : 6

  const pool = shuffle([
    5, 10, 15, 20, 25, 30, 35, 40,
    45, 50, 55, 60, 65, 70, 75,
    80, 85, 90, 95, 100
  ]).slice(0, count)

  const cards = []

  pool.forEach((p, i) => {
    let first
    let isPicture = false

    if (difficulty === 'easy') {
      first = percentagePicture(p)
      isPicture = true
    } else if (difficulty === 'medium') {
      first = number(p / 100)
    } else if (difficulty === 'hard') {
      first = fractionTextPicture(fraction(p, 100))
      isPicture = true
    } else {
      if (i % 3 === 0) {
        first = percentagePicture(p)
        isPicture = true
      } else if (i % 3 === 1) {
        first = number(p / 100)
      } else {
        first = fractionTextPicture(fraction(p, 100))
        isPicture = true
      }
    }

    cards.push({
      id: `percentage-a-${i}`,
      pair: i,
      text: first,
      isPicture
    })

    cards.push({
      id: `percentage-b-${i}`,
      pair: i,
      text: `${p}%`,
      isPicture: false
    })
  })

  return shuffle(cards)
}

// ==========================================
// PERCENTAGE ORDERING TRAIN
// ==========================================

function textPicture(text) {
  if (String(text).includes('/')) {
    return fractionTextPicture(text)
  }

  const safe = String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg"
      width="300" height="140"
      viewBox="0 0 300 140">
      <rect width="300" height="140"
        rx="12" fill="white"/>
      <text x="150" y="85"
        text-anchor="middle"
        font-family="Arial, sans-serif"
        font-size="40"
        font-weight="bold"
        fill="#1e293b">${safe}</text>
    </svg>
  `

  return 'data:image/svg+xml;charset=UTF-8,' +
    encodeURIComponent(svg)
}

export function makePercentageTrain(
  id,
  difficulty = 'mixed'
) {
  return Array.from({ length: 8 }, (_, i) => {
    const ascending = difficulty === 'easy'
      ? true
      : difficulty === 'hard'
      ? false
      : i % 2 === 0

    const values = shuffle([
      5, 10, 15, 20, 25, 30, 40,
      50, 60, 70, 75, 80, 90, 100
    ]).slice(0, 3)

    const items = values.map((p, j) => {
      let label = `${p}%`
      let picture

      if (difficulty === 'easy') {
        picture = percentagePicture(p)
      } else if (difficulty === 'medium') {
        label = j % 2 === 0
          ? number(p / 100)
          : `${p}%`

        picture = textPicture(label)
      } else {
        label = j === 0
          ? `${p}%`
          : j === 1
          ? number(p / 100)
          : fraction(p, 100)

        picture = textPicture(label)
      }

      return {
        id: `item-${j}`,
        size: label,
        value: p,
        picture
      }
    })

    const ordered = [...items].sort(
      (a, b) => ascending
        ? a.value - b.value
        : b.value - a.value
    )

    return {
      prompt: ascending
        ? 'Arrange from smallest to largest.'
        : 'Arrange from largest to smallest.',
      items: shuffle(items),
      answer: ordered.map(item => item.id)
    }
  })
}