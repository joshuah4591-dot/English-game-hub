import { createPortal } from 'react-dom'
import {
  isLengthTopic,
  makeLengthMemory,
  makeLengthTrain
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
  isAmPmTopic,
  makeAmPmMemory,
  makeAmPmTrain
} from './AmPmQuestions'

import {
  isClockTopic,
  makeClockMemory,
  makeClockTrain
} from './ClockQuestions'

import {
  isPercentageTopic,
  makePercentageMemory,
  makePercentageTrain
} from './PercentageQuestions'

import FractionText from './FractionText'

import {
  isFractionTopic,
  makeFractionMemory,
  makeFractionTrain
} from './FractionQuestions'

import {
  isShapeSizeTopic,
  makeShapeSizeMemory,
  makeShapeSizeTrain
} from './ShapeSizeQuestions'

import {
  isObjectTopic,
  makeObjectMemory,
  makeObjectTrain
} from './ObjectQuestions'

import {
  isCausativeTopic,
  makeCausativeMemory,
  makeCausativeTrain
} from './CausativeQuestions'

import {
  isPrepositionTopic,
  makePrepositionMemory,
  makePrepositionTrain
} from './PrepositionQuestions'

import {
  isPlacesTopic,
  makePlacesMemory,
  makePlacesTrain
} from './PlacesQuestions'

import {
  isPhonicsTopic,
  makePhonicsMemory,
  makePhonicsTrain
} from './PhonicsQuestions'


import { useState, useEffect, useRef } from 'react'

import {
  allTopics,
  gameFormats,
  makeQuestions,
  makeMemoryCards,
  makeVocabularyTrain,
  makeGrammarMemoryCards,
  makeGrammarTrain,
  shuffle,
  ordinal
} from './CalendarQuestions'

import {
  isTenseTopic,
  difficultyLevels,
  makeTenseMemory,
  makeTenseSentences
} from './TenseQuestions'

import {
  isWeatherTopic,
  makeWeatherMemory,
  makeWeatherTrain
} from './WeatherQuestions'

import './CalendarGames.css'

// ==========================================
// SOUND EFFECTS
// ==========================================

function playSound(correct, muted) {
  if (muted) return

  try {
    const AudioContext =
      window.AudioContext || window.webkitAudioContext

    const context = new AudioContext()
    const oscillator = context.createOscillator()
    const gain = context.createGain()

    oscillator.connect(gain)
    gain.connect(context.destination)

    oscillator.type = correct ? 'sine' : 'triangle'

    oscillator.frequency.setValueAtTime(
      correct ? 600 : 180,
      context.currentTime
    )

    oscillator.frequency.exponentialRampToValueAtTime(
      correct ? 1000 : 90,
      context.currentTime + 0.25
    )

    gain.gain.setValueAtTime(
      0.15,
      context.currentTime
    )

    gain.gain.exponentialRampToValueAtTime(
      0.001,
      context.currentTime + 0.3
    )

    oscillator.start()
    oscillator.stop(context.currentTime + 0.3)

    oscillator.onended = () => context.close()
  } catch {
    // Continue without sound if audio is unavailable.
  }
}

// ==========================================
// GAME TITLE
// ==========================================

function getGameTitle(format, topicId) {
  const type = allTopics[topicId]?.type

  if (isAmPmTopic(topicId)) {
    const titles = {
      race: 'AM and PM Race',
      balloon: 'AM and PM Balloon Pop',
      treasure: 'AM and PM Treasure Hunt',
      mole: 'AM and PM Whack-a-Mole',
      memory: 'AM and PM Memory Match',
      train: 'AM and PM Ordering Train'
    }

    return titles[format]
  }

  if (isClockTopic(topicId)) {
    const titles = {
      race: 'Clock Race',
      balloon: 'Clock Balloon Pop',
      treasure: 'Clock Treasure Hunt',
      mole: 'Clock Whack-a-Mole',
      memory: 'Clock Memory Match',
      train: 'Clock Ordering Train'
    }

    if (titles[format.id]) {
      return titles[format.id]
    }
  }

  if (isLengthTopic(topicId)) {
    const titles = {
      race: 'Length Conversion Race',
      balloon: 'Length Balloon Pop',
      treasure: 'Length Treasure Hunt',
      mole: 'Length Whack-a-Mole',
      memory: 'Length Memory Match',
      train: 'Length Ordering Train'
    }

    if (titles[format.id]) {
      return titles[format.id]
    }
  }

  if (isPercentageTopic(topicId)) {
    const titles = {
      race: 'Percentage Race',
      balloon: 'Percentage Balloon Pop',
      treasure: 'Percentage Treasure Hunt',
      mole: 'Percentage Whack-a-Mole',
      memory: 'Percentage Memory Match',
      train: 'Percentage Ordering Train'
    }

    if (titles[format.id]) {
      return titles[format.id]
    }
  }

  if (isFractionTopic(topicId)) {
    const titles = {
      race: 'Fraction Race',
      balloon: 'Fraction Balloon Pop',
      treasure: 'Fraction Treasure Hunt',
      mole: 'Fraction Whack-a-Mole',
      memory: 'Fraction Memory Match',
      train: 'Fraction Ordering Train'
    }

    if (titles[format.id]) {
      return titles[format.id]
    }
  }

  if (type === 'grammar' || type === 'tense' || type === 'weather' || type === 'phonics' || type === 'prepositions' || type === 'causative' || type === 'objects') {
    if (format.id === 'race') {
      return 'Grammar Race'
    }

    if (format.id === 'train') {
      return 'Grammar Train'
    }
  }

  if (type === 'vocabulary') {
    if (format.id === 'race') {
      return 'Vocabulary Race'
    }

    if (format.id === 'train') {
      return 'Vocabulary Train'
    }
  }

  return format.title
}

// ==========================================
// QUESTION PICTURE
// ==========================================

function QuestionPicture({ picture }) {
  if (!picture) return null

  if (typeof picture === 'string' &&
      picture.startsWith('data:image/svg+xml')) {
    return (
      <img
        src={picture}
        alt="Position illustration"
        style={{
          display: 'block',
          width: '100%',
          maxWidth: '480px',
          maxHeight: '300px',
          objectFit: 'contain',
          margin: '12px auto'
        }}
      />
    )
  }

  return (
    <div
      className="cg-question-picture"
      style={{
        fontSize: 'clamp(65px, 10vw, 125px)',
        textAlign: 'center',
        lineHeight: 1.2,
        margin: '12px auto 20px'
      }}
    >
      {picture}
    </div>
  )
}

// ==========================================
// CELEBRATION SCREEN
// ==========================================

function GameCelebration({
  title,
  message,
  onRestart,
  onBack
}) {
  const colors = [
    '#facc15',
    '#ef4444',
    '#22c55e',
    '#3b82f6',
    '#a855f7',
    '#f97316'
  ]

  return (
    <div className="cg-celebration-overlay">
      <div className="cg-celebration">

        {Array.from({ length: 40 }, (_, i) => (
          <span
            key={i}
            className="cg-confetti"
            style={{
              left: `${(i * 37) % 100}%`,
              backgroundColor:
                colors[i % colors.length],
              animationDelay:
                `${(i % 10) * -0.2}s`,
              animationDuration:
                `${2 + (i % 5) * 0.3}s`
            }}
          />
        ))}

        <div
          className="cg-trophy"
          style={{ fontSize: '100px' }}
        >
          🏆
        </div>

        <h1>{title}</h1>
        <p>{message}</p>

        <div className="cg-action-row">
          <button onClick={onRestart}>
            🔄 Play Again
          </button>

          <button onClick={onBack}>
            🏠 Choose Another Game
          </button>
        </div>

      </div>
    </div>
  )
}

// ==========================================
// STANDARD QUESTION CARD
// ==========================================

const TIMEOUT_ANSWER = Symbol('timeout')

function useQuestionCountdown(enabled, active, question, onTimeout) {
  const [clock, setClock] = useState(null)
  const callback = useRef(onTimeout)

  useEffect(() => {
    callback.current = onTimeout
  }, [onTimeout])

  useEffect(() => {
    if (!enabled || !active || !question) {
      setClock(null)
      return
    }

    const start = Date.now()

    setClock({
      question,
      ready: 5,
      seconds: 20
    })

    const interval = setInterval(() => {
      const elapsed = Date.now() - start

      const ready = Math.max(
        0,
        Math.ceil((5000 - elapsed) / 1000)
      )

      const seconds = Math.max(
        0,
        Math.min(20, Math.ceil((25000 - elapsed) / 1000))
      )

      setClock(previous => {
        if (
          previous?.question === question &&
          previous.ready === ready &&
          previous.seconds === seconds
        ) return previous

        return { question, ready, seconds }
      })

      if (elapsed >= 25000) {
        clearInterval(interval)
        callback.current(TIMEOUT_ANSWER)
      }
    }, 50)

    return () => clearInterval(interval)
  }, [enabled, active, question])

  const current = clock?.question === question

  return {
    ready: enabled && active && question
      ? current ? clock.ready : 5
      : 0,
    seconds: enabled && active && current
      ? clock.seconds
      : 20
  }
}

function ReadyBanner({ count, theme, muted }) {
  const previous = useRef(null)

  const themes = {
    race: {
      icon: '🏎️',
      decorations: '🏁 🚦 🏁',
      title: 'START YOUR ENGINES!'
    },
    balloons: {
      icon: '🎈',
      decorations: '🎈 🎊 🎈',
      title: 'READY TO POP?'
    },
    treasure: {
      icon: '🏴‍☠️',
      decorations: '🪙 💎 🪙',
      title: 'ADVENTURE AWAITS!'
    },
    moles: {
      icon: '🔨',
      decorations: '🌼 ⭐ 🌼',
      title: 'GET YOUR HAMMER READY!'
    }
  }

  const style = themes[theme] || themes.race

  useEffect(() => {
    if (count === previous.current) return

    const oldCount = previous.current
    previous.current = count

    if (muted || (count === 0 && oldCount === null)) return

    if (count === 0 && oldCount !== 1) return

    let audio

    try {
      const AudioClass =
        window.AudioContext || window.webkitAudioContext

      if (!AudioClass) return

      audio = new AudioClass()

      const oscillator = audio.createOscillator()
      const gain = audio.createGain()

      oscillator.type = 'sine'
      oscillator.frequency.value =
        count === 0 ? 1050 : 350 + (5 - count) * 100

      gain.gain.setValueAtTime(
        0.07,
        audio.currentTime
      )

      gain.gain.exponentialRampToValueAtTime(
        0.001,
        audio.currentTime + 0.18
      )

      oscillator.connect(gain)
      gain.connect(audio.destination)

      oscillator.onended = () => {
        audio.close().catch(() => {})
      }

      oscillator.start()
      oscillator.stop(audio.currentTime + 0.2)

      audio.resume().catch(() => {})
    } catch {
      if (audio) audio.close().catch(() => {})
    }

    return () => {
      if (audio && audio.state !== 'closed') {
        audio.close().catch(() => {})
      }
    }
  }, [count, muted])

  if (!count) return null

  return createPortal(
    <div className="cg-ready-overlay">
    <div
      className={`cg-ready-banner cg-ready-${theme}`}
      role="status"
    >
      <div className="cg-ready-decoration">
        {style.decorations}
      </div>

      <div className="cg-ready-title">
        {style.title}
      </div>

      <div
        key={`message-${count}`}
        className="cg-ready-message"
      >
        {count >= 4
          ? 'GET READY!'
          : count >= 2
          ? 'GET SET!'
          : 'THINK FAST!'}
      </div>

      <div
        key={`number-${count}`}
        className="cg-ready-number"
      >
        {count}
      </div>

      <div className="cg-ready-lights">
        {[5, 4, 3, 2, 1].map(number => (
          <span
            key={number}
            className={
              number >= count
                ? 'cg-ready-light-on'
                : ''
            }
          />
        ))}
      </div>

      <div className="cg-ready-footer">
        {style.icon} Your question is coming!
      </div>
    </div>
    </div>,
    document.fullscreenElement || document.body
  )
}

function QuestionCountdown({ enabled, seconds }) {
  if (!enabled) return null

  const color = seconds <= 5
    ? '#dc2626'
    : seconds <= 10
    ? '#d97706'
    : '#16a34a'

  return (
    <div className="cg-classroom-timer" style={{
      background: '#ffffff',
      color: '#1e293b',
      border: '2px solid ' + color,
      borderRadius: '14px',
      padding: '12px 18px',
      margin: '12px auto',
      maxWidth: '700px',
      textAlign: 'center'
    }}>
      <strong style={{
        fontSize: '30px',
        color,
        fontVariantNumeric: 'tabular-nums'
      }}>
        Time: 00:{String(seconds).padStart(2, '0')}
      </strong>

      <div style={{
        background: '#e2e8f0',
        height: '14px',
        borderRadius: '10px',
        overflow: 'hidden',
        marginTop: '8px'
      }}>
        <div style={{
          height: '100%',
          width: `${seconds / 20 * 100}%`,
          background: color,
          transition: 'width 0.2s linear'
        }} />
      </div>
    </div>
  )
}

function AnswerBanner({ feedback, selected, question }) {
  if (selected === null || !question) {
    return (
      <div className="cg-feedback">
        {feedback}
      </div>
    )
  }

  const expired = selected === TIMEOUT_ANSWER
  const correct = !expired && selected === question.answer

  return (
    <div role="status" style={{
      background: correct ? '#dcfce7' : '#fee2e2',
      color: correct ? '#166534' : '#991b1b',
      border: `3px solid ${correct ? '#22c55e' : '#ef4444'}`,
      borderRadius: '18px',
      padding: '16px',
      margin: '14px auto',
      textAlign: 'center',
      maxWidth: '900px'
    }}>
      <strong style={{
        display: 'block',
        fontSize: 'clamp(26px, 4vw, 42px)',
        fontWeight: 900
      }}>
        {expired
          ? "TIME'S UP!"
          : correct
          ? 'CORRECT!'
          : 'INCORRECT!'}
      </strong>

      <div style={{
        fontSize: 'clamp(16px, 2vw, 22px)',
        fontWeight: 700,
        marginTop: '6px'
      }}>
        {expired ? (
          <>
            The correct answer is{' '}
            {question.fraction
              ? <FractionText text={question.answer} />
              : question.answer}
          </>
        ) : feedback}
      </div>
    </div>
  )
}

function QuestionCard({
  question,
  onAnswer,
  selected,
  locked
}) {
  if (!question) return null

  return (
    <div className="cg-question-card">

      <h2>
        {question.fraction
          ? <FractionText text={question.prompt} />
          : question.prompt}
      </h2>

      <QuestionPicture
        picture={question.picture}
      />

      <div className="cg-answer-grid">

        {question.choices.map((choice, i) => {
          let className = ''

          if (selected === choice) {
            className =
              choice === question.answer
                ? 'cg-correct'
                : 'cg-wrong'
          }

          return (
            <button
              key={`${choice}-${i}`}
              className={className}
              disabled={locked}
              onClick={() => onAnswer(choice)}
            >
              {question.fraction
                ? <FractionText text={choice} />
                : choice}
            </button>
          )
        })}

      </div>
    </div>
  )
}

// ==========================================
// REUSABLE QUESTION ROUND
// ==========================================

function useQuestionRound(
  topicId,
  muted,
  roundLength = 10,
  difficulty = 'mixed',
  timed = false
) {
  const [questions, setQuestions] = useState(
    () => makeQuestions(topicId, difficulty)
  )

  const [index, setIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [selected, setSelected] = useState(null)
  const [finished, setFinished] = useState(false)

  const [feedback, setFeedback] = useState(
    'Choose the correct answer!'
  )

  const timer = useRef(null)
  const locked = useRef(false)

  const total = Math.min(
    roundLength,
    questions.length
  )

  const question =
    questions[index % questions.length]

  useEffect(() => {
    return () => clearTimeout(timer.current)
  }, [])

  const { seconds, ready } = useQuestionCountdown(
    timed,
    selected === null && !finished,
    question,
    answer
  )

  function restart() {
    clearTimeout(timer.current)

    locked.current = false

    setQuestions(makeQuestions(topicId, difficulty))
    setIndex(0)
    setScore(0)
    setSelected(null)
    setFinished(false)

    setFeedback('Choose the correct answer!')
  }

  function answer(choice) {
    if (ready > 0) return

    if (
      locked.current ||
      finished ||
      !question
    ) return

    locked.current = true

    setSelected(choice)

    const correct =
      choice === question.answer

    playSound(correct, muted)

    if (correct) {
      setScore(previous => previous + 1)

      setFeedback(
        `🎉 Correct! ${question.answer}!`
      )
    } else {
      setFeedback(
        `❌ The correct answer is ${question.answer}.`
      )
    }

    timer.current = setTimeout(() => {
      if (index + 1 >= total) {
        setFinished(true)
      } else {
        setIndex(previous => previous + 1)
        setSelected(null)

        setFeedback(
          'Choose the correct answer!'
        )

        locked.current = false
      }
    }, 1500)
  }

  return {
    question,
    index,
    total,
    score,
    selected,
    finished,
    feedback,
    seconds,
    ready,
    restart,
    answer
  }
}

// ==========================================
// GAME 1: RACE
// ==========================================

function RaceGame({
  topicId,
  muted,
  onBack,
  difficulty = 'mixed',
  timed = false,
  teamCount = 2,
  setTeamCount
}) {
  const [questions, setQuestions] = useState(
    () => makeQuestions(topicId, difficulty)
  )

  const [index, setIndex] = useState(0)
  // Team count is managed by the shared game settings.

  const [positions, setPositions] = useState(
    [0, 0]
  )

  const [turn, setTurn] = useState(0)
  const [started, setStarted] = useState(false)
  const [selected, setSelected] = useState(null)
  const [winner, setWinner] = useState(null)

  const [suddenTeams, setSuddenTeams] = useState([])
  const [suddenCorrect, setSuddenCorrect] = useState([])
  const [suddenRound, setSuddenRound] = useState(0)

  const suddenDeath = suddenTeams.length > 0

  const [feedback, setFeedback] = useState(
    'Ready to race?'
  )

  const timer = useRef(null)
  const locked = useRef(false)

  const cars = [
    '🏎️',
    '🚙',
    '🚗',
    '🚕'
  ]

  const colors = [
    '#ef4444',
    '#3b82f6',
    '#22c55e',
    '#eab308'
  ]

  const question =
    questions[index % questions.length]

  useEffect(() => {
    return () => {
      clearTimeout(timer.current)
      stopAudio()
    }
  }, [])

  const { seconds, ready } = useQuestionCountdown(
    timed,
    started && selected === null && winner === null,
    question,
    answer
  )

  function restart() {
    clearTimeout(timer.current)

    stopAudio()
    startAudioTheme('race')
    playGameSound('start', 'race')

    locked.current = false

    setQuestions(makeQuestions(topicId, difficulty))
    setIndex(0)

    setPositions(
      Array(teamCount).fill(0)
    )

    setTurn(0)
    setSelected(null)
    setWinner(null)
    setSuddenTeams([])
    setSuddenCorrect([])
    setSuddenRound(0)
    setStarted(true)

    setFeedback(
      'Team 1, answer the question!'
    )
  }

  function declareWinner(team) {
    stopAudio()
    playVictorySound()
    setWinner(team)
  }

  function advanceTurn(next, message) {
    setTurn(next)
    setIndex(previous => previous + 1)
    setSelected(null)
    setFeedback(message)
    locked.current = false
  }

  function answer(choice) {
    if (ready > 0) return

    if (
      locked.current ||
      winner !== null ||
      !question
    ) return

    locked.current = true
    setSelected(choice)

    const correct = choice === question.answer

    resumeAmbience()
    playAnswerSound(correct, 'race')

    // SUDDEN DEATH

    if (suddenDeath) {
      const correctTeams = correct
        ? [...suddenCorrect, turn]
        : suddenCorrect

      setSuddenCorrect(correctTeams)

      setFeedback(
        correct
          ? `Correct! Team ${turn + 1} stays in contention!`
          : `Incorrect! The answer is ${question.answer}.`
      )

      timer.current = setTimeout(() => {
        const currentPlace = suddenTeams.indexOf(turn)

        // Every contender gets a question before elimination.

        if (currentPlace < suddenTeams.length - 1) {
          const next = suddenTeams[currentPlace + 1]

          advanceTurn(
            next,
            `Sudden Death - Team ${next + 1}, your turn!`
          )

          return
        }

        // If everyone is wrong, repeat with all contenders.

        const survivors = correctTeams.length > 0
          ? correctTeams
          : suddenTeams

        if (survivors.length === 1) {
          setSuddenTeams(survivors)
          declareWinner(survivors[0])
          return
        }

        setSuddenTeams(survivors)
        setSuddenCorrect([])
        setSuddenRound(previous => previous + 1)

        const next = survivors[0]

        advanceTurn(
          next,
          `Sudden Death continues! Team ${next + 1}, your turn!`
        )
      }, 1500)

      return
    }

    // NORMAL RACE

    let destination = positions[turn]

    if (correct) {
      const boost = (index + 1) % 5 === 0

      destination = Math.min(
        100,
        positions[turn] + (boost ? 25 : 15)
      )

      setFeedback(
        destination >= 100
          ? `Team ${turn + 1} reached the finish! Complete the round!`
          : boost
            ? 'Correct! SUPER BOOST!'
            : 'Correct! Move forward!'
      )
    } else {
      setFeedback(
        `Incorrect! The answer is ${question.answer}.`
      )
    }

    const updatedPositions = positions.map(
      (position, i) => i === turn ? destination : position
    )

    setPositions(updatedPositions)

    timer.current = setTimeout(() => {

      // Allow the remaining teams to complete this round.

      if (turn < teamCount - 1) {
        const next = turn + 1

        advanceTurn(
          next,
          `Team ${next + 1}, your turn!`
        )

        return
      }

      // Check for winners only at the end of a full round.

      const finishers = updatedPositions
        .map((position, i) => position >= 100 ? i : -1)
        .filter(i => i !== -1)

      if (finishers.length === 1) {
        declareWinner(finishers[0])
        return
      }

      if (finishers.length > 1) {
        setSuddenTeams(finishers)
        setSuddenCorrect([])
        setSuddenRound(1)

        const next = finishers[0]

        advanceTurn(
          next,
          `SUDDEN DEATH! Team ${next + 1}, your turn!`
        )

        return
      }

      // Nobody has finished. Start another normal round.

      advanceTurn(0, 'Team 1, your turn!')
    }, 1500)
  }

  if (!started) {
    return (
      <div className="cg-setup">

        <h2>🏁 Ready to Race?</h2>

        <p>Choose the number of teams.</p>

        <div className="cg-action-row">
          {[2, 3, 4].map(number => (
            <button
              key={number}
              className={
                teamCount === number
                  ? 'cg-active'
                  : ''
              }
              onClick={() =>
                setTeamCount(number)
              }
            >
              {number} Teams
            </button>
          ))}
        </div>

        <button onClick={restart}>
          🏎️ Start Race!
        </button>

      </div>
    )
  }

  return (
    <div
      className="cg-race-game cg-classroom-race-layout"
      data-teams={positions.length}
    >

      {suddenDeath && (
        <div className="cg-sudden-death-banner" role="status">
          <strong>SUDDEN DEATH!</strong>

          <span>Round {suddenRound}</span>

          <small>
            {suddenTeams.map(team => `Team ${team + 1}`).join(' vs ')}
          </small>
        </div>
      )}

      <div className="cg-race-track">

        {positions.map((position, i) => (
          <div
            key={i}
            className={`cg-race-lane ${
              turn === i
                ? 'cg-current-lane'
                : ''
            } ${
              suddenDeath && !suddenTeams.includes(i)
                ? 'cg-race-eliminated'
                : ''
            }`}
          >

            <div className="cg-team-label">
              Team {i + 1}
              {turn === i ? ' ⭐' : ''}
              {suddenDeath
                ? suddenTeams.includes(i)
                  ? ' - Contender'
                  : ' - Eliminated'
                : position >= 100
                  ? ' - Finished'
                  : ''}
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

            <strong>{position}%</strong>

          </div>
        ))}

      </div>

      <AnswerBanner
        feedback={feedback}
        selected={selected}
        question={question}
      />

      <ReadyBanner
        count={ready}
        theme="race"
        muted={muted}
      />

      {ready === 0 && (
        <>
      <QuestionCountdown
        enabled={timed && winner === null}
        seconds={seconds}
      />

      <QuestionCard
        question={question}
        onAnswer={answer}
        selected={selected}
        locked={selected !== null || winner !== null}
      />
        </>
      )}

      <div className="cg-action-row">
        <button onClick={restart}>
          🔄 Restart Race
        </button>

        <button onClick={() => {
          clearTimeout(timer.current)
          stopAudio()
          setStarted(false)
        }}>
          👥 Change Teams
        </button>
      </div>

      {winner !== null && (
        <GameCelebration
          title={`Team ${winner + 1} Wins!`}
          message={
            suddenDeath
              ? "You won the sudden-death challenge!"
              : "You reached the finish line!"
          }
          onRestart={restart}
          onBack={onBack}
        />
      )}

    </div>
  )
}

// ==========================================
// GAME 2A: CALENDAR TRAIN
// ==========================================

function CalendarTrain({
  topicId,
  muted,
  onBack
}) {
  const topic = allTopics[topicId]
  const items = topic.items

  const [level, setLevel] = useState('missing')
  const [slots, setSlots] = useState([])
  const [choices, setChoices] = useState([])
  const [complete, setComplete] = useState(false)

  const [feedback, setFeedback] = useState(
    'Complete the train!'
  )

  const colors = [
    '#ef4444',
    '#3b82f6',
    '#22c55e',
    '#f59e0b',
    '#a855f7',
    '#ec4899'
  ]

  function restart(mode = level) {
    const newSlots = items.map((word, i) =>
      mode === 'missing' && i % 2 === 0
        ? word
        : null
    )

    setSlots(newSlots)

    setChoices(
      shuffle(
        items.filter(
          (_, i) => newSlots[i] === null
        )
      )
    )

    setComplete(false)

    setFeedback(
      'Choose the word for the next empty carriage.'
    )
  }

  useEffect(() => {
    restart(level)
  }, [topicId, level])

  const nextSlot = slots.indexOf(null)

  function choose(word) {
    if (nextSlot < 0 || complete) return

    const correct =
      word === items[nextSlot]

    playSound(correct, muted)

    if (!correct) {
      setFeedback(
        '❌ Not quite! Try another word.'
      )

      return
    }

    const updated = [...slots]

    updated[nextSlot] = word

    setSlots(updated)

    setChoices(previous =>
      previous.filter(item => item !== word)
    )

    setFeedback(
      `🎉 Correct! ${word}!`
    )

    if (updated.every(Boolean)) {
      setComplete(true)
    }
  }

  return (
    <div className="cg-train-game">

      <div className="cg-action-row">

        <button
          className={
            level === 'missing'
              ? 'cg-active'
              : ''
          }
          onClick={() => setLevel('missing')}
        >
          Missing Carriages
        </button>

        <button
          className={
            level === 'whole'
              ? 'cg-active'
              : ''
          }
          onClick={() => setLevel('whole')}
        >
          Build Whole Train
        </button>

      </div>

      <div
        className={`cg-train-scene ${
          complete ? 'cg-train-complete' : ''
        }`}
      >

        <div className="cg-engine">
          🚂
        </div>

        <div className="cg-carriages">

          {slots.map((word, i) => (
            <div
              key={i}
              className={`cg-carriage ${
                !word ? 'cg-empty-carriage' : ''
              } ${
                nextSlot === i
                  ? 'cg-next-carriage'
                  : ''
              }`}
              style={{
                '--carriage-color':
                  colors[i % colors.length]
              }}
            >
              <small>{ordinal(i + 1)}</small>

              <strong>{word || '?'}</strong>

              <span className="cg-wheel wheel-left" />
              <span className="cg-wheel wheel-right" />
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

      <div className="cg-action-row">
        <button onClick={() => restart()}>
          🔄 Restart Train
        </button>
      </div>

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
// GAME 2B: VOCABULARY TRAIN
// ==========================================

function makePictureTrain(topicId) {
  if (topicId === 'weather' || isPlacesTopic(topicId)) {
    return shuffle(
      makeQuestions(topicId, 'easy')
    ).slice(0, 6).map(q => ({
      picture: q.picture,
      answer: q.answer,
      completed: false
    }))
  }

  return makeVocabularyTrain(topicId, 8)
}

function VocabularyTrain({
  topicId,
  muted,
  onBack
}) {
  const [carriages, setCarriages] = useState(
    () => makePictureTrain(topicId)
  )

  const [choices, setChoices] = useState(
    () => shuffle(
      carriages.map(item => item.answer)
    )
  )

  const [complete, setComplete] = useState(false)

  const [feedback, setFeedback] = useState(
    'Match the word to the picture!'
  )

  const colors = [
    '#ef4444',
    '#3b82f6',
    '#22c55e',
    '#f59e0b',
    '#a855f7',
    '#ec4899'
  ]

  const nextSlot = carriages.findIndex(
    item => !item.completed
  )

  function restart() {
    const newCarriages =
      makePictureTrain(topicId)

    setCarriages(newCarriages)

    setChoices(
      shuffle(
        newCarriages.map(item => item.answer)
      )
    )

    setComplete(false)

    setFeedback(
      'Match the word to the picture!'
    )
  }

  function choose(word) {
    if (nextSlot < 0 || complete) return

    const correct =
      word === carriages[nextSlot].answer

    playSound(correct, muted)

    if (!correct) {
      setFeedback(
        '❌ Try another word!'
      )

      return
    }

    const updated = carriages.map(
      (item, i) =>
        i === nextSlot
          ? { ...item, completed: true }
          : item
    )

    setCarriages(updated)

    setChoices(previous =>
      previous.filter(item => item !== word)
    )

    setFeedback(
      `🎉 Correct! ${word}!`
    )

    if (
      updated.every(item => item.completed)
    ) {
      setComplete(true)
    }
  }

  return (
    <div className="cg-train-game">

      <h2 style={{ textAlign: 'center' }}>
        Match the Pictures!
      </h2>

      <div
        className={`cg-train-scene ${
          complete ? 'cg-train-complete' : ''
        }`}
      >

        <div className="cg-engine">
          🚂
        </div>

        <div className="cg-carriages">

          {carriages.map((item, i) => (
            <div
              key={i}
              className={`cg-carriage cg-vocab-carriage ${
                !item.completed
                  ? 'cg-empty-carriage'
                  : ''
              } ${
                nextSlot === i
                  ? 'cg-next-carriage'
                  : ''
              }`}
              style={{
                '--carriage-color':
                  colors[i % colors.length],
                minHeight: '150px'
              }}
            >

              <small>
                Carriage {i + 1}
              </small>

              <div
                style={{
                  fontSize: '55px',
                  lineHeight: 1.2
                }}
              >
                {item.picture}
              </div>

              <strong>
                {item.completed
                  ? item.answer
                  : '?'}
              </strong>

              <span className="cg-wheel wheel-left" />
              <span className="cg-wheel wheel-right" />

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

      <div className="cg-action-row">
        <button onClick={restart}>
          🔄 New Train
        </button>
      </div>

      {complete && (
        <GameCelebration
          title="Fantastic!"
          message="You matched every picture correctly!"
          onRestart={restart}
          onBack={onBack}
        />
      )}

    </div>
  )
}

// ==========================================
// TRAIN GAME SELECTOR
// ==========================================

// ==========================================
// GAME 2C: GRAMMAR TRAIN
// ==========================================

function GrammarTrain({
  topicId,
  muted,
  onBack
}) {
  const [rows, setRows] = useState(
    () => makeGrammarTrain(6)
  )

  const [feedback, setFeedback] = useState(
    'Complete the missing adjective forms!'
  )

  const [complete, setComplete] = useState(false)

  const nextRow = rows.findIndex(
    row => !row.completed
  )

  function getChoices(trainRows) {
    return shuffle(
      trainRows.map(row =>
        row.missing === 1
          ? row.comparative
          : row.superlative
      )
    )
  }

  const [choices, setChoices] = useState(
    () => getChoices(rows)
  )

  function restart() {
    const newRows = makeGrammarTrain(6)

    setRows(newRows)
    setChoices(getChoices(newRows))
    setComplete(false)

    setFeedback(
      'Complete the missing adjective forms!'
    )
  }

  function choose(word) {
    if (nextRow < 0 || complete) return

    const row = rows[nextRow]

    const answer = row.missing === 1
      ? row.comparative
      : row.superlative

    const correct = word === answer

    playSound(correct, muted)

    if (!correct) {
      setFeedback(
        '❌ Not quite! Try another word.'
      )
      return
    }

    const updated = rows.map((item, i) =>
      i === nextRow
        ? { ...item, completed: true }
        : item
    )

    setRows(updated)

    setChoices(previous =>
      previous.filter(item => item !== word)
    )

    setFeedback(
      `🎉 ${row.base} → ${row.comparative} → ${row.superlative}`
    )

    if (updated.every(item => item.completed)) {
      setComplete(true)
    }
  }

  const labels = [
    'Adjective',
    'Comparative',
    'Superlative'
  ]

  const colors = [
    '#3b82f6',
    '#22c55e',
    '#f59e0b'
  ]

  return (
    <div className="cg-train-game">

      <h2 style={{ textAlign: 'center' }}>
        Complete the Grammar Trains!
      </h2>

      <div className="cg-score-bar">
        <strong>
          Trains completed: {
            rows.filter(row => row.completed).length
          }/{rows.length}
        </strong>
      </div>

      <div className="cg-grammar-trains">

        {rows.map((row, rowIndex) => {
          const words = [
            row.base,
            row.comparative,
            row.superlative
          ]

          return (
            <div
              key={rowIndex}
              className={`cg-grammar-train-row ${
                row.completed
                  ? 'cg-grammar-train-done'
                  : ''
              }`}
            >

              <div className="cg-grammar-engine">
                🚂
              </div>

              {words.map((word, i) => {
                const missing =
                  row.missing === i &&
                  !row.completed

                const active =
                  missing &&
                  nextRow === rowIndex

                return (
                  <div
                    key={i}
                    className={`cg-carriage cg-grammar-carriage ${
                      missing
                        ? 'cg-empty-carriage'
                        : ''
                    } ${
                      active
                        ? 'cg-next-carriage'
                        : ''
                    }`}
                    style={{
                      '--carriage-color': colors[i]
                    }}
                  >

                    <small>{labels[i]}</small>

                    <strong>
                      {missing ? '?' : word}
                    </strong>

                    <span className="cg-wheel wheel-left" />

                    <span className="cg-wheel wheel-right" />

                  </div>
                )
              })}

              <div className="cg-grammar-status">
                {row.completed
                  ? '✅'
                  : nextRow === rowIndex
                    ? '⭐'
                    : ''}
              </div>

            </div>
          )
        })}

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

      <div className="cg-action-row">

        <button onClick={restart}>
          🔄 New Grammar Trains
        </button>

      </div>

      {complete && (
        <GameCelebration
          title="Grammar Champion!"
          message="You completed every grammar train!"
          onRestart={restart}
          onBack={onBack}
        />
      )}

    </div>
  )
}

function makeSentenceTrainQuestions(topicId, difficulty) {
  return isObjectTopic(topicId)
    ? makeObjectTrain(topicId, difficulty)
    : isCausativeTopic(topicId)
    ? makeCausativeTrain(topicId, difficulty)
    : isPrepositionTopic(topicId)
    ? makePrepositionTrain(topicId, difficulty)
    : isPlacesTopic(topicId)
    ? makePlacesTrain(topicId, difficulty)
    : isWeatherTopic(topicId)
    ? makeWeatherTrain(topicId, difficulty)
    : makeTenseSentences(topicId, difficulty)
}

function SentenceTrain({
  topicId,
  muted,
  onBack,
  difficulty = 'mixed'
}) {
  const [sentences, setSentences] = useState(
    () => makeSentenceTrainQuestions(topicId, difficulty)
  )

  const [index, setIndex] = useState(0)
  const [placed, setPlaced] = useState([])
  const [finished, setFinished] = useState(false)

  const [feedback, setFeedback] = useState(
    'Put the words in the correct order!'
  )

  function makeBank(sentence) {
    return shuffle(
      sentence.map((word, id) => ({ word, id }))
    )
  }

  const [bank, setBank] = useState(
    () => makeBank(sentences[0])
  )

  const sentence = sentences[index]
  const complete = placed.length === sentence.length

  const colors = [
    '#ef4444',
    '#3b82f6',
    '#22c55e',
    '#f59e0b',
    '#a855f7',
    '#ec4899'
  ]

  function choose(item) {
    if (complete || finished) return

    const correct =
      item.word === sentence[placed.length]

    playSound(correct, muted)

    if (!correct) {
      setFeedback('Not quite! Try another word.')
      return
    }

    const updated = [...placed, item.word]

    setPlaced(updated)

    setBank(previous =>
      previous.filter(word => word.id !== item.id)
    )

    setFeedback(
      updated.length === sentence.length
        ? 'Fantastic! Sentence complete!'
        : 'Correct! Choose the next word.'
    )
  }

  function nextSentence() {
    if (!complete) return

    if (index + 1 >= sentences.length) {
      setFinished(true)
      return
    }

    const next = index + 1

    setIndex(next)
    setPlaced([])
    setBank(makeBank(sentences[next]))

    setFeedback(
      'Put the words in the correct order!'
    )
  }

  function restart() {
    const fresh =
      makeSentenceTrainQuestions(topicId, difficulty)

    setSentences(fresh)
    setIndex(0)
    setPlaced([])
    setBank(makeBank(fresh[0]))
    setFinished(false)

    setFeedback(
      'Put the words in the correct order!'
    )
  }

  return (
    <div className="cg-train-game">

      <h2 style={{ textAlign: 'center' }}>
        Build the Sentence!
      </h2>

      <div className="cg-score-bar">
        <strong>
          Sentence {index + 1}/{sentences.length}
        </strong>

        <strong>
          Words: {placed.length}/{sentence.length}
        </strong>
      </div>

      <div className={`cg-train-scene ${
        complete ? 'cg-train-complete' : ''
      }`}>

        <div className="cg-engine">
          🚂
        </div>

        <div className="cg-carriages">

          {sentence.map((word, i) => (
            <div
              key={i}
              className={`cg-carriage ${
                i >= placed.length
                  ? 'cg-empty-carriage'
                  : ''
              } ${
                i === placed.length
                  ? 'cg-next-carriage'
                  : ''
              }`}
              style={{
                '--carriage-color':
                  colors[i % colors.length]
              }}
            >
              <small>Word {i + 1}</small>

              <strong>
                {placed[i] || '?'}
              </strong>

              <span className="cg-wheel wheel-left" />
              <span className="cg-wheel wheel-right" />

            </div>
          ))}

        </div>

      </div>

      <div className="cg-feedback">
        {feedback}
      </div>

      <div className="cg-word-bank">

        {bank.map(item => (
          <button
            key={item.id}
            onClick={() => choose(item)}
          >
            {item.word}
          </button>
        ))}

      </div>

      {complete && (
        <h2 style={{ textAlign: 'center' }}>
          {sentence.join(' ')}
        </h2>
      )}

      <div className="cg-action-row">

        {complete && !finished && (
          <button onClick={nextSentence}>
            {index + 1 === sentences.length
              ? 'Finish Challenge'
              : 'Next Sentence'}
          </button>
        )}

        <button onClick={restart}>
          🔄 Restart Train
        </button>

      </div>

      {finished && (
        <GameCelebration
          title="Sentence Champion!"
          message="You completed all six sentences!"
          onRestart={restart}
          onBack={onBack}
        />
      )}

    </div>
  )
}

function PhonicsTrain({
  topicId,
  muted,
  onBack,
  difficulty = 'mixed'
}) {
  const [words, setWords] = useState(
    () => makePhonicsTrain(topicId, difficulty)
  )

  const [index, setIndex] = useState(0)
  const [placed, setPlaced] = useState([])
  const [finished, setFinished] = useState(false)

  const [feedback, setFeedback] = useState(
    'Look at the picture and build the word!'
  )

  function makeBank(item) {
    return shuffle(
      item.parts.map((part, id) => ({
        part,
        id
      }))
    )
  }

  const [bank, setBank] = useState(
    () => makeBank(words[0])
  )

  const current = words[index]

  const complete =
    placed.length === current.parts.length

  const colors = [
    '#ef4444',
    '#3b82f6',
    '#22c55e',
    '#f59e0b',
    '#a855f7',
    '#ec4899'
  ]

  function choose(item) {
    if (complete || finished) return

    const correct =
      item.part === current.parts[placed.length]

    playSound(correct, muted)

    if (!correct) {
      setFeedback('Try another letter or sound!')
      return
    }

    const updated = [...placed, item.part]

    setPlaced(updated)

    setBank(previous =>
      previous.filter(x => x.id !== item.id)
    )

    setFeedback(
      updated.length === current.parts.length
        ? 'Fantastic! ' + current.word + '!'
        : 'Correct! Keep going!'
    )
  }

  function nextWord() {
    if (!complete) return

    if (index + 1 >= words.length) {
      setFinished(true)
      return
    }

    const next = index + 1

    setIndex(next)
    setPlaced([])
    setBank(makeBank(words[next]))

    setFeedback(
      'Look at the picture and build the word!'
    )
  }

  function restart() {
    const fresh =
      makePhonicsTrain(topicId, difficulty)

    setWords(fresh)
    setIndex(0)
    setPlaced([])
    setBank(makeBank(fresh[0]))
    setFinished(false)

    setFeedback(
      'Look at the picture and build the word!'
    )
  }

  return (
    <div className="cg-train-game">

      <h2 style={{ textAlign: 'center' }}>
        Build the Word!
      </h2>

      <div className="cg-score-bar">
        <strong>
          Word {index + 1}/{words.length}
        </strong>

        <strong>
          Parts: {placed.length}/{current.parts.length}
        </strong>
      </div>

      <div style={{
        fontSize: 'clamp(100px, 20vh, 200px)',
        textAlign: 'center',
        lineHeight: 1.2,
        margin: '15px 0'
      }}>
        {current.picture}
      </div>

      <div className={`cg-train-scene ${
        complete ? 'cg-train-complete' : ''
      }`}>

        <div className="cg-engine">
          🚂
        </div>

        <div className="cg-carriages">

          {current.parts.map((part, i) => (
            <div
              key={i}
              className={`cg-carriage ${
                i >= placed.length
                  ? 'cg-empty-carriage'
                  : ''
              } ${
                i === placed.length
                  ? 'cg-next-carriage'
                  : ''
              }`}
              style={{
                '--carriage-color':
                  colors[i % colors.length]
              }}
            >

              <small>{i + 1}</small>

              <strong>
                {placed[i] || '?'}
              </strong>

              <span className="cg-wheel wheel-left" />
              <span className="cg-wheel wheel-right" />

            </div>
          ))}

        </div>
      </div>

      <div className="cg-feedback">
        {feedback}
      </div>

      <div className="cg-word-bank">

        {bank.map(item => (
          <button
            key={item.id}
            onClick={() => choose(item)}
          >
            {item.part}
          </button>
        ))}

      </div>

      {complete && (
        <h2 style={{
          textAlign: 'center',
          fontSize: '40px'
        }}>
          {current.word}
        </h2>
      )}

      <div className="cg-action-row">

        {complete && !finished && (
          <button onClick={nextWord}>
            {index + 1 === words.length
              ? 'Finish Challenge'
              : 'Next Word'}
          </button>
        )}

        <button onClick={restart}>
          🔄 Restart Train
        </button>

      </div>

      {finished && (
        <GameCelebration
          title="Phonics Champion!"
          message="You completed all eight words!"
          onRestart={restart}
          onBack={onBack}
        />
      )}

    </div>
  )
}

function VisualOrderingTrain({
  topicId,
  difficulty = 'mixed',
  muted,
  onBack
}) {
  const [rounds, setRounds] = useState(
    () => isAmPmTopic(topicId)
      ? makeAmPmTrain(topicId, difficulty)
      : isClockTopic(topicId)
      ? makeClockTrain(topicId, difficulty)
      : isLengthTopic(topicId)
      ? makeLengthTrain(topicId, difficulty)
      : isPercentageTopic(topicId)
      ? makePercentageTrain(topicId, difficulty)
      : isFractionTopic(topicId)
      ? makeFractionTrain(topicId, difficulty)
      : makeShapeSizeTrain(topicId, difficulty)
  )

  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState([])
  const [feedback, setFeedback] = useState('')
  const [finished, setFinished] = useState(false)

  const round = rounds[index]
  const correct = selected.length === round.answer.length

  function choose(item) {
    if (finished || correct || selected.includes(item.id)) {
      return
    }

    if (item.id !== round.answer[selected.length]) {
      setFeedback(
        (isAmPmTopic(topicId) || isClockTopic(topicId) || isLengthTopic(topicId) || isPercentageTopic(topicId) || isFractionTopic(topicId))
          ? 'Not quite! Try another card.'
          : 'Not quite! Try another shape.'
      )
      return
    }

    const next = [...selected, item.id]

    setSelected(next)

    setFeedback(
      next.length === round.answer.length
        ? 'Excellent! Correct order!'
        : (isAmPmTopic(topicId) || isClockTopic(topicId) || isLengthTopic(topicId) || isPercentageTopic(topicId) || isFractionTopic(topicId))
        ? 'Well done! Choose the next card.'
        : 'Well done! Choose the next shape.'
    )
  }

  function nextRound() {
    if (!correct) return

    if (index + 1 >= rounds.length) {
      setFinished(true)
      return
    }

    setIndex(index + 1)
    setSelected([])
    setFeedback('')
  }

  function restart() {
    setRounds(
      isAmPmTopic(topicId)
        ? makeAmPmTrain(topicId, difficulty)
        : isClockTopic(topicId)
        ? makeClockTrain(topicId, difficulty)
        : isLengthTopic(topicId)
        ? makeLengthTrain(topicId, difficulty)
        : isPercentageTopic(topicId)
        ? makePercentageTrain(topicId, difficulty)
        : isFractionTopic(topicId)
        ? makeFractionTrain(topicId, difficulty)
        : makeShapeSizeTrain(topicId, difficulty)
    )
    setIndex(0)
    setSelected([])
    setFeedback('')
    setFinished(false)
  }

  const panelStyle = {
    padding: '24px',
    borderRadius: '24px',
    background: '#f0f9ff',
    color: '#1e293b',
    textAlign: 'center',
    maxWidth: '1000px',
    margin: '20px auto'
  }

  const rowStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
    gap: '12px',
    margin: '20px auto',
    maxWidth: '720px'
  }

  const buttonStyle = {
    background: '#ffffff',
    border: '3px solid #93c5fd',
    borderRadius: '18px',
    padding: '8px',
    minWidth: 0,
    cursor: 'pointer'
  }

  const imageStyle = {
    display: 'block',
    width: '100%',
    maxWidth: '180px',
    margin: 'auto'
  }

  if (finished) {
    return (
      <section style={panelStyle}>
        <div style={{ fontSize: '80px' }}>🏆</div>
        <h1>Excellent work!</h1>
        <h2>You completed all {rounds.length} rounds!</h2>

        <div className="cg-action-row">
          <button onClick={restart}>
            Play again
          </button>

          <button onClick={onBack}>
            Back to games
          </button>
        </div>
      </section>
    )
  }

  return (
    <section style={panelStyle}>
      <h2>
        {isLengthTopic(topicId)
          ? '🚂 Length Ordering Train'
          : isPercentageTopic(topicId)
          ? '🚂 Percentage Ordering Train'
          : isFractionTopic(topicId)
          ? '🚂 Fraction Ordering Train'
          : '🚂 Shape Ordering Train'}
      </h2>

      <p>
        Round {index + 1} of {rounds.length}
      </p>

      <h2 style={{ fontSize: 'clamp(22px, 4vw, 36px)' }}>
        {round.prompt}
      </h2>

      <div style={{ fontSize: '45px' }}>
        🚂
      </div>

      <div style={rowStyle}>
        {round.answer.map((id, i) => {
          const item = round.items.find(
            x => x.id === selected[i]
          )

          return (
            <div
              key={i}
              style={{
                background: '#dbeafe',
                border: '3px dashed #60a5fa',
                borderRadius: '18px',
                minHeight: '100px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden'
              }}
            >
              {item ? (
                <img
                  src={item.picture}
                  alt={(isAmPmTopic(topicId) || isClockTopic(topicId) || isLengthTopic(topicId) || isPercentageTopic(topicId) || isFractionTopic(topicId)) ? item.size : item.size + ' shape'}
                  style={imageStyle}
                />
              ) : (
                <span style={{ fontSize: '32px' }}>
                  {i + 1}
                </span>
              )}
            </div>
          )
        })}
      </div>

      <h3>
        {(isAmPmTopic(topicId) || isClockTopic(topicId) || isLengthTopic(topicId) || isPercentageTopic(topicId) || isFractionTopic(topicId))
          ? isAmPmTopic(topicId) ? 'Choose the times in the correct chronological order.' : 'Choose the cards in the correct numerical order.'
          : 'Choose the shapes in the correct order.'}
      </h3>

      <div style={rowStyle}>
        {round.items.map(item => {
          const used = selected.includes(item.id)

          return (
            <button
              key={item.id}
              disabled={used || correct}
              onClick={() => choose(item)}
              aria-label={(isAmPmTopic(topicId) || isClockTopic(topicId) || isLengthTopic(topicId) || isPercentageTopic(topicId) || isFractionTopic(topicId)) ? item.size : item.size + ' shape'}
              style={{
                ...buttonStyle,
                opacity: used ? 0.25 : 1,
                cursor: used ? 'default' : 'pointer'
              }}
            >
              <img
                src={item.picture}
                alt={(isAmPmTopic(topicId) || isClockTopic(topicId) || isLengthTopic(topicId) || isPercentageTopic(topicId) || isFractionTopic(topicId)) ? item.size : item.size + ' shape'}
                style={imageStyle}
              />
            </button>
          )
        })}
      </div>

      <p
        role="status"
        style={{
          fontSize: '24px',
          fontWeight: 800,
          color: feedback.startsWith('Not')
            ? '#dc2626'
            : '#15803d',
          minHeight: '36px'
        }}
      >
        {feedback}
      </p>

      <div className="cg-action-row">
        {correct && (
          <button onClick={nextRound}>
            {index + 1 === rounds.length
              ? 'Finish'
              : 'Next round'}
          </button>
        )}

        <button onClick={restart}>
          Restart
        </button>

        <button onClick={onBack}>
          Back to games
        </button>
      </div>
    </section>
  )
}

function TrainGame(props) {
  if (props.topicId === 'metreConversions') {
    return (
      <div className="cg-setup">
        <h2>Metres and Centimetres</h2>
        <p>
          Please choose Racing, Balloon Pop,
          Treasure Hunt, Whack-a-Mole or Memory Match
          to practise length conversions.
        </p>
      </div>
    )
  }

  if (isAmPmTopic(props.topicId) || isClockTopic(props.topicId) || isLengthTopic(props.topicId) || isPercentageTopic(props.topicId) || isFractionTopic(props.topicId) || isShapeSizeTopic(props.topicId)) {
    return <VisualOrderingTrain {...props} />
  }

  if (isPhonicsTopic(props.topicId)) {
    return <PhonicsTrain {...props} />
  }
  if (
    (props.topicId === 'weather' || isPlacesTopic(props.topicId)) &&
    props.difficulty === 'easy'
  ) {
    return <VocabularyTrain {...props} />
  }
  if (isObjectTopic(props.topicId) || isCausativeTopic(props.topicId) || isPrepositionTopic(props.topicId) || isTenseTopic(props.topicId) || isWeatherTopic(props.topicId) || isPlacesTopic(props.topicId)) {
    return <SentenceTrain {...props} />
  }
  const topic = allTopics[props.topicId]

  if (topic.type === 'grammar') {
    return <GrammarTrain {...props} />
  }

  if (topic.type === 'vocabulary') {
    return <VocabularyTrain {...props} />
  }

  return <CalendarTrain {...props} />
}

// ==========================================
// GAME 3: BALLOON POP
// ==========================================

function BalloonGame({
  topicId,
  muted,
  onBack,
  difficulty = 'mixed',
  timed = false
}) {
  const game = useQuestionRound(
    topicId,
    muted,
    10,
    difficulty,
    timed
  )

  const colors = [
    '#ef4444',
    '#3b82f6',
    '#facc15',
    '#a855f7'
  ]

  if (!game.question) return null

  return (
    <div className="cg-balloon-game">

      <div className="cg-score-bar">

        <strong>
          Question {game.index + 1}/{game.total}
        </strong>

        <strong>
          ⭐ Score: {game.score}
        </strong>

      </div>

      <ReadyBanner
        count={game.ready}
        theme="balloons"
        muted={muted}
      />

      {game.ready === 0 && (
        <>
      <QuestionCountdown
        enabled={timed && !game.finished}
        seconds={game.seconds}
      />

      <h2 className="cg-big-question">
        {game.question.fraction ? <FractionText text={game.question.prompt} /> : game.question.prompt}
      </h2>

      <QuestionPicture
        picture={game.question.picture}
      />

      <div className="cg-sky">

        <div className="cg-cloud cloud-one">
          ☁️
        </div>

        <div className="cg-cloud cloud-two">
          ☁️
        </div>

        {game.question.choices.map(
          (choice, i) => {

            const selected =
              game.selected === choice

            const correct =
              choice === game.question.answer

            return (
              <div
                key={`${game.index}-${i}`}
                className="cg-balloon-wrapper"
                style={{
                  animationDelay: `${i * -0.7}s`
                }}
              >

                <button
                  className={`cg-balloon ${
                    selected && correct
                      ? 'cg-popped'
                      : ''
                  } ${
                    selected && !correct
                      ? 'cg-balloon-wrong'
                      : ''
                  }`}
                  style={{
                    '--balloon-color': colors[i]
                  }}
                  disabled={
                    game.selected !== null ||
                    game.finished
                  }
                  onClick={() =>
                    game.answer(choice)
                  }
                >
                  {selected && correct
                    ? '💥'
                    : game.question.fraction
                    ? <FractionText text={choice} />
                    : choice}
                </button>

                <div className="cg-balloon-string" />

              </div>
            )
          }
        )}

      </div>

        </>
      )}

      <AnswerBanner
        feedback={game.feedback}
        selected={game.selected}
        question={game.question}
      />

      <div className="cg-action-row">
        <button onClick={game.restart}>
          🔄 Restart
        </button>
      </div>

      {game.finished && (
        <GameCelebration
          title="Balloon Challenge Complete!"
          message={`You scored ${game.score} out of ${game.total}!`}
          onRestart={game.restart}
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
  onBack,
  difficulty = 'mixed',
  timed = false
}) {
  const [questions, setQuestions] = useState(
    () => makeQuestions(topicId, difficulty)
  )

  const [index, setIndex] = useState(0)
  const [keys, setKeys] = useState(0)
  const [selected, setSelected] = useState(null)
  const [finished, setFinished] = useState(false)

  const [feedback, setFeedback] = useState(
    'Find six golden keys!'
  )

  const timer = useRef(null)
  const locked = useRef(false)

  const locations = [
    ['🏖️', 'Beach'],
    ['🌴', 'Jungle'],
    ['🗿', 'Ancient Temple'],
    ['🌋', 'Volcano'],
    ['🏴‍☠️', 'Pirate Ship'],
    ['🪙', 'Treasure Cave']
  ]

  const question =
    questions[index % questions.length]

  useEffect(() => {
    return () => clearTimeout(timer.current)
  }, [])

  const { seconds, ready } = useQuestionCountdown(
    timed,
    selected === null && !finished,
    question,
    answer
  )

  function restart() {
    clearTimeout(timer.current)

    locked.current = false

    setQuestions(makeQuestions(topicId, difficulty))
    setIndex(0)
    setKeys(0)
    setSelected(null)
    setFinished(false)

    setFeedback('Find six golden keys!')
  }

  function answer(choice) {
    if (ready > 0) return

    if (
      locked.current ||
      finished ||
      !question
    ) return

    locked.current = true

    setSelected(choice)

    const correct =
      choice === question.answer

    const newKeys = correct
      ? Math.min(6, keys + 1)
      : Math.max(0, keys - 1)

    playSound(correct, muted)

    setKeys(newKeys)

    setFeedback(
      correct
        ? '🔑 Correct! You found a golden key!'
        : `❌ The answer is ${question.answer}.`
    )

    timer.current = setTimeout(() => {
      if (newKeys === 6) {
        setFinished(true)
        return
      }

      setIndex(previous => previous + 1)
      setSelected(null)

      setFeedback(
        'Keep exploring the island!'
      )

      locked.current = false
    }, 1500)
  }

  return (
    <div className="cg-treasure-game">

      <div className="cg-key-counter">

        {Array.from(
          { length: 6 },
          (_, i) => (
            <span
              key={i}
              className={
                i < keys
                  ? 'cg-key-found'
                  : 'cg-key-empty'
              }
            >
              🔑
            </span>
          )
        )}

      </div>

      <h2 style={{ textAlign: 'center' }}>
        Golden Keys: {keys}/6
      </h2>

      <div className="cg-island">
        <div className="cg-island-land">

          {locations.map(
            ([emoji, name], i) => (
              <div
                key={name}
                className={`cg-location ${
                  i < keys
                    ? 'cg-unlocked'
                    : ''
                } ${
                  i === keys
                    ? 'cg-active-location'
                    : ''
                }`}
              >

                <div
                  className="cg-location-icon"
                  style={{ fontSize: '50px' }}
                >
                  {emoji}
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
            )
          )}

        </div>
      </div>

      <AnswerBanner
        feedback={feedback}
        selected={selected}
        question={question}
      />

      <ReadyBanner
        count={ready}
        theme="treasure"
        muted={muted}
      />

      {ready === 0 && (
        <>
      <QuestionCountdown
        enabled={timed && !finished}
        seconds={seconds}
      />

      <QuestionCard
        question={question}
        onAnswer={answer}
        selected={selected}
        locked={selected !== null || finished}
      />
        </>
      )}

      <div className="cg-action-row">
        <button onClick={restart}>
          🔄 Restart Adventure
        </button>
      </div>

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
  onBack,
  difficulty = 'mixed',
  timed = false
}) {
  const game = useQuestionRound(
    topicId,
    muted,
    10,
    difficulty,
    timed
  )

  if (!game.question) return null

  return (
    <div className="cg-mole-game">

      <div className="cg-score-bar">

        <strong>
          Question {game.index + 1}/{game.total}
        </strong>

        <strong>
          ⭐ Score: {game.score}
        </strong>

      </div>

      <ReadyBanner
        count={game.ready}
        theme="moles"
        muted={muted}
      />

      {game.ready === 0 && (
        <>
      <QuestionCountdown
        enabled={timed && !game.finished}
        seconds={game.seconds}
      />

      <h2 className="cg-big-question">
        {game.question.fraction ? <FractionText text={game.question.prompt} /> : game.question.prompt}
      </h2>

      <QuestionPicture
        picture={game.question.picture}
      />

      <div className="cg-mole-field">

        {game.question.choices.map(
          (choice, i) => (
            <button
              key={`${game.index}-${i}`}
              className="cg-mole-hole"
              disabled={
                game.selected !== null ||
                game.finished
              }
              onClick={() =>
                game.answer(choice)
              }
            >

              <div
                className={`cg-mole ${
                  game.selected === choice
                    ? 'cg-mole-hit'
                    : ''
                }`}
                style={{
                  animationDelay: `${i * -0.6}s`
                }}
              >

                <span className="cg-mole-ear ear-left" />
                <span className="cg-mole-ear ear-right" />

                <span className="cg-mole-eye eye-left" />
                <span className="cg-mole-eye eye-right" />

                <span className="cg-mole-nose" />
                <span className="cg-mole-mouth" />

              </div>

              <strong className="cg-mole-word">
                {game.question.fraction
                  ? <FractionText text={choice} />
                  : choice}
              </strong>

            </button>
          )
        )}

      </div>

        </>
      )}

      <AnswerBanner
        feedback={game.feedback}
        selected={game.selected}
        question={game.question}
      />

      <div className="cg-action-row">
        <button onClick={game.restart}>
          🔄 Restart
        </button>
      </div>

      {game.finished && (
        <GameCelebration
          title="Fantastic Work!"
          message={`You scored ${game.score} out of ${game.total}!`}
          onRestart={game.restart}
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
  onBack,
  difficulty = 'mixed'
}) {
  const topic = allTopics[topicId]

 const vocabulary =
  topic.type === 'vocabulary'

const grammar =
  topic.type === 'grammar'

const tense = isTenseTopic(topicId)
const weather = isWeatherTopic(topicId)
const places = isPlacesTopic(topicId)
  const phonics = isPhonicsTopic(topicId)

const adjustablePairs =
  vocabulary || grammar

  const pairCount = 15

  

  const [cards, setCards] = useState([])
  const [opened, setOpened] = useState([])
  const [matched, setMatched] = useState([])
  const [moves, setMoves] = useState(0)
  const [finished, setFinished] = useState(false)

  const [feedback, setFeedback] = useState(
    'Find the matching pairs!'
  )

  const timer = useRef(null)
  const locked = useRef(false)

  function restart(count = pairCount) {
    clearTimeout(timer.current)

    locked.current = false

    let newCards = isAmPmTopic(topicId)
      ? makeAmPmMemory(topicId, difficulty)
      : isClockTopic(topicId)
      ? makeClockMemory(topicId, difficulty)
      : isLengthTopic(topicId)
      ? makeLengthMemory(topicId, difficulty)
      : isPercentageTopic(topicId)
      ? makePercentageMemory(topicId, difficulty)
      : isFractionTopic(topicId)
      ? makeFractionMemory(topicId, difficulty)
      : isShapeSizeTopic(topicId)
      ? makeShapeSizeMemory(topicId, difficulty)
      : isObjectTopic(topicId)
      ? makeObjectMemory(topicId, difficulty)
      : isCausativeTopic(topicId)
      ? makeCausativeMemory(topicId, difficulty)
      : isPrepositionTopic(topicId)
      ? makePrepositionMemory(topicId, difficulty)
      : phonics
      ? makePhonicsMemory(topicId, difficulty)
      : places
      ? makePlacesMemory(topicId, difficulty)
      : weather
      ? makeWeatherMemory(topicId, difficulty)
      : tense
        ? makeTenseMemory(topicId, difficulty)
        : grammar
          ? makeGrammarMemoryCards(count)
          : makeMemoryCards(topicId)

    const groups = new Map()

    for (const card of newCards) {
      const pair = card.pair ?? card.pairId

      if (pair === undefined || pair === null) continue

      if (!groups.has(pair)) {
        groups.set(pair, [])
      }

      groups.get(pair).push(card)
    }

    const selected = []
    const usedFaces = new Set()

    for (const group of shuffle([...groups.values()])) {
      if (group.length !== 2) continue

      const faces = group.map(card =>
        String(card.text ?? '').trim().toLowerCase()
      )

      if (faces.some(face =>
        !face || usedFaces.has(face)
      )) continue

      const pair = selected.length / 2

      group.forEach((card, index) => {
        selected.push({
          ...card,
          pair,
          id: `memory-${pair}-${index}`
        })
      })

      faces.forEach(face => usedFaces.add(face))

      if (selected.length >= 30) break
    }

    setCards(shuffle(selected))
    setOpened([])
    setMatched([])
    setMoves(0)
    setFinished(false)

   setFeedback(
  grammar
    ? 'Match the comparative to its superlative!'
    : vocabulary
      ? 'Match each picture to its word!'
      : 'Find the matching pairs!'
)
    
  }

  useEffect(() => {
    restart(pairCount)

    return () => clearTimeout(timer.current)
  }, [topicId, pairCount])

  function flip(card) {
    if (
      locked.current ||
      finished ||
      opened.includes(card.id) ||
      matched.includes(card.pair)
    ) return

    const newOpened = [
      ...opened,
      card.id
    ]

    setOpened(newOpened)

    if (newOpened.length < 2) return

    locked.current = true

    setMoves(previous => previous + 1)

    const first = cards.find(
      item => item.id === newOpened[0]
    )

    const correct =
      first.pair === card.pair

    playSound(correct, muted)

    if (correct) {
      setFeedback('🎉 A perfect match!')

      timer.current = setTimeout(() => {
        const newMatched = [
          ...matched,
          card.pair
        ]

        setMatched(newMatched)
        setOpened([])

        locked.current = false

        if (
          newMatched.length === cards.length / 2
        ) {
          setFinished(true)
        }
      }, 600)
    } else {
      setFeedback('❌ Not a match. Try again!')

      timer.current = setTimeout(() => {
        setOpened([])
        locked.current = false
      }, 2000)
    }
  }

  return (
    <div className="cg-memory-game">

      <div className="cg-score-bar">

        <strong>
          Pairs: {matched.length}/{cards.length / 2}
        </strong>

        <strong>
          Moves: {moves}
        </strong>

      </div>

      <div className="cg-feedback">
        {feedback}
      </div>

      <div
        className="cg-memory-grid cg-memory-large"
      >

        {cards.map((card, index) => {
          const isMatched =
            matched.includes(card.pair)

          const isOpen =
            opened.includes(card.id) ||
            isMatched

          return (
            <button
              key={card.id}
              className={`cg-memory-card cg-memory-box ${
                isOpen ? 'cg-card-open' : ''
              } ${
                isMatched ? 'cg-card-matched' : ''
              }`}
              disabled={
                isMatched ||
                isOpen ||
                finished
              }
              onClick={() => flip(card)}
              aria-label={
                isOpen
                  ? card.text
                  : 'Hidden memory card'
              }
            >

              {isOpen ? (
                <div className="cg-memory-answer">
                  {typeof card.text === 'string' &&
                   card.text.startsWith('data:image/') ? (
                    <img
                      src={card.text}
                      alt="Matching illustration"
                    />
                  ) : (
                    <span className={
                      card.isPicture
                        ? 'cg-memory-picture'
                        : String(card.text).length > 35
                        ? 'cg-memory-long-text'
                        : 'cg-memory-word'
                    }>
                      {card.text}
                    </span>
                  )}
                </div>
              ) : (
                <div className="cg-memory-hidden">
                  <small>{index + 1}</small>
                  <span>?</span>
                </div>
              )}
</button>
          )
        })}

      </div>

      <div className="cg-action-row">
        <button onClick={() => restart()}>
          🔄 Shuffle and Restart
        </button>
      </div>

      {finished && (
        <GameCelebration
          title="Memory Master!"
          message={`You found every pair in ${moves} moves!`}
          onRestart={() => restart()}
          onBack={onBack}
        />
      )}

    </div>
  )
}

// ==========================================
// ALL GAME COMPONENTS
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

export function CalendarGameCards({
  onPlay,
  selectedTopic = null
}) {
  return (
    <>

      {Object.entries(allTopics)
        .filter(([topicId]) =>
          !selectedTopic || topicId === selectedTopic
        )
        .flatMap(
        ([topicId, topic]) =>
          gameFormats
            .filter(format =>
              topicId !== 'metreConversions' || format.id !== 'train'
            )
            .map(format => (

            <article
              className="game-card"
              key={`${topicId}-${format.id}`}
            >

              <div className="game-thumbnail">
                <img
                  src={`/game-art/${format.id}.svg`}
                  alt=""
                  loading="lazy"
                  width="640"
                  height="360"
                />
              </div>

              <span className="game-category">
                {topic.title.toUpperCase()}
              </span>

              <h3>
                {getGameTitle(format, topicId)}
              </h3>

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
// MAIN GAME PAGE
// ==========================================

export default function CalendarGames({
  initialGame,
  initialTopic,
  onBack
}) {
  const [game, setGame] = useState(
    gameComponents[initialGame]
      ? initialGame
      : 'race'
  )

  const [topicId, setTopicId] = useState(
    allTopics[initialTopic]
      ? initialTopic
      : 'days'
  )

  const [savedPreferences] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem('egh-teacher-settings') || '{}'
      ) || {}
    } catch {
      return {}
    }
  })

  const [difficulty, setDifficulty] = useState(
    ['easy', 'medium', 'hard', 'mixed'].includes(
      savedPreferences.difficulty
    )
      ? savedPreferences.difficulty
      : 'mixed'
  )

  const [muted, setMuted] = useState(false)

  const [timed, setTimed] = useState(
    savedPreferences.timed === true
  )

  const [teamCount, setTeamCount] = useState(
    [2, 3, 4].includes(savedPreferences.teamCount)
      ? savedPreferences.teamCount
      : 2
  )

  useEffect(() => {
    try {
      localStorage.setItem(
        'egh-teacher-settings',
        JSON.stringify({
          difficulty,
          timed,
          teamCount
        })
      )
    } catch {
      // Continue normally if browser storage is unavailable.
    }
  }, [difficulty, timed, teamCount])

  const supportsTimer = [
    'race',
    'balloons',
    'treasure',
    'moles'
  ].includes(game)

  const [audioSettings, updateAudioSettings] =
    useState(getAudioSettings)

  useEffect(() => {
    return subscribeAudio(updateAudioSettings)
  }, [])
  const [gameVersion, setGameVersion] = useState(0)
  const [sidebarOpen, setSidebarOpen] = useState(
    () => window.innerWidth > 850
  )
  const [topicSearch, setTopicSearch] = useState('')

  const topicGroups = [
    {
      title: 'Grammar',
      topics: [
        'Past Simple',
        'Present Simple',
        'Present Continuous',
        'Gerunds & Infinitives',
        'Direct and Indirect Objects',
        'Causative Verbs',
        'Prepositions of Place',
        'Comparatives & Superlatives'
      ]
    },
    {
      title: 'Phonics',
      topics: [
        'Basic Phonics',
        'Advanced Phonics'
      ]
    },
    {
      title: 'Vocabulary',
      topics: [
        'Opposites',
        'Feelings',
        'Fruit',
        'Vegetables',
        'Weather',
        'Seasons',
        'Places Around Town'
      ]
    },
    {
      title: 'Calendar',
      topics: [
        'Days of the Week',
        'Months of the Year',
        'Ordinal Numbers'
      ]
    }
  ]

  const groupedTitles = new Set(
    topicGroups.flatMap(group => group.topics)
  )

  topicGroups.push({
    title: 'Mathematics and Other Topics',
    topics: Object.values(allTopics)
      .map(item => item.title)
      .filter(title => !groupedTitles.has(title))
  })

  const pageRef = useRef(null)
  const [classroomMode, setClassroomMode] = useState(false)
  const [classroomScale, setClassroomScale] = useState(1)
  const fitRef = useRef(null)

  useEffect(() => {
    function updateFullscreen() {
      setClassroomMode(
        document.fullscreenElement === pageRef.current
      )
    }

    document.addEventListener(
      'fullscreenchange',
      updateFullscreen
    )

    updateFullscreen()

    return () => {
      document.removeEventListener(
        'fullscreenchange',
        updateFullscreen
      )
    }
  }, [])

  useEffect(() => {
    if (!classroomMode) {
      setClassroomScale(1)
      return
    }

    const content = fitRef.current
    const page = pageRef.current

    if (!content || !page) return

    let frame = 0

    function fitGame() {
      cancelAnimationFrame(frame)

      frame = requestAnimationFrame(() => {
        const toolbar = page.querySelector('.cg-toolbar')

        const availableHeight =
          page.clientHeight -
          (toolbar?.offsetHeight || 0) - 36

        const availableWidth =
          page.clientWidth - 32

        const contentHeight = Math.max(
          content.offsetHeight,
          content.scrollHeight,
          1
        )

        const contentWidth = Math.max(
          content.offsetWidth,
          content.scrollWidth,
          1
        )

        const scale = Math.min(
          1,
          availableHeight / contentHeight,
          availableWidth / contentWidth
        )

        setClassroomScale(Math.max(0.01, scale))
      })
    }

    const observer = new ResizeObserver(fitGame)

    observer.observe(content)
    observer.observe(page)

    const changes = new MutationObserver(fitGame)

    changes.observe(content, {
      childList: true,
      subtree: true,
      characterData: true
    })

    window.addEventListener('resize', fitGame)

    fitGame()

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      changes.disconnect()
      window.removeEventListener('resize', fitGame)
    }
  }, [classroomMode])

  const topic = allTopics[topicId]

  const format = gameFormats.find(
    item => item.id === game
  )

  const GameComponent = gameComponents[game]

  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen()
      } else {
        await pageRef.current?.requestFullscreen()
      }
    } catch {
      // Fullscreen may not be supported.
    }
  }

  function changeGame(newGame) {
    if (topicId === 'metreConversions' && newGame === 'train') {
      return
    }

    if (newGame === game) return

    setGame(newGame)

    setGameVersion(
      previous => previous + 1
    )
  }

  function changeTopic(newTopic) {
    if (newTopic === topicId) return

    if (newTopic === 'metreConversions' && game === 'train') {
      setGame('race')
    }

    setTopicId(newTopic)

    setGameVersion(
      previous => previous + 1
    )
  }

  function goHome() {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {})
    }

    onBack()
  }

  return (
    <main
      className={
        classroomMode
          ? 'cg-page cg-classroom-mode'
          : 'cg-page'
      }
      ref={pageRef}
    >

      {/* TOP TOOLBAR */}

      <div className="cg-toolbar">

        <button onClick={goHome}>
          ← All Games
        </button>

        <div className="cg-action-row">

          <button
            onClick={() => {
              if (game === 'race') {
                setAudioSettings({
                  muted: !audioSettings.muted
                })
              } else {
                setMuted(previous => !previous)
              }
            }}
          >
            {(game === 'race'
              ? audioSettings.muted
              : muted)
              ? '🔇 Sound Off'
              : '🔊 Sound On'}
          </button>

          <button
            className="cg-classroom-toggle"
            onClick={toggleFullscreen}
          >
            {classroomMode
              ? 'Exit Full Screen'
              : 'Classroom Mode'}
          </button>

        </div>

      </div>

      {game === 'race' && (
        <details style={{
          margin: '8px 0',
          padding: '10px 16px',
          background: '#ffffff',
          color: '#1e293b',
          border: '1px solid #cbd5e1',
          borderRadius: '12px'
        }}>
          <summary style={{ cursor: 'pointer' }}>
            {audioSettings.muted ? '🔇' : '🔊'} Audio Settings
          </summary>

          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '20px',
            marginTop: '12px'
          }}>
            {[
              ['ambience', 'Background ambience'],
              ['effects', 'Sound effects'],
              ['celebration', 'Celebrations']
            ].map(([key, label]) => (
              <label key={key} style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '5px'
              }}>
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

            <button onClick={() =>
              setAudioSettings({
                muted: !audioSettings.muted
              })
            }>
              {audioSettings.muted
                ? '🔊 Unmute'
                : '🔇 Mute'}
            </button>

            <button onClick={resetAudioSettings}>
              Restore Defaults
            </button>
          </div>
        </details>
      )}

      {/* GAME HEADER */}

      <header className="cg-header">

        <span>ENGLISH GAME HUB</span>

        <h1>
          {format.icon}{' '}
          {getGameTitle(format, topicId)}
        </h1>

        <h2>
          {topic.icon} {topic.title}
        </h2>

      </header>

      {/* SEPARATE GAME NAVIGATION */}

      <div className="cg-workspace-controls">
        <button
          className="cg-sidebar-toggle"
          aria-expanded={sidebarOpen}
          onClick={() => setSidebarOpen(previous => !previous)}
        >
          {sidebarOpen ? 'Hide Topics' : 'Show Topics'}
        </button>

        <label className="cg-game-select">
          <strong>Game Type</strong>
          <select
            value={game}
            onChange={event => changeGame(event.target.value)}
          >
            {gameFormats
              .filter(item =>
                topicId !== 'metreConversions' || item.id !== 'train'
              )
              .map(item => (
              <option key={item.id} value={item.id}>
                {item.icon} {getGameTitle(item, topicId) || item.title}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className={`cg-workspace ${
        sidebarOpen ? 'cg-sidebar-open' : ''
      }`}>

        {sidebarOpen && (
          <aside className="cg-topic-sidebar">

            <h3>Learning Topics</h3>

            <input
              className="cg-topic-search"
              type="search"
              aria-label="Search learning topics"
              placeholder="Search topics..."
              value={topicSearch}
              onChange={event => setTopicSearch(event.target.value)}
            />

            <nav className="cg-sidebar-scroll" aria-label="Learning topics">
              {topicGroups.map(group => {
                const entries = Object.entries(allTopics)
                  .filter(([id, item]) =>
                    group.topics.includes(item.title) &&
                    item.title.toLowerCase().includes(
                      topicSearch.trim().toLowerCase()
                    )
                  )

                if (!entries.length) return null

                return (
                  <section key={group.title} className="cg-sidebar-group">
                    <h4>{group.title}</h4>

                    {entries.map(([id, item]) => (
                      <button
                        key={id}
                        className={topicId === id ? 'cg-active' : ''}
                        aria-current={topicId === id ? 'true' : undefined}
                        onClick={() => {
                          changeTopic(id)

                          if (window.innerWidth <= 850) {
                            setSidebarOpen(false)
                          }
                        }}
                      >
                        <span>{item.icon}</span>
                        <span>{item.title}</span>
                      </button>
                    ))}
                  </section>
                )
              })}

              {!Object.values(allTopics).some(item =>
                item.title.toLowerCase().includes(
                  topicSearch.trim().toLowerCase()
                )
              ) && (
                <p>No matching topics.</p>
              )}
            </nav>

          </aside>
        )}

        <section
          className="cg-main-play"
          ref={fitRef}
          style={classroomMode ? {
            transform: `scale(${classroomScale})`,
            transformOrigin: 'top center'
          } : undefined}
        >

          <div className="cg-settings-panel">
            <h3>Game Settings</h3>


      {(isAmPmTopic(topicId) || isClockTopic(topicId) || isLengthTopic(topicId) || isPercentageTopic(topicId) || isFractionTopic(topicId) || isShapeSizeTopic(topicId) || isObjectTopic(topicId) || isCausativeTopic(topicId) || isPrepositionTopic(topicId) || isTenseTopic(topicId) || isWeatherTopic(topicId) || isPhonicsTopic(topicId) || isPlacesTopic(topicId)) && (
        <div className="cg-action-row">
          <strong className="cg-difficulty-label">
            Difficulty
          </strong>

          {difficultyLevels.map(level => (
            <button
              key={level.id}
              className={
                difficulty === level.id
                  ? 'cg-active'
                  : ''
              }
              onClick={() => setDifficulty(level.id)}
            >
              {level.label}
            </button>
          ))}
        </div>
      )}

      {supportsTimer && (
        <div style={{
          background: '#ffffff',
          color: '#1e293b',
          border: '2px solid #cbd5e1',
          borderRadius: '14px',
          padding: '14px',
          margin: '12px 0',
          textAlign: 'center'
        }}>
          <strong>Game Mode</strong>

          <div className="cg-action-row">
            <button
              className={!timed ? 'cg-active' : ''}
              onClick={() => setTimed(false)}
            >
              Untimed
            </button>

            <button
              className={timed ? 'cg-active' : ''}
              onClick={() => setTimed(true)}
            >
              Timed - 20 Seconds
            </button>
          </div>

          <small>
            {timed
              ? '20 seconds for each question.'
              : 'Answer at your own pace.'}
          </small>
        </div>
      )}

          </div>

          {/* ACTIVE GAME */}

      <div className="cg-game-container">

        <GameComponent
          key={`${game}-${topicId}-${gameVersion}-${difficulty}`}
          topicId={topicId}
          muted={game === 'race'
            ? audioSettings.muted
            : muted}
          onBack={goHome}
          difficulty={difficulty}
          timed={supportsTimer && timed}
          teamCount={teamCount}
          setTeamCount={setTeamCount}
        />

      </div>

        </section>
      </div>

      {/* LEARNING NOTES */}

      {topicId === 'days' && (
        <p
          className="cg-learning-note"
          style={{ textAlign: 'center' }}
        >
          📅 Monday is used as the first day
          of the week in these games.
        </p>
      )}

    </main>
  )
}
