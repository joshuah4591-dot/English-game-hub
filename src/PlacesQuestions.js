export const placesBank = [
  ['School', '🏫',
    'Children study here.',
    'I need to go to my maths lesson.'],

  ['Hospital', '🏥',
    'Doctors and nurses help sick people here.',
    'My brother is very ill and needs medical care.'],

  ['Bank', '🏦',
    'People keep their money here.',
    'I want to open a savings account.'],

  ['Park', '🌳',
    'People walk and relax here.',
    'I want to have a picnic under some trees.'],

  ['Zoo', '🦁',
    'You can see many different animals here.',
    'I want to see lions and giraffes.'],

  ['Library', '📚',
    'You can borrow books here.',
    'I need to borrow a book for my homework.'],

  ['Supermarket', '🛒',
    'You can buy food and household products here.',
    'We need to buy milk, eggs and rice.'],

  ['Restaurant', '🍽️',
    'People order and eat meals here.',
    'My family wants to go out for dinner.'],

  ['Cinema', '🎬',
    'You can watch films here.',
    'I want to watch a new film on a big screen.'],

  ['Hotel', '🏨',
    'People pay to stay overnight here.',
    'We need somewhere to sleep during our holiday.'],

  ['Market', '🥬',
    'People buy things from different stalls here.',
    'I want to buy fresh vegetables from local sellers.'],

  ['Cafe', '☕',
    'People drink coffee and tea here.',
    'My friend wants a cappuccino and a slice of cake.'],

  ['Playground', '🛝',
    'Children play on swings and slides here.',
    'My little sister wants to go on the swings.'],

  ['Bookshop', '📖',
    'You can buy books here.',
    'I want to buy a new storybook to keep.'],

  ['Swimming Pool', '🏊',
    'People swim here.',
    'I want to practise swimming before my competition.'],

  ['Police Station', '👮',
    'Police officers work here.',
    'Someone has stolen my bicycle. I need to report it.'],

  ['Fire Station', '🚒',
    'Firefighters and fire engines are based here.',
    'The firefighters are returning after putting out a fire.'],

  ['Bus Station', '🚌',
    'People catch buses here.',
    'I need to catch a bus to another town.'],

  ['Train Station', '🚉',
    'People catch trains here.',
    'My train leaves from platform three.'],

  ['Airport', '✈️',
    'People travel by plane from here.',
    'We need to check in for our flight to Bangkok.'],

  ['Pharmacy', '💊',
    'You can buy medicine here.',
    'I need to collect some medicine prescribed by my doctor.'],

  ['Shopping Centre', '🛍️',
    'There are many shops inside this building.',
    'I want to visit several clothing shops in one building.'],

  ['Petrol Station', '⛽',
    'People buy fuel for their vehicles here.',
    'My car is nearly out of fuel.'],

  ['Bakery', '🥐',
    'You can buy freshly baked bread here.',
    'I want a fresh loaf of bread and some croissants.'],

  ['Post Office', '📮',
    'People send letters and parcels here.',
    'I need to send a birthday present to another country.'],

  ['Museum', '🏛️',
    'You can learn about history and see old objects here.',
    'I want to see ancient objects and learn about the past.'],

  ['Sports Centre', '🏸',
    'People exercise and play different sports here.',
    'My friends have booked an indoor badminton court.'],

  ['Town Hall', '🏢',
    'Local government officials work here.',
    'I need to speak to someone from the local council.'],

  ['Dental Clinic', '🦷',
    'Dentists look after your teeth here.',
    'I have a toothache and need treatment.'],

  ['Veterinary Clinic', '🐕',
    'Vets help sick and injured animals here.',
    'My dog is sick and needs medical treatment.']
]

export const placesTopics = {
  placesAroundTown: {
    title: 'Places Around Town',
    icon: '🏙️',
    type: 'places',
    items: placesBank.map(item => item[0])
  }
}

export function isPlacesTopic(id) {
  return id === 'placesAroundTown'
}

function shuffle(items) {
  const result = [...items]

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }

  return result
}

export function makePlacesQuestions(
  id,
  difficulty = 'mixed'
) {
  const questions = []

  placesBank.forEach(([word, picture, meaning, situation]) => {
    const wrong = placesBank
      .map(item => item[0])
      .filter(item => item !== word)

    function add(prompt, level, image) {
      questions.push({
        prompt,
        answer: word,
        choices: shuffle([
          word,
          ...shuffle(wrong).slice(0, 3)
        ]),
        difficulty: level,
        picture: image
      })
    }

    add('What place is this?', 'easy', picture)
    add(meaning + ' What place is it?', 'medium')
    add(situation + ' Where should I go?', 'hard')
  })

  return shuffle(
    difficulty === 'mixed'
      ? questions
      : questions.filter(q => q.difficulty === difficulty)
  )
}

export function makePlacesBoard(
  id,
  difficulty = 'mixed'
) {
  const questions = makePlacesQuestions(id, difficulty)
    .slice(0, 30)

  return {
    title: 'Places Around Town',
    subtitle: 'Explore the town!',
    question: 'Choose the correct place.',
    words: questions.map(() => '?'),
    sentences: questions.map(q =>
      (q.picture ? q.picture + ' ' : '') +
      q.prompt + '\n' +
      q.choices.join(' / ')
    ),
    answers: questions.map(q => q.answer),
    pictures: questions.map(q => q.picture || null)
  }
}

export function makePlacesMemory(
  id,
  difficulty = 'mixed'
) {
  const count = difficulty === 'easy'
    ? 6
    : difficulty === 'hard'
      ? 16
      : 10

  const selected = shuffle(placesBank).slice(0, count)

  return shuffle(
    selected.flatMap(([word, picture, meaning, situation], i) => {
      const usePicture = difficulty === 'easy' ||
        (difficulty === 'mixed' && i % 2 === 0)

      return [
        {
          id: `word-${i}`,
          pair: i,
          text: word,
          isPicture: false
        },
        {
          id: `match-${i}`,
          pair: i,
          text: usePicture
            ? picture
            : difficulty === 'hard'
              ? situation
              : meaning,
          isPicture: usePicture
        }
      ]
    })
  )
}

export function makePlacesTrain(
  id,
  difficulty = 'mixed'
) {
  const easy = [
    'I go to school.',
    'We visit the zoo.',
    'She likes the park.',
    'He is at the bank.',
    'They visit the museum.',
    'We eat at a restaurant.',
    'I am at the cinema.',
    'She goes to the library.',
    'We stay at a hotel.',
    'He visits the bakery.'
  ]

  const medium = placesBank.map(item => item[2])

  const hard = [
    'You can borrow books from the library.',
    'We buy fresh bread at the bakery.',
    'My father buys petrol at the petrol station.',
    'The dentist works at the dental clinic.',
    'We catch a train at the train station.',
    'Firefighters work at the fire station.',
    'My mother buys medicine at the pharmacy.',
    'We send parcels from the post office.',
    'The vet helps animals at the veterinary clinic.',
    'People can watch films at the cinema.',
    'We buy vegetables at the local market.',
    'My family is staying at a hotel.'
  ]

  const pool = difficulty === 'easy'
    ? easy
    : difficulty === 'medium'
      ? medium
      : difficulty === 'hard'
        ? hard
        : [...easy, ...medium, ...hard]

  return shuffle(pool)
    .slice(0, 6)
    .map(sentence => sentence.split(' '))
}