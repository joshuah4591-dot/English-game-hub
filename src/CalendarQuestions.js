
// ==========================================
// CALENDAR TOPICS
// ==========================================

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

// ==========================================
// VOCABULARY TOPICS
// ==========================================

export const vocabularyTopics = {
  fruit: {
    title: 'Fruit',
    icon: '🍎',
    unit: 'fruit',
    type: 'vocabulary',

    items: [
      { word: 'Apple', picture: '🍎' },
      { word: 'Banana', picture: '🍌' },
      { word: 'Orange', picture: '🍊' },
      { word: 'Grapes', picture: '🍇' },
      { word: 'Watermelon', picture: '🍉' },
      { word: 'Pineapple', picture: '🍍' },
      { word: 'Mango', picture: '🥭' },
      { word: 'Strawberry', picture: '🍓' },
      { word: 'Cherries', picture: '🍒' },
      { word: 'Pear', picture: '🍐' },
      { word: 'Peach', picture: '🍑' },
      { word: 'Kiwi', picture: '🥝' },
      { word: 'Lemon', picture: '🍋' },
      { word: 'Coconut', picture: '🥥' },
      { word: 'Blueberries', picture: '🫐' },
      { word: 'Melon', picture: '🍈' }
    ]
  },

  vegetables: {
    title: 'Vegetables',
    icon: '🥕',
    unit: 'vegetable',
    type: 'vocabulary',

    items: [
      { word: 'Carrot', picture: '🥕' },
      { word: 'Potato', picture: '🥔' },
      { word: 'Tomato', picture: '🍅' },
      { word: 'Cucumber', picture: '🥒' },
      { word: 'Broccoli', picture: '🥦' },
      { word: 'Corn', picture: '🌽' },
      { word: 'Onion', picture: '🧅' },
      { word: 'Garlic', picture: '🧄' },
      { word: 'Eggplant', picture: '🍆' },
      { word: 'Lettuce', picture: '🥬' },
      { word: 'Bell pepper', picture: '🫑' },
      { word: 'Chilli', picture: '🌶️' },
      { word: 'Mushroom', picture: '🍄' },
      { word: 'Peas', picture: '🫛' },
      { word: 'Pumpkin', picture: '🎃' },
      { word: 'Sweet potato', picture: '🍠' }
    ]
  }
}

// ==========================================
// ALL AVAILABLE TOPICS
// ==========================================

export const allTopics = {
  ...calendarTopics,
  ...vocabularyTopics
}

// ==========================================
// GAME FORMATS
// ==========================================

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
      'Complete the carriages and build your train!'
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

// ==========================================
// SHUFFLE FUNCTION
// ==========================================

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

// ==========================================
// ORDINAL NUMBER FUNCTION
// ==========================================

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

// ==========================================
// VOCABULARY QUESTION GENERATOR
// ==========================================

export function makeVocabularyQuestions(topicId) {
  const topic = vocabularyTopics[topicId]

  if (!topic) return []

  const questions = topic.items.map(item => {
    const incorrect = shuffle(
      topic.items.filter(
        other => other.word !== item.word
      )
    ).slice(0, 3)

    return {
      prompt: topicId === 'fruit'
        ? 'What fruit is this?'
        : 'What vegetable is this?',

      picture: item.picture,

      answer: item.word,

      choices: shuffle([
        item.word,
        ...incorrect.map(other => other.word)
      ])
    }
  })

  return shuffle(questions)
}

// ==========================================
// CALENDAR QUESTION GENERATOR
// ==========================================

export function makeQuestions(topicId) {

  // Automatically use vocabulary questions
  // for fruit, vegetables and future topics.

  if (vocabularyTopics[topicId]) {
    return makeVocabularyQuestions(topicId)
  }

  const topic = calendarTopics[topicId]

  if (!topic) return []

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

    const next =
      items[(i + 1) % total]

    const previous =
      items[(i - 1 + total) % total]

    // AFTER QUESTIONS

    add(
      `What ${topic.unit} comes after ${item}?`,
      next,
      choicesFor(next)
    )

    // BEFORE QUESTIONS

    add(
      `What ${topic.unit} comes before ${item}?`,
      previous,
      choicesFor(previous)
    )

    // MISSING WORD QUESTIONS

    add(
      `${previous}, ______, ${next}`,
      item,
      choicesFor(item)
    )

    // ORDINAL QUESTIONS

    add(
      `What is the ${ordinal(i + 1)} ${topic.unit}?`,
      item,
      choicesFor(item)
    )

    // SPELLING QUESTIONS

    add(
      'Which spelling is correct?',
      item,
      [
        item,
        topic.misspellings[i],
        item.slice(0, -1),
        item + item.slice(-1)
      ]
    )
  })

  // NUMBER OF DAYS OR MONTHS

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

// ==========================================
// MEMORY MATCH GENERATOR
// ==========================================

export function makeMemoryCards(topicId) {
  const topic = allTopics[topicId]

  if (!topic) return []

  // Picture and word matching for vocabulary.

  if (topic.type === 'vocabulary') {
    return shuffle(
      topic.items.flatMap((item, i) => [
        {
          id: `picture-${i}`,
          pair: i,
          text: item.picture,
          isPicture: true
        },
        {
          id: `word-${i}`,
          pair: i,
          text: item.word,
          isPicture: false
        }
      ])
    )
  }

  // Position and word matching for calendars.

  return shuffle(
    topic.items.flatMap((word, i) => [
      {
        id: `word-${i}`,
        pair: i,
        text: word,
        isPicture: false
      },
      {
        id: `position-${i}`,
        pair: i,
        text: `${ordinal(i + 1)} ${topic.unit}`,
        isPicture: false
      }
    ])
  )
}

// ==========================================
// VOCABULARY TRAIN GENERATOR
// ==========================================

export function makeVocabularyTrain(
  topicId,
  carriageCount = 8
) {
  const topic = vocabularyTopics[topicId]

  if (!topic) return []

  return shuffle(topic.items)
    .slice(0, carriageCount)
    .map(item => ({
      picture: item.picture,
      answer: item.word,
      completed: false
    }))
}

// ==========================================
// SNAKES AND LADDERS VOCABULARY GENERATOR
// ==========================================

export function makeVocabularyBoard(topicId) {
  const topic = vocabularyTopics[topicId]

  if (!topic) return null

  let boardItems = []

  while (boardItems.length < 30) {
    boardItems = [
      ...boardItems,
      ...shuffle(topic.items)
    ]
  }

  boardItems = boardItems.slice(0, 30)

  return {
    title: topic.title,

    subtitle: `Name the ${topic.unit}!`,

    question: topicId === 'fruit'
      ? 'What fruit is this?'
      : 'What vegetable is this?',

    words: boardItems.map(
      item => item.picture
    ),

    answers: boardItems.map(
      item => item.word
    ),

    isVocabulary: true
  }
}
