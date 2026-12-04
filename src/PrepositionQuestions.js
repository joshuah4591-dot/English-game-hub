export const prepositionTopics = {
  prepositionsOfPlace: {
    title: 'Prepositions of Place',
    icon: '📦',
    type: 'prepositions',
    items: [
      'in', 'on', 'under', 'next to',
      'behind', 'in front of', 'between',
      'above', 'below', 'opposite',
      'near', 'far from', 'inside', 'outside',
      'beside', 'in the middle of'
    ]
  }
}

export function isPrepositionTopic(id) {
  return id === 'prepositionsOfPlace'
}

function shuffle(items) {
  const result = [...items]

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }

  return result
}

const objects = [
  ['ball', '⚽'],
  ['cat', '🐱'],
  ['dog', '🐶'],
  ['apple', '🍎'],
  ['teddy bear', '🧸'],
  ['duck', '🦆'],
  ['rabbit', '🐰'],
  ['toy car', '🚗']
]

const positions = [
  'in',
  'on',
  'under',
  'next to',
  'behind',
  'in front of',
  'between',
  'above'
]

export function makePositionPicture(
  position,
  object
) {
  const box = (x, y) => `
    <rect x="${x}" y="${y}"
      width="130" height="100" rx="5"
      fill="#d9a066"
      stroke="#80552e" stroke-width="4"/>
    <path d="M${x} ${y + 20} h130"
      stroke="#80552e" stroke-width="3"/>
  `

  const item = (x, y) => `
    <text x="${x}" y="${y}"
      font-size="64"
      text-anchor="middle"
      dominant-baseline="central">
      ${object}
    </text>
  `

  let scene = ''

  switch (position) {
    case 'inside':
    case 'in':
      scene = `
        <rect x="155" y="100"
          width="170" height="120"
          fill="#a87543"
          stroke="#80552e" stroke-width="4"/>
        ${item(240, 125)}
        <rect x="155" y="150"
          width="170" height="70"
          fill="#d9a066"
          stroke="#80552e" stroke-width="4"/>
      `
      break

    case 'on':
      scene = box(175, 140) + item(240, 108)
      break

    case 'under':
      scene = `
        <rect x="120" y="90"
          width="240" height="20"
          rx="4" fill="#a87543"/>
        <rect x="135" y="110"
          width="18" height="140"
          fill="#80552e"/>
        <rect x="327" y="110"
          width="18" height="140"
          fill="#80552e"/>
        ${item(240, 195)}
      `
      break

    case 'beside':
    case 'next to':
      scene = box(100, 140) + item(285, 205)
      break

    case 'behind':
      scene = item(290, 135) + box(175, 140)
      break

    case 'in front of':
      scene = box(175, 100) + item(240, 210)
      break

    case 'between':
      scene =
        box(40, 140) +
        box(310, 140) +
        item(240, 205)
      break

    case 'below':
      scene = box(175, 25) + item(240, 205)
      break

    case 'near':
      scene = box(100, 140) + item(310, 205)
      break

    case 'far from':
      scene = box(25, 140) + item(420, 205)
      break

    case 'outside':
      scene = `
        <rect x="40" y="35"
          width="270" height="210"
          rx="12" fill="#dbeafe"
          stroke="#80552e" stroke-width="5"
          stroke-dasharray="12 5"/>
        ${item(395, 205)}
      `
      break

    case 'in the middle of':
      scene = `
        <rect x="75" y="40"
          width="330" height="205"
          rx="12" fill="#fef3c7"
          stroke="#80552e" stroke-width="4"/>
        ${item(240, 142)}
      `
      break

    case 'above':
      scene = box(175, 140) + item(240, 55)
      break
  }

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 480 300">
      <rect width="480" height="300"
        rx="20" fill="#f0f7ff"/>
      <rect y="250" width="480"
        height="50" fill="#e2ead8"/>
      ${scene}
    </svg>
  `

  return 'data:image/svg+xml;charset=utf-8,' +
    encodeURIComponent(svg)
}

export function makeBasicPrepositionQuestions() {
  const questions = []

  objects.forEach(([name, emoji]) => {
    positions.forEach(position => {
      const reference = position === 'between'
        ? 'the boxes'
        : position === 'under'
          ? 'the table'
          : 'the box'

      const wrong = positions.filter(
        value => value !== position
      )

      questions.push({
        prompt: `Where is the ${name}?`,
        answer: position,
        choices: shuffle([
          position,
          ...shuffle(wrong).slice(0, 3)
        ]),
        picture: makePositionPicture(
          position,
          emoji
        ),
        reference,
        difficulty: 'easy'
      })
    })
  })

  return shuffle(questions)
}

const advancedPositions = [
  ['below', 'the box', ['above', 'inside', 'behind']],
  ['near', 'the box', ['far from', 'inside', 'above']],
  ['far from', 'the box', ['near', 'inside', 'on']],
  ['inside', 'the box', ['outside', 'above', 'behind']],
  ['outside', 'the marked area', ['inside', 'above', 'under']],
  ['beside', 'the box', ['inside', 'above', 'under']],
  ['in the middle of', 'the marked area', ['outside', 'above', 'behind']]
]

function makeAdvancedPositionQuestions(difficulty) {
  return shuffle(
    objects.flatMap(([name, emoji]) =>
      advancedPositions.map(([position, reference, wrong]) => ({
        prompt: `The ${name} is ______ ${reference}.`,
        answer: position,
        choices: shuffle([position, ...wrong]),
        picture: makePositionPicture(position, emoji),
        reference,
        difficulty
      }))
    )
  )
}

export function makeMediumPrepositionQuestions() {
  return shuffle(
    makeBasicPrepositionQuestions().map(q => {
      const object = q.prompt
        .replace('Where is the ', '')
        .replace('?', '')

      return {
        ...q,
        prompt: `The ${object} is ______ ${q.reference}.`,
        difficulty: 'medium'
      }
    })
  )
}

const townBuildings = [
  ['School', '🏫'],
  ['Bank', '🏦'],
  ['Hospital', '🏥'],
  ['Park', '🌳'],
  ['Library', '📚'],
  ['Hotel', '🏨'],
  ['Supermarket', '🛒'],
  ['Cinema', '🎬'],
  ['Bakery', '🥐'],
  ['Post Office', '📮'],
  ['Police Station', '👮'],
  ['Restaurant', '🍽️']
]

function makeTownPicture(buildings) {
  const locations = [
    [90, 80],
    [270, 80],
    [450, 80],
    [90, 320],
    [270, 320],
    [450, 320]
  ]

  const buildingsSvg = buildings.map(
    ([name, emoji], i) => {
      const [x, y] = locations[i]

      return `
        <rect x="${x - 78}" y="${y - 65}"
          width="156" height="130"
          rx="12" fill="white"
          stroke="#a4b99a" stroke-width="3"/>

        <text x="${x}" y="${y - 5}"
          font-size="58"
          text-anchor="middle"
          dominant-baseline="central">
          ${emoji}
        </text>

        <text x="${x}" y="${y + 47}"
          font-size="15"
          font-family="Arial, sans-serif"
          font-weight="bold"
          text-anchor="middle"
          fill="#25352b">
          ${name}
        </text>
      `
    }
  ).join('')

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 540 400">

      <rect width="540" height="400"
        rx="15" fill="#dcebd3"/>

      <rect y="160" width="540"
        height="80" fill="#777e85"/>

      <path d="M0 200 H540"
        stroke="white"
        stroke-width="4"
        stroke-dasharray="24 18"/>

      ${buildingsSvg}

    </svg>
  `

  return 'data:image/svg+xml;charset=utf-8,' +
    encodeURIComponent(svg)
}

export function makeHardPrepositionQuestions() {
  const questions = []

  for (let round = 0; round < 10; round++) {
    const buildings = shuffle(townBuildings).slice(0, 6)
    const names = buildings.map(b => b[0])
    const picture = makeTownPicture(buildings)

    function add(prompt, answer, wrong) {
      questions.push({
        prompt,
        answer,
        choices: shuffle([
          answer,
          ...shuffle(wrong).slice(0, 3)
        ]),
        picture,
        difficulty: 'hard'
      })
    }

    for (let i = 0; i < 6; i++) {
      const opposite = (i + 3) % 6

      add(
        `Which place is opposite the ${names[i]}?`,
        names[opposite],
        names.filter(
          n => n !== names[opposite] && n !== names[i]
        )
      )
    }

    add(
      `Which place is between the ${names[0]} and the ${names[2]}?`,
      names[1],
      names.slice(3)
    )

    add(
      `Which place is between the ${names[3]} and the ${names[5]}?`,
      names[4],
      names.slice(0, 3)
    )

    add(
      `The ${names[0]} is ______ the ${names[3]}.`,
      'opposite',
      ['between', 'inside', 'under']
    )

    add(
      `The ${names[1]} is ______ the ${names[0]} and the ${names[2]}.`,
      'between',
      ['opposite', 'inside', 'under']
    )

    add(
      `The ${names[0]} is ______ the ${names[1]}.`,
      'next to',
      ['opposite', 'inside', 'under']
    )
  }

  return shuffle(questions)
}

export function makePrepositionQuestions(
  id,
  difficulty = 'mixed'
) {
  if (difficulty === 'easy') {
    return makeBasicPrepositionQuestions()
  }

  if (difficulty === 'medium') {
    return shuffle([
      ...makeMediumPrepositionQuestions(),
      ...makeAdvancedPositionQuestions('medium')
    ])
  }

  if (difficulty === 'hard') {
    return shuffle([
      ...makeHardPrepositionQuestions(),
      ...makeAdvancedPositionQuestions('hard')
    ])
  }

  return shuffle([
    ...makeBasicPrepositionQuestions(),
    ...makeMediumPrepositionQuestions(),
    ...makeHardPrepositionQuestions(),
    ...makeAdvancedPositionQuestions('medium'),
    ...makeAdvancedPositionQuestions('hard')
  ])
}

export function makePrepositionBoard(
  id,
  difficulty = 'mixed'
) {
  const questions = makePrepositionQuestions(
    id, difficulty
  ).slice(0, 30)

  return {
    title: 'Prepositions of Place',
    subtitle: 'Where is it?',
    question: 'Choose the correct answer.',
    words: questions.map(() => '?'),
    sentences: questions.map(q =>
      q.prompt + '\n' + q.choices.join(' / ')
    ),
    answers: questions.map(q => q.answer),
    pictures: questions.map(q => q.picture)
  }
}

export function makePrepositionMemory(
  id,
  difficulty = 'mixed'
) {
  const count = difficulty === 'easy' ? 6 : 8

  const selected = shuffle(positions).slice(0, count)
  const cards = []

  selected.forEach((position, i) => {
    const object = objects[
      Math.floor(Math.random() * objects.length)
    ]

    cards.push({
      id: `picture-${i}`,
      pair: i,
      text: makePositionPicture(position, object[1]),
      isPicture: true
    })

    cards.push({
      id: `word-${i}`,
      pair: i,
      text: position,
      isPicture: false
    })
  })

  return shuffle(cards)
}

export function makePrepositionTrain(
  id,
  difficulty = 'mixed'
) {
  const sentences = []

  const selected = shuffle(positions).slice(0, 6)

  selected.forEach(position => {
    const [name] = objects[
      Math.floor(Math.random() * objects.length)
    ]

    const reference =
      position === 'between' ? 'the boxes' :
      position === 'under' ? 'the table' :
      'the box'

    let sentence = `The ${name} is ${position} ${reference}.`

    if (difficulty === 'medium') {
      sentence = `Look at the ${name} ${position} ${reference}.`
    }

    if (difficulty === 'hard') {
      sentence = `Can you see the ${name} ${position} ${reference}?`
    }

    sentences.push(sentence.split(' '))
  })

  return sentences
}