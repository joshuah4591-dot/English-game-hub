
export const calendarTopics = {
  days: {
    title: 'Days of the Week',
    icon: '📅',
    unit: 'day',
    items: [
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
      'Sunday'
    ],
    misspellings: [
      'Mondey',
      'Tusday',
      'Wensday',
      'Thrusday',
      'Fryday',
      'Saterday',
      'Sundey'
    ]
  },

  months: {
    title: 'Months of the Year',
    icon: '🗓️',
    unit: 'month',
    items: [
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December'
    ],
    misspellings: [
      'Janury',
      'Febuary',
      'Marsh',
      'Aprill',
      'Mey',
      'Joon',
      'Juley',
      'Agust',
      'Septembar',
      'Octuber',
      'Novembar',
      'Decembar'
    ]
  }
}

export const gameFormats = [
  {
    id: 'race',
    title: 'Calendar Race',
    icon: '🏎️',
    description:
      'Answer questions and race to the finish line!'
  },
  {
    id: 'train',
    title: 'Calendar Train',
    icon: '🚂',
    description:
      'Put the carriages in the correct order!'
  },
  {
    id: 'balloons',
    title: 'Balloon Pop',
    icon: '🎈',
    description:
      'Pop the balloon with the correct answer!'
  },
  {
    id: 'treasure',
    title: 'Treasure Island',
    icon: '🏝️',
    description:
      'Collect keys and unlock the treasure chest!'
  },
  {
    id: 'moles',
    title: 'Whack-a-Mole',
    icon: '🐹',
    description:
      'Catch the mole with the correct answer!'
  },
  {
    id: 'memory',
    title: 'Memory Match',
    icon: '🧠',
    description:
      'Turn over cards and find matching pairs!'
  }
]

export function shuffle(array) {
  const result = [...array]

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(
      Math.random() * (i + 1)
    )

    ;[result[i], result[j]] =
      [result[j], result[i]]
  }

  return result
}

export function ordinal(number) {
  const lastTwo = number % 100

  if (lastTwo >= 11 && lastTwo <= 13) {
    return `${number}th`
  }

  const suffix = {
    1: 'st',
    2: 'nd',
    3: 'rd'
  }

  return `${number}${suffix[number % 10] || 'th'}`
}

export function makeQuestions(topicId) {
  const topic = calendarTopics[topicId]
  const items = topic.items
  const total = items.length
  const questions = []

  function add(prompt, answer, choices) {
    questions.push({
      prompt,
      answer,
      choices: shuffle(
        [...new Set(choices)]
      )
    })
  }

  function choicesFor(answer) {
    return [
      answer,
      ...shuffle(
        items.filter(item => item !== answer)
      ).slice(0, 3)
    ]
  }

  items.forEach((item, i) => {
    const next = items[(i + 1) % total]

    const previous =
      items[(i - 1 + total) % total]

    add(
      `What ${topic.unit} comes after ${item}?`,
      next,
      choicesFor(next)
    )

    add(
      `What ${topic.unit} comes before ${item}?`,
      previous,
      choicesFor(previous)
    )

    add(
      `${previous}, ______, ${next}`,
      item,
      choicesFor(item)
    )

    add(
      `What is the ${ordinal(i + 1)} ${topic.unit}?`,
      item,
      choicesFor(item)
    )

    add(
      `Which spelling is correct?`,
      item,
      [
        item,
        topic.misspellings[i],
        item.slice(0, -1),
        item + item.slice(-1)
      ]
    )
  })

  add(
    topicId === 'days'
      ? 'How many days are in a week?'
      : 'How many months are in a year?',
    String(total),
    topicId === 'days'
      ? ['5', '6', '7', '8']
      : ['10', '11', '12', '13']
  )

  return shuffle(questions)
}

