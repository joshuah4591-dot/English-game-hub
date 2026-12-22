import {
  lengthTopics,
  isLengthTopic,
  makeLengthQuestions
} from './LengthQuestions'

import {
  amPmTopics,
  isAmPmTopic,
  makeAmPmQuestions
} from './AmPmQuestions'

import {
  clockTopics,
  isClockTopic,
  makeClockQuestions
} from './ClockQuestions'

import {
  percentageTopics,
  isPercentageTopic,
  makePercentageQuestions
} from './PercentageQuestions'

import {
  fractionTopics,
  isFractionTopic,
  makeFractionQuestions
} from './FractionQuestions'

import {
  shapeSizeTopics,
  isShapeSizeTopic,
  makeShapeSizeQuestions
} from './ShapeSizeQuestions'

import {
  objectTopics,
  isObjectTopic,
  makeObjectQuestions
} from './ObjectQuestions'

import {
  causativeTopics,
  isCausativeTopic,
  makeCausativeQuestions
} from './CausativeQuestions'

import {
  prepositionTopics,
  isPrepositionTopic,
  makePrepositionQuestions
} from './PrepositionQuestions'

import {
  placesTopics,
  isPlacesTopic,
  makePlacesQuestions
} from './PlacesQuestions'

import {
  phonicsTopics,
  isPhonicsTopic,
  makePhonicsQuestions
} from './PhonicsQuestions'

import {
  weatherTopics,
  isWeatherTopic,
  makeWeatherQuestions
} from './WeatherQuestions'

import {
  tenseTopics,
  isTenseTopic,
  makeTenseQuestions
} from './TenseQuestions'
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

export function makeQuestions(topicId, difficulty = 'mixed') {
  if (isPhonicsTopic(topicId)) {
    return makePhonicsQuestions(topicId, difficulty)
  }
  if (isAmPmTopic(topicId)) {
    return makeAmPmQuestions(topicId, difficulty)
  }

  if (isClockTopic(topicId)) {
    return makeClockQuestions(topicId, difficulty)
  }

  if (isLengthTopic(topicId)) {
    return makeLengthQuestions(topicId, difficulty)
  }

  if (isPercentageTopic(topicId)) {
    return makePercentageQuestions(topicId, difficulty)
      .map(q => ({ ...q, fraction: true }))
  }

  if (isFractionTopic(topicId)) {
    return makeFractionQuestions(topicId, difficulty)
      .map(q => ({ ...q, fraction: true }))
  }

  if (isShapeSizeTopic(topicId)) {
    return makeShapeSizeQuestions(topicId, difficulty)
  }

  if (isObjectTopic(topicId)) {
    return makeObjectQuestions(topicId, difficulty)
  }

  if (isCausativeTopic(topicId)) {
    return makeCausativeQuestions(topicId, difficulty)
  }

  if (isPrepositionTopic(topicId)) {
    return makePrepositionQuestions(topicId, difficulty)
  }

  if (isPlacesTopic(topicId)) {
    return makePlacesQuestions(topicId, difficulty)
  }

  if (isWeatherTopic(topicId)) {
    return makeWeatherQuestions(topicId, difficulty)
  }

  if (isTenseTopic(topicId)) {
    return makeTenseQuestions(topicId, difficulty)
  }
  if (topicId === 'comparatives') {
    return makeGrammarQuestions()
  }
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

/* ==========================================
   COMPARATIVES AND SUPERLATIVES
   ========================================== */

export const adjectiveBank = [
  // Regular adjectives
  ['tall', 'taller', 'tallest'],
  ['short', 'shorter', 'shortest'],
  ['long', 'longer', 'longest'],
  ['fast', 'faster', 'fastest'],
  ['slow', 'slower', 'slowest'],
  ['small', 'smaller', 'smallest'],
  ['old', 'older', 'oldest'],
  ['young', 'younger', 'youngest'],
  ['cold', 'colder', 'coldest'],
  ['warm', 'warmer', 'warmest'],
  ['hard', 'harder', 'hardest'],
  ['soft', 'softer', 'softest'],

  // Double the final consonant
  ['big', 'bigger', 'biggest'],
  ['hot', 'hotter', 'hottest'],
  ['thin', 'thinner', 'thinnest'],
  ['fat', 'fatter', 'fattest'],
  ['sad', 'sadder', 'saddest'],
  ['wet', 'wetter', 'wettest'],

  // Change y to i
  ['happy', 'happier', 'happiest'],
  ['easy', 'easier', 'easiest'],
  ['busy', 'busier', 'busiest'],
  ['heavy', 'heavier', 'heaviest'],
  ['funny', 'funnier', 'funniest'],
  ['lazy', 'lazier', 'laziest'],
  ['pretty', 'prettier', 'prettiest'],
  ['noisy', 'noisier', 'noisiest'],

  // Add r or st
  ['nice', 'nicer', 'nicest'],
  ['large', 'larger', 'largest'],
  ['wide', 'wider', 'widest'],
  ['safe', 'safer', 'safest'],

  // More and most
  ['beautiful', 'more beautiful', 'most beautiful'],
  ['expensive', 'more expensive', 'most expensive'],
  ['interesting', 'more interesting', 'most interesting'],
  ['difficult', 'more difficult', 'most difficult'],
  ['dangerous', 'more dangerous', 'most dangerous'],
  ['comfortable', 'more comfortable', 'most comfortable'],
  ['delicious', 'more delicious', 'most delicious'],
  ['exciting', 'more exciting', 'most exciting'],

  // Irregular adjectives
  ['good', 'better', 'best'],
  ['bad', 'worse', 'worst']
]

export const grammarTopics = {
  comparatives: {
    title: 'Comparatives & Superlatives',
    icon: '📏',
    unit: 'adjective',
    type: 'grammar',
    items: adjectiveBank
  }
}

/* ==========================================
   GRAMMAR QUESTION GENERATOR
   ========================================== */

export function makeGrammarQuestions() {
  const questions = []

  function add(prompt, answer, choices) {
    const options = [...new Set([answer, ...choices])]

    if (options.length < 4) return

    questions.push({
      prompt,
      answer,
      choices: shuffle(options).slice(0, 4)
    })
  }

  adjectiveBank.forEach(([base, comparative, superlative]) => {
    const longer = comparative.startsWith('more ')

    const wrongComparative = longer
      ? base + 'er'
      : 'more ' + base

    const wrongSuperlative = longer
      ? base + 'est'
      : 'most ' + base

    add(
      `What is the comparative form of "${base}"?`,
      comparative,
      [base, superlative, wrongComparative]
    )

    add(
      `What is the superlative form of "${base}"?`,
      superlative,
      [base, comparative, wrongSuperlative]
    )

    add(
      `${base} → ${comparative} → ______`,
      superlative,
      [base, comparative, wrongSuperlative]
    )

    add(
      `${base} → ______ → ${superlative}`,
      comparative,
      [base, superlative, wrongComparative]
    )
  })

  const sentences = [
    ['An elephant is ______ than a mouse.', 'big', 1],
    ['A giraffe is ______ than a zebra.', 'tall', 1],
    ['A cheetah is ______ than a turtle.', 'fast', 1],
    ['A bicycle is ______ than a car.', 'slow', 1],
    ['A feather is ______ than a rock.', 'soft', 1],
    ['An ice cube is ______ than a cup of tea.', 'cold', 1],
    ['My grandfather is ______ than my father.', 'old', 1],
    ['A baby is ______ than a teenager.', 'young', 1],
    ['A truck is ______ than a bicycle.', 'heavy', 1],
    ['A lion is ______ than a rabbit.', 'dangerous', 1],
    ['This gold ring is ______ than that plastic ring.', 'expensive', 1],
    ['This sofa is ______ than that wooden chair.', 'comfortable', 1],

    ['Mount Everest is the ______ of these three mountains.', 'tall', 2],
    ['The cheetah is the ______ land animal.', 'fast', 2],
    ['The blue whale is the ______ animal in the world.', 'big', 2],
    ['December is the ______ month of the year in this town.', 'cold', 2],
    ['This is the ______ question on the test.', 'easy', 2],
    ['She is the ______ student in the class.', 'young', 2],
    ['This is the ______ book in the library.', 'interesting', 2],
    ['That is the ______ dress in the shop.', 'expensive', 2],
    ['This is the ______ ride at the amusement park.', 'exciting', 2],
    ['That was the ______ meal I have ever eaten.', 'delicious', 2],
    ['He is the ______ player on the team.', 'good', 2],
    ['That was the ______ day of my holiday.', 'bad', 2],

    ['Tom is as ______ as Jack.', 'tall', 0],
    ['My bag is as ______ as your bag.', 'heavy', 0],
    ['This test is as ______ as the last test.', 'easy', 0],
    ['My dog is as ______ as your dog.', 'small', 0],
    ['This room is as ______ as that room.', 'cold', 0],
    ['The red car is not as ______ as the blue car.', 'fast', 0],
    ['My shoes are not as ______ as yours.', 'expensive', 0],
    ['This film is not as ______ as that film.', 'interesting', 0],
    ['This chair is as ______ as that chair.', 'comfortable', 0],
    ['Her drawing is as ______ as mine.', 'good', 0]
  ]

  sentences.forEach(([sentence, adjective, form]) => {
    const entry = adjectiveBank.find(
      item => item[0] === adjective
    )

    if (!entry) return

    const [base, comparative, superlative] = entry

    const answer = entry[form]

    const wrongForm = comparative.startsWith('more ')
      ? base + (form === 2 ? 'est' : 'er')
      : (form === 2 ? 'most ' : 'more ') + base

    add(
      `${sentence} (${base})`,
      answer,
      [base, comparative, superlative, wrongForm]
    )
  })

  return shuffle(questions)
}

/* ==========================================
   GRAMMAR MEMORY MATCH
   ========================================== */

export function makeGrammarMemoryCards(pairCount = 8) {
  const selected = shuffle(adjectiveBank)
    .slice(0, pairCount)

  return shuffle(
    selected.flatMap((item, i) => [
      {
        id: `comparative-${i}`,
        pair: i,
        text: item[1],
        isPicture: false
      },
      {
        id: `superlative-${i}`,
        pair: i,
        text: item[2],
        isPicture: false
      }
    ])
  )
}

/* ==========================================
   GRAMMAR TRAIN
   ========================================== */

export function makeGrammarTrain(count = 6) {
  return shuffle(adjectiveBank)
    .slice(0, count)
    .map(([base, comparative, superlative]) => ({
      base,
      comparative,
      superlative,
      missing: Math.random() < 0.5 ? 1 : 2,
      completed: false
    }))
}

/* ==========================================
   GRAMMAR SNAKES AND LADDERS
   ========================================== */

export function makeGrammarBoard() {
  const selected = shuffle(adjectiveBank)
    .slice(0, 30)

  return {
    title: 'Comparatives & Superlatives',
    subtitle: 'Give both adjective forms!',
    question: 'Give the comparative and superlative of',
    words: selected.map(item => item[0]),
    answers: selected.map(
      item => `${item[1]} → ${item[2]}`
    ),
    isGrammar: true
  }
}

export const allTopics = {
  ...calendarTopics,
  ...vocabularyTopics,
  ...grammarTopics,
  ...tenseTopics,
  ...weatherTopics,
  ...phonicsTopics,
  ...placesTopics,
  ...prepositionTopics,
  ...causativeTopics,
  ...objectTopics,
  ...shapeSizeTopics,
  ...fractionTopics,
  ...percentageTopics,
  ...lengthTopics,
  ...clockTopics,
  ...amPmTopics
}
