export const weatherTopics = {
  weather: {
    title: 'Weather',
    icon: '☀️',
    unit: 'weather',
    type: 'weather'
  },
  seasons: {
    title: 'Seasons',
    icon: '🍂',
    unit: 'season',
    type: 'weather'
  }
}

export const weatherWords = [
  ['sunny', '☀️', 'The sun is shining.', 'easy'],
  ['rainy', '🌧️', 'Rain is falling.', 'easy'],
  ['cloudy', '☁️', 'The sky is full of clouds.', 'easy'],
  ['windy', '💨', 'The wind is blowing.', 'easy'],
  ['snowy', '🌨️', 'Snow is falling.', 'easy'],
  ['stormy', '⛈️', 'There is thunder and lightning.', 'easy'],
  ['foggy', '🌫️', 'It is difficult to see through the mist.', 'medium'],
  ['hot', '🥵', 'The temperature is very high.', 'medium'],
  ['cold', '🥶', 'The temperature is low.', 'medium'],
  ['warm', '🌡️', 'It is pleasantly hot.', 'medium'],
  ['cool', '🍃', 'It is slightly cold.', 'medium'],
  ['humid', '💦', 'There is a lot of moisture in the air.', 'medium'],
  ['freezing', '🧊', 'It is extremely cold.', 'medium'],
  ['hailing', '🌨️', 'Small balls of ice are falling.', 'hard'],
  ['drizzling', '🌦️', 'Very light rain is falling.', 'hard'],
  ['overcast', '☁️', 'Clouds cover the entire sky.', 'hard'],
  ['thunder', '⚡', 'A loud sound during a storm.', 'hard'],
  ['lightning', '🌩️', 'A bright flash during a storm.', 'hard'],
  ['rainbow', '🌈', 'An arc of colours in the sky.', 'medium'],
  ['tornado', '🌪️', 'A violently rotating column of air.', 'hard']
]

export const seasonWords = [
  ['spring', '🌷', 'Flowers often begin to bloom.', 'easy'],
  ['summer', '☀️', 'Usually the hottest season.', 'easy'],
  ['autumn', '🍂', 'Many trees lose their leaves.', 'easy'],
  ['winter', '⛄', 'Usually the coldest season.', 'easy']
]

function shuffle(array) {
  const result = [...array]

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }

  return result
}

export function isWeatherTopic(id) {
  return Object.hasOwn(weatherTopics, id)
}

function makeOriginalWeatherQuestions(
  id,
  difficulty = 'mixed'
) {
  const questions = []

  function add(prompt, answer, options, level, picture) {
    const wrong = shuffle(
      [...new Set(options)].filter(x => x !== answer)
    ).slice(0, 3)

    if (wrong.length < 3) return

    questions.push({
      prompt,
      answer,
      choices: shuffle([answer, ...wrong]),
      difficulty: level,
      picture
    })
  }

  if (id === 'weather') {
    const words = weatherWords.map(x => x[0])

    weatherWords.forEach(([word, picture, meaning, level]) => {
      add(
        'Which weather word matches this description? ' + meaning,
        word,
        words,
        level
      )

      add(
        'Choose the correct description of ' + word + '.',
        meaning,
        weatherWords.map(x => x[2]),
        level
      )

      if (['sunny', 'rainy', 'cloudy', 'windy',
           'snowy', 'stormy', 'foggy', 'rainbow',
           'tornado'].includes(word)) {
        add(
          'What does this picture show?',
          word,
          words,
          level,
          picture
        )
      }
    })

    const extra = [
      ['Take an umbrella. It is ______.', 'rainy', ['sunny', 'dry', 'warm']],
      ['The temperature is 38 degrees Celsius. It is ______.', 'hot', ['cold', 'freezing', 'cool']],
      ['The trees are moving in the strong wind. It is ______.', 'windy', ['snowy', 'foggy', 'sunny']],
      ['We can hear thunder and see lightning. It is ______.', 'stormy', ['sunny', 'warm', 'cool']],
      ['There is very light rain. It is ______.', 'drizzling', ['snowing', 'freezing', 'hailing']],
      ['Balls of ice are falling from the sky. It is ______.', 'hailing', ['drizzling', 'snowing', 'sunny']],
      ['The air contains a lot of moisture. It is ______.', 'humid', ['dry', 'freezing', 'windless']],
      ['What do we call a bright flash during a storm?', 'lightning', ['thunder', 'fog', 'snow']],
      ['What do we call the loud sound during a storm?', 'thunder', ['lightning', 'rainbow', 'mist']],
      ['The sky is completely covered by clouds. It is ______.', 'overcast', ['clear', 'sunny', 'cloudless']]
    ]

    extra.forEach(([prompt, answer, options]) =>
      add(prompt, answer, options, 'hard')
    )
  }

  if (id === 'seasons') {
    const names = seasonWords.map(x => x[0])

    seasonWords.forEach(([word, picture, meaning]) => {
      add(
        'Which season matches this description? ' + meaning,
        word,
        names,
        'easy'
      )

      add(
        'Which season does this picture represent?',
        word,
        names,
        'easy',
        picture
      )
    })

    names.forEach((word, i) => {
      add(
        'Which season comes after ' + word + '?',
        names[(i + 1) % 4],
        names,
        'medium'
      )

      add(
        'Which season comes before ' + word + '?',
        names[(i + 3) % 4],
        names,
        'medium'
      )
    })

    const extra = [
      ['In which season do many flowers begin to bloom?', 'spring', 'medium'],
      ['Which season usually has the highest temperatures?', 'summer', 'medium'],
      ['Which season is also called fall?', 'autumn', 'medium'],
      ['Which season usually has the lowest temperatures?', 'winter', 'medium'],
      ['In which season do many deciduous trees lose their leaves?', 'autumn', 'hard'],
      ['In which season is the summer solstice?', 'summer', 'hard'],
      ['In which season is the winter solstice?', 'winter', 'hard'],
      ['Which season follows winter as temperatures begin to rise?', 'spring', 'hard'],
      ['Which season comes between spring and autumn?', 'summer', 'hard'],
      ['Which season comes between autumn and spring?', 'winter', 'hard'],
      ['Which season comes between winter and summer?', 'spring', 'hard'],
      ['Which season comes between summer and winter?', 'autumn', 'hard']
    ]

    extra.forEach(([prompt, answer, level]) =>
      add(prompt, answer, names, level)
    )

    const thaiSeasons = [
      'hot season',
      'rainy season',
      'cool season',
      'snowy season'
    ]

    add(
      'Which season in Thailand usually has the most rain?',
      'rainy season',
      thaiSeasons,
      'hard'
    )

    add(
      'Which season in Thailand usually has the highest temperatures?',
      'hot season',
      thaiSeasons,
      'hard'
    )

    add(
      'Which season in Thailand usually has the lowest temperatures?',
      'cool season',
      thaiSeasons,
      'hard'
    )
  }

  return shuffle(
    difficulty === 'mixed'
      ? questions
      : questions.filter(q => q.difficulty === difficulty)
  )
}

// ==========================================
// SNAKES AND LADDERS
// ==========================================

export function makeWeatherBoard(
  id,
  difficulty = 'mixed'
) {
  const questions = makeWeatherQuestions(id, difficulty)

  const selected = Array.from(
    { length: 30 },
    (_, i) => questions[i % questions.length]
  )

  return {
    title: weatherTopics[id].title,
    subtitle: 'Complete the challenge!',
    question: 'Answer the question',
    words: selected.map(() => '?'),
    sentences: selected.map(q =>
      (q.picture ? q.picture + ' ' : '') +
      q.prompt + '\n' + q.choices.join(' / ')
    ),
    answers: selected.map(q => q.answer)
  }
}

// ==========================================
// MEMORY MATCH
// ==========================================

export function makeWeatherMemory(
  id,
  difficulty = 'mixed'
) {
  const pool = id === 'seasons'
    ? seasonWords
    : difficulty === 'easy'
      ? weatherWords.filter(word => word[3] === 'easy')
      : weatherWords

  const count = difficulty === 'easy'
    ? 6
    : difficulty === 'hard'
      ? 16
      : 10

  const selected = shuffle(pool).slice(0, count)

  return shuffle(
    selected.flatMap(([word, picture, meaning], i) => [
      {
        id: `word-${i}`,
        pair: i,
        text: word,
        isPicture: false
      },
      {
        id: `match-${i}`,
        pair: i,
        text: difficulty === 'easy' || id === 'seasons'
          ? picture
          : meaning,
        isPicture: difficulty === 'easy' || id === 'seasons'
      }
    ])
  )
}

// ==========================================
// WEATHER AND SEASONS TRAIN
// ==========================================

export function makeWeatherTrain(
  id,
  difficulty = 'mixed'
) {
  const weatherSentences = [
    ['The', 'sun', 'is', 'shining.'],
    ['It', 'is', 'raining', 'today.'],
    ['The', 'weather', 'is', 'cloudy.'],
    ['The', 'wind', 'is', 'blowing.'],
    ['Snow', 'is', 'falling', 'outside.'],
    ['It', 'is', 'very', 'cold.'],
    ['There', 'is', 'a', 'rainbow.'],
    ['The', 'sky', 'is', 'clear.'],
    ['It', 'is', 'hot', 'today.'],
    ['The', 'weather', 'is', 'stormy.'],
    ['The', 'air', 'feels', 'humid.'],
    ['It', 'is', 'foggy', 'outside.']
  ]

  const seasonSentences = [
    ['Spring', 'comes', 'after', 'winter.'],
    ['Summer', 'is', 'usually', 'hot.'],
    ['Autumn', 'comes', 'after', 'summer.'],
    ['Winter', 'is', 'usually', 'cold.'],
    ['Flowers', 'often', 'bloom', 'in', 'spring.'],
    ['Leaves', 'often', 'fall', 'in', 'autumn.'],
    ['Winter', 'comes', 'before', 'spring.'],
    ['Summer', 'comes', 'before', 'autumn.'],
    ['Spring', 'comes', 'before', 'summer.'],
    ['Autumn', 'comes', 'before', 'winter.'],
    ['There', 'are', 'four', 'traditional', 'seasons.'],
    ['Thailand', 'has', 'three', 'main', 'seasons.']
  ]

  const advancedWeather = [
    'Lightning is a bright flash during a storm.',
    'Thunder is a loud sound during a storm.',
    'Hail consists of small balls of ice.',
    'Fog makes it difficult to see clearly.',
    'Humid air contains a lot of moisture.',
    'Drizzle is a type of very light rain.',
    'An overcast sky is completely covered by clouds.',
    'A tornado is a rotating column of air.'
  ].map(sentence => sentence.split(' '))

  const advancedSeasons = [
    'Many trees lose their leaves during autumn.',
    'Temperatures usually rise during the spring.',
    'Summer usually has the highest temperatures.',
    'Winter usually has the lowest temperatures.',
    'Thailand has a hot season and a rainy season.',
    'The rainy season brings plenty of rain.',
    'The cool season usually has lower temperatures.',
    'Autumn is also known as fall.'
  ].map(sentence => sentence.split(' '))

  const basic = id === 'seasons'
    ? seasonSentences
    : weatherSentences

  const advanced = id === 'seasons'
    ? advancedSeasons
    : advancedWeather

  const pool = difficulty === 'easy'
    ? basic
    : difficulty === 'hard'
      ? advanced
      : [...basic, ...advanced]

  return shuffle(pool).slice(0, 6)
}

export function makeWeatherQuestions(id, difficulty = 'mixed') {
  if (id !== 'weather') {
    return makeOriginalWeatherQuestions(id, difficulty)
  }

  const easy = []
  const medium = []
  const hard = []

  function add(bank, prompt, answer, wrong, level, picture) {
    bank.push({
      prompt,
      answer,
      choices: shuffle([answer, ...shuffle(wrong).slice(0, 3)]),
      difficulty: level,
      picture
    })
  }

  // EASY: PICTURE IDENTIFICATION

  const pictures = [
    ['sunny', '\u2600\uFE0F'],
    ['rainy', '\uD83C\uDF27\uFE0F'],
    ['cloudy', '\u2601\uFE0F'],
    ['windy', '\uD83D\uDCA8'],
    ['snowy', '\uD83C\uDF28\uFE0F'],
    ['stormy', '\u26C8\uFE0F'],
    ['foggy', '\uD83C\uDF2B\uFE0F'],
    ['hot', '\uD83E\uDD75'],
    ['cold', '\uD83E\uDD76'],
    ['rainbow', '\uD83C\uDF08'],
    ['tornado', '\uD83C\uDF2A\uFE0F']
  ]

  pictures.forEach(([word, picture]) => {
    add(
      easy,
      'What does this picture show?',
      word,
      pictures.map(x => x[0]).filter(x => x !== word),
      'easy',
      picture
    )
  })

  // MEDIUM: EVERYDAY SITUATIONS

  const sentences = [
    ['You can fly a kite because it is ______.', 'windy', ['foggy', 'snowy', 'rainy']],
    ['The leaves on the trees are moving. It is ______.', 'windy', ['sunny', 'foggy', 'snowy']],
    ['Hold on to your hat! It is ______.', 'windy', ['cold', 'foggy', 'cloudy']],
    ['Take your umbrella. It is ______.', 'rainy', ['sunny', 'dry', 'clear']],
    ['Water is falling from the sky. It is ______.', 'rainy', ['sunny', 'windy', 'foggy']],
    ['We need our raincoats today. It is ______.', 'rainy', ['sunny', 'hot', 'clear']],
    ['Put on your sunglasses. It is ______.', 'sunny', ['foggy', 'stormy', 'rainy']],
    ['There are no clouds and the sky is bright. It is ______.', 'sunny', ['cloudy', 'foggy', 'stormy']],
    ['I need to protect my eyes from the bright sunlight. It is ______.', 'sunny', ['rainy', 'snowy', 'foggy']],
    ['We can make a snowman today. It is ______.', 'snowy', ['sunny', 'rainy', 'windy']],
    ['White flakes are falling from the sky. It is ______.', 'snowy', ['sunny', 'rainy', 'foggy']],
    ['We can have a snowball fight because it is ______.', 'snowy', ['hot', 'rainy', 'sunny']],
    ['The sky is covered with grey clouds. It is ______.', 'cloudy', ['sunny', 'clear', 'snowy']],
    ['I cannot see the blue sky because it is ______.', 'cloudy', ['sunny', 'clear', 'dry']],
    ['The sun is hiding behind lots of clouds. It is ______.', 'cloudy', ['sunny', 'clear', 'windy']],
    ['I need to turn on the air conditioner. It is ______.', 'hot', ['cold', 'cool', 'freezing']],
    ['I am sweating because it is ______.', 'hot', ['cold', 'freezing', 'cool']],
    ['The temperature is 39 degrees Celsius. It is ______.', 'hot', ['cold', 'cool', 'freezing']],
    ['Put on your thick jacket. It is ______.', 'cold', ['hot', 'warm', 'humid']],
    ['My hands are cold and I need gloves. It is ______.', 'cold', ['hot', 'warm', 'sunny']],
    ['The temperature is only 3 degrees Celsius. It is ______.', 'cold', ['hot', 'warm', 'humid']],
    ['There are bright flashes and loud bangs in the sky. It is ______.', 'stormy', ['sunny', 'clear', 'dry']],
    ['We should stay inside because there is thunder and lightning. It is ______.', 'stormy', ['sunny', 'clear', 'warm']],
    ['There is heavy rain, thunder and lightning. It is ______.', 'stormy', ['sunny', 'clear', 'snowy']],
    ['The driver cannot see far because of the thick mist. It is ______.', 'foggy', ['sunny', 'clear', 'hot']],
    ['Everything in the distance looks white and unclear. It is ______.', 'foggy', ['sunny', 'clear', 'hot']],
    ['A thick mist is covering the village. It is ______.', 'foggy', ['sunny', 'clear', 'windy']],
    ['There are seven colours in an arc in the sky. I can see a ______.', 'rainbow', ['cloud', 'tornado', 'snowflake']],
    ['After the rain, a colourful arc appears in the sky. It is a ______.', 'rainbow', ['cloud', 'tornado', 'storm']],
    ['I can see red, orange, yellow, green and blue in an arc above the trees. It is a ______.', 'rainbow', ['cloud', 'snowflake', 'tornado']]
  ]

  sentences.forEach(([prompt, answer, wrong]) => {
    add(medium, prompt, answer, wrong, 'medium')
  })

  // HARD: WEATHER IN REAL-LIFE SITUATIONS

  const situations = [
    ['The leaves are moving and my hat has blown away. It is ______.', 'windy', ['foggy', 'humid', 'overcast']],
    ['The wind is so strong that my umbrella turns inside out. It is ______.', 'windy', ['foggy', 'humid', 'freezing']],
    ['The clothes on the washing line are blowing from side to side. It is ______.', 'windy', ['foggy', 'overcast', 'humid']],

    ['My clothes feel sticky because there is so much moisture in the air. It is ______.', 'humid', ['dry', 'freezing', 'windy']],
    ['The air feels damp and my sweat does not dry easily. It is ______.', 'humid', ['dry', 'freezing', 'snowy']],
    ['The air contains a lot of moisture, even though it is not raining. It is ______.', 'humid', ['dry', 'windy', 'snowy']],

    ['The temperature has fallen below zero and the water outside has turned into ice. It is ______.', 'freezing', ['warm', 'hot', 'humid']],
    ['There is ice on the car windows and the temperature is minus five degrees. It is ______.', 'freezing', ['warm', 'hot', 'humid']],
    ['The water in the bucket has become solid ice overnight. It is ______.', 'freezing', ['warm', 'hot', 'humid']],

    ['Small balls of ice are hitting the roof. It is ______.', 'hailing', ['drizzling', 'snowing', 'foggy']],
    ['Hard pieces of ice are falling from the sky and bouncing on the ground. It is ______.', 'hailing', ['drizzling', 'snowing', 'sunny']],
    ['We move the car under a roof to protect it from falling balls of ice. It is ______.', 'hailing', ['drizzling', 'foggy', 'humid']],

    ['Tiny drops of rain are falling very lightly. It is ______.', 'drizzling', ['hailing', 'snowing', 'freezing']],
    ['There is a little rain, but it is not heavy enough to make me very wet. It is ______.', 'drizzling', ['hailing', 'snowing', 'sunny']],
    ['Only a few tiny drops of rain are landing on my glasses. It is ______.', 'drizzling', ['hailing', 'snowing', 'freezing']],

    ['The whole sky is grey and completely covered by clouds. It is ______.', 'overcast', ['clear', 'sunny', 'windy']],
    ['There is not a single patch of blue sky because of the thick cloud cover. It is ______.', 'overcast', ['clear', 'sunny', 'humid']],
    ['A thick layer of clouds covers the entire sky. It is ______.', 'overcast', ['clear', 'sunny', 'windy']],

    ['A bright flash suddenly lights up the sky during a storm. What is it?', 'lightning', ['thunder', 'hail', 'fog']],
    ['I see a bright, zigzag flash in the night sky. What is it?', 'lightning', ['thunder', 'rainbow', 'mist']],
    ['A bright flash appears before I hear a loud bang. What did I see?', 'lightning', ['thunder', 'hail', 'snow']],

    ['I hear a loud bang shortly after seeing a flash in the sky. What is it?', 'thunder', ['lightning', 'rainbow', 'fog']],
    ['A loud rumbling sound during a storm makes the dog hide. What is it?', 'thunder', ['lightning', 'rainbow', 'mist']],
    ['I hear a loud sound coming from the sky during a storm. What is it?', 'thunder', ['lightning', 'fog', 'snow']],

    ['A spinning column of air stretches from a cloud towards the ground. What is it?', 'tornado', ['rainbow', 'fog', 'hail']],
    ['A powerful rotating funnel of air is moving across the land. What is it?', 'tornado', ['rainbow', 'mist', 'drizzle']],
    ['A narrow, spinning column of air is picking up objects from the ground. What is it?', 'tornado', ['rainbow', 'fog', 'snow']],

    ['The temperature is comfortable and I feel pleasantly hot. It is ______.', 'warm', ['freezing', 'cold', 'snowy']],
    ['The temperature has dropped a little and the air feels slightly cold. It is ______.', 'cool', ['hot', 'freezing', 'boiling']],
    ['After a very hot afternoon, the evening air feels slightly cold and refreshing. It is ______.', 'cool', ['hot', 'boiling', 'freezing']]
  ]

  situations.forEach(([prompt, answer, wrong]) => {
    add(hard, prompt, answer, wrong, 'hard')
  })


  if (difficulty === 'easy') return shuffle(easy)
  if (difficulty === 'medium') return shuffle(medium)
  if (difficulty === 'hard') return shuffle(hard)

  return shuffle([...easy, ...medium, ...hard])
}
