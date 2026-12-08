export const fractionTopics = {
  understandingFractions: {
    title: 'Understanding Fractions',
    icon: '🍕',
    type: 'fractions',
    items: ['Fractions']
  },
  comparingFractions: {
    title: 'Comparing Fractions',
    icon: '⚖️',
    type: 'fractions',
    items: ['Fractions']
  },
  addingFractions: {
    title: 'Addition with Fractions',
    icon: '➕',
    type: 'fractions',
    items: ['Addition']
  },
  subtractingFractions: {
    title: 'Subtraction with Fractions',
    icon: '➖',
    type: 'fractions',
    items: ['Subtraction']
  },
  multiplyingFractions: {
    title: 'Multiplication with Fractions',
    icon: '✖️',
    type: 'fractions',
    items: ['Multiplication']
  },
  dividingFractions: {
    title: 'Division with Fractions',
    icon: '➗',
    type: 'fractions',
    items: ['Division']
  }
}

export function isFractionTopic(id) {
  return Object.prototype.hasOwnProperty.call(
    fractionTopics, id
  )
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
  return Math.floor(
    Math.random() * (max - min + 1)
  ) + min
}

function gcd(a, b) {
  a = Math.abs(a)
  b = Math.abs(b)

  while (b !== 0) {
    ;[a, b] = [b, a % b]
  }

  return a || 1
}

function simplify(n, d) {
  if (d === 0) {
    throw new Error('Zero denominator')
  }

  if (d < 0) {
    n = -n
    d = -d
  }

  const g = gcd(n, d)

  return [n / g, d / g]
}

function fraction(n, d) {
  return `${n}/${d}`
}

function format(n, d, mixed = false) {
  const [a, b] = simplify(n, d)

  if (b === 1) return String(a)

  if (mixed && a > b) {
    return `${Math.floor(a / b)} ${a % b}/${b}`
  }

  return fraction(a, b)
}

function value(text) {
  const parts = String(text).trim().split(' ')

  if (parts.length === 2) {
    return Number(parts[0]) + value(parts[1])
  }

  if (parts[0].includes('/')) {
    const [n, d] = parts[0].split('/').map(Number)
    return n / d
  }

  return Number(parts[0])
}

function numericChoices(answer, candidates = []) {
  const choices = [answer]

  function add(candidate) {
    if (!Number.isFinite(value(candidate))) return
    if (value(candidate) < 0) return

    if (
      choices.some(
        x => Math.abs(value(x) - value(candidate)) < 1e-10
      )
    ) return

    choices.push(candidate)
  }

  candidates.forEach(candidate => {
    if (choices.length < 4) add(candidate)
  })

  while (choices.length < 4) {
    add(format(rand(1, 30), rand(1, 12)))
  }

  return shuffle(choices)
}

function makeQuestion(
  prompt,
  answer,
  choices,
  difficulty,
  picture = null
) {
  return {
    prompt,
    answer,
    choices,
    difficulty,
    picture
  }
}

// ==========================================
// VISUAL FRACTION DIAGRAMS
// ==========================================

function svgPicture(content, width = 440, height = 220) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg"
      width="${width}" height="${height}"
      viewBox="0 0 ${width} ${height}">
      <rect width="100%" height="100%"
        rx="14" fill="white"/>
      ${content}
    </svg>
  `

  return 'data:image/svg+xml;charset=UTF-8,' +
    encodeURIComponent(svg)
}

function fractionPicture(n, d, style = 'circle') {
  let content = ''

  if (style === 'circle') {
    const cx = 220
    const cy = 110
    const r = 92

    for (let i = 0; i < d; i++) {
      const a = -Math.PI / 2 + i * 2 * Math.PI / d
      const b = -Math.PI / 2 + (i + 1) * 2 * Math.PI / d

      const x1 = cx + r * Math.cos(a)
      const y1 = cy + r * Math.sin(a)
      const x2 = cx + r * Math.cos(b)
      const y2 = cy + r * Math.sin(b)

      content += `
        <path
          d="M ${cx} ${cy}
          L ${x1} ${y1}
          A ${r} ${r} 0 0 1 ${x2} ${y2} Z"
          fill="${i < n ? '#60a5fa' : '#ffffff'}"
          stroke="#334155"
          stroke-width="2.5"/>
      `
    }
  } else if (style === 'bar') {
    const w = 380 / d

    for (let i = 0; i < d; i++) {
      content += `
        <rect x="${30 + i * w}" y="65"
          width="${w}" height="90"
          fill="${i < n ? '#60a5fa' : '#ffffff'}"
          stroke="#334155" stroke-width="2"/>
      `
    }
  } else {
    const columns = Math.min(d, 6)
    const rows = Math.ceil(d / columns)

    for (let i = 0; i < d; i++) {
      const x = 220 -
        (columns - 1) * 31 +
        (i % columns) * 62

      const y = 110 -
        (rows - 1) * 35 +
        Math.floor(i / columns) * 70

      content += `
        <circle cx="${x}" cy="${y}" r="24"
          fill="${i < n ? '#60a5fa' : '#ffffff'}"
          stroke="#334155" stroke-width="2"/>
      `
    }
  }

  return svgPicture(content)
}

// ==========================================
// VERTICAL FRACTION NOTATION
// ==========================================

export function fractionTextPicture(text) {
  const tokens = String(text).split(
    /(\d+\s+\d+\/\d+|\d+\/\d+)/g
  ).filter(Boolean)

  let x = 15
  let content = ''

  function drawText(t, px, py, size = 30) {
    const safe = String(t)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')

    return `
      <text x="${px}" y="${py}"
        font-family="Arial, sans-serif"
        font-size="${size}"
        font-weight="bold"
        text-anchor="middle"
        fill="#1e293b">${safe}</text>
    `
  }

  tokens.forEach(token => {
    const match = token.match(
      /^(?:(\d+)\s+)?(\d+)\/(\d+)$/
    )

    if (match) {
      const [, whole, n, d] = match

      if (whole) {
        const w = whole.length * 19 + 12
        content += drawText(whole, x + w / 2, 60)
        x += w
      }

      const w = Math.max(n.length, d.length) * 19 + 18
      const cx = x + w / 2

      content += drawText(n, cx, 33)
      content += `
        <line x1="${x + 3}" y1="46"
          x2="${x + w - 3}" y2="46"
          stroke="#1e293b" stroke-width="2.5"/>
      `
      content += drawText(d, cx, 81)

      x += w + 8
    } else {
      const w = Math.max(18, token.length * 18)

      content += drawText(
        token, x + w / 2, 60
      )

      x += w
    }
  })

  return svgPicture(content, x + 15, 100)
}

// ==========================================
// UNDERSTANDING FRACTIONS
// ==========================================

function understandingQuestions(difficulty) {
  const questions = []

  for (let i = 0; i < 120; i++) {
    const d = rand(2, 12)
    const n = rand(1, d - 1)

    if (difficulty === 'easy') {
      const mode = i % 3

      if (mode === 0) {
        const answer = fraction(n, d)

        questions.push(makeQuestion(
          'What fraction is shaded?',
          answer,
          numericChoices(answer, [
            fraction(d - n, d),
            fraction(d, n),
            fraction(n + 1, d)
          ]),
          difficulty,
          fractionPicture(
            n, d,
            ['circle', 'bar', 'objects'][i % 3 === 0
              ? Math.floor(i / 3) % 3
              : 0]
          )
        ))
      } else {
        const answer = String(mode === 1 ? n : d)

        questions.push(makeQuestion(
          mode === 1
            ? `What is the numerator of ${n}/${d}?`
            : `What is the denominator of ${n}/${d}?`,
          answer,
          shuffle([
            answer,
            ...shuffle(
              Array.from(
                { length: 20 },
                (_, j) => String(j + 1)
              ).filter(x => x !== answer)
            ).slice(0, 3)
          ]),
          difficulty
        ))
      }
    } else if (difficulty === 'medium') {
      const k = rand(2, 5)

      const answer = fraction(n * k, d * k)

      questions.push(makeQuestion(
        `Which fraction is equivalent to ${n}/${d}?`,
        answer,
        numericChoices(answer, [
          fraction(n * k, d),
          fraction(n, d * k),
          fraction(n + k, d + k)
        ]),
        difficulty
      ))
    } else {
      const mode = i % 3

      if (mode === 0) {
        const k = rand(2, 8)
        const answer = format(n, d)

        questions.push(makeQuestion(
          `Simplify ${n*k}/${d*k}.`,
          answer,
          numericChoices(answer, [
            fraction(n, d * k),
            fraction(n * k, d),
            fraction(n + 1, d)
          ]),
          difficulty
        ))
      } else if (mode === 1) {
        const whole = rand(1, 5)
        const answer = format(whole * d + n, d)

        questions.push(makeQuestion(
          `Write ${whole} ${n}/${d} as an improper fraction.`,
          answer,
          numericChoices(answer, [
            fraction(whole + n, d),
            fraction(whole * n, d),
            fraction(whole * d, d)
          ]),
          difficulty
        ))
      } else {
        const whole = rand(1, 5)
        const answer = format(
          whole * d + n, d, true
        )

        questions.push(makeQuestion(
          `Write ${whole*d+n}/${d} as a mixed number.`,
          answer,
          numericChoices(answer, [
            `${whole + 1} ${n}/${d}`,
            `${whole} ${d-n}/${d}`,
            `${whole + 2} ${n}/${d}`
          ]),
          difficulty
        ))
      }
    }
  }

  return shuffle(questions)
}

// ==========================================
// COMPARING FRACTIONS
// ==========================================

function comparingQuestions(difficulty) {
  const questions = []

  for (let i = 0; i < 120; i++) {
    const b = rand(2, 12)
    const d = difficulty === 'easy'
      ? b
      : rand(2, 12)

    const a = rand(1, b - 1)
    const c = rand(1, d - 1)

    if (difficulty === 'hard' && i % 2 === 0) {
      const numbers = []

      while (numbers.length < 4) {
        const den = rand(2, 12)
        const f = fraction(rand(1, den - 1), den)

        if (!numbers.some(x => value(x) === value(f))) {
          numbers.push(f)
        }
      }

      const largest = i % 4 === 0

      const ordered = [...numbers].sort(
        (x, y) => value(x) - value(y)
      )

      const answer = largest
        ? ordered[ordered.length - 1]
        : ordered[0]

      questions.push(makeQuestion(
        largest
          ? 'Which fraction is the largest?'
          : 'Which fraction is the smallest?',
        answer,
        shuffle(numbers),
        difficulty
      ))
    } else {
      const left = a * d
      const right = c * b

      const answer = left > right
        ? '>'
        : left < right
        ? '<'
        : '='

      questions.push(makeQuestion(
        `${a}/${b} ___ ${c}/${d}`,
        answer,
        shuffle(['>', '<', '=']),
        difficulty
      ))
    }
  }

  return shuffle(questions)
}

// ==========================================
// FRACTION OPERATIONS
// ==========================================

const operations = {
  addingFractions: '+',
  subtractingFractions: '-',
  multiplyingFractions: '×',
  dividingFractions: '÷'
}

function operationQuestions(id, difficulty) {
  const questions = []
  const symbol = operations[id]

  for (let i = 0; i < 120; i++) {
    let b = rand(2, 12)
    let d = rand(2, 12)
    let a = rand(1, b - 1)
    let c = rand(1, d - 1)

    if (difficulty === 'easy') {
      if (symbol === '+' || symbol === '-') {
        d = b
        c = rand(1, d - 1)
      } else {
        c = rand(2, 8)
        d = 1
      }
    }

    if (difficulty === 'medium') {
      if (symbol === '+' || symbol === '-') {
        while (d === b) {
          d = rand(2, 12)
        }

        c = rand(1, d - 1)
      }
    }

    if (difficulty === 'hard') {
      a += rand(1, 4) * b
      c += rand(1, 3) * d
    }

    if (symbol === '-' && difficulty === 'hard' && i % 2 === 0) {
      b = rand(3, 12)
      d = b

      const smallPart = rand(1, b - 2)
      const largePart = rand(smallPart + 1, b - 1)

      const whole = rand(1, 3)

      a = (whole + rand(1, 3)) * b + smallPart
      c = whole * b + largePart
    }

    if (symbol === '-' && a * d < c * b) {
      ;[a, b, c, d] = [c, d, a, b]
    }

    let n
    let den

    if (symbol === '+') {
      n = a * d + c * b
      den = b * d
    } else if (symbol === '-') {
      n = a * d - c * b
      den = b * d
    } else if (symbol === '×') {
      n = a * c
      den = b * d
    } else {
      n = a * d
      den = b * c
    }

    const mixed = difficulty === 'hard'

    const answer = format(n, den, mixed)

    const left = mixed
      ? format(a, b, true)
      : d === 1 && b === 1
      ? String(a)
      : fraction(a, b)

    const right = mixed
      ? format(c, d, true)
      : d === 1
      ? String(c)
      : fraction(c, d)

    const choices = numericChoices(answer, [
      format(a + c, b + d, mixed),
      format(a * c, b * d, mixed),
      format(a * d, b * c, mixed),
      format(n + 1, den, mixed),
      format(n, den + 1, mixed)
    ])

    questions.push(makeQuestion(
      `${left} ${symbol} ${right} = ?`,
      answer,
      choices,
      difficulty
    ))
  }

  return shuffle(questions)
}

// ==========================================
// QUESTION SELECTOR
// ==========================================

export function makeFractionQuestions(
  id,
  difficulty = 'mixed'
) {
  if (!isFractionTopic(id)) return []

  function generate(level) {
    if (id === 'understandingFractions') {
      return understandingQuestions(level)
    }

    if (id === 'comparingFractions') {
      return comparingQuestions(level)
    }

    return operationQuestions(id, level)
  }

  if (difficulty === 'mixed') {
    return shuffle([
      ...generate('easy'),
      ...generate('medium'),
      ...generate('hard')
    ])
  }

  return generate(difficulty)
}

// ==========================================
// SNAKES AND LADDERS
// ==========================================

export function makeFractionBoard(
  id,
  difficulty = 'mixed'
) {
  const questions = makeFractionQuestions(
    id, difficulty
  ).slice(0, 30)

  return {
    title: fractionTopics[id].title,
    subtitle: 'Practise fractions',
    question: 'Solve the fraction question.',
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

export function makeFractionMemory(
  id,
  difficulty = 'mixed'
) {
  const count = difficulty === 'easy'
    ? 4
    : difficulty === 'hard'
    ? 8
    : 6

  const cards = []
  const used = new Set()

  if (
    id === 'understandingFractions' ||
    id === 'comparingFractions'
  ) {
    const pool = shuffle([
      [1,2], [1,3], [2,3], [1,4],
      [3,4], [1,5], [2,5], [3,5],
      [4,5], [1,6], [5,6], [3,8]
    ]).slice(0, count)

    pool.forEach(([n,d], i) => {
      const k = rand(2, 4)

      const first = id === 'understandingFractions' &&
        difficulty === 'easy'
        ? fractionPicture(n, d, 'bar')
        : fractionTextPicture(fraction(n, d))

      const second = fractionTextPicture(
        fraction(n*k, d*k)
      )

      cards.push({
        id: `fraction-a-${i}`,
        pair: i,
        text: first,
        isPicture: true
      })

      cards.push({
        id: `fraction-b-${i}`,
        pair: i,
        text: second,
        isPicture: true
      })
    })
  } else {
    const questions = makeFractionQuestions(
      id, difficulty
    )

    for (const q of questions) {
      const key = value(q.answer).toFixed(10)

      if (used.has(key)) continue

      used.add(key)

      const i = used.size - 1

      cards.push({
        id: `fraction-a-${i}`,
        pair: i,
        text: fractionTextPicture(
          q.prompt.replace(' = ?', '')
        ),
        isPicture: true
      })

      cards.push({
        id: `fraction-b-${i}`,
        pair: i,
        text: fractionTextPicture(q.answer),
        isPicture: true
      })

      if (used.size === count) break
    }
  }

  return shuffle(cards)
}

// ==========================================
// FRACTION ORDERING TRAIN
// ==========================================

export function makeFractionTrain(
  id,
  difficulty = 'mixed'
) {
  return Array.from({ length: 8 }, (_, i) => {
    const ascending = difficulty === 'easy'
      ? true
      : difficulty === 'hard'
      ? false
      : i % 2 === 0

    const items = []
    const used = new Set()

    const sharedDenominator = rand(5, 12)

    while (items.length < 3) {
      let text
      let display

      if (operations[id]) {
        const q = operationQuestions(
          id,
          difficulty === 'mixed'
            ? ['easy', 'medium', 'hard'][i % 3]
            : difficulty
        )[0]

        text = q.answer
        display = q.prompt.replace(' = ?', '')
      } else {
        const d = difficulty === 'easy'
          ? sharedDenominator
          : rand(2, 12)

        const n = rand(1, d - 1)

        text = fraction(n, d)
        display = text
      }

      const number = value(text)
      const key = number.toFixed(10)

      if (used.has(key)) continue

      used.add(key)

      items.push({
        id: `item-${items.length}`,
        size: display,
        value: number,
        picture: fractionTextPicture(display)
      })
    }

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