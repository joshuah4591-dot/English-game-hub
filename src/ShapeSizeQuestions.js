export const shapeSizeTopics = {
  shapeSizeComparison: {
    title: '2D Shapes - Size and Comparison',
    icon: '🔺',
    type: 'shapeSize',
    items: ['Triangle', 'Quadrilateral', 'Oval', 'Circle']
  }
}

export function isShapeSizeTopic(id) {
  return id === 'shapeSizeComparison'
}

const shapes = [
  'triangle',
  'quadrilateral',
  'oval',
  'circle'
]

const sizes = ['small', 'medium', 'large']

const colours = [
  '#60a5fa',
  '#fbbf24',
  '#4ade80',
  '#f87171',
  '#c084fc'
]

function shuffle(items) {
  const result = [...items]

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }

  return result
}

function random(items) {
  return items[Math.floor(Math.random() * items.length)]
}

function drawShape(shape, size, x, y, colour) {
  const r = {
    small: 19,
    medium: 32,
    large: 46
  }[size]

  const style = `fill="${colour}" stroke="#334155" stroke-width="2.5"`

  if (shape === 'triangle') {
    return `<polygon points="${x},${y-r} ${x-r},${y+r} ${x+r},${y+r}" ${style}/>`
  }

  if (shape === 'quadrilateral') {
    return `<rect x="${x-r}" y="${y-r}" width="${r*2}" height="${r*2}" ${style}/>`
  }

  if (shape === 'oval') {
    return `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*0.65}" ${style}/>`
  }

  return `<circle cx="${x}" cy="${y}" r="${r}" ${style}/>`
}

export function makeShapePicture(
  items,
  labelled = true,
  colour = random(colours)
) {
  const width = Math.max(140, items.length * 140)
  const height = labelled ? 170 : 130

  const drawings = items.map((item, i) => {
    const x = 70 + i * 140

    return `
      ${drawShape(item.shape, item.size, x, 65, colour)}
      ${labelled ? `
        <text x="${x}" y="145"
          font-family="Arial, sans-serif"
          font-size="23"
          font-weight="bold"
          text-anchor="middle"
          fill="#1e293b">
          ${String.fromCharCode(65 + i)}
        </text>
      ` : ''}
    `
  }).join('')

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg"
      width="${width}"
      height="${height}"
      viewBox="0 0 ${width} ${height}">
      <rect width="100%" height="100%"
        rx="15" fill="#ffffff"/>
      ${drawings}
    </svg>
  `

  return 'data:image/svg+xml;charset=UTF-8,' +
    encodeURIComponent(svg)
}

function question(prompt, answer, choices, picture, difficulty) {
  return {
    prompt,
    answer,
    choices: shuffle(choices),
    picture,
    difficulty
  }
}

// ==========================================
// EASY - IDENTIFY SIZE
// ==========================================

export function makeEasyShapeSizeQuestions() {
  const questions = []

  shapes.forEach(shape => {
    sizes.forEach(size => {
      for (let i = 0; i < 8; i++) {
        const items = shuffle(
          sizes.map(s => ({ shape, size: s }))
        )

        const correct = items.findIndex(
          item => item.size === size
        )

        questions.push(question(
          `Which ${shape} is ${size}?`,
          String.fromCharCode(65 + correct),
          ['A', 'B', 'C'],
          makeShapePicture(items),
          'easy'
        ))
      }
    })
  })

  return shuffle(questions)
}

// ==========================================
// MEDIUM - SAME AND DIFFERENT
// ==========================================

export function makeMediumShapeSizeQuestions() {
  const questions = []

  shapes.forEach(shape => {
    sizes.forEach(size => {
      for (let i = 0; i < 8; i++) {
        const compareSize = i < 4
        const same = i % 2 === 0

        const first = { shape, size }

        const second = compareSize
          ? {
              shape,
              size: same
                ? size
                : random(sizes.filter(s => s !== size))
            }
          : {
              shape: same
                ? shape
                : random(shapes.filter(s => s !== shape)),
              size
            }

        questions.push(question(
          compareSize
            ? 'Are these shapes the same size or different sizes?'
            : 'Are these the same shape or different shapes?',
          same ? 'Same' : 'Different',
          ['Same', 'Different'],
          makeShapePicture([first, second], false),
          'medium'
        ))
      }
    })
  })

  return shuffle(questions)
}

// ==========================================
// HARD - SHAPE AND SIZE TOGETHER
// ==========================================

export function makeHardShapeSizeQuestions() {
  const questions = []

  shapes.forEach(shape => {
    sizes.forEach(size => {
      for (let i = 0; i < 8; i++) {
        const otherShape = random(
          shapes.filter(s => s !== shape)
        )

        const otherSize = random(
          sizes.filter(s => s !== size)
        )

        const items = shuffle([
          { shape, size, match: true },
          { shape, size, match: true },
          { shape, size: otherSize },
          { shape: otherShape, size }
        ])

        const letters = items
          .map((item, index) =>
            item.match
              ? String.fromCharCode(65 + index)
              : null
          )
          .filter(Boolean)

        const answer = letters.join(' and ')

        const pairs = [
          'A and B',
          'A and C',
          'A and D',
          'B and C',
          'B and D',
          'C and D'
        ]

        const choices = [
          answer,
          ...shuffle(
            pairs.filter(p => p !== answer)
          ).slice(0, 3)
        ]

        questions.push(question(
          'Which two shapes are the same shape and the same size?',
          answer,
          choices,
          makeShapePicture(items),
          'hard'
        ))
      }
    })
  })

  return shuffle(questions)
}

// ==========================================
// QUESTION SELECTOR
// ==========================================

export function makeShapeSizeQuestions(
  id,
  difficulty = 'mixed'
) {
  if (difficulty === 'easy') {
    return makeEasyShapeSizeQuestions()
  }

  if (difficulty === 'medium') {
    return makeMediumShapeSizeQuestions()
  }

  if (difficulty === 'hard') {
    return makeHardShapeSizeQuestions()
  }

  return shuffle([
    ...makeEasyShapeSizeQuestions(),
    ...makeMediumShapeSizeQuestions(),
    ...makeHardShapeSizeQuestions()
  ])
}

// ==========================================
// SNAKES AND LADDERS
// ==========================================

export function makeShapeSizeBoard(
  id,
  difficulty = 'mixed'
) {
  const questions = makeShapeSizeQuestions(
    id, difficulty
  ).slice(0, 30)

  return {
    title: '2D Shapes - Size and Comparison',
    subtitle: 'Small, Medium, Large, Same and Different',
    question: 'Look at the shapes.',
    words: questions.map(() => '?'),
    sentences: questions.map(q =>
      q.prompt + '\n' + q.choices.join(' / ')
    ),
    answers: questions.map(q => q.answer),
    pictures: questions.map(q => q.picture)
  }
}

// ==========================================
// MEMORY
// ==========================================

export function makeShapeSizeMemory(
  id,
  difficulty = 'mixed'
) {
  const combinations = shapes.flatMap(shape =>
    sizes.map(size => ({ shape, size }))
  )

  const count = difficulty === 'easy'
    ? 4
    : difficulty === 'hard'
    ? 8
    : 6

  const selected = shuffle(combinations).slice(0, count)
  const cards = []

  selected.forEach((item, i) => {
    const picture = makeShapePicture(
      [item], false, '#60a5fa'
    )

    cards.push({
      id: `shape-a-${i}`,
      pair: i,
      text: picture,
      isPicture: true
    })

    cards.push({
      id: `shape-b-${i}`,
      pair: i,
      text: picture,
      isPicture: true
    })
  })

  return shuffle(cards)
}

// ==========================================
// TRAIN - ORDER SHAPES BY SIZE
// ==========================================

export function makeShapeSizeTrain(
  id,
  difficulty = 'mixed'
) {
  return Array.from({ length: 8 }, (_, i) => {
    const shape = random(shapes)
    const colour = random(colours)

    const ascending = difficulty === 'easy'
      ? true
      : difficulty === 'hard'
      ? false
      : i % 2 === 0

    const order = ascending
      ? [...sizes]
      : [...sizes].reverse()

    const items = sizes.map(size => ({
      id: size,
      size,
      picture: makeShapePicture(
        [{ shape, size }],
        false,
        colour
      )
    }))

    return {
      prompt: ascending
        ? 'Arrange from small to large.'
        : 'Arrange from large to small.',
      items: shuffle(items),
      answer: order
    }
  })
}