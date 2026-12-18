import {
  digitalTime,
  spokenTime
} from './ClockQuestions.js'

export const amPmTopics = {
  amPm: {
    title: 'AM and PM',
    icon: '🌞',
    type: 'amPm',
    items: ['AM and PM']
  }
}

export function isAmPmTopic(id) {
  return id === 'amPm'
}

function shuffle(items) {
  const result = [...items]

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))

    ;[result[i], result[j]] = [
      result[j], result[i]
    ]
  }

  return result
}

function pick(items) {
  return items[
    Math.floor(Math.random() * items.length)
  ]
}

function formatTime(total) {
  const value = ((total % 1440) + 1440) % 1440
  const h = Math.floor(value / 60)
  const m = value % 60

  return digitalTime(h % 12 || 12, m) +
    (h < 12 ? ' AM' : ' PM')
}

function writtenTime(total) {
  const value = ((total % 1440) + 1440) % 1440
  const h = Math.floor(value / 60)
  const m = value % 60

  return spokenTime(h % 12 || 12, m).toLowerCase()
}

const routines = [
  ['wake up', 6, 'in the morning'],
  ['brush my teeth', 6, 'in the morning'],
  ['eat breakfast', 7, 'in the morning'],
  ['leave for school', 7, 'in the morning'],
  ['arrive at school', 8, 'in the morning'],
  ['start my first lesson', 8, 'in the morning'],
  ['read a book', 9, 'in the morning'],
  ['have a morning break', 10, 'in the morning'],
  ['study mathematics', 11, 'in the morning'],
  ['eat lunch', 12, 'in the afternoon'],
  ['have an English lesson', 13, 'in the afternoon'],
  ['play basketball', 14, 'in the afternoon'],
  ['finish school', 15, 'in the afternoon'],
  ['arrive home', 16, 'in the afternoon'],
  ['play football', 17, 'in the afternoon'],
  ['eat dinner', 18, 'in the evening'],
  ['watch television', 19, 'in the evening'],
  ['take a shower', 20, 'in the evening'],
  ['go to bed', 21, 'at night'],
  ['fall asleep', 22, 'at night']
]

function question(prompt, answer, choices, difficulty, picture = null) {
  return {
    prompt,
    answer,
    choices: shuffle([...new Set(choices)]),
    difficulty,
    picture
  }
}

function optionsFor(total) {
  const answer = formatTime(total)

  const alternatives = [
    formatTime(total + 720),
    formatTime(total + 60),
    formatTime(total - 60),
    formatTime(total + 5),
    formatTime(total - 5),
    formatTime(total + 30)
  ]

  return [
    answer,
    ...shuffle(
      [...new Set(alternatives)].filter(
        t => t !== answer
      )
    ).slice(0, 3)
  ]
}

function clockPicture(total) {
  const h = Math.floor(total / 60) % 12
  const m = total % 60

  function point(angle, radius) {
    return {
      x: 160 + Math.sin(angle * Math.PI / 180) * radius,
      y: 160 - Math.cos(angle * Math.PI / 180) * radius
    }
  }

  let svg = '<svg xmlns="http://www.w3.org/2000/svg" ' +
    'width="320" height="320" viewBox="0 0 320 320">' +
    '<circle cx="160" cy="160" r="153" fill="white" ' +
    'stroke="#334155" stroke-width="7"/>'

  for (let i = 0; i < 60; i++) {
    const a = point(i * 6, 143)
    const b = point(i * 6, i % 5 === 0 ? 129 : 137)

    svg += `<line x1="${a.x}" y1="${a.y}" ` +
      `x2="${b.x}" y2="${b.y}" stroke="#334155" ` +
      `stroke-width="${i % 5 === 0 ? 3 : 1}"/>`
  }

  for (let n = 1; n <= 12; n++) {
    const p = point(n * 30, 110)

    svg += `<text x="${p.x}" y="${p.y}" ` +
      'text-anchor="middle" dominant-baseline="central" ' +
      'font-size="28" font-weight="bold" ' +
      `fill="#172033">${n}</text>`
  }

  const hour = point(h * 30 + m * 0.5, 72)
  const minute = point(m * 6, 119)

  svg += `<line x1="160" y1="160" ` +
    `x2="${hour.x}" y2="${hour.y}" ` +
    'stroke="#172033" stroke-width="12" ' +
    'stroke-linecap="round"/>'

  svg += `<line x1="160" y1="160" ` +
    `x2="${minute.x}" y2="${minute.y}" ` +
    'stroke="#2563eb" stroke-width="7" ' +
    'stroke-linecap="round"/>'

  svg += '<circle cx="160" cy="160" r="8" ' +
    'fill="#172033"/></svg>'

  return 'data:image/svg+xml;charset=UTF-8,' +
    encodeURIComponent(svg)
}

function makeEasy() {
  const questions = []

  for (const [activity, hour, context] of routines) {
    for (const minute of [0, 15, 30, 45]) {
      const total = hour * 60 + minute
      const time = digitalTime(hour % 12 || 12, minute)

      questions.push(question(
        `I ${activity} at ${time} ${context}.`,
        formatTime(total),
        [time + ' AM', time + ' PM'],
        'easy'
      ))

      questions.push(question(
        `I ${activity} ${context}. Is it AM or PM?`,
        hour < 12 ? 'AM' : 'PM',
        ['AM', 'PM'],
        'easy'
      ))
    }
  }

  questions.push(question(
    'Is noon AM or PM?',
    'PM',
    ['AM', 'PM'],
    'easy'
  ))

  questions.push(question(
    'Is midnight AM or PM?',
    'AM',
    ['AM', 'PM'],
    'easy'
  ))

  return shuffle(questions)
}

function makeMedium() {
  const questions = []

  for (const [activity, hour, context] of routines) {
    for (const minute of [0, 10, 25, 30, 45, 55]) {
      const total = hour * 60 + minute
      const answer = formatTime(total)

      questions.push(question(
        `I ${activity} at ${writtenTime(total)} ${context}.`,
        answer,
        optionsFor(total),
        'medium'
      ))

      questions.push(question(
        `I ${activity} ${context}. What time is it?`,
        answer,
        optionsFor(total),
        'medium',
        clockPicture(total)
      ))
    }
  }

  questions.push(question(
    'Which time means noon?',
    '12:00 PM',
    ['12:00 PM', '12:00 AM', '11:00 AM', '1:00 PM'],
    'medium'
  ))

  questions.push(question(
    'Which time means midnight?',
    '12:00 AM',
    ['12:00 AM', '12:00 PM', '11:00 PM', '1:00 AM'],
    'medium'
  ))

  return shuffle(questions)
}

function makeHard() {
  const questions = []

  const activities = [
    'My English lesson',
    'My football practice',
    'The movie',
    'My music lesson',
    'The school show',
    'The basketball game',
    'My reading lesson',
    'The bus journey'
  ]

  const starts = [
    8 * 60 + 15,
    10 * 60 + 30,
    11 * 60 + 45,
    12 * 60 + 30,
    14 * 60 + 15,
    17 * 60 + 45,
    19 * 60 + 30,
    23 * 60 + 30
  ]

  const durations = [15, 30, 45, 60, 90]

  for (const start of starts) {
    for (const duration of durations) {
      const activity = pick(activities)
      const end = start + duration

      const length = duration === 60
        ? 'one hour'
        : duration + ' minutes'

      questions.push(question(
        `${activity} starts at ${formatTime(start)} ` +
        `and lasts for ${length}. When does it finish?`,
        formatTime(end),
        optionsFor(end),
        'hard'
      ))

      questions.push(question(
        `${activity} finishes at ${formatTime(end)} ` +
        `and lasts for ${length}. When did it start?`,
        formatTime(start),
        optionsFor(start),
        'hard'
      ))
    }
  }

  for (let i = 0; i < 40; i++) {
    const morning = (6 + i % 6) * 60 + (i % 12) * 5
    const afternoon = (13 + i % 6) * 60 + (i % 12) * 5

    const times = [
      morning,
      afternoon,
      morning + 60,
      afternoon + 60
    ]

    const earliest = i % 2 === 0

    const answer = earliest
      ? Math.min(...times)
      : Math.max(...times)

    questions.push(question(
      earliest
        ? 'Which time is earliest in the day?'
        : 'Which time is latest in the day?',
      formatTime(answer),
      times.map(formatTime),
      'hard'
    ))
  }

  return shuffle(questions)
}

export function makeAmPmQuestions(id, difficulty = 'mixed') {
  if (!isAmPmTopic(id)) return []

  if (difficulty === 'easy') return makeEasy()
  if (difficulty === 'medium') return makeMedium()
  if (difficulty === 'hard') return makeHard()

  return shuffle([
    ...makeEasy(),
    ...makeMedium(),
    ...makeHard()
  ])
}

export function makeAmPmBoard(id, difficulty = 'mixed') {
  const questions = makeAmPmQuestions(
    id, difficulty
  ).slice(0, 30)

  return {
    title: 'AM and PM',
    subtitle: 'Read times and understand daily routines.',
    question: 'Choose the correct time.',
    words: questions.map(() => '?'),
    sentences: questions.map(q =>
      q.prompt + '\n' + q.choices.join(' / ')
    ),
    answers: questions.map(q => q.answer),
    pictures: questions.map(q => q.picture)
  }
}

export function makeAmPmMemory(id, difficulty = 'mixed') {
  if (!isAmPmTopic(id)) return []

  const count = difficulty === 'easy'
    ? 4
    : difficulty === 'hard'
    ? 8
    : 6

  const usedHours = new Set()

  const selected = shuffle(routines).filter(routine => {
    const hour = routine[1]

    if (usedHours.has(hour)) return false

    usedHours.add(hour)
    return true
  }).slice(0, count)
  const cards = []

  selected.forEach(([activity, hour, context], i) => {
    const minute = difficulty === 'easy'
      ? 0
      : pick([0, 15, 30, 45])

    const total = hour * 60 + minute

    cards.push({
      id: `activity-${i}`,
      pairId: i,
      text: `I ${activity} at ${writtenTime(total)} ${context}.`
    })

    cards.push({
      id: `time-${i}`,
      pairId: i,
      text: formatTime(total)
    })
  })

  return shuffle(cards)
}

function textPicture(text) {
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" ' +
    'width="320" height="160" viewBox="0 0 320 160">' +
    '<rect width="320" height="160" rx="20" fill="white"/>' +
    '<text x="160" y="80" text-anchor="middle" ' +
    'dominant-baseline="central" font-size="46" ' +
    `font-weight="bold" fill="#172033">${text}</text>` +
    '</svg>'

  return 'data:image/svg+xml;charset=UTF-8,' +
    encodeURIComponent(svg)
}

export function makeAmPmTrain(id, difficulty = 'mixed') {
  if (!isAmPmTopic(id)) return []

  return Array.from({ length: 8 }, (_, round) => {
    const times = new Set()

    const count = difficulty === 'hard' ? 4 : 3

    times.add(
      pick([6, 7, 8, 9, 10, 11]) * 60
    )

    times.add(
      pick([12, 13, 14, 15, 16, 17, 18, 19]) * 60
    )

    while (times.size < count) {
      const hour = Math.floor(Math.random() * 24)

      const minute = difficulty === 'easy'
        ? 0
        : pick([0, 15, 30, 45])

      times.add(hour * 60 + minute)
    }

    const items = shuffle([...times]).map((time, i) => ({
      id: `item-${i}`,
      size: formatTime(time),
      value: time,
      picture: textPicture(formatTime(time))
    }))

    const descending = difficulty === 'hard' ||
      (difficulty === 'mixed' && round % 2 === 1)

    const ordered = [...items].sort((a, b) =>
      descending
        ? b.value - a.value
        : a.value - b.value
    )

    return {
      prompt: descending
        ? 'Order the times from latest to earliest.'
        : 'Order the times from earliest to latest.',
      items,
      answer: ordered.map(item => item.id)
    }
  })
}