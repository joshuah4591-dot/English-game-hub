
import {
  useState,
  useEffect,
  useRef
} from 'react'

import {
  calendarTopics,
  gameFormats,
  makeQuestions,
  shuffle,
  ordinal
} from './CalendarQuestions'

import './CalendarGames.css'

// ==========================================
// SOUND EFFECTS
// ==========================================

function playSound(correct, muted) {
  if (muted) return

  try {
    const AudioContext =
      window.AudioContext ||
      window.webkitAudioContext

    if (!AudioContext) return

    const audio = new AudioContext()
    const oscillator = audio.createOscillator()
    const gain = audio.createGain()

    oscillator.connect(gain)
    gain.connect(audio.destination)

    oscillator.type = correct
      ? 'sine'
      : 'triangle'

    oscillator.frequency.setValueAtTime(
      correct ? 600 : 180,
      audio.currentTime
    )

    oscillator.frequency.exponentialRampToValueAtTime(
      correct ? 1000 : 90,
      audio.currentTime + 0.2
    )

    gain.gain.setValueAtTime(
      0.15,
      audio.currentTime
    )

    gain.gain.exponentialRampToValueAtTime(
      0.001,
      audio.currentTime + 0.3
    )

    oscillator.start()
    oscillator.stop(audio.currentTime + 0.3)

    oscillator.onended = () => audio.close()
  } catch {
    // Continue playing if audio is unavailable.
  }
}

// ==========================================
// WINNER CELEBRATION
// ==========================================

function GameCelebration({
  title,
  message,
  onRestart,
  onBack
}) {
  return (
    <div className="cg-celebration-overlay">
      <div className="cg-celebration">

        {Array.from(
          { length: 40 },
          (_, i) => (
            <span
              key={i}
              className="cg-confetti"
              style={{
                left: `${(i * 37) % 100}%`,
                backgroundColor: [
                  '#facc15',
                  '#fb7185',
                  '#60a5fa',
                  '#4ade80',
                  '#c084fc'
                ][i % 5],
                animationDelay:
                  `${(i % 10) * -0.2}s`
              }}
            />
          )
        )}

        <div className="cg-trophy">
          🏆
        </div>

        <h1>{title}</h1>

        <p>{message}</p>

        <div className="cg-action-row">
          <button onClick={onRestart}>
            ↻ Play Again
          </button>

          <button onClick={onBack}>
            Choose Another Game
          </button>
        </div>
      </div>
    </div>
  )
}

// ==========================================
// SHARED QUESTION DISPLAY
// ==========================================

function QuestionCard({
  question,
  onAnswer,
  selected,
  locked
}) {
  return (
    <div className="cg-question-card">

      <h2>{question.prompt}</h2>

      <div className="cg-answer-grid">
        {question.choices.map(choice => (
          <button
            key={choice}
            disabled={locked}
            className={
              selected === choice
                ? choice === question.answer
                  ? 'cg-correct'
                  : 'cg-wrong'
                : ''
            }
            onClick={() => onAnswer(choice)}
          >
            {choice}
          </button>
        ))}
      </div>
    </div>
  )
}

// ==========================================
// GAME 1: CALENDAR RACE
// ==========================================

function RaceGame({
  topicId,
  muted,
  onBack
}) {
  const [questions, setQuestions] =
    useState(() => makeQuestions(topicId))

  const [index, setIndex] = useState(0)
  const [teamCount, setTeamCount] = useState(2)
  const [positions, setPositions] =
    useState([0, 0])

  const [turn, setTurn] = useState(0)
  const [started, setStarted] = useState(false)
  const [selected, setSelected] = useState(null)
  const [winner, setWinner] = useState(null)

  const [feedback, setFeedback] =
    useState('Ready to race?')

  const timer = useRef(null)
  const locked = useRef(false)

  const question =
    questions[index % questions.length]

  const cars = ['🏎️', '🚙', '🚗', '🚕']

  const colors = [
    '#ef4444',
    '#3b82f6',
    '#22c55e',
    '#eab308'
  ]

  useEffect(() => {
    return () => clearTimeout(timer.current)
  }, [])

  function restart() {
    clearTimeout(timer.current)
    locked.current = false

    setQuestions(makeQuestions(topicId))
    setIndex(0)
    setPositions(Array(teamCount).fill(0))
    setTurn(0)
    setSelected(null)
    setWinner(null)
    setStarted(true)
    setFeedback('Team 1, your turn!')
  }

  function answer(choice) {
    if (locked.current || winner !== null) return

    locked.current = true
    setSelected(choice)

    const correct = choice === question.answer

    playSound(correct, muted)

    let destination = positions[turn]

    if (correct) {
      const boost = (index + 1) % 5 === 0
      destination = Math.min(
        100,
        destination + (boost ? 25 : 15)
      )

      setPositions(old =>
        old.map((p, i) =>
          i === turn ? destination : p
        )
      )

      setFeedback(
        boost
          ? '🚀 SUPER SPEED BOOST!'
          : '🏎️ Correct! Accelerate!'
      )
    } else {
      setFeedback(
        `The answer is ${question.answer}.`
      )
    }

    timer.current = setTimeout(() => {
      if (destination >= 100) {
        setWinner(turn)
        return
      }

      const next = (turn + 1) % teamCount

      setTurn(next)
      setIndex(old => old + 1)
      setSelected(null)
      setFeedback(`Team ${next + 1}, your turn!`)

      locked.current = false
    }, 1400)
  }

  if (!started) {
    return (
      <div className="cg-setup">
        <div className="cg-big-icon">🏎️</div>
        <h2>Choose your racing teams</h2>

        <div className="cg-action-row">
          {[2, 3, 4].map(number => (
            <button
              key={number}
              className={
                teamCount === number
                  ? 'cg-active'
                  : ''
              }
              onClick={() => setTeamCount(number)}
            >
              {number} Teams
            </button>
          ))}
        </div>

        <button onClick={restart}>
          🏁 START RACE
        </button>
      </div>
    )
  }

  return (
    <div className="cg-race-game">

      <div className="cg-race-track">
        {positions.map((position, i) => (
          <div
            className={`cg-race-lane ${
              turn === i ? 'cg-current-lane' : ''
            }`}
            key={i}
          >
            <div className="cg-lane-label">
              Team {i + 1}
            </div>

            <div className="cg-road">
              <div className="cg-finish-line" />

              <div
                className="cg-car"
                style={{
                  left: `${position * 0.87}%`,
                  color: colors[i]
                }}
              >
                <span>{cars[i]}</span>
                <b>{i + 1}</b>
              </div>
            </div>

            <div className="cg-progress-label">
              {position}%
            </div>
          </div>
        ))}
      </div>

      <div className="cg-feedback">
        {feedback}
      </div>

      <QuestionCard
        question={question}
        selected={selected}
        locked={selected !== null}
        onAnswer={answer}
      />

      <button
        className="cg-restart"
        onClick={restart}
      >
        ↻ Restart Race
      </button>

      {winner !== null && (
        <GameCelebration
          title={`Team ${winner + 1} Wins!`}
          message="Fantastic racing!"
          onRestart={restart}
          onBack={onBack}
        />
      )}
    </div>
  )
}

// ==========================================
// GAME 2: CALENDAR TRAIN
// ==========================================

function TrainGame({
  topicId,
  muted,
  onBack
}) {
  const items = calendarTopics[topicId].items

  const [level, setLevel] = useState('missing')
  const [slots, setSlots] = useState([])
  const [choices, setChoices] = useState([])
  const [feedback, setFeedback] = useState('')
  const [complete, setComplete] = useState(false)

  function restart(mode = level) {
    let newSlots

    if (mode === 'all') {
      newSlots = items.map(() => null)
    } else {
      newSlots = items.map((item, i) =>
        i % 2 === 0 ? item : null
      )
    }

    setSlots(newSlots)

    setChoices(
      shuffle(
        items.filter(
          (_, i) => newSlots[i] === null
        )
      )
    )

    setComplete(false)
    setFeedback('Choose the next missing carriage!')
  }

  useEffect(() => {
    restart(level)
  }, [topicId, level])

  const nextSlot = slots.indexOf(null)

  function choose(word) {
    if (nextSlot === -1) return

    if (word !== items[nextSlot]) {
      playSound(false, muted)
      setFeedback('Not quite! Try again.')
      return
    }

    playSound(true, muted)

    const updated = slots.map((slot, i) =>
      i === nextSlot ? word : slot
    )

    setSlots(updated)

    setChoices(old =>
      old.filter(item => item !== word)
    )

    setFeedback('🚂 Excellent!')

    if (updated.every(Boolean)) {
      setComplete(true)
    }
  }

  return (
    <div className="cg-train-game">

      <div className="cg-action-row">
        <button
          className={
            level === 'missing' ? 'cg-active' : ''
          }
          onClick={() => setLevel('missing')}
        >
          Missing Carriages
        </button>

        <button
          className={
            level === 'all' ? 'cg-active' : ''
          }
          onClick={() => setLevel('all')}
        >
          Build the Whole Train
        </button>
      </div>

      <div
        className={`cg-train-scene ${
          complete ? 'cg-train-complete' : ''
        }`}
      >
        <div className="cg-train-engine">
          🚂
        </div>

        <div className="cg-carriages">
          {slots.map((word, i) => (
            <div
              key={i}
              className={`cg-carriage ${
                !word ? 'cg-empty-carriage' : ''
              } ${
                i === nextSlot
                  ? 'cg-next-carriage'
                  : ''
              }`}
              style={{
                '--carriage-color': [
                  '#fca5a5',
                  '#93c5fd',
                  '#fde68a',
                  '#86efac',
                  '#c4b5fd'
                ][i % 5]
              }}
            >
              <small>{ordinal(i + 1)}</small>

              <strong>{word || '?'}</strong>

              <div className="cg-wheels">
                <span />
                <span />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="cg-feedback">
        {feedback}
      </div>

      <div className="cg-word-bank">
        {choices.map(word => (
          <button
            key={word}
            onClick={() => choose(word)}
          >
            {word}
          </button>
        ))}
      </div>

      <button
        className="cg-restart"
        onClick={() => restart()}
      >
        ↻ Restart Train
      </button>

      {complete && (
        <GameCelebration
          title="Train Complete!"
          message="All the carriages are in the correct order!"
          onRestart={() => restart()}
          onBack={onBack}
        />
      )}
    </div>
  )
}

// ==========================================
// GAME 3: BALLOON POP
// ==========================================

function BalloonGame({
  topicId,
  muted,
  onBack
}) {
  const [questions, setQuestions] =
    useState(() => makeQuestions(topicId))

  const [index, setIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [selected, setSelected] = useState(null)
  const [finished, setFinished] = useState(false)

  const [feedback, setFeedback] =
    useState('Pop the correct balloon!')

  const timer = useRef(null)
  const locked = useRef(false)

  const question =
    questions[index % questions.length]

  const colors = [
    '#ef4444',
    '#3b82f6',
    '#eab308',
    '#a855f7'
  ]

  useEffect(() => {
    return () => clearTimeout(timer.current)
  }, [])

  function restart() {
    clearTimeout(timer.current)
    locked.current = false

    setQuestions(makeQuestions(topicId))
    setIndex(0)
    setScore(0)
    setSelected(null)
    setFinished(false)
    setFeedback('Pop the correct balloon!')
  }

  function pop(choice) {
    if (locked.current) return

    locked.current = true
    setSelected(choice)

    const correct = choice === question.answer

    playSound(correct, muted)

    if (correct) {
      setScore(old => old + 1)
      setFeedback('💥 POP! Great answer!')
    } else {
      setFeedback(
        `The correct answer is ${question.answer}.`
      )
    }

    timer.current = setTimeout(() => {
      if (index >= 9) {
        setFinished(true)
        return
      }

      setIndex(old => old + 1)
      setSelected(null)
      setFeedback('Pop the correct balloon!')
      locked.current = false
    }, 1500)
  }

  return (
    <div className="cg-balloon-game">

      <div className="cg-score-bar">
        <span>Question {index + 1}/10</span>
        <span>⭐ Score: {score}</span>
      </div>

      <h2 className="cg-big-question">
        {question.prompt}
      </h2>

      <div className="cg-sky">

        <div className="cg-cloud cloud-one">☁️</div>
        <div className="cg-cloud cloud-two">☁️</div>

        {question.choices.map((choice, i) => (
          <div
            key={`${index}-${choice}`}
            className="cg-balloon-wrapper"
            style={{
              animationDelay: `${i * -0.7}s`
            }}
          >
            <button
              className={`cg-balloon ${
                selected === choice
                  ? choice === question.answer
                    ? 'cg-popped'
                    : 'cg-balloon-wrong'
                  : ''
              }`}
              style={{
                '--balloon-color': colors[i % 4]
              }}
              disabled={selected !== null}
              onClick={() => pop(choice)}
            >
              {selected === choice &&
              choice === question.answer
                ? '💥'
                : choice}
            </button>

            <div className="cg-balloon-string" />
          </div>
        ))}
      </div>

      <div className="cg-feedback">
        {feedback}
      </div>

      <button
        className="cg-restart"
        onClick={restart}
      >
        ↻ Restart
      </button>

      {finished && (
        <GameCelebration
          title="Balloon Challenge Complete!"
          message={`You scored ${score} out of 10!`}
          onRestart={restart}
          onBack={onBack}
        />
      )}
    </div>
  )
}

// ==========================================
// GAME 4: TREASURE ISLAND
// ==========================================

function TreasureGame({
  topicId,
  muted,
  onBack
}) {
  const [questions, setQuestions] =
    useState(() => makeQuestions(topicId))

  const [index, setIndex] = useState(0)
  const [keys, setKeys] = useState(0)
  const [selected, setSelected] = useState(null)
  const [finished, setFinished] = useState(false)

  const [feedback, setFeedback] =
    useState('Collect six keys to find the treasure!')

  const timer = useRef(null)
  const locked = useRef(false)

  const question =
    questions[index % questions.length]

  const locations = [
    ['🏖️', 'Beach'],
    ['🌴', 'Jungle'],
    ['🗿', 'Ancient Temple'],
    ['🌋', 'Volcano'],
    ['🏴‍☠️', 'Pirate Ship'],
    ['🪙', 'Treasure Cave']
  ]

  useEffect(() => {
    return () => clearTimeout(timer.current)
  }, [])

  function restart() {
    clearTimeout(timer.current)
    locked.current = false

    setQuestions(makeQuestions(topicId))
    setIndex(0)
    setKeys(0)
    setSelected(null)
    setFinished(false)
    setFeedback('Collect six keys!')
  }

  function answer(choice) {
    if (locked.current) return

    locked.current = true
    setSelected(choice)

    const correct = choice === question.answer

    playSound(correct, muted)

    const nextKeys = correct
      ? keys + 1
      : Math.max(0, keys - 1)

    setKeys(nextKeys)

    setFeedback(
      correct
        ? '🔑 You found a golden key!'
        : `💀 A trap! The answer is ${question.answer}.`
    )

    timer.current = setTimeout(() => {
      if (nextKeys >= 6) {
        setFinished(true)
        return
      }

      setIndex(old => old + 1)
      setSelected(null)
      locked.current = false
    }, 1500)
  }

  return (
    <div className="cg-treasure-game">

      <div className="cg-key-counter">
        {Array.from({ length: 6 }, (_, i) => (
          <span
            key={i}
            className={
              i < keys ? 'cg-key-found' : 'cg-key-empty'
            }
          >
            🔑
          </span>
        ))}

        <strong>{keys}/6 Keys</strong>
      </div>

      <div className="cg-island">
        <div className="cg-island-land">

          {locations.map(([icon, name], i) => (
            <div
              key={name}
              className={`cg-location ${
                i < keys ? 'cg-unlocked' : ''
              } ${
                i === keys ? 'cg-location-active' : ''
              }`}
            >
              <div className="cg-location-icon">
                {icon}
              </div>

              <strong>{name}</strong>

              <span>
                {i < keys
                  ? '🔑'
                  : i === keys
                  ? '🧑‍🚀'
                  : '🔒'}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="cg-feedback">
        {feedback}
      </div>

      <QuestionCard
        question={question}
        selected={selected}
        locked={selected !== null}
        onAnswer={answer}
      />

      <button
        className="cg-restart"
        onClick={restart}
      >
        ↻ Restart Adventure
      </button>

      {finished && (
        <GameCelebration
          title="Treasure Found!"
          message="You collected all six golden keys!"
          onRestart={restart}
          onBack={onBack}
        />
      )}
    </div>
  )
}

// ==========================================
// GAME 5: WHACK-A-MOLE
// ==========================================

function MoleGame({
  topicId,
  muted,
  onBack
}) {
  const [questions, setQuestions] =
    useState(() => makeQuestions(topicId))

  const [index, setIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [selected, setSelected] = useState(null)
  const [finished, setFinished] = useState(false)

  const [feedback, setFeedback] =
    useState('Catch the correct mole!')

  const timer = useRef(null)
  const locked = useRef(false)

  const question =
    questions[index % questions.length]

  useEffect(() => {
    return () => clearTimeout(timer.current)
  }, [])

  function restart() {
    clearTimeout(timer.current)
    locked.current = false

    setQuestions(makeQuestions(topicId))
    setIndex(0)
    setScore(0)
    setSelected(null)
    setFinished(false)
    setFeedback('Catch the correct mole!')
  }

  function whack(choice) {
    if (locked.current) return

    locked.current = true
    setSelected(choice)

    const correct = choice === question.answer

    playSound(correct, muted)

    if (correct) {
      setScore(old => old + 1)
      setFeedback('🔨 Excellent! You got it!')
    } else {
      setFeedback(
        `The correct answer is ${question.answer}.`
      )
    }

    timer.current = setTimeout(() => {
      if (index >= 9) {
        setFinished(true)
        return
      }

      setIndex(old => old + 1)
      setSelected(null)
      setFeedback('Catch the correct mole!')
      locked.current = false
    }, 1400)
  }

  return (
    <div className="cg-mole-game">

      <div className="cg-score-bar">
        <span>Question {index + 1}/10</span>
        <span>⭐ Score: {score}</span>
      </div>

      <h2 className="cg-big-question">
        {question.prompt}
      </h2>

      <div className="cg-mole-field">
        {question.choices.map((choice, i) => (
          <button
            key={`${index}-${choice}`}
            className="cg-mole-hole"
            disabled={selected !== null}
            onClick={() => whack(choice)}
          >
            <div
              className={`cg-mole ${
                selected === choice
                  ? 'cg-mole-hit'
                  : ''
              }`}
              style={{
                animationDelay: `${i * -0.6}s`
              }}
            >
              <div className="cg-mole-ears">
                <span />
                <span />
              </div>

              <div className="cg-mole-eyes">
                <span />
                <span />
              </div>

              <div className="cg-mole-nose" />

              <div className="cg-mole-mouth">
                ᴗ
              </div>
            </div>

            <strong className="cg-mole-word">
              {choice}
            </strong>
          </button>
        ))}
      </div>

      <div className="cg-feedback">
        {feedback}
      </div>

      <button
        className="cg-restart"
        onClick={restart}
      >
        ↻ Restart
      </button>

      {finished && (
        <GameCelebration
          title="Mole Master!"
          message={`You scored ${score} out of 10!`}
          onRestart={restart}
          onBack={onBack}
        />
      )}
    </div>
  )
}

// ==========================================
// GAME 6: MEMORY MATCH
// ==========================================

function MemoryGame({
  topicId,
  muted,
  onBack
}) {
  const topic = calendarTopics[topicId]

  const [cards, setCards] = useState([])
  const [opened, setOpened] = useState([])
  const [matched, setMatched] = useState([])
  const [moves, setMoves] = useState(0)
  const [finished, setFinished] = useState(false)

  const [feedback, setFeedback] =
    useState('Find the matching pairs!')

  const timer = useRef(null)
  const locked = useRef(false)

  function restart() {
    clearTimeout(timer.current)
    locked.current = false

    const newCards = topic.items.flatMap(
      (word, i) => [
        {
          id: `word-${i}`,
          pair: i,
          text: word
        },
        {
          id: `position-${i}`,
          pair: i,
          text: `${ordinal(i + 1)} ${topic.unit}`
        }
      ]
    )

    setCards(shuffle(newCards))
    setOpened([])
    setMatched([])
    setMoves(0)
    setFinished(false)
    setFeedback('Find the matching pairs!')
  }

  useEffect(() => {
    restart()

    return () => clearTimeout(timer.current)
  }, [topicId])

  function flip(card) {
    if (
      locked.current ||
      opened.includes(card.id) ||
      matched.includes(card.pair)
    ) {
      return
    }

    const next = [...opened, card.id]

    setOpened(next)

    if (next.length !== 2) return

    locked.current = true
    setMoves(old => old + 1)

    const first = cards.find(
      item => item.id === next[0]
    )

    const correct = first.pair === card.pair

    playSound(correct, muted)

    if (correct) {
      const updated = [...matched, card.pair]

      setFeedback('🎉 You found a matching pair!')

      timer.current = setTimeout(() => {
        setMatched(updated)
        setOpened([])
        locked.current = false

        if (updated.length === topic.items.length) {
          setFinished(true)
        }
      }, 600)
    } else {
      setFeedback('Try another pair!')

      timer.current = setTimeout(() => {
        setOpened([])
        locked.current = false
      }, 1200)
    }
  }

  return (
    <div className="cg-memory-game">

      <div className="cg-score-bar">
        <span>
          Pairs: {matched.length}/{topic.items.length}
        </span>

        <span>Moves: {moves}</span>
      </div>

      <div
        className={`cg-memory-grid ${
          topicId === 'months'
            ? 'cg-month-memory'
            : ''
        }`}
      >
        {cards.map(card => {
          const isMatched =
            matched.includes(card.pair)

          const isOpen =
            opened.includes(card.id) || isMatched

          return (
            <button
              key={card.id}
              className={`cg-memory-card ${
                isOpen ? 'cg-card-open' : ''
              } ${
                isMatched ? 'cg-card-matched' : ''
              }`}
              onClick={() => flip(card)}
              disabled={isMatched}
            >
              <div className="cg-card-inner">
                <div className="cg-card-back">
                  ?
                </div>

                <div className="cg-card-front">
                  {card.text}
                </div>
              </div>
            </button>
          )
        })}
      </div>

      <div className="cg-feedback">
        {feedback}
      </div>

      <button
        className="cg-restart"
        onClick={restart}
      >
        ↻ Shuffle and Restart
      </button>

      {finished && (
        <GameCelebration
          title="Memory Champion!"
          message={`You found every pair in ${moves} moves!`}
          onRestart={restart}
          onBack={onBack}
        />
      )}
    </div>
  )
}

// ==========================================
// GAME ENGINE REGISTRY
// ==========================================

const gameComponents = {
  race: RaceGame,
  train: TrainGame,
  balloons: BalloonGame,
  treasure: TreasureGame,
  moles: MoleGame,
  memory: MemoryGame
}

// ==========================================
// HOMEPAGE GAME CARDS
// ==========================================

export function CalendarGameCards({ onPlay }) {
  return (
    <>
      {Object.entries(calendarTopics).flatMap(
        ([topicId, topic]) =>
          gameFormats.map(format => (
            <article
              className="game-card"
              key={`${topicId}-${format.id}`}
            >
              <div className="game-icon">
                {format.icon}
              </div>

              <span className="game-category">
                {topic.title.toUpperCase()}
              </span>

              <h3>{format.title}</h3>

              <h4>{topic.title}</h4>

              <p>{format.description}</p>

              <button
                className="play-button"
                onClick={() =>
                  onPlay(format.id, topicId)
                }
              >
                Play now →
              </button>
            </article>
          ))
      )}
    </>
  )
}

// ==========================================
// MAIN CALENDAR GAME PAGE
// ==========================================

export default function CalendarGames({
  initialGame,
  initialTopic,
  onBack
}) {
  const [game, setGame] = useState(
    initialGame || 'race'
  )

  const [topicId, setTopicId] = useState(
    initialTopic || 'days'
  )

  const [muted, setMuted] = useState(false)

  const [gameVersion, setGameVersion] =
    useState(0)

  const pageRef = useRef(null)

  const format = gameFormats.find(
    item => item.id === game
  )

  const GameComponent = gameComponents[game]

  async function fullscreen() {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen()
      } else {
        await pageRef.current?.requestFullscreen()
      }
    } catch {
      // Fullscreen may be unavailable.
    }
  }

  function changeGame(nextGame) {
    setGame(nextGame)
    setGameVersion(old => old + 1)
  }

  return (
    <main
      className="cg-page"
      ref={pageRef}
    >
      <div className="cg-toolbar">
        <button onClick={onBack}>
          ← Back to Games
        </button>

        <div className="cg-toolbar-right">
          <button
            onClick={() => setMuted(old => !old)}
          >
            {muted ? '🔇 Muted' : '🔊 Sound'}
          </button>

          <button onClick={fullscreen}>
            ⛶ Fullscreen
          </button>
        </div>
      </div>

      <header className="cg-header">
        <span>ENGLISH GAME HUB</span>

        <h1>
          {format.icon} {format.title}
        </h1>

        <h2>
          {calendarTopics[topicId].title}
        </h2>
      </header>

      <div className="cg-topic-switch">
        {Object.entries(calendarTopics).map(
          ([id, topic]) => (
            <button
              key={id}
              className={
                topicId === id ? 'cg-active' : ''
              }
              onClick={() => {
                setTopicId(id)
                setGameVersion(old => old + 1)
              }}
            >
              {topic.icon} {topic.title}
            </button>
          )
        )}
      </div>

      <div className="cg-format-switch">
        {gameFormats.map(item => (
          <button
            key={item.id}
            className={
              game === item.id ? 'cg-active' : ''
            }
            onClick={() => changeGame(item.id)}
          >
            {item.icon} {item.title}
          </button>
        ))}
      </div>

      <div className="cg-game-container">
        <GameComponent
          key={`${game}-${topicId}-${gameVersion}`}
          topicId={topicId}
          muted={muted}
          onBack={onBack}
        />
      </div>

      {topicId === 'days' && (
        <p className="cg-calendar-note">
          This game uses Monday as the first day
          of the week.
        </p>
      )}
    </main>
  )
}
