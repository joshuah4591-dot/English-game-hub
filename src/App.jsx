import {
  lengthTopics,
  isLengthTopic,
  makeLengthBoard
} from './LengthQuestions'

import {
  getAudioSettings,
  subscribeAudio,
  setAudioSettings,
  resetAudioSettings,
  startAudioTheme,
  resumeAmbience,
  stopAudio,
  playGameSound,
  playAnswerSound,
  playVictorySound
} from './GameAudio'

import {
  amPmTopics,
  isAmPmTopic,
  makeAmPmBoard
} from './AmPmQuestions'

import SetClockGame from './SetClockGame'

import {
  clockTopics,
  isClockTopic,
  makeClockBoard
} from './ClockQuestions'

import {
  percentageTopics,
  isPercentageTopic,
  makePercentageBoard
} from './PercentageQuestions'

import FractionText from './FractionText'

import {
  fractionTopics,
  isFractionTopic,
  makeFractionBoard
} from './FractionQuestions'

import {
  isShapeSizeTopic,
  makeShapeSizeBoard
} from './ShapeSizeQuestions'

import {
  isObjectTopic,
  makeObjectBoard
} from './ObjectQuestions'

import {
  isCausativeTopic,
  makeCausativeBoard
} from './CausativeQuestions'

import {
  isPrepositionTopic,
  makePrepositionBoard
} from './PrepositionQuestions'

import {
  isPlacesTopic,
  makePlacesBoard
} from './PlacesQuestions'

import TopicNavigation from './TopicNavigation'
import {
  isPhonicsTopic,
  makePhonicsBoard
} from './PhonicsQuestions'

import {
  isWeatherTopic,
  makeWeatherBoard
} from './WeatherQuestions'

import {
  makeTenseBoard,
  isTenseTopic,
  difficultyLevels
} from './TenseQuestions'


import { useEffect, useRef, useState } from 'react'
import './App.css'
import CalendarGames, {
  CalendarGameCards
} from './CalendarGames'
import {
  makeVocabularyBoard,
  makeGrammarBoard
} from './CalendarQuestions'
// ==========================================
// SHAPE LIBRARY
// ==========================================

const shapeLibrary = {
  equilateral: {
    name: 'Equilateral triangle',
    category: 'Triangle',
    points: '50,8 94,84.2102355 6,84.2102355'
  },
  isosceles: {
    name: 'Isosceles triangle',
    category: 'Triangle',
    points: '50,5 80,92 20,92'
  },
  scalene: {
    name: 'Scalene triangle',
    category: 'Triangle',
    points: '30,8 95,88 5,88'
  },
  right: {
    name: 'Right-angled triangle',
    category: 'Triangle',
    points: '15,10 15,88 95,88'
  },
  acute: {
    name: 'Acute-angled triangle',
    category: 'Triangle',
    points: '40,8 92,88 5,88'
  },
  obtuse: {
    name: 'Obtuse-angled triangle',
    category: 'Triangle',
    points: '12,12 95,88 5,88'
  },
  square: {
    name: 'Square',
    category: 'Quadrilateral',
    points: '15,15 85,15 85,85 15,85'
  },
  rectangle: {
    name: 'Rectangle',
    category: 'Quadrilateral',
    points: '5,25 95,25 95,75 5,75'
  },
  rhombus: {
    name: 'Rhombus',
    category: 'Quadrilateral',
    points: '50,5 85,50 50,95 15,50'
  },
  parallelogram: {
    name: 'Parallelogram',
    category: 'Quadrilateral',
    points: '30,20 95,20 70,80 5,80'
  },
  trapezium: {
    name: 'Trapezium',
    category: 'Quadrilateral',
    points: '28,20 72,20 95,80 5,80'
  },
  kite: {
    name: 'Kite',
    category: 'Quadrilateral',
    points: '50,5 85,35 50,95 15,35'
  },
  irregular: {
    name: 'Irregular quadrilateral',
    category: 'Quadrilateral',
    points: '15,12 85,25 72,92 5,65'
  },
  circle: {
    name: 'Circle',
    category: 'Circle'
  },
  ellipse: {
    name: 'Ellipse',
    category: 'Ellipse'
  }
}

const shapeColors = [
  '#60a5fa',
  '#4ade80',
  '#fbbf24',
  '#f472b6',
  '#a78bfa',
  '#fb923c',
  '#2dd4bf',
  '#f87171'
]

// ==========================================
// SHAPE DRAWING COMPONENT
// ==========================================

function ShapePicture({ item, large = false }) {
  if (!item) return null

  const shape = shapeLibrary[item.type]

  const common = {
    fill: item.color,
    stroke: '#334155',
    strokeWidth: 2.5,
    strokeLinejoin: 'round'
  }

  return (
    <svg
      viewBox="-18 -18 136 136"
      style={{
        width: large ? '210px' : '100%',
        height: large ? '175px' : '100%',
        maxWidth: '100%',
        display: 'block',
        margin: 'auto',
        pointerEvents: 'none'
      }}
      aria-hidden="true"
    >
      <g transform={`rotate(${item.rotation} 50 50)`}>
        {item.type === 'circle' ? (
          <circle
            cx="50"
            cy="50"
            r="39"
            {...common}
          />
        ) : item.type === 'ellipse' ? (
          <ellipse
            cx="50"
            cy="50"
            rx="45"
            ry="25"
            {...common}
          />
        ) : (
          <polygon
            points={shape.points}
            {...common}
          />
        )}

        {item.mode === 'triangles' &&
          item.type === 'right' && (
            <path
              d="M15 75 H28 V88"
              fill="none"
              stroke="#334155"
              strokeWidth="2"
            />
          )}

        {item.mode === 'triangles' &&
          item.type === 'equilateral' && (
            <path
              d="M23 43 L33 49 M67 49 L77 43 M50 78 V90"
              stroke="#334155"
              strokeWidth="2.5"
              fill="none"
            />
          )}

        {item.mode === 'triangles' &&
          item.type === 'isosceles' && (
            <path
              d="M29 46 L41 50 M59 50 L71 46"
              stroke="#334155"
              strokeWidth="2.5"
              fill="none"
            />
          )}
      </g>
    </svg>
  )
}

// ==========================================
// CREATE SHAPE GAMES
// ==========================================

function makeShapeGame(title, subtitle, mode, sequence) {
  const rotations = [
    0, 25, 90, 180, 45,
    135, 270, 15, 60, 210
  ]

  const shapes = sequence.map((type, index) => {
    let prompt = 'What type of shape is this?'

    if (mode === 'quadrilaterals') {
      prompt = 'Name the most specific type of quadrilateral.'
    }

    if (mode === 'triangles') {
      prompt = ['equilateral', 'isosceles', 'scalene']
        .includes(type)
        ? 'Name the triangle by its sides.'
        : 'Name the triangle by its angles.'
    }

    return {
      type,
      mode,
      color: shapeColors[index % shapeColors.length],
      rotation: rotations[index % rotations.length],
      prompt
    }
  })

  return {
    title,
    subtitle,
    question: 'Identify the shape!',
    shapes,
    words: shapes.map(() => 'Shape'),
    sentences: shapes.map(item => item.prompt),
    answers: shapes.map(item =>
      mode === 'basic'
        ? shapeLibrary[item.type].category
        : shapeLibrary[item.type].name
    )
  }
}

// ==========================================
// ALL NINE GAME TOPICS
// ==========================================

const gameTopics = {
    comparatives: makeGrammarBoard(),
  fruit: makeVocabularyBoard('fruit'),

  vegetables: makeVocabularyBoard('vegetables'),
  // ========================================
  // GAME 1: PAST TENSE
  // ========================================

  pastTense: {
    title: 'Past Simple',
    subtitle: 'Say the past tense!',
    question: 'What is the past simple of...',
    words: [
      'Go', 'Eat', 'See', 'Play', 'Write', 'Buy',
      'Run', 'Drink', 'Make', 'Come', 'Take', 'Give',
      'Speak', 'Swim', 'Have', 'Find', 'Get', 'Sleep',
      'Read', 'Sing', 'Drive', 'Break', 'Choose',
      'Fly', 'Know', 'Teach', 'Think', 'Catch',
      'Bring', 'Begin'
    ],
    answers: [
      'went', 'ate', 'saw', 'played', 'wrote', 'bought',
      'ran', 'drank', 'made', 'came', 'took', 'gave',
      'spoke', 'swam', 'had', 'found', 'got', 'slept',
      'read', 'sang', 'drove', 'broke', 'chose',
      'flew', 'knew', 'taught', 'thought', 'caught',
      'brought', 'began'
    ]
  },

  // ========================================
  // GAME 2: OPPOSITE ADJECTIVES
  // ========================================

  opposites: {
    title: 'Opposite Adjectives',
    subtitle: 'Say the opposite adjective!',
    question: 'What is the opposite of...',
    words: [
      'Big', 'Hot', 'Happy', 'Tall', 'Fast', 'Clean',
      'Rich', 'Easy', 'Young', 'Strong', 'Loud',
      'Heavy', 'Full', 'Wet', 'Hard', 'Brave',
      'Beautiful', 'Wide', 'Deep', 'Thick',
      'Bright', 'Polite', 'Kind', 'Safe', 'Early',
      'Expensive', 'Healthy', 'Careful',
      'Interesting', 'Generous'
    ],
    answers: [
      'small', 'cold', 'sad', 'short', 'slow', 'dirty',
      'poor', 'difficult', 'old', 'weak', 'quiet',
      'light', 'empty', 'dry', 'soft', 'cowardly',
      'ugly', 'narrow', 'shallow', 'thin',
      'dark', 'rude', 'cruel', 'dangerous', 'late',
      'cheap', 'unhealthy', 'careless',
      'boring', 'selfish'
    ]
  },

  // ========================================
  // GAME 3: GERUNDS AND INFINITIVES
  // ========================================

  gerundsInfinitives: {
    title: 'Gerunds & Infinitives',
    subtitle: 'Complete the sentence!',
    question: 'Complete the sentence:',
    words: [
      'Want', 'Enjoy', 'Decide', 'Finish', 'Hope',
      'Avoid', 'Promise', 'Keep', 'Need', 'Suggest',
      'Agree', 'Miss', 'Plan', 'Practise', 'Refuse',
      'Dislike', 'Offer', 'Consider', 'Expect', 'Admit',
      'Choose', 'Discuss', 'Manage', 'Imagine',
      'Learn', 'Recommend', 'Wish', 'Mind',
      'Prepare', 'Risk'
    ],
    sentences: [
      'I want ______ (play) football.',
      'She enjoys ______ (dance).',
      'He decided ______ (leave) early.',
      'They finished ______ (eat) dinner.',
      'We hope ______ (win) the game.',
      'I avoid ______ (run) in the rain.',
      'She promised ______ (help) me.',
      'He keeps ______ (talk) in class.',
      'I need ______ (study) tonight.',
      'They suggested ______ (walk) home.',
      'She agreed ______ (come) with us.',
      'I miss ______ (play) with my friends.',
      'He plans ______ (travel) to Japan.',
      'We practised ______ (sing) the song.',
      'She refused ______ (answer) the question.',
      'He dislikes ______ (cook).',
      'I offered ______ (carry) the bag.',
      'They considered ______ (move) house.',
      'I expect ______ (pass) the test.',
      'She admitted ______ (lie) to her teacher.',
      'We chose ______ (stay) at home.',
      'They discussed ______ (go) to the beach.',
      'He managed ______ (finish) his homework.',
      'Can you imagine ______ (fly) in space?',
      'I learned ______ (swim) last year.',
      'She recommended ______ (visit) the museum.',
      'I wish ______ (see) you again.',
      'Would you mind ______ (open) the window?',
      'They prepared ______ (leave) early.',
      'He risks ______ (lose) his money.'
    ],
    answers: [
      'to play', 'dancing', 'to leave', 'eating',
      'to win', 'running', 'to help', 'talking',
      'to study', 'walking', 'to come', 'playing',
      'to travel', 'singing', 'to answer', 'cooking',
      'to carry', 'moving', 'to pass', 'lying',
      'to stay', 'going', 'to finish', 'flying',
      'to swim', 'visiting', 'to see', 'opening',
      'to leave', 'losing'
    ]
  },

  // ========================================
  // GAME 4: FEELINGS AND EMOTIONS
  // ========================================

  feelings: {
    title: 'Feelings & Emotions',
    subtitle: 'Guess the emotion!',
    question: 'How would you feel?',
    words: [
      '😊', '😢', '😡', '🤩', '😬', '😨',
      '😎', '😳', '😲', '😐', '😟', '😕',
      '😴', '🥺', '😒', '😌', '😞', '🥰',
      '😤', '🌈', '😱', '🤔', '😔', '😁',
      '😊', '😣', '🕊️', '🙄', '🤯', '😮‍💨'
    ],
    sentences: [
      'You receive a lovely present from your friend.',
      'Your best friend moves to another country.',
      'Someone deliberately breaks your favourite toy.',
      'You are going to Disneyland tomorrow!',
      'You are about to give a speech in front of the whole school.',
      'You hear a frightening noise outside your bedroom at night.',
      'You win first prize after working very hard.',
      'You fall over in front of your classmates.',
      'Your friends organise a secret birthday party for you.',
      'You have nothing interesting to do all afternoon.',
      'Your dog is missing and you do not know where it is.',
      'Your teacher explains something, but you do not understand it.',
      'You stayed awake all night and can hardly keep your eyes open.',
      'Nobody wants to play with you and you are sitting alone.',
      'Your friend gets an expensive present that you really wanted.',
      'You are resting on a comfortable chair beside the sea.',
      'Your favourite football team loses the final match.',
      'Someone helps you when you are having a difficult time.',
      'You keep trying to solve a problem, but nothing works.',
      'Things are difficult, but you believe tomorrow will be better.',
      'You hear completely unexpected and unbelievable news.',
      'You discover a mysterious locked box and want to know what is inside.',
      'You told a lie and now you feel bad about what you did.',
      'You have studied hard and know you are ready for your test.',
      'You meet lots of new people and feel uncomfortable speaking.',
      'You have been waiting for your food for a very long time.',
      'You are sitting beside a quiet river, listening to the birds.',
      'Someone keeps interrupting you while you are speaking.',
      'You watch a magician perform an incredible trick.',
      'You find your phone after thinking you had lost it forever.'
    ],
    answers: [
      'happy', 'sad', 'angry', 'excited', 'nervous',
      'scared', 'proud', 'embarrassed', 'surprised',
      'bored', 'worried', 'confused', 'tired',
      'lonely', 'jealous', 'relaxed', 'disappointed',
      'grateful', 'frustrated', 'hopeful', 'shocked',
      'curious', 'guilty', 'confident', 'shy',
      'impatient', 'peaceful', 'annoyed',
      'amazed', 'relieved'
    ]
  },

  // ========================================
  // GAME 5: ORDINAL NUMBERS
  // ========================================

  ordinalNumbers: {
    title: 'Ordinal Numbers',
    subtitle: 'Practise 1st to 10th!',
    question: 'Ordinal Numbers Challenge!',
    words: [
      '1st', '2nd', '3rd', '4th', '5th',
      '6th', '7th', '8th', '9th', '10th',
      '3rd', '5th', '7th', '9th', '2nd',
      '4th', '6th', '8th', '10th', '1st',
      '2nd', '4th', '6th', '8th', '10th',
      '1st', '3rd', '5th', '7th', '9th'
    ],
    sentences: [
      'Say 1st in English.',
      'Say 2nd in English.',
      'Say 3rd in English.',
      'Say 4th in English.',
      'Say 5th in English.',
      'Say 6th in English.',
      'Say 7th in English.',
      'Say 8th in English.',
      'Say 9th in English.',
      'Say 10th in English.',
      'What comes after 2nd?',
      'What comes before 6th?',
      'What comes after 6th?',
      'What comes before 10th?',
      'What comes before 3rd?',
      'What comes after 3rd?',
      'What comes before 7th?',
      'What comes after 7th?',
      'What comes after 9th?',
      'What comes before 2nd?',
      'Change 2 into an ordinal number.',
      'Change 4 into an ordinal number.',
      'Change 6 into an ordinal number.',
      'Change 8 into an ordinal number.',
      'Change 10 into an ordinal number.',
      'Spell 1st.',
      'Spell 3rd.',
      'Spell 5th.',
      'Spell 7th.',
      'Spell 9th.'
    ],
    answers: [
      'first', 'second', 'third', 'fourth', 'fifth',
      'sixth', 'seventh', 'eighth', 'ninth', 'tenth',
      'third', 'fifth', 'seventh', 'ninth', 'second',
      'fourth', 'sixth', 'eighth', 'tenth', 'first',
      '2nd / second', '4th / fourth',
      '6th / sixth', '8th / eighth',
      '10th / tenth',
      'first', 'third', 'fifth',
      'seventh', 'ninth'
    ]
  },

  // ========================================
  // GAME 6: DIVISION FACTS
  // ========================================

  divisionFacts: {
    title: 'Division Facts',
    subtitle: 'Solve the division questions!',
    question: 'What is the answer?',
    words: [
      '12 ÷ 2', '21 ÷ 3', '32 ÷ 4',
      '45 ÷ 5', '36 ÷ 6', '49 ÷ 7',
      '64 ÷ 8', '81 ÷ 9', '100 ÷ 10',
      '24 ÷ 3', '18 ÷ 2', '40 ÷ 5',
      '56 ÷ 7', '72 ÷ 8', '63 ÷ 9',
      '30 ÷ 6', '42 ÷ 7', '54 ÷ 9',
      '48 ÷ 6', '80 ÷ 10', '27 ÷ 3',
      '35 ÷ 5', '16 ÷ 4', '24 ÷ 8',
      '90 ÷ 9', '20 ÷ 2', '28 ÷ 4',
      '60 ÷ 10', '36 ÷ 9', '72 ÷ 9'
    ],
    answers: [
      '6', '7', '8', '9', '6', '7',
      '8', '9', '10', '8', '9', '8',
      '8', '9', '7', '5', '6', '6',
      '8', '8', '9', '7', '4', '3',
      '10', '10', '7', '6', '4', '8'
    ]
  },

  // ========================================
  // GAME 7: BASIC 2D SHAPES - GRADE 1
  //
  // ALL FOUR-SIDED SHAPES ARE ANSWERED
  // AS QUADRILATERAL.
  // ========================================

  basicShapes: makeShapeGame(
    'Basic 2D Shapes',
    'Identify the four types of shapes!',
    'basic',
    [
      'circle',
      'square',
      'equilateral',
      'ellipse',
      'rectangle',
      'isosceles',
      'rhombus',
      'circle',
      'scalene',
      'trapezium',

      'ellipse',
      'right',
      'kite',
      'parallelogram',
      'circle',
      'irregular',
      'acute',
      'ellipse',
      'obtuse',
      'rectangle',

      'square',
      'equilateral',
      'circle',
      'ellipse',
      'rhombus',
      'scalene',
      'kite',
      'circle',
      'trapezium',
      'ellipse'
    ]
  ),

  // ========================================
  // GAME 8: TYPES OF QUADRILATERALS
  // ========================================

  quadrilaterals: makeShapeGame(
    'Types of Quadrilaterals',
    'Name the quadrilateral!',
    'quadrilaterals',
    [
      'square',
      'rectangle',
      'rhombus',
      'parallelogram',
      'trapezium',
      'kite',

      'rectangle',
      'kite',
      'square',
      'trapezium',
      'rhombus',
      'parallelogram',

      'trapezium',
      'square',
      'kite',
      'rhombus',
      'rectangle',
      'parallelogram',

      'rhombus',
      'trapezium',
      'rectangle',
      'kite',
      'parallelogram',
      'square',

      'kite',
      'rhombus',
      'parallelogram',
      'square',
      'trapezium',
      'rectangle'
    ]
  ),

  // ========================================
  // GAME 9: TYPES OF TRIANGLES
  // ========================================

  triangles: makeShapeGame(
    'Types of Triangles',
    'Classify triangles by sides and angles!',
    'triangles',
    [
      'equilateral',
      'isosceles',
      'scalene',
      'right',
      'acute',
      'obtuse',

      'isosceles',
      'right',
      'equilateral',
      'obtuse',
      'scalene',
      'acute',

      'right',
      'scalene',
      'obtuse',
      'equilateral',
      'acute',
      'isosceles',

      'acute',
      'equilateral',
      'right',
      'scalene',
      'isosceles',
      'obtuse',

      'scalene',
      'acute',
      'isosceles',
      'obtuse',
      'equilateral',
      'right'
    ]
  )
}

// ==========================================
// GAME SETTINGS
// ==========================================

const STEP_TIME = 550
const ROLL_TIME = 1500
const SPECIAL_TIME = 1100
const CLIMB_SLIDE_TIME = 2000
const TRAP_SQUARE = 24

const makeTeams = () => [
  {
    name: 'Team 1',
    emoji: '🔴',
    position: 0
  },
  {
    name: 'Team 2',
    emoji: '🔵',
    position: 0
  }
]

// ==========================================
// SNAKES AND LADDERS POSITIONS
// ==========================================

const connections = [
  { type: 'ladder', from: 5, to: 12 },
  { type: 'ladder', from: 7, to: 18 },
  { type: 'ladder', from: 14, to: 25 },

  {
    type: 'snake',
    from: 11,
    to: 2,
    file: '/snake1.png',
    x: 107,
    y: 305,
    width: 114,
    height: 163,
    angle: -20
  },
  {
    type: 'snake',
    from: 22,
    to: 10,
    file: '/snake2.png',
    x: 190,
    y: 155,
    width: 131,
    height: 199,
    angle: 0
  },
  {
    type: 'snake',
    from: 29,
    to: 17,
    file: '/snake3.png',
    x: 425,
    y: 35,
    width: 134,
    height: 175,
    angle: -25
  },

  {
    type: 'trap',
    from: TRAP_SQUARE,
    to: 0
  }
]

const connectionAt = Object.fromEntries(
  connections.map(item => [item.from, item])
)

const boardRows = Array.from(
  { length: 5 },
  (_, index) => {
    const row = 4 - index

    const numbers = Array.from(
      { length: 6 },
      (_, col) => row * 6 + col + 1
    )

    return row % 2 === 0
      ? numbers
      : numbers.reverse()
  }
)

// ==========================================
// BOARD COORDINATES
// ==========================================

function centerOf(number) {
  if (number === 0) {
    return {
      x: 50,
      y: 550
    }
  }

  const row = Math.floor((number - 1) / 6)
  const place = (number - 1) % 6

  const column =
    row % 2 === 0
      ? place
      : 5 - place

  return {
    x: column * 100 + 50,
    y: 450 - row * 100
  }
}

// ==========================================
// BOARD ART
// ==========================================

function BoardArt() {
  return (
    <svg
      className="board-connections"
      viewBox="0 0 600 500"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {connections
        .filter(c => c.type === 'ladder')
        .map(({ from, to }) => {
          const start = centerOf(from)
          const end = centerOf(to)

          const a = {
            x: start.x + 25,
            y: start.y + 15
          }

          const b = {
            x: end.x + 25,
            y: end.y - 15
          }

          const dx = b.x - a.x
          const dy = b.y - a.y

          const len = Math.hypot(dx, dy)
          const px = -dy / len
          const py = dx / len

          const railWidth = 8

          const stepCount = Math.max(
            3,
            Math.floor(len / 25)
          )

          return (
            <g key={from}>
              {[-railWidth, railWidth].map(offset => (
                <line
                  key={`outline-${offset}`}
                  x1={a.x + px * offset}
                  y1={a.y + py * offset}
                  x2={b.x + px * offset}
                  y2={b.y + py * offset}
                  stroke="#80502b"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
              ))}

              {[-railWidth, railWidth].map(offset => (
                <line
                  key={`rail-${offset}`}
                  x1={a.x + px * offset}
                  y1={a.y + py * offset}
                  x2={b.x + px * offset}
                  y2={b.y + py * offset}
                  stroke="#c78b47"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              ))}

              {Array.from(
                { length: stepCount },
                (_, i) => {
                  const t =
                    (i + 1) / (stepCount + 1)

                  return (
                    <line
                      key={`step-${i}`}
                      x1={a.x + dx * t + px * railWidth}
                      y1={a.y + dy * t + py * railWidth}
                      x2={a.x + dx * t - px * railWidth}
                      y2={a.y + dy * t - py * railWidth}
                      stroke="#f4c47c"
                      strokeWidth="7"
                      strokeLinecap="round"
                    />
                  )
                }
              )}
            </g>
          )
        })}

      {connections
        .filter(c => c.type === 'snake')
        .map(c => (
          <image
            key={c.from}
            href={c.file}
            x={c.x}
            y={c.y}
            width={c.width}
            height={c.height}
            preserveAspectRatio="xMidYMid meet"
            transform={`rotate(${c.angle} ${
              c.x + c.width / 2
            } ${c.y + c.height / 2})`}
          />
        ))}
    </svg>
  )
}

// ==========================================
// 3D DICE
// ==========================================

function Dice3D({ value, rolling }) {
  const rotations = {
    1: 'rotateX(0deg) rotateY(0deg)',
    2: 'rotateX(-90deg) rotateY(0deg)',
    3: 'rotateX(0deg) rotateY(-90deg)',
    4: 'rotateX(0deg) rotateY(90deg)',
    5: 'rotateX(90deg) rotateY(0deg)',
    6: 'rotateX(0deg) rotateY(180deg)'
  }

  const faces = [
    {
      number: 1,
      side: 'front',
      dots: [4]
    },
    {
      number: 6,
      side: 'back',
      dots: [0, 2, 3, 5, 6, 8]
    },
    {
      number: 3,
      side: 'right',
      dots: [0, 4, 8]
    },
    {
      number: 4,
      side: 'left',
      dots: [0, 2, 6, 8]
    },
    {
      number: 2,
      side: 'top',
      dots: [0, 8]
    },
    {
      number: 5,
      side: 'bottom',
      dots: [0, 2, 4, 6, 8]
    }
  ]

  return (
    <div className="real-dice-stage">
      <div
        className={`real-dice ${
          rolling ? 'real-dice-rolling' : ''
        }`}
        style={{
          '--dice-final-rotation': rotations[value]
        }}
        role="img"
        aria-label={`Dice showing ${value}`}
      >
        {faces.map(face => (
          <div
            key={face.number}
            className={`real-dice-face dice-${face.side}`}
          >
            <div className="dice-pips">
              {Array.from(
                { length: 9 },
                (_, index) => (
                  <span
                    key={index}
                    className={
                      face.dots.includes(index)
                        ? 'dice-pip'
                        : 'dice-pip empty'
                    }
                  />
                )
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ==========================================
// ANSWER CELEBRATION
// ==========================================

function useClassroomPopupFit(active, selector, contentKey) {
  useEffect(() => {
    if (!active) return

    let frame = 0
    let observer

    function fit() {
      const panel = document.querySelector(selector)
      if (!panel) return

      panel.style.zoom = '1'

      const availableHeight = window.innerHeight * 0.92
      const availableWidth = window.innerWidth * 0.94

      const height = panel.scrollHeight +
        panel.offsetHeight - panel.clientHeight

      const width = panel.offsetWidth

      const scale = Math.min(
        1,
        availableHeight / Math.max(1, height),
        availableWidth / Math.max(1, width)
      )

      panel.style.zoom = String(scale)
    }

    function requestFit() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(fit)
    }

    const panel = document.querySelector(selector)

    requestFit()

    window.addEventListener('resize', requestFit)

    if (panel) {
      panel.addEventListener('load', requestFit, true)

      observer = new MutationObserver(requestFit)

      observer.observe(panel, {
        childList: true,
        subtree: true,
        characterData: true
      })
    }

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', requestFit)
      observer?.disconnect()

      if (panel) {
        panel.removeEventListener('load', requestFit, true)
        panel.style.zoom = ''
      }
    }
  }, [active, selector, contentKey])
}

function AnswerCelebration({
  question,
  topic,
  onClose
}) {
  useClassroomPopupFit(
    true,
    '.celebration-card',
    question
  )

  const colors = [
    '#ffd700',
    '#ff6b6b',
    '#4ade80',
    '#60a5fa',
    '#c084fc'
  ]

  const prompt = topic.sentences
    ? topic.sentences[question - 1]
    : topic.words[question - 1]

  return (
    <div
      className="celebration-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Answer reveal"
    >
      <div className="celebration-card">
        <div
          className="confetti-container"
          aria-hidden="true"
        >
          {Array.from(
            { length: 35 },
            (_, i) => (
              <span
                key={i}
                className="confetti-piece"
                style={{
                  left: `${(i * 37) % 100}%`,
                  animationDelay: `${
                    (i % 10) * -0.22
                  }s`,
                  animationDuration: `${
                    2 + (i % 5) * 0.25
                  }s`,
                  backgroundColor:
                    colors[i % colors.length]
                }}
              />
            )
          )}
        </div>

        <div className="celebration-star star-one">
          ⭐
        </div>

        <div className="celebration-star star-two">
          ✨
        </div>

        <div className="celebration-star star-three">
          🌟
        </div>

        <div className="celebration-star star-four">
          ⭐
        </div>

        <div className="celebration-heading">
          🎉 ANSWER REVEAL! 🎉
        </div>

        <div className="celebration-subtitle">
          🌿 {topic.title.toUpperCase()} 🌿
        </div>

        <div className="celebration-original">

          {Object.values({ ...fractionTopics, ...lengthTopics, ...percentageTopics, ...clockTopics, ...amPmTopics }).some(
            t => t.title === topic.title
          ) && topic.pictures?.[question - 1] && (
            <img
              src={topic.pictures[question - 1]}
              alt="Fraction diagram"
              style={{
                display: 'block',
                width: '100%',
                maxWidth: '440px',
                maxHeight: '25vh',
                objectFit: 'contain',
                margin: '0 auto 18px'
              }}
            />
          )}
          {topic.title === '2D Shapes - Size and Comparison' &&
            topic.pictures?.[question - 1] && (
              <img
                src={topic.pictures[question - 1]}
                alt="Compare the shapes"
                style={{
                  display: 'block',
                  width: '100%',
                  maxWidth: '650px',
                  maxHeight: '28vh',
                  objectFit: 'contain',
                  margin: '0 auto 18px'
                }}
              />
            )}
          {topic.shapes ? (
            <ShapePicture
              item={topic.shapes[question - 1]}
              large
            />
          ) : (
            <div className="celebration-question-content">
              {String(prompt ?? '').split('\n').map((line, index) => (
                <div
                  key={index}
                  className="celebration-question-line"
                >
                  {index > 0 && line.includes(' / ') ? (
                    <div className="celebration-options">
                      {line.split(' / ').map((option, optionIndex) => (
                        <div
                          key={optionIndex}
                          className="celebration-option"
                        >
                          {Object.values({ ...fractionTopics, ...lengthTopics, ...percentageTopics, ...clockTopics, ...amPmTopics }).some(
                            t => t.title === topic.title
                          )
                            ? <FractionText text={option.trim()} />
                            : option.trim()}
                        </div>
                      ))}
                    </div>
                  ) : (
                    Object.values({ ...fractionTopics, ...lengthTopics, ...percentageTopics, ...clockTopics, ...amPmTopics }).some(
                      t => t.title === topic.title
                    )
                      ? <FractionText text={line} />
                      : line
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="celebration-arrow">
          ⬇
        </div>

        <div className="celebration-answer-box">
          <div className="celebration-answer-label">
            ✨ THE CORRECT ANSWER ✨
          </div>

          <div className="celebration-answer">
            {Object.values({ ...fractionTopics, ...lengthTopics, ...percentageTopics, ...clockTopics, ...amPmTopics }).some(
              t => t.title === topic.title
            )
              ? <FractionText text={topic.answers[question - 1]} />
              : topic.answers[question - 1]}
          </div>
        </div>

        <div className="celebration-footer">
          ⭐ GREAT LEARNING! ⭐
        </div>

        <button
          className="celebration-close"
          onClick={onClose}
        >
          ✓ BACK TO THE GAME
        </button>
      </div>
    </div>
  )
}

// ==========================================
// TRAP POPUP
// ==========================================

function TrapPopup({ teamName, onContinue }) {
  return (
    <div
      className="trap-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Back to start trap"
    >
      <div className="trap-card">
        <div className="trap-skull">
          💀
        </div>

        <h2>OH NO!</h2>
        <h3>BACK TO START!</h3>

        <p>
          {teamName} landed on the trap!
        </p>

        <div className="trap-arrow">
          24 ⟶ 🏁 START
        </div>

        <button
          className="trap-continue"
          onClick={onContinue}
        >
          😱 BACK TO START!
        </button>
      </div>
    </div>
  )
}

// ==========================================
// MAIN APP
// ==========================================

import {
  topicFromPath,
  updateTopicURL,
  updateTopicMetadata
} from './TopicRoutes'

import { topicContent } from './TopicContent'

export default function App() {
  const [selectedTopic, setTopicState] = useState(topicFromPath)

  function setSelectedTopic(topic) {
    setTopicState(topic)
    updateTopicURL(topic)
  }

  useEffect(() => {
    updateTopicMetadata(selectedTopic)
  }, [selectedTopic])

  const topicIds = {
    'Fruit': 'fruit',
    'Vegetables': 'vegetables',
    'Comparatives & Superlatives': 'comparatives',
    'Past Simple': 'pastTense',
    'Present Simple': 'presentSimple',
    'Present Continuous': 'presentContinuous',
    'Understanding Fractions': 'understandingFractions',
    'Comparing Fractions': 'comparingFractions',
    'Addition with Fractions': 'addingFractions',
    'Subtraction with Fractions': 'subtractingFractions',
    'Multiplication with Fractions': 'multiplyingFractions',
    'Division with Fractions': 'dividingFractions',
    'Percentages': 'percentages',
    'Length - cm and mm Conversions': 'lengthConversions',
    'Length - m and cm Conversions': 'metreConversions',
    'Reading Analog Clocks': 'readingClocks',
    'AM and PM': 'amPm',
    '2D Shapes - Size and Comparison': 'shapeSizeComparison',
    'Direct and Indirect Objects': 'directIndirectObjects',
    'Causative Verbs': 'causativeVerbs',
    'Prepositions of Place': 'prepositionsOfPlace',
    'Places Around Town': 'placesAroundTown',
    'Weather': 'weather',
    'Seasons': 'seasons',
    'Basic Phonics': 'basicPhonics',
    'Advanced Phonics': 'advancedPhonics',
    'Days of the Week': 'days',
    'Months of the Year': 'months'
  }
  const [page, setPage] = useState('home')

  useEffect(() => {
    function handlePopState() {
      stopAudio()
      setPage('home')
      setTopicState(topicFromPath())
    }

    window.addEventListener('popstate', handlePopState)

    return () => {
      window.removeEventListener('popstate', handlePopState)
    }
  }, [])

  useEffect(() => {
    if (page === 'home' && selectedTopic) {
      const frame = requestAnimationFrame(() => {
        document.getElementById('topic-results')
          ?.scrollIntoView({ behavior: 'smooth' })
      })

      return () => cancelAnimationFrame(frame)
    }
  }, [page, selectedTopic])

  const [audioSettings, updateAudioSettings] =
    useState(getAudioSettings)

  useEffect(() => {
    return subscribeAudio(updateAudioSettings)
  }, [])

  useEffect(() => {
    if (page !== 'game') return

    startAudioTheme('snakes')

    const unlockAudio = () => resumeAmbience()

    document.addEventListener(
      'pointerdown',
      unlockAudio
    )

    document.addEventListener(
      'keydown',
      unlockAudio
    )

    return () => {
      document.removeEventListener(
        'pointerdown',
        unlockAudio
      )

      document.removeEventListener(
        'keydown',
        unlockAudio
      )

      stopAudio()
    }
  }, [page])
  const [calendarGame, setCalendarGame] = useState('race')
const [calendarTopic, setCalendarTopic] = useState('days')

function startCalendarGame(game, topic) {
  setCalendarGame(game)
  setCalendarTopic(topic)
  setPage('calendar')
}

  const [gameType, setGameType] =
    useState('pastTense')

  const [difficulty, setDifficulty] = useState('mixed')
  const [tenseBoard, setTenseBoard] = useState(null)

  const topic = (isTenseTopic(gameType) || isWeatherTopic(gameType) || isPhonicsTopic(gameType) || isPlacesTopic(gameType) || isPrepositionTopic(gameType) || isCausativeTopic(gameType) || isObjectTopic(gameType) || isShapeSizeTopic(gameType) || isFractionTopic(gameType) || isLengthTopic(gameType) || isPercentageTopic(gameType) || isClockTopic(gameType) || isAmPmTopic(gameType))
    ? tenseBoard
    : gameTopics[gameType]

  const [teams, setTeams] = useState(makeTeams)
  const [turn, setTurn] = useState(0)
  const [dice, setDice] = useState(1)
  const [rolling, setRolling] = useState(false)
  const [moving, setMoving] = useState(false)
  const [question, setQuestion] = useState(null)

  const [timedGame, setTimedGame] = useState(false)
  const [snakeClassroomMode, setSnakeClassroomMode] = useState(false)
  const [snakeReady, setSnakeReady] = useState(null)
  const snakePageRef = useRef(null)

  const snakeReadyCount =
    page === 'game' && timedGame && question !== null
      ? snakeReady?.question === question
        ? snakeReady.count
        : 5
      : 0

  async function toggleSnakeClassroom() {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen()
      } else {
        await snakePageRef.current?.requestFullscreen()
      }
    } catch {
      window.alert('Fullscreen is unavailable in this browser.')
    }
  }

  useEffect(() => {
    function updateMode() {
      setSnakeClassroomMode(
        !!snakePageRef.current &&
        document.fullscreenElement === snakePageRef.current
      )
    }

    document.addEventListener('fullscreenchange', updateMode)

    return () => {
      document.removeEventListener('fullscreenchange', updateMode)
    }
  }, [])

  useEffect(() => {
    if (page !== 'game' || !timedGame || question === null) {
      setSnakeReady(null)
      return
    }

    const deadline = Date.now() + 5000

    setSnakeReady({ question, count: 5 })

    const interval = setInterval(() => {
      const count = Math.max(
        0,
        Math.ceil((deadline - Date.now()) / 1000)
      )

      setSnakeReady({ question, count })

      if (count === 0) clearInterval(interval)
    }, 100)

    return () => clearInterval(interval)
  }, [page, timedGame, question])

  useEffect(() => {
    if (!snakeClassroomMode) return

    const gamePage = snakePageRef.current
    const layout = gamePage?.querySelector('.game-layout')

    if (!layout) return

    let frame = 0

    function fitBoard() {
      cancelAnimationFrame(frame)

      frame = requestAnimationFrame(() => {
        layout.style.zoom = '1'

        const availableHeight = gamePage.clientHeight - 76
        const availableWidth = gamePage.clientWidth - 32

        const scale = Math.min(
          1,
          availableHeight / Math.max(1, layout.scrollHeight),
          availableWidth / Math.max(1, layout.scrollWidth)
        )

        layout.style.zoom = String(Math.max(0.01, scale))
      })
    }

    const observer = new MutationObserver(fitBoard)

    observer.observe(layout, {
      childList: true,
      subtree: true,
      characterData: true
    })

    window.addEventListener('resize', fitBoard)
    fitBoard()

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('resize', fitBoard)
      layout.style.zoom = ''
    }
  }, [snakeClassroomMode])
  const [secondsLeft, setSecondsLeft] = useState(20)
  const [answerFeedback, setAnswerFeedback] = useState(null)

  const questionAnswered = useRef(false)
  const remainingTime = useRef(20000)
  const finishTurnRef = useRef(null)

  useClassroomPopupFit(
    question !== null && snakeReadyCount === 0,
    '.classroom-question-popup',
    question
  )

  const [answerPopup, setAnswerPopup] =
    useState(false)

  useEffect(() => {
    questionAnswered.current = false
    remainingTime.current = 20000
    setSecondsLeft(20)
  }, [question, page])

  useEffect(() => {
    if (
      page !== 'game' ||
      !timedGame ||
      question === null ||
      snakeReadyCount > 0 ||
      answerPopup ||
      answerFeedback
    ) return

    const deadline = Date.now() + remainingTime.current

    const interval = setInterval(() => {
      const remaining = Math.max(0, deadline - Date.now())
      remainingTime.current = remaining
      setSecondsLeft(Math.ceil(remaining / 1000))

      if (remaining === 0) {
        clearInterval(interval)

        if (!questionAnswered.current) {
          finishTurnRef.current?.(false, true)
        }
      }
    }, 100)

    return () => {
      clearInterval(interval)
      remainingTime.current = Math.max(
        0,
        deadline - Date.now()
      )
    }
  }, [page, timedGame, question, answerPopup, answerFeedback, snakeReadyCount])

  const [trapPopup, setTrapPopup] =
    useState(false)

  const [boardShaking, setBoardShaking] =
    useState(false)

  const [winner, setWinner] = useState(null)

  const [message, setMessage] = useState(
    'Team 1, roll the dice to begin!'
  )

  const turnStart = useRef(0)
  const actionLocked = useRef(false)
  const timers = useRef([])

  const [movementMode, setMovementMode] =
    useState('normal')

  const busy =
    rolling ||
    moving ||
    question !== null ||
    answerPopup ||
    trapPopup ||
    winner !== null ||
    actionLocked.current

  function schedule(fn, ms) {
    const id = setTimeout(fn, ms)

    timers.current.push(id)

    return id
  }

  function cancelTimers() {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }

  useEffect(() => {
    return () => {
      timers.current.forEach(clearTimeout)
    }
  }, [])

  // ========================================
  // RESET GAME
  // ========================================

  function resetGame() {
    cancelTimers()
    setAnswerFeedback(null)
    setSecondsLeft(20)
    remainingTime.current = 20000
    questionAnswered.current = false

    actionLocked.current = false
    turnStart.current = 0

    setTeams(makeTeams())
    setTurn(0)
    setDice(1)
    setRolling(false)
    setMoving(false)
    setMovementMode('normal')
    setQuestion(null)
    setAnswerPopup(false)
    setTrapPopup(false)
    setBoardShaking(false)
    setWinner(null)

    setMessage(
      'Team 1, roll the dice to begin!'
    )
  }

  function startGame(type) {
    resetGame()
    setDifficulty('mixed')

    if (isAmPmTopic(type)) {
      setTenseBoard(makeAmPmBoard(type, 'mixed'))
    } else if (isClockTopic(type)) {
      setTenseBoard(makeClockBoard(type, 'mixed'))
    } else if (isLengthTopic(type)) {
      setTenseBoard(makeLengthBoard(type, 'mixed'))
    } else if (isPercentageTopic(type)) {
      setTenseBoard(makePercentageBoard(type, 'mixed'))
    } else if (isFractionTopic(type)) {
      setTenseBoard(makeFractionBoard(type, 'mixed'))
    } else if (isShapeSizeTopic(type)) {
      setTenseBoard(makeShapeSizeBoard(type, 'mixed'))
    } else if (isObjectTopic(type)) {
      setTenseBoard(makeObjectBoard(type, 'mixed'))
    } else if (isCausativeTopic(type)) {
      setTenseBoard(makeCausativeBoard(type, 'mixed'))
    } else if (isPrepositionTopic(type)) {
      setTenseBoard(makePrepositionBoard(type, 'mixed'))
    } else if (isPlacesTopic(type)) {
      setTenseBoard(makePlacesBoard(type, 'mixed'))
    } else if (isPhonicsTopic(type)) {
      setTenseBoard(makePhonicsBoard(type, 'mixed'))
    } else if (isWeatherTopic(type)) {
      setTenseBoard(makeWeatherBoard(type, 'mixed'))
    } else if (isTenseTopic(type)) {
      setTenseBoard(makeTenseBoard(type, 'mixed'))
    } else {
      setTenseBoard(null)
    }

    setGameType(type)
    startAudioTheme('snakes')
    setPage('game')
  }

  function changeDifficulty(level) {
    if (busy || difficulty === level) return

    resetGame()
    setDifficulty(level)
    setTenseBoard(
      isAmPmTopic(gameType)
        ? makeAmPmBoard(gameType, level)
        : isClockTopic(gameType)
        ? makeClockBoard(gameType, level)
        : isLengthTopic(gameType)
        ? makeLengthBoard(gameType, level)
        : isPercentageTopic(gameType)
        ? makePercentageBoard(gameType, level)
        : isFractionTopic(gameType)
        ? makeFractionBoard(gameType, level)
        : isShapeSizeTopic(gameType)
        ? makeShapeSizeBoard(gameType, level)
        : isObjectTopic(gameType)
        ? makeObjectBoard(gameType, level)
        : isCausativeTopic(gameType)
        ? makeCausativeBoard(gameType, level)
        : isPrepositionTopic(gameType)
        ? makePrepositionBoard(gameType, level)
        : isPlacesTopic(gameType)
        ? makePlacesBoard(gameType, level)
        : isPhonicsTopic(gameType)
        ? makePhonicsBoard(gameType, level)
        : isWeatherTopic(gameType)
        ? makeWeatherBoard(gameType, level)
        : makeTenseBoard(gameType, level)
    )
  }

  function getQuestionMessage(square) {
    if (topic.sentences) {
      return topic.sentences[square - 1]
    }

    return (
      `${topic.question} "${topic.words[square - 1]}"?`
    )
  }

  // ========================================
  // UPDATE PLAYER POSITION
  // ========================================

  function updatePlayer(player, square) {
    setTeams(prev =>
      prev.map((team, i) =>
        i === player
          ? {
              ...team,
              position: square
            }
          : team
      )
    )
  }

  // ========================================
  // NORMAL DICE MOVEMENT
  // ONE SQUARE AT A TIME
  // ========================================

  function moveTeam(from, to, onComplete) {
    const player = turn

    if (from === to) {
      onComplete()
      return
    }

    setMoving(true)

    actionLocked.current = true

    setMovementMode('normal')

    const direction = to > from ? 1 : -1
    const steps = Math.abs(to - from)

    for (let step = 1; step <= steps; step++) {
      const square =
        from + step * direction

      schedule(() => {
        playGameSound('step', 'snakes')
        updatePlayer(player, square)

        if (step === steps) {
          schedule(() => {
            setMoving(false)
            onComplete()
          }, STEP_TIME)
        }
      }, step * STEP_TIME)
    }
  }

  // ========================================
  // SNAKE AND LADDER MOVEMENT
  //
  // KEEP ORIGINAL WORKING MOVEMENT
  // ========================================

  function moveSpecial(from, to, onComplete) {
    const player = turn

    const isTrap = to === 0

    const duration = isTrap
      ? SPECIAL_TIME
      : CLIMB_SLIDE_TIME

    setMoving(true)

    actionLocked.current = true

    setMovementMode(
      isTrap ? 'special' : 'climb-slide'
    )

    schedule(() => {
      if (isTrap) {
        playGameSound('trap', 'snakes')
      } else if (to < from) {
        playGameSound('snake', 'snakes')
      } else if (to > from) {
        playGameSound('ladder', 'snakes')
      }

      updatePlayer(player, to)
    }, 60)

    schedule(() => {
      setMoving(false)
      setMovementMode('normal')
      onComplete()
    }, duration + 100)
  }

  // ========================================
  // ROLL DICE
  // ========================================

  function rollDice() {
    if (busy) return

    resumeAmbience()
    playGameSound('dice', 'snakes')

    actionLocked.current = true

    const current = teams[turn].position

    const result =
      Math.floor(Math.random() * 6) + 1

    const destination =
      Math.min(30, current + result)

    turnStart.current = current

    setDice(result)
    setRolling(true)

    setMessage(
      `${teams[turn].name} is rolling...`
    )

    schedule(() => {
      setRolling(false)

      if (destination === current) {
        setQuestion(current)
        setAnswerPopup(false)

        setMessage(
          `${teams[turn].name}, ${
            getQuestionMessage(current)
          }`
        )

        return
      }

      moveTeam(current, destination, () => {
        const special = connectionAt[destination]

        if (special?.type === 'snake') {
          setQuestion(null)
          setAnswerPopup(false)

          const snakeMessage =
            `🐍 Oh no! ${teams[turn].name} slides down to square ${special.to}!`

          setMessage(snakeMessage)

          moveSpecial(
            destination,
            special.to,
            () => nextTurn(snakeMessage, special.to)
          )

          return
        }

        if (special?.type === 'trap') {
          setQuestion(null)
          setAnswerPopup(false)
          setBoardShaking(true)

          const trapMessage =
            `💀 Oh no! ${teams[turn].name} must return to START!`

          setMessage(trapMessage)

          moveSpecial(destination, 0, () => {
            setBoardShaking(false)
            nextTurn(trapMessage, 0)
          })

          return
        }

        setQuestion(destination)
        setAnswerPopup(false)

        setMessage(
          `${teams[turn].name}, ${
            getQuestionMessage(destination)
          }`
        )
      })
    }, ROLL_TIME)
  }

  // ========================================
  // NEXT TURN
  // ========================================

  function nextTurn(feedback, destination) {
    if (destination === 30) {
      playVictorySound()
      setWinner(turn)

      setMessage(
        `🏆 ${teams[turn].name} wins!`
      )

      setMoving(false)

      actionLocked.current = false

      return
    }

    const next =
      (turn + 1) % teams.length

    setTurn(next)
    setMoving(false)

    actionLocked.current = false

    setMessage(
      `${feedback} ${teams[next].name}, you're up!`
    )
  }

  // ========================================
  // ANSWER HANDLING
  // ========================================

  function finishTurn(correct, timedOut = false) {
    if (
      questionAnswered.current ||
      question === null ||
      moving ||
      answerPopup ||
      trapPopup
    ) return

    questionAnswered.current = true

    setAnswerFeedback({
      correct,
      timedOut,
      answer: topic.answers[question - 1]
    })

    schedule(() => {
      setAnswerFeedback(null)
      completeTurn(correct)
    }, 2000)
  }

  finishTurnRef.current = finishTurn

  function completeTurn(correct) {
    if (
      question === null ||
      moving ||
      answerPopup ||
      trapPopup
    ) {
      return
    }

    const square = question
    const start = turnStart.current
    const special = connectionAt[square]

    playAnswerSound(correct, 'snakes')

    setQuestion(null)
    setAnswerPopup(false)

    // INCORRECT ANSWER

    if (!correct) {
      const answer =
        topic.answers[square - 1]

      setMessage(
        `❌ Incorrect! The answer is "${answer}". ` +
        `Move back to square ${start}!`
      )

      moveTeam(square, start, () => {
        nextTurn(
          `❌ Back to square ${start}!`,
          start
        )
      })

      return
    }

    // CORRECT ANSWER

    const feedback = 'Great answer!'

    // BACK TO START TRAP

    if (special?.type === 'trap') {
      actionLocked.current = true

      setTrapPopup(true)
      setBoardShaking(true)

      setMessage(
        `💀 OH NO! ${teams[turn].name} ` +
        `landed on the Back to Start trap!`
      )

      return
    }

    // SNAKES AND LADDERS

    if (
      special?.type === 'snake' ||
      special?.type === 'ladder'
    ) {
      const destination = special.to

      const specialMessage =
        special.type === 'snake'
          ? `🐍 Slide down to square ${destination}!`
          : `🪜 Climb up to square ${destination}!`

      setMessage(specialMessage)

      moveSpecial(
        square,
        destination,
        () => {
          nextTurn(
            `${feedback} ${specialMessage}`,
            destination
          )
        }
      )

      return
    }

    nextTurn(feedback, square)
  }

  // ========================================
  // BACK TO START TRAP
  // ========================================

  function activateTrap() {
    if (!trapPopup) return

    playGameSound('trap', 'snakes')

    setTrapPopup(false)
    setMoving(true)

    actionLocked.current = true

    setMovementMode('special')

    schedule(() => {
      updatePlayer(turn, 0)
    }, 60)

    schedule(() => {
      setBoardShaking(false)
      setMovementMode('normal')

      nextTurn(
        '💀 Back to START!',
        0
      )
    }, SPECIAL_TIME + 100)
  }

  // ========================================
  // WEBSITE
  // ========================================
if (page === 'setClock') {
  return (
    <SetClockGame
      onBack={() => setPage('home')}
    />
  )
}

if (page === 'calendar') {
  return (
    <CalendarGames
      initialGame={calendarGame}
      initialTopic={calendarTopic}
      onBack={() => setPage('home')}
    />
  )
}
  return (
    <div className="app">
      {page === 'home' ? (
        <>
          <nav className="navbar">
            <div className="logo">
              🎲 English Game Hub
            </div>

            <div className="nav-links">
              <a href="#games">
                Games
              </a>

              <a href="#membership">
                Membership
              </a>

              <button
                className="signup-button"
                onClick={() =>
                  startGame('pastTense')
                }
              >
                Play now
              </button>
            </div>
          </nav>

          <section className="hero learning-hero">
  <div className="hero-content">
    <span className="welcome-tag">
      PLAY - EXPLORE - LEARN
    </span>

    <h1>
      Big adventures.<br />
      <span>Brilliant learning.</span>
    </h1>

    <p>
      Discover a world of interactive English and maths games.
      Master grammar, explore vocabulary, practise phonics
      and build your mathematical skills through exciting
      classroom challenges.
    </p>

    <button
      className="main-button"
      onClick={() => {
        document.getElementById('games')
          ?.scrollIntoView({ behavior: 'smooth' })
      }}
    >
      Explore Learning Games
    </button>

    <div className="hero-features">
      <span>English &amp; Maths</span>
      <span>Classroom Friendly</span>
      <span>Free Games</span>
    </div>
  </div>

  <div className="hero-art learning-hero-art">
    <img
      src="/learning-adventure.svg"
      alt="A colourful learning adventure with books, letter cards, maths symbols, a racing car, a clock and a treasure chest."
      width="800"
      height="600"
    />
  </div>
</section>

          <section
            className="games-section"
            id="games"
          >
            <div className="section-heading">
              <div>
                <span className="small-heading">
                  FIND YOUR NEXT LEARNING ADVENTURE
                </span>

                <h2>
                  Explore Learning Topics
                </h2>
              </div>

              <span className="free-label">
                FREE TO PLAY
              </span>
            </div>

            <TopicNavigation
  selectedTopic={selectedTopic}
  onSelect={topic => {
    setSelectedTopic(topic)

    if (topic) {
      requestAnimationFrame(() => {
        document.getElementById('topic-results')
          ?.scrollIntoView({ behavior: 'smooth' })
      })
    }
  }}
/>

<div id="topic-results">
  {selectedTopic && (
    <div style={{ marginBottom: '20px' }}>
      <button
        className="main-button"
        onClick={() => {
          setSelectedTopic(null)
          document.getElementById('games')
            ?.scrollIntoView({ behavior: 'smooth' })
        }}
      >
        Back to All Topics
      </button>

      <h2 style={{ marginTop: '20px' }}>
        {selectedTopic} Games
      </h2>

      {topicContent[selectedTopic] && (
        <section style={{
          padding: '20px',
          marginTop: '15px',
          marginBottom: '20px',
          border: '1px solid #ddd6fe',
          borderRadius: '16px',
          background: '#faf5ff',
          color: '#312e81',
          lineHeight: 1.7
        }}>
          <p>{topicContent[selectedTopic][0]}</p>

          <p>
            <strong>Example: </strong>
            {topicContent[selectedTopic][1]}
          </p>

          <p>
            Choose an interactive game below
            to practise this topic.
          </p>
        </section>
      )}
    </div>
  )}
</div>

<div
  className="game-grid"
  style={{ display: selectedTopic ? undefined : 'none' }}
>

              {/* GAME 1: PAST TENSE */}

              {selectedTopic === 'Past Simple' && (
<article className="game-card">
                <div className="game-thumbnail"><img src="/game-art/snakes.svg" alt="" loading="lazy" width="640" height="360" /></div>

                <span className="game-category">
                  GRAMMAR
                </span>

                <h3>Snakes & Ladders</h3>
                <h4>Past Simple</h4>

                <p>
                  Roll the dice and revise regular
                  and irregular verbs, positive
                  and negative sentences, questions
                  and was or were.
                </p>

                <button
                  className="play-button"
                  onClick={() =>
                    startGame('pastTense')
                  }
                >
                  Play now →
                </button>
              </article>
)}

              {/* GAME 2: OPPOSITES */}

              {selectedTopic === 'Opposites' && (
<article className="game-card">
                <div className="game-thumbnail"><img src="/game-art/snakes.svg" alt="" loading="lazy" width="640" height="360" /></div>

                <span className="game-category">
                  VOCABULARY
                </span>

                <h3>Snakes & Ladders</h3>
                <h4>Opposite Adjectives</h4>

                <p>
                  Find the opposite adjectives!
                  Big → small, hot → cold,
                  and more.
                </p>

                <button
                  className="play-button"
                  onClick={() =>
                    startGame('opposites')
                  }
                >
                  Play now →
                </button>
              </article>
)}

              {/* GAME 3: GERUNDS AND INFINITIVES */}

              {selectedTopic === 'Gerunds & Infinitives' && (
<article className="game-card">
                <div className="game-thumbnail"><img src="/game-art/snakes.svg" alt="" loading="lazy" width="640" height="360" /></div>

                <span className="game-category">
                  GRAMMAR
                </span>

                <h3>Snakes & Ladders</h3>
                <h4>Gerunds & Infinitives</h4>

                <p>
                  Complete sentences using
                  gerunds and infinitives.
                </p>

                <button
                  className="play-button"
                  onClick={() =>
                    startGame('gerundsInfinitives')
                  }
                >
                  Play now →
                </button>
              </article>
)}

              {/* GAME 4: FEELINGS */}

              {selectedTopic === 'Feelings' && (
<article className="game-card">
                <div className="game-thumbnail"><img src="/game-art/snakes.svg" alt="" loading="lazy" width="640" height="360" /></div>

                <span className="game-category">
                  VOCABULARY
                </span>

                <h3>Snakes & Ladders</h3>
                <h4>Feelings & Emotions</h4>

                <p>
                  Read everyday situations and
                  guess the correct emotion!
                </p>

                <button
                  className="play-button"
                  onClick={() =>
                    startGame('feelings')
                  }
                >
                  Play now →
                </button>
              </article>
)}

              {/* GAME 5: ORDINAL NUMBERS */}

              {selectedTopic === 'Ordinal Numbers' && (
<article className="game-card">
                <div className="game-thumbnail"><img src="/game-art/snakes.svg" alt="" loading="lazy" width="640" height="360" /></div>

                <span className="game-category">
                  NUMBERS
                </span>

                <h3>Snakes & Ladders</h3>
                <h4>Ordinal Numbers</h4>

                <p>
                  Practise ordinal numbers from
                  1st to 10th! Read, spell and
                  find the correct positions.
                </p>

                <button
                  className="play-button"
                  onClick={() =>
                    startGame('ordinalNumbers')
                  }
                >
                  Play now →
                </button>
              </article>
)}

              {/* GAME 6: DIVISION FACTS */}

              {selectedTopic === 'Division' && (
<article className="game-card">
                <div className="game-thumbnail"><img src="/game-art/snakes.svg" alt="" loading="lazy" width="640" height="360" /></div>

                <span className="game-category">
                  MATHEMATICS
                </span>

                <h3>Snakes & Ladders</h3>
                <h4>Division Facts</h4>

                <p>
                  Practise division facts from
                  the 2 to 10 times tables.
                  Solve 30 division challenges!
                </p>

                <button
                  className="play-button"
                  onClick={() =>
                    startGame('divisionFacts')
                  }
                >
                  Play now →
                </button>
              </article>
)}

              {/* GAME 7: BASIC 2D SHAPES */}

              {selectedTopic === 'Basic Shapes' && (
<article className="game-card">
                <div className="game-thumbnail"><img src="/game-art/snakes.svg" alt="" loading="lazy" width="640" height="360" /></div>

                <span className="game-category">
                  MATHEMATICS • GRADE 1
                </span>

                <h3>Snakes & Ladders</h3>
                <h4>Basic 2D Shapes</h4>

                <p>
                  Identify triangles,
                  quadrilaterals, circles
                  and ellipses in different
                  colours and orientations!
                </p>

                <button
                  className="play-button"
                  onClick={() =>
                    startGame('basicShapes')
                  }
                >
                  Play now →
                </button>
              </article>
)}

              {/* GAME 8: QUADRILATERALS */}

              {selectedTopic === 'Quadrilaterals' && (
<article className="game-card">
                <div className="game-thumbnail"><img src="/game-art/snakes.svg" alt="" loading="lazy" width="640" height="360" /></div>

                <span className="game-category">
                  MATHEMATICS
                </span>

                <h3>Snakes & Ladders</h3>
                <h4>Types of Quadrilaterals</h4>

                <p>
                  Identify squares, rectangles,
                  rhombuses, parallelograms,
                  trapeziums and kites!
                </p>

                <button
                  className="play-button"
                  onClick={() =>
                    startGame('quadrilaterals')
                  }
                >
                  Play now →
                </button>
              </article>
)}

              {/* GAME 9: TRIANGLES */}

              {selectedTopic === 'Triangles' && (
<article className="game-card">
                <div className="game-thumbnail"><img src="/game-art/snakes.svg" alt="" loading="lazy" width="640" height="360" /></div>

                <span className="game-category">
                  MATHEMATICS
                </span>

                <h3>Snakes & Ladders</h3>
                <h4>Types of Triangles</h4>

                <p>
                  Identify equilateral, isosceles,
                  scalene, right-angled,
                  acute-angled and
                  obtuse-angled triangles!
                </p>

                <button
                  className="play-button"
                  onClick={() =>
                    startGame('triangles')
                  }
                >
                  Play now →
                </button>
              </article>
)}

{/* GAME 10: FRUIT */}

{selectedTopic === 'Fruit' && (
<article className="game-card">

  <div className="game-thumbnail"><img src="/game-art/snakes.svg" alt="" loading="lazy" width="640" height="360" /></div>

  <span className="game-category">
    VOCABULARY
  </span>

  <h3>Snakes & Ladders</h3>
  <h4>Fruit</h4>

  <p>
    Roll the dice and name the fruit!
    Learn 16 different fruits while
    exploring the board.
  </p>

  <button
    className="play-button"
    onClick={() => startGame('fruit')}
  >
    Play now →
  </button>

</article>
)}

{/* GAME 11: VEGETABLES */}

{selectedTopic === 'Vegetables' && (
<article className="game-card">

  <div className="game-thumbnail"><img src="/game-art/snakes.svg" alt="" loading="lazy" width="640" height="360" /></div>

  <span className="game-category">
    VOCABULARY
  </span>

  <h3>Snakes & Ladders</h3>
  <h4>Vegetables</h4>

  <p>
    Roll the dice and name the vegetable!
    Practise 16 different vegetables
    while climbing ladders and avoiding snakes.
  </p>

  <button
    className="play-button"
    onClick={() => startGame('vegetables')}
  >
    Play now →
  </button>

</article>
)}

{/* GAME 12: COMPARATIVES AND SUPERLATIVES */}

{selectedTopic === 'Comparatives & Superlatives' && (
<article className="game-card">

  <div className="game-thumbnail"><img src="/game-art/snakes.svg" alt="" loading="lazy" width="640" height="360" /></div>

  <span className="game-category">
    GRAMMAR
  </span>

  <h3>Snakes & Ladders</h3>

  <h4>Comparatives & Superlatives</h4>

  <p>
    Roll the dice and give the comparative
    and superlative forms of adjectives.
    Practise regular and irregular forms!
  </p>

  <button
    className="play-button"
    onClick={() => startGame('comparatives')}
  >
    Play now →
  </button>

</article>
)}

              {selectedTopic === 'Present Simple' && (
<article className="game-card">
  <div className="game-thumbnail"><img src="/game-art/snakes.svg" alt="" loading="lazy" width="640" height="360" /></div>
  <span className="game-category">
    PRESENT SIMPLE
  </span>
  <h3>Snakes &amp; Ladders</h3>
  <h4>Present Simple</h4>
  <p>
    Practise the Present Simple with four difficulty levels.
  </p>
  <button
    className="play-button"
    onClick={() => startGame('presentSimple')}
  >
    Play now
  </button>
</article>
)}

{selectedTopic === 'Present Continuous' && (
<article className="game-card">
  <div className="game-thumbnail"><img src="/game-art/snakes.svg" alt="" loading="lazy" width="640" height="360" /></div>
  <span className="game-category">
    PRESENT CONTINUOUS
  </span>
  <h3>Snakes &amp; Ladders</h3>
  <h4>Present Continuous</h4>
  <p>
    Practise the Present Continuous with four difficulty levels.
  </p>
  <button
    className="play-button"
    onClick={() => startGame('presentContinuous')}
  >
    Play now
  </button>
</article>
)}

{selectedTopic === 'Reading Analog Clocks' && (
  <article className="game-card">
    <div className="game-thumbnail"><img src="/game-art/clock.svg" alt="" loading="lazy" width="640" height="360" /></div>
    <span className="game-category">MATHEMATICS</span>
    <h3>Set the Clock</h3>
    <h4>Reading Analog Clocks</h4>
    <p>
      Move the hour and minute hands to match
      the correct time. Play ten interactive
      questions with four difficulty levels.
    </p>
    <button
      className="play-button"
      onClick={() => setPage('setClock')}
    >
      Play now
    </button>
  </article>
)}

{selectedTopic === 'AM and PM' && (
  <article className="game-card">
    <div className="game-thumbnail"><img src="/game-art/snakes.svg" alt="" loading="lazy" width="640" height="360" /></div>
    <span className="game-category">MATHEMATICS</span>
    <h3>Snakes &amp; Ladders</h3>
    <h4>AM and PM</h4>
    <p>
      Practise AM and PM, daily routines,
      reading clocks and calculating times.
    </p>
    <button
      className="play-button"
      onClick={() => startGame('amPm')}
    >
      Play now
    </button>
  </article>
)}

{selectedTopic === 'Reading Analog Clocks' && (
  <article className="game-card">
    <div className="game-thumbnail"><img src="/game-art/snakes.svg" alt="" loading="lazy" width="640" height="360" /></div>
    <span className="game-category">MATHEMATICS</span>
    <h3>Snakes &amp; Ladders</h3>
    <h4>Reading Analog Clocks</h4>
    <p>
      Read analog clocks, match digital times
      and practise American English time expressions.
    </p>
    <button
      className="play-button"
      onClick={() => startGame('readingClocks')}
    >
      Play now
    </button>
  </article>
)}

{selectedTopic === 'Length - cm and mm Conversions' && (
  <article className="game-card">
    <div className="game-thumbnail"><img src="/game-art/snakes.svg" alt="" loading="lazy" width="640" height="360" /></div>
    <span className="game-category">MATHEMATICS</span>
    <h3>Snakes &amp; Ladders</h3>
    <h4>Length - cm and mm Conversions</h4>
    <p>
      Convert centimetres and millimetres,
      compare lengths and practise mixed units.
    </p>
    <button
      className="play-button"
      onClick={() => startGame('lengthConversions')}
    >
      Play now
    </button>
  </article>
)}

{selectedTopic === 'Length - m and cm Conversions' && (
  <article className="game-card">
    <div className="game-thumbnail"><img src="/game-art/snakes.svg" alt="" loading="lazy" width="640" height="360" /></div>
    <span className="game-category">MATHEMATICS</span>
    <h3>Snakes &amp; Ladders</h3>
    <h4>Length - m and cm Conversions</h4>
    <p>
      Convert metres and centimetres using
      whole numbers, decimals and mixed units.
    </p>
    <button
      className="play-button"
      onClick={() => startGame('metreConversions')}
    >
      Play now
    </button>
  </article>
)}

{selectedTopic === 'Percentages' && (
  <article className="game-card">
    <div className="game-thumbnail"><img src="/game-art/snakes.svg" alt="" loading="lazy" width="640" height="360" /></div>
    <span className="game-category">MATHEMATICS</span>
    <h3>Snakes &amp; Ladders</h3>
    <h4>Percentages</h4>
    <p>
      Practise percentage conversions,
      calculations, discounts and word problems.
    </p>
    <button
      className="play-button"
      onClick={() => startGame('percentages')}
    >
      Play now
    </button>
  </article>
)}

{Object.entries(fractionTopics)
  .filter(([id, item]) => item.title === selectedTopic)
  .map(([id, item]) => (
    <article className="game-card" key={id}>
      <div className="game-thumbnail"><img src="/game-art/snakes.svg" alt="" loading="lazy" width="640" height="360" /></div>
      <span className="game-category">MATHEMATICS</span>
      <h3>Snakes &amp; Ladders</h3>
      <h4>{item.title}</h4>
      <p>
        Practise fractions with easy, medium,
        hard and mixed questions.
      </p>
      <button
        className="play-button"
        onClick={() => startGame(id)}
      >
        Play now
      </button>
    </article>
  ))}

{selectedTopic === '2D Shapes - Size and Comparison' && (
  <article className="game-card">
    <div className="game-thumbnail"><img src="/game-art/snakes.svg" alt="" loading="lazy" width="640" height="360" /></div>
    <span className="game-category">MATHEMATICS</span>
    <h3>Snakes &amp; Ladders</h3>
    <h4>2D Shapes - Size and Comparison</h4>
    <p>
      Explore small, medium and large shapes.
      Compare shapes using same and different.
    </p>
    <button
      className="play-button"
      onClick={() => startGame('shapeSizeComparison')}
    >
      Play now
    </button>
  </article>
)}

{selectedTopic === 'Direct and Indirect Objects' && (
  <article className="game-card">
    <div className="game-thumbnail"><img src="/game-art/snakes.svg" alt="" loading="lazy" width="640" height="360" /></div>
    <span className="game-category">GRAMMAR</span>
    <h3>Snakes &amp; Ladders</h3>
    <h4>Direct and Indirect Objects</h4>
    <p>
      Identify direct and indirect objects,
      practise sentence structure and
      rearrange double-object sentences.
    </p>
    <button
      className="play-button"
      onClick={() => startGame('directIndirectObjects')}
    >
      Play now
    </button>
  </article>
)}

{selectedTopic === 'Causative Verbs' && (
  <article className="game-card">
    <div className="game-thumbnail"><img src="/game-art/snakes.svg" alt="" loading="lazy" width="640" height="360" /></div>
    <span className="game-category">GRAMMAR</span>
    <h3>Snakes &amp; Ladders</h3>
    <h4>Causative Verbs</h4>
    <p>
      Practise let, make, have and get.
      Choose the correct meaning and verb form.
    </p>
    <button
      className="play-button"
      onClick={() => startGame('causativeVerbs')}
    >
      Play now
    </button>
  </article>
)}

{selectedTopic === 'Prepositions of Place' && (
  <article className="game-card">
    <div className="game-thumbnail"><img src="/game-art/snakes.svg" alt="" loading="lazy" width="640" height="360" /></div>
    <span className="game-category">GRAMMAR</span>
    <h3>Snakes &amp; Ladders</h3>
    <h4>Prepositions of Place</h4>
    <p>
      Explore object positions and town maps
      with illustrated questions.
    </p>
    <button
      className="play-button"
      onClick={() => startGame('prepositionsOfPlace')}
    >
      Play now
    </button>
  </article>
)}

{selectedTopic === 'Places Around Town' && (
  <article className="game-card">
    <div className="game-thumbnail"><img src="/game-art/snakes.svg" alt="" loading="lazy" width="640" height="360" /></div>

    <span className="game-category">
      VOCABULARY
    </span>

    <h3>Snakes &amp; Ladders</h3>
    <h4>Places Around Town</h4>

    <p>
      Explore the town with pictures,
      descriptions and everyday situations.
    </p>

    <button
      className="play-button"
      onClick={() => startGame('placesAroundTown')}
    >
      Play now
    </button>
  </article>
)}

{selectedTopic === 'Weather' && (
<article className="game-card">
  <div className="game-thumbnail"><img src="/game-art/snakes.svg" alt="" loading="lazy" width="640" height="360" /></div>
  <span className="game-category">WEATHER</span>
  <h3>Snakes &amp; Ladders</h3>
  <h4>Weather</h4>
  <p>
    Practise weather vocabulary and descriptions.
  </p>
  <button
    className="play-button"
    onClick={() => startGame('weather')}
  >
    Play now
  </button>
</article>
)}

{selectedTopic === 'Seasons' && (
<article className="game-card">
  <div className="game-thumbnail"><img src="/game-art/snakes.svg" alt="" loading="lazy" width="640" height="360" /></div>
  <span className="game-category">SEASONS</span>
  <h3>Snakes &amp; Ladders</h3>
  <h4>Seasons</h4>
  <p>
    Explore the seasons and seasonal changes.
  </p>
  <button
    className="play-button"
    onClick={() => startGame('seasons')}
  >
    Play now
  </button>
</article>
)}

{selectedTopic === 'Basic Phonics' && (
<article className="game-card">
  <div className="game-thumbnail"><img src="/game-art/snakes.svg" alt="" loading="lazy" width="640" height="360" /></div>
  <span className="game-category">PHONICS</span>
  <h3>Snakes &amp; Ladders</h3>
  <h4>Basic Phonics</h4>
  <p>
    Practise beginning sounds, CVC words,
    missing letters and rhyming words.
  </p>
  <button
    className="play-button"
    onClick={() => startGame('basicPhonics')}
  >
    Play now
  </button>
</article>
)}

{selectedTopic === 'Advanced Phonics' && (
<article className="game-card">
  <div className="game-thumbnail"><img src="/game-art/snakes.svg" alt="" loading="lazy" width="640" height="360" /></div>
  <span className="game-category">PHONICS</span>
  <h3>Snakes &amp; Ladders</h3>
  <h4>Advanced Phonics</h4>
  <p>
    Practise digraphs, blends, vowel patterns
    and alternative pronunciations.
  </p>
  <button
    className="play-button"
    onClick={() => startGame('advancedPhonics')}
  >
    Play now
  </button>
</article>
)}

{selectedTopic && topicIds[selectedTopic] && (
  <CalendarGameCards
    onPlay={startCalendarGame}
    selectedTopic={topicIds[selectedTopic]}
  />
)}

              {/* FUTURE GAMES */}
{!selectedTopic && (
  <>

              <article className="game-card">
                <div className="game-icon">
                  🏝️
                </div>

                <h3>Treasure Island</h3>

                <p>
                  A new adventure is coming soon.
                </p>

                <span className="coming-soon">
                  Coming soon
                </span>
              </article>

              <article className="game-card">
                <div className="game-icon">
                  🏁
                </div>

                <h3>English Race</h3>

                <p>
                  Race your classmates to
                  the finish line.
                </p>

                <span className="coming-soon">
                  Coming soon
                </span>
              </article>

              <article className="game-card">
                <div className="game-icon">
                  💬
                </div>

                <h3>Word Challenge</h3>

                <p>
                  Build vocabulary with
                  quick-fire questions.
                </p>

                <span className="coming-soon">
                  Coming soon
                </span>
              </article>
  </>
)}
            </div>
          </section>

          <section className="custom-section">
            <div className="custom-icon">
              ✨
            </div>

            <div>
              <h2>
                Make the game your own!
              </h2>

              <p>
                Custom classroom games are on the way.
                Choose your topic and challenge your students.
              </p>
            </div>
          </section>

          <section
            className="membership-section"
            id="membership"
          >
            <h2>
              Something for every classroom
            </h2>

            <div className="membership-grid">
              <div>
                <h3>🌟 Free</h3>

                <p>
                  Play ready-made games and, when custom
                  games launch, create one per month.
                </p>
              </div>

              <div>
                <h3>
                  👑 Premium — coming later
                </h3>

                <p>
                  More custom games, editing
                  and saved activities.
                </p>
              </div>
            </div>
          </section>

          <footer>
            <strong>
              🎲 English Game Hub
            </strong>

            <p>
              Made for playful English learning.
            </p>
          </footer>
        </>
      ) : (

        // ====================================
        // GAME PAGE
        // ====================================

        <main
          ref={snakePageRef}
          className={
            snakeClassroomMode
              ? 'game-page snake-classroom-mode'
              : 'game-page'
          }
        >
          <div className="snake-classroom-toolbar">
            <button
              className="snake-classroom-button"
              onClick={toggleSnakeClassroom}
            >
              {snakeClassroomMode
                ? 'Exit Full Screen'
                : 'Classroom Mode'}
            </button>
          </div>

          {snakeReadyCount > 0 && (
            <div
              className="snake-ready-overlay"
              role="status"
              aria-live="polite"
            >
              <div className="snake-ready-card">
                <div className="snake-ready-heading">
                  {snakeReadyCount >= 4
                    ? 'GET READY!'
                    : snakeReadyCount >= 2
                    ? 'GET SET!'
                    : 'THINK FAST!'}
                </div>

                <div
                  key={snakeReadyCount}
                  className="snake-ready-number"
                >
                  {snakeReadyCount}
                </div>

                <div className="snake-ready-lights">
                  {[5, 4, 3, 2, 1].map(number => (
                    <span
                      key={number}
                      className={
                        number >= snakeReadyCount
                          ? 'active'
                          : ''
                      }
                    />
                  ))}
                </div>

                <div className="snake-ready-message">
                  Your challenge is coming!
                </div>
              </div>
            </div>
          )}
          <div className="jungle-leaf leaf-left">
            🌿
          </div>

          <div className="jungle-leaf leaf-right">
            🌴
          </div>

          <details
            style={{
              margin: '8px 0',
              padding: '10px 16px',
              background: '#ffffff',
              color: '#1e293b',
              border: '1px solid #cbd5e1',
              borderRadius: '12px'
            }}
          >
            <summary
              style={{
                cursor: 'pointer',
                fontWeight: 'bold'
              }}
            >
              {audioSettings.muted
                ? '🔇 Audio Settings - Muted'
                : '🔊 Audio Settings'}
            </summary>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '18px',
                paddingTop: '12px'
              }}
            >
              {[
                ['ambience', 'Background ambience'],
                ['effects', 'Sound effects'],
                ['celebration', 'Celebrations']
              ].map(([key, label]) => (
                <label
                  key={key}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '5px',
                    minWidth: '160px'
                  }}
                >
                  <strong>
                    {label}: {audioSettings[key]}%
                  </strong>

                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={audioSettings[key]}
                    disabled={audioSettings.muted}
                    onChange={event =>
                      setAudioSettings({
                        [key]: Number(event.target.value)
                      })
                    }
                  />
                </label>
              ))}

              <button
                type="button"
                onClick={() =>
                  setAudioSettings({
                    muted: !audioSettings.muted
                  })
                }
                style={{
                  padding: '10px 16px',
                  borderRadius: '8px',
                  border: '1px solid #cbd5e1',
                  cursor: 'pointer'
                }}
              >
                {audioSettings.muted
                  ? '🔊 Unmute'
                  : '🔇 Mute all'}
              </button>

              <button
                type="button"
                onClick={resetAudioSettings}
                style={{
                  padding: '10px 16px',
                  borderRadius: '8px',
                  border: '1px solid #cbd5e1',
                  cursor: 'pointer'
                }}
              >
                Restore defaults
              </button>
            </div>
          </details>

          <div style={{
            display: 'flex',
            justifyContent: 'center',
            margin: '12px 0',
            gap: '12px'
          }}>
            <button
              type="button"
              disabled={busy}
              onClick={() => setTimedGame(value => !value)}
              style={{
                padding: '12px 22px',
                borderRadius: '12px',
                border: '2px solid #9333ea',
                background: timedGame ? '#9333ea' : '#ffffff',
                color: timedGame ? '#ffffff' : '#581c87',
                fontFamily: 'inherit',
                fontWeight: 'bold',
                fontSize: '17px',
                cursor: busy ? 'default' : 'pointer'
              }}
            >
              {timedGame
                ? 'Timer: ON - 20 seconds'
                : 'Timer: OFF - Untimed game'}
            </button>
          </div>

          <div className="game-top">
            <button
              className="back-button"
              onClick={() => {
                if (document.fullscreenElement) {
                  document.exitFullscreen().catch(() => {})
                }
                stopAudio()
                resetGame()
                setPage('home')
              }}
            >
              ← Back to Games
            </button>

            <div className="game-title">
              <div className="game-kicker">
                THE CLASSROOM ADVENTURE
              </div>

              <h1>
                🐍 Snakes & Ladders 🪜
              </h1>

              <h2>
                {topic.title}
              </h2>

              <p>
                Roll the dice • Move your team •{' '}
                {topic.subtitle}
              </p>
            </div>
          </div>

          {(isTenseTopic(gameType) || isWeatherTopic(gameType) || isPhonicsTopic(gameType) || isPlacesTopic(gameType) || isPrepositionTopic(gameType) || isCausativeTopic(gameType) || isObjectTopic(gameType) || isShapeSizeTopic(gameType) || isFractionTopic(gameType) || isLengthTopic(gameType) || isPercentageTopic(gameType) || isClockTopic(gameType) || isAmPmTopic(gameType)) && (
  <div
    className="cg-page"
    style={{
      minHeight: 'auto',
      padding: '10px',
      background: 'transparent'
    }}
  >
    <div className="cg-action-row">
      {difficultyLevels.map(level => (
        <button
          key={level.id}
          disabled={busy}
          className={
            difficulty === level.id
              ? 'cg-active'
              : ''
          }
          onClick={() =>
            changeDifficulty(level.id)
          }
        >
          {level.label}
        </button>
      ))}
    </div>
  </div>
)}

<div className="game-layout">

            {/* GAME BOARD */}

            <section className="board-shell">
              <div className="board-banner">
                <span>
                  🌟 RACE TO 30!
                </span>

                <span>
                  🏆 FINISH LINE
                </span>
              </div>

              <div
                className={`board ${
                  boardShaking
                    ? 'trap-shaking'
                    : ''
                } ${
                  gameType === 'feelings'
                    ? 'feelings-board'
                    : ''
                }`}
              >
                <div className="board-grid">
                  {boardRows.flat().map(number => (
                    <div
                      className={`square shade-${number % 4} ${
                        number === 30
                          ? 'finish-square'
                          : ''
                      } ${
                        number === TRAP_SQUARE
                          ? 'trap-square'
                          : ''
                      }`}
                      key={number}
                    >
                      <span className="square-number">
                        {number}
                      </span>

                      {number === TRAP_SQUARE ? (
                        <div className="trap-square-content">
                          <span className="trap-square-icon">
                            💀
                          </span>

                          <strong>
                            BACK TO START!
                          </strong>
                        </div>
                      ) : topic.shapes ? (

                        // DRAW SHAPES FOR THE
                        // THREE NEW GEOMETRY GAMES

                        <div
                          style={{
                            width: '76%',
                            height: '76%',
                            minHeight: 0
                          }}
                        >
                          <ShapePicture
                            item={topic.shapes[number - 1]}
                          />
                        </div>
                      ) : (

                        // ORIGINAL WORDS, NUMBERS
                        // AND EMOJIS

                        <strong
                          className={
                            gameType === 'feelings'
                              ? 'emotion-emoji'
                              : ''
                          }
                        >
                          {topic.words[number - 1]}
                        </strong>
                      )}

                      {number === 30 && (
                        <span className="finish">
                          🏆
                        </span>
                      )}
                    </div>
                  ))}
                </div>

                <BoardArt />

                {/* =============================
                    EXPLORER MOVEMENT

                    ORIGINAL WORKING POSITIONING
                    ============================= */}

                <div className="explorer-layer">
                  {teams.map((team, i) => {
                    const pos =
                      team.position === 0
                        ? {
                            x: 50,
                            y: 550
                          }
                        : centerOf(team.position)

                    return (
                      <div
                        key={i}
                        className={`explorer explorer-${i}`}
                        style={{
                          left: `${pos.x / 6}%`,
                          top: `${pos.y / 5}%`,

                          transition:
                            movementMode === 'climb-slide'
                              ? `left ${CLIMB_SLIDE_TIME}ms ease-in-out, top ${CLIMB_SLIDE_TIME}ms ease-in-out`
                              : movementMode === 'special'
                                ? `left ${SPECIAL_TIME}ms ease-in-out, top ${SPECIAL_TIME}ms ease-in-out`
                                : `left ${STEP_TIME}ms ease-in-out, top ${STEP_TIME}ms ease-in-out`
                        }}
                        title={team.name}
                      >
                        <span className="explorer-character">
                          🧑‍🚀
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="board-footer">
                🐍 Slide down the snakes

                <span> • </span>

                🪜 Climb up the ladders

                <span> • </span>

                💀 Avoid square 24!
              </div>
            </section>

            {/* GAME CONTROLS */}

            <aside className="game-controls">
              <section className="turn-panel">
                <span className="panel-eyebrow">
                  ⭐ WHO'S PLAYING?
                </span>

                <h2>
                  Current Turn
                </h2>

                <div className="active-team">
                  {teams[turn].emoji}{' '}
                  {teams[turn].name}
                </div>

                <div className="team-list">
                  {teams.map((team, i) => (
                    <div
                      className={`team-pill ${
                        i === turn
                          ? 'selected'
                          : ''
                      }`}
                      key={i}
                    >
                      <span>
                        {team.emoji} {team.name}
                      </span>

                      <b>
                        {team.position}/30
                      </b>
                    </div>
                  ))}
                </div>
              </section>

              {/* DICE PANEL */}

              <section className="dice-panel">
                <span className="panel-eyebrow">
                  🎲 TIME TO ROLL!
                </span>

                <Dice3D
                  value={dice}
                  rolling={rolling}
                />

                <button
                  className="roll-button"
                  onClick={rollDice}
                  disabled={busy}
                >
                  {rolling
                    ? 'Rolling...'
                    : moving
                    ? 'Moving...'
                    : question !== null
                    ? 'Answer first!'
                    : trapPopup
                    ? 'Oh no! A trap!'
                    : winner !== null
                    ? 'Game finished'
                    : '🎲 ROLL DICE'}
                </button>
              </section>

              {/* MESSAGE PANEL */}

              <section className="message-panel">
                💬 {message}
              </section>

              {/* QUESTION PANEL */}

              <section
  inert={snakeReadyCount > 0 ? true : undefined}
  style={snakeReadyCount > 0 ? { visibility: 'hidden' } : undefined}
  className={`question-panel ${
    question !== null && !answerPopup && snakeReadyCount === 0
      ? 'classroom-question-popup'
      : ''
  }`}
>
                <span className="panel-eyebrow">
                  ✨ {
                    topic.shapes ||
                    gameType === 'divisionFacts' ||
                    gameType === 'ordinalNumbers'
                      ? 'MATHS CHALLENGE'
                      : 'ENGLISH CHALLENGE'
                  }
                </span>

                {question !== null ? (
                  <>
                    <p>
                      {topic.question}
                    </p>

                    {timedGame && !answerFeedback && (
                      <div style={{
                        margin: '12px auto 20px',
                        width: '100%',
                        maxWidth: '500px'
                      }}>
                        <div style={{
                          fontSize: '30px',
                          fontWeight: 'bold',
                          textAlign: 'center',
                          color: secondsLeft <= 5
                            ? '#dc2626'
                            : secondsLeft <= 10
                            ? '#ea580c'
                            : '#15803d'
                        }}>
                          {secondsLeft} seconds
                        </div>

                        <div style={{
                          height: '14px',
                          background: '#e2e8f0',
                          borderRadius: '20px',
                          overflow: 'hidden'
                        }}>
                          <div style={{
                            width: `${secondsLeft * 5}%`,
                            height: '100%',
                            background: secondsLeft <= 5
                              ? '#ef4444'
                              : secondsLeft <= 10
                              ? '#f59e0b'
                              : '#22c55e',
                            transition: 'width 0.3s ease'
                          }} />
                        </div>
                      </div>
                    )}

                    <div className="challenge-word">
                      {(isWeatherTopic(gameType) || isPhonicsTopic(gameType) || isPlacesTopic(gameType) || isPrepositionTopic(gameType) || isCausativeTopic(gameType) || isObjectTopic(gameType) || isShapeSizeTopic(gameType) || isFractionTopic(gameType) || isLengthTopic(gameType) || isPercentageTopic(gameType) || isClockTopic(gameType) || isAmPmTopic(gameType) ||
                        (topic.sentences?.[question - 1]
                          ?.split('\n')[1]
                          ?.split(' / ').length > 1)) &&
                       topic.sentences?.[question - 1] ? (
                        <>
                          {(topic.pictures?.[question - 1] ||
  topic.sentences[question - 1].match(/^(\S+) (What does this picture show\?|Which season does this picture represent\?)/)) && (
                            <div style={{
                              fontSize: 'clamp(120px, 25vh, 260px)',
                              lineHeight: 1.2,
                              textAlign: 'center',
                              marginBottom: '15px'
                            }}>
                              {(isPrepositionTopic(gameType) || isShapeSizeTopic(gameType) || isFractionTopic(gameType) || isLengthTopic(gameType) || isPercentageTopic(gameType) || isClockTopic(gameType) || isAmPmTopic(gameType)) ? (
  <img
    src={topic.pictures?.[question - 1]}
    alt="Position illustration"
    style={{
      display: 'block',
      width: '100%',
      maxWidth: '540px',
      maxHeight: '32vh',
      objectFit: 'contain',
      margin: '0 auto'
    }}
  />
) : (
  topic.pictures?.[question - 1] ||
  topic.sentences[question - 1].split(' ')[0]
)}
                            </div>
                          )}

                          <div style={{
                            fontSize: 'clamp(24px, 3.5vw, 38px)',
                            lineHeight: 1.35,
                            marginBottom: '22px',
                            fontWeight: 'bold',
                            textAlign: 'center',
                            overflowWrap: 'anywhere'
                          }}>
                            {(isFractionTopic(gameType) || isLengthTopic(gameType) || isPercentageTopic(gameType) || isClockTopic(gameType) || isAmPmTopic(gameType)) ? (
                              <FractionText
                                text={topic.sentences[question - 1].split('\n')[0]}
                              />
                            ) : topic.sentences[question - 1]
                              .replace(
  topic.pictures?.[question - 1] && !isPrepositionTopic(gameType) && !isShapeSizeTopic(gameType) && !isFractionTopic(gameType) && !isLengthTopic(gameType) && !isPercentageTopic(gameType) && !isClockTopic(gameType) && !isAmPmTopic(gameType)
    ? /^\S+ /
    : /^(\S+) (?=What does this picture show\?|Which season does this picture represent\?)/,
  ''
)
                              .split('\n')[0]}
                          </div>

                          <div style={{
                            display: 'grid',
                            gridTemplateColumns:
                              (topic.sentences[question - 1]
                                .split('\n')[1] || '')
                                .split(' / ')
                                .some(choice => choice.length > 24)
                                ? 'minmax(0, 1fr)'
                                : 'repeat(2, minmax(0, 1fr))',
                            gap: '12px'
                          }}>
                            {(topic.sentences[question - 1]
                              .split('\n')[1] || '')
                              .split(' / ')
                              .map((choice, i) => (
                                <button
                                  key={i}
                                  type="button"
                                  disabled={moving || answerPopup}
                                  onClick={() =>
                                    finishTurn(
                                      choice.trim() === topic.answers[question - 1]
                                    )
                                  }
                                  style={{
                                    padding: '12px 16px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '14px',
                                    textAlign: 'left',
                                    lineHeight: 1.35,
                                    minWidth: 0,
                                    overflowWrap: 'anywhere',
                                    background: '#f3e8ff',
                                    border: '2px solid #c084fc',
                                    borderRadius: '15px',
                                    fontSize: 'clamp(18px, 2.4vw, 28px)',
                                    fontFamily: 'inherit',
                                    fontWeight: 'bold',
                                    color: '#783ba3',
                                    cursor: 'pointer',
                                    width: '100%'
                                  }}
                                  onMouseEnter={e => {
                                    e.currentTarget.style.background = '#e9d5ff'
                                  }}
                                  onMouseLeave={e => {
                                    e.currentTarget.style.background = '#f3e8ff'
                                  }}
                                >
                                  <span
                                    aria-hidden="true"
                                    style={{
                                      display: 'inline-flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      flexShrink: 0,
                                      width: '36px',
                                      height: '36px',
                                      borderRadius: '10px',
                                      background: '#783ba3',
                                      color: '#ffffff',
                                      fontSize: '20px',
                                      fontWeight: 'bold'
                                    }}
                                  >
                                    {String.fromCharCode(65 + i)}
                                  </span>

                                  <span style={{
                                    flex: 1,
                                    minWidth: 0
                                  }}>
                                    {(isFractionTopic(gameType) || isLengthTopic(gameType) || isPercentageTopic(gameType) || isClockTopic(gameType) || isAmPmTopic(gameType))
                                      ? <FractionText text={choice} />
                                      : choice}
                                  </span>
                                </button>
                              ))}
                          </div>
                        </>
                      ) : topic.shapes ? (
                        <>
                          <ShapePicture
                            item={topic.shapes[question - 1]}
                            large
                          />

                          <div
                            style={{
                              fontSize: '20px',
                              marginTop: '8px'
                            }}
                          >
                            {
                              topic.shapes[
                                question - 1
                              ].prompt
                            }
                          </div>
                        </>
                      ) : topic.sentences ? (
                        topic.sentences[question - 1]
                      ) : (
                        topic.words[question - 1]
                      )}
                    </div>

                    {gameType === 'feelings' && (
                      <p className="feelings-hint">
                        Say the emotion in English!
                      </p>
                    )}

                    <button
                      className="reveal-button"
                      disabled={answerFeedback !== null}
                      onClick={() =>
                        setAnswerPopup(true)
                      }
                    >
                      ✨ REVEAL THE ANSWER! ✨
                    </button>

                    <div className="answer-buttons">
                      <button
                        className="correct-button"
                        onClick={() =>
                          finishTurn(true)
                        }
                      >
                        ✓ CORRECT
                      </button>

                      <button
                        className="incorrect-button"
                        onClick={() =>
                          finishTurn(false)
                        }
                      >
                        ✕ INCORRECT
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="challenge-placeholder">
                    {winner !== null
                      ? '🏆 Game finished!'
                      : trapPopup
                      ? '💀 BACK TO START!'
                      : moving
                      ? '🚶 Explorer is moving...'
                      : '🎲 Roll the dice to get a question!'}
                  </div>
                )}
              </section>

              {/* WINNER PANEL */}

              {winner !== null && (
                <section className="winner-panel">
                  🏆

                  <h2>
                    {teams[winner].name} wins!
                  </h2>

                  <p>
                    Fantastic teamwork!
                  </p>
                </section>
              )}

              <button
                className="reset-button"
                onClick={resetGame}
              >
                ↻ Restart Game
              </button>
            </aside>
          </div>

          {answerFeedback && (
            <div
              role="status"
              style={{
                position: 'fixed',
                inset: 0,
                zIndex: 99999,
                background: 'rgba(15, 23, 42, 0.55)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '24px'
              }}
            >
              <div style={{
                width: 'min(720px, 90vw)',
                maxHeight: '85vh',
                overflowY: 'auto',
                boxSizing: 'border-box',
                padding: '35px',
                borderRadius: '28px',
                textAlign: 'center',
                background: answerFeedback.correct
                  ? '#dcfce7'
                  : '#fee2e2',
                border: `5px solid ${
                  answerFeedback.correct
                    ? '#22c55e'
                    : '#ef4444'
                }`,
                color: answerFeedback.correct
                  ? '#166534'
                  : '#991b1b',
                boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
              }}>
                <div style={{
                  fontSize: '80px',
                  lineHeight: 1.2
                }}>
                  {answerFeedback.correct ? '✓' : '✕'}
                </div>

                <div style={{
                  fontSize: 'clamp(32px, 6vw, 64px)',
                  fontWeight: 'bold'
                }}>
                  {answerFeedback.timedOut
                    ? "TIME'S UP!"
                    : answerFeedback.correct
                    ? 'CORRECT!'
                    : 'INCORRECT!'}
                </div>

                <p style={{
                  fontSize: 'clamp(20px, 3vw, 30px)',
                  fontWeight: 'bold',
                  margin: '15px 0'
                }}>
                  {answerFeedback.correct
                    ? 'Great answer!'
                    : 'The correct answer is:'}
                </p>

                {!answerFeedback.correct && (
                  <div style={{
                    background: '#ffffff',
                    borderRadius: '15px',
                    padding: '18px',
                    fontSize: 'clamp(20px, 3vw, 32px)'
                  }}>
                    <FractionText
                      text={String(answerFeedback.answer)}
                    />
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ANSWER CELEBRATION */}

          {answerPopup && question !== null && (
            <AnswerCelebration
              question={question}
              topic={topic}
              onClose={() =>
                setAnswerPopup(false)
              }
            />
          )}

          {/* BACK TO START TRAP */}

          {trapPopup && (
            <TrapPopup
              teamName={teams[turn].name}
              onContinue={activateTrap}
            />
          )}
        </main>
      )}
    </div>
  )
}
