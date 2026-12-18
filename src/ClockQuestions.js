export const clockTopics = {
  readingClocks: {
    title: 'Reading Analog Clocks',
    icon: '🕒',
    type: 'clocks',
    items: ['Reading Analog Clocks']
  }
}

export function isClockTopic(id) {
  return id === 'readingClocks'
}

function shuffle(items) {
  const result = [...items]

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }

  return result
}

const numbers = [
  'zero', 'one', 'two', 'three', 'four',
  'five', 'six', 'seven', 'eight', 'nine',
  'ten', 'eleven', 'twelve', 'thirteen',
  'fourteen', 'fifteen', 'sixteen',
  'seventeen', 'eighteen', 'nineteen'
]

const tens = [
  '', '', 'twenty', 'thirty', 'forty', 'fifty'
]

function numberWord(n) {
  if (n < 20) return numbers[n]

  const ten = tens[Math.floor(n / 10)]
  const unit = n % 10

  return unit ? ten + '-' + numbers[unit] : ten
}

export function digitalTime(hour, minute) {
  return hour + ':' + String(minute).padStart(2, '0')
}

export function spokenTime(hour, minute) {
  let result = numberWord(hour)

  if (minute === 0) {
    result += " o'clock"
  } else if (minute < 10) {
    result += ' oh ' + numberWord(minute)
  } else {
    result += ' ' + numberWord(minute)
  }

  return result[0].toUpperCase() + result.slice(1)
}

export function makeClockPicture(hour, minute) {
  const cx = 160
  const cy = 160

  function point(angle, radius) {
    const radians = angle * Math.PI / 180

    return {
      x: cx + Math.sin(radians) * radius,
      y: cy - Math.cos(radians) * radius
    }
  }

  let marks = ''

  for (let i = 0; i < 60; i++) {
    const major = i % 5 === 0
    const a = point(i * 6, 143)
    const b = point(i * 6, major ? 129 : 137)

    marks += `
      <line
        x1="${a.x}" y1="${a.y}"
        x2="${b.x}" y2="${b.y}"
        stroke="#334155"
        stroke-width="${major ? 3 : 1.3}"
      />
    `
  }

  let labels = ''

  for (let n = 1; n <= 12; n++) {
    const p = point(n * 30, 110)

    labels += `
      <text
        x="${p.x}"
        y="${p.y}"
        text-anchor="middle"
        dominant-baseline="central"
        font-family="Arial, sans-serif"
        font-size="28"
        font-weight="bold"
        fill="#172033"
      >${n}</text>
    `
  }

  const hourHand = point(
    (hour % 12) * 30 + minute * 0.5,
    72
  )

  const minuteHand = point(minute * 6, 119)

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg"
         width="320" height="320"
         viewBox="0 0 320 320">

      <circle
        cx="160" cy="160" r="153"
        fill="#ffffff"
        stroke="#334155"
        stroke-width="7"
      />

      ${marks}
      ${labels}

      <line
        x1="160" y1="160"
        x2="${hourHand.x}"
        y2="${hourHand.y}"
        stroke="#172033"
        stroke-width="12"
        stroke-linecap="round"
      />

      <line
        x1="160" y1="160"
        x2="${minuteHand.x}"
        y2="${minuteHand.y}"
        stroke="#2563eb"
        stroke-width="7"
        stroke-linecap="round"
      />

      <circle
        cx="160" cy="160" r="8"
        fill="#172033"
      />

    </svg>
  `

  return 'data:image/svg+xml;charset=UTF-8,'
    + encodeURIComponent(svg)
}

function timePool(difficulty) {
  const times = []

  const step =
    difficulty === 'easy' ? 60 :
    difficulty === 'medium' ? 5 : 1

  for (let hour = 1; hour <= 12; hour++) {
    for (let minute = 0; minute < 60; minute += step) {
      times.push({ hour, minute })
    }
  }

  return times
}

function sameTime(a, b) {
  return a.hour === b.hour &&
         a.minute === b.minute
}

function clockOptions(time, difficulty) {
  const { hour, minute } = time

  const wrapHour = h => ((h - 1 + 12) % 12) + 1
  const wrapMinute = m => ((m % 60) + 60) % 60

  const wrong = []

  function add(h, m) {
    const candidate = {
      hour: wrapHour(h),
      minute: wrapMinute(m)
    }

    if (sameTime(candidate, time)) return

    if (wrong.some(t => sameTime(t, candidate))) return

    wrong.push(candidate)
  }

  if (difficulty === 'easy') {
    const pool = shuffle(
      timePool('easy').filter(t => !sameTime(t, time))
    )

    return shuffle([time, ...pool.slice(0, 3)])
  }

  if (difficulty === 'medium') {
    // Same hour, similar minutes
    add(hour, minute + (Math.random() < 0.5 ? 5 : -5))

    // Same minutes, neighbouring hour
    add(hour + (Math.random() < 0.5 ? 1 : -1), minute)

    // Another similar minute reading
    add(hour, minute + (Math.random() < 0.5 ? 10 : -10))

  } else {
    // One-minute difference
    add(hour, minute + (Math.random() < 0.5 ? 1 : -1))

    // Same minutes, neighbouring hour
    add(hour + (Math.random() < 0.5 ? 1 : -1), minute)

    // Reversed minute digits
    const reversed = Number(
      String(minute).padStart(2, '0')
        .split('').reverse().join('')
    )

    if (reversed < 60) {
      add(hour, reversed)
    }

    // Additional close alternatives
    if (wrong.length < 3) {
      add(hour, minute + 2)
    }

    if (wrong.length < 3) {
      add(hour, minute - 2)
    }
  }

  return shuffle([time, ...wrong.slice(0, 3)])
}

function makeClockChoicePicture(options) {
  const letters = ['A', 'B', 'C', 'D']

  const clocks = options.map((time, i) => {
    const x = (i % 2) * 340 + 10
    const y = Math.floor(i / 2) * 365 + 10

    const picture = makeClockPicture(
      time.hour,
      time.minute
    )

    return `
      <image
        href="${picture}"
        x="${x}"
        y="${y}"
        width="320"
        height="320"
      />

      <text
        x="${x + 160}"
        y="${y + 345}"
        text-anchor="middle"
        font-family="Arial, sans-serif"
        font-size="32"
        font-weight="bold"
        fill="#172033"
      >${letters[i]}</text>
    `
  }).join('')

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg"
         width="680" height="730"
         viewBox="0 0 680 730">

      <rect
        width="680"
        height="730"
        rx="20"
        fill="#ffffff"
      />

      ${clocks}

    </svg>
  `

  return 'data:image/svg+xml;charset=UTF-8,'
    + encodeURIComponent(svg)
}

function makeClockQuestion(time, difficulty, type) {
  const { hour, minute } = time

  const digital = digitalTime(hour, minute)
  const spoken = spokenTime(hour, minute)

  const options = clockOptions(time, difficulty)

  let prompt
  let answer
  let choices
  let picture = null

  if (type === 4 || type === 5) {
    const letters = ['A', 'B', 'C', 'D']

    prompt = 'Which clock shows ' +
      (type === 4 ? digital : spoken.toLowerCase()) +
      '?'

    picture = makeClockChoicePicture(options)

    answer = letters[
      options.findIndex(t => sameTime(t, time))
    ]

    choices = letters

  } else if (type === 0) {
    prompt = 'What time is it?'
    picture = makeClockPicture(hour, minute)
    answer = digital

    choices = options.map(t =>
      digitalTime(t.hour, t.minute)
    )

  } else if (type === 1) {
    prompt = 'How do you say this time?'
    picture = makeClockPicture(hour, minute)
    answer = spoken

    choices = options.map(t =>
      spokenTime(t.hour, t.minute)
    )

  } else if (type === 2) {
    prompt = 'How do you say ' + digital + '?'
    answer = spoken

    choices = options.map(t =>
      spokenTime(t.hour, t.minute)
    )

  } else {
    prompt = 'Choose the correct time: ' + spoken
    answer = digital

    choices = options.map(t =>
      digitalTime(t.hour, t.minute)
    )
  }

  return {
    prompt,
    answer,
    choices,
    difficulty,
    picture
  }
}

export function makeClockQuestions(
  id,
  difficulty = 'mixed'
) {
  if (!isClockTopic(id)) return []

  if (difficulty === 'mixed') {
    return shuffle([
      ...makeClockQuestions(id, 'easy'),
      ...makeClockQuestions(id, 'medium'),
      ...makeClockQuestions(id, 'hard')
    ])
  }

  const pool = shuffle(timePool(difficulty))

  const selected =
    difficulty === 'hard'
      ? pool.slice(0, 120)
      : pool

  const questions = []

  selected.forEach(time => {
    for (let type = 0; type < 6; type++) {
      questions.push(
        makeClockQuestion(time, difficulty, type)
      )
    }
  })

  return shuffle(questions)
}

export function makeClockBoard(
  id,
  difficulty = 'mixed'
) {
  const questions = makeClockQuestions(
    id,
    difficulty
  ).slice(0, 30)

  return {
    title: 'Reading Analog Clocks',
    subtitle: 'Practise telling the time.',
    question: 'Read the time carefully!',
    words: questions.map(() => '?'),

    sentences: questions.map(q =>
      q.prompt + '\n' + q.choices.join(' / ')
    ),

    answers: questions.map(q => q.answer),
    pictures: questions.map(q => q.picture)
  }
}

export function makeClockMemory(
  id,
  difficulty = 'mixed'
) {
  if (!isClockTopic(id)) return []

  const count =
    difficulty === 'easy' ? 4 :
    difficulty === 'hard' ? 8 : 6

  const level =
    difficulty === 'mixed' ? 'medium' : difficulty

  const times = shuffle(
    timePool(level)
  ).slice(0, count)

  const cards = []

  times.forEach((time, i) => {
    const { hour, minute } = time

    cards.push({
      id: 'clock-' + i,
      pair: i,
      text: makeClockPicture(hour, minute),
      isPicture: true
    })

    cards.push({
      id: 'time-' + i,
      pair: i,
      text: difficulty === 'hard'
        ? spokenTime(hour, minute)
        : digitalTime(hour, minute),
      isPicture: false
    })
  })

  return shuffle(cards)
}

function textPicture(text) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg"
         width="320" height="160"
         viewBox="0 0 320 160">
      <rect width="320" height="160"
            rx="15" fill="#ffffff"/>
      <text x="160" y="80"
            text-anchor="middle"
            dominant-baseline="central"
            font-family="Arial, sans-serif"
            font-size="55"
            font-weight="bold"
            fill="#172033">${text}</text>
    </svg>
  `

  return 'data:image/svg+xml;charset=UTF-8,'
    + encodeURIComponent(svg)
}

export function makeClockTrain(
  id,
  difficulty = 'mixed'
) {
  if (!isClockTopic(id)) return []

  const level =
    difficulty === 'mixed' ? 'medium' : difficulty

  return Array.from({ length: 8 }, (_, round) => {
    const times = shuffle(
      timePool(level)
    ).slice(0, 3)

    const items = times.map((time, i) => {
      const { hour, minute } = time
      const digital = digitalTime(hour, minute)

      return {
        id: 'item-' + i,
        size: digital,
        value: hour * 60 + minute,

        picture:
          difficulty === 'easy' ||
          difficulty === 'hard' ||
          i % 2 === 0
            ? makeClockPicture(hour, minute)
            : textPicture(digital)
      }
    })

    const descending =
      difficulty === 'hard' ||
      (difficulty === 'mixed' && round % 2 === 1)

    const sorted = [...items].sort((a, b) =>
      descending
        ? b.value - a.value
        : a.value - b.value
    )

    return {
      prompt: descending
        ? 'Order the clock readings from 12 toward 1.'
        : 'Order the clock readings from 1 toward 12.',

      items,
      answer: sorted.map(item => item.id)
    }
  })
}