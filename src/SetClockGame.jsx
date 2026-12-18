import { useState, useRef } from 'react'
import { spokenTime, digitalTime } from './ClockQuestions'
import './SetClockGame.css'

function makeTarget(level, previous) {
  let difficulty = level

  if (level === 'mixed') {
    difficulty = ['easy', 'medium', 'hard'][
      Math.floor(Math.random() * 3)
    ]
  }

  let target

  do {
    const hour = 1 + Math.floor(Math.random() * 12)

    const minute = difficulty === 'easy'
      ? 0
      : difficulty === 'medium'
      ? Math.floor(Math.random() * 12) * 5
      : Math.floor(Math.random() * 60)

    target = {
      hour,
      minute,
      difficulty,
      written: Math.random() < 0.5
    }
  } while (
    previous &&
    target.hour === previous.hour &&
    target.minute === previous.minute
  )

  return target
}

export default function SetClockGame({ onBack }) {
  const [level, setLevel] = useState('mixed')
  const [target, setTarget] = useState(
    () => makeTarget('mixed')
  )

  const [hour, setHour] = useState(12)
  const [minute, setMinute] = useState(0)
  const [question, setQuestion] = useState(1)
  const [score, setScore] = useState(0)
  const [feedback, setFeedback] = useState('')
  const [solved, setSolved] = useState(false)
  const [attempts, setAttempts] = useState(0)
  const [finished, setFinished] = useState(false)

  const svgRef = useRef(null)
  const dragging = useRef(null)

  const point = (angle, radius) => ({
    x: 160 + Math.sin(angle * Math.PI / 180) * radius,
    y: 160 - Math.cos(angle * Math.PI / 180) * radius
  })

  const hourEnd = point(
    (hour % 12) * 30 + minute * 0.5,
    72
  )

  const minuteEnd = point(minute * 6, 119)

  function resetHands() {
    dragging.current = null
    setHour(12)
    setMinute(0)
    setFeedback('')
    setSolved(false)
    setAttempts(0)
  }

  function restart(newLevel = level) {
    setLevel(newLevel)
    setTarget(makeTarget(newLevel))
    setQuestion(1)
    setScore(0)
    setFinished(false)
    resetHands()
  }

  function adjustHour(amount) {
    if (solved) return

    setHour(h => ((h - 1 + amount + 12) % 12) + 1)
    setFeedback('')
  }

  function adjustMinute(amount) {
    if (solved) return

    setMinute(m => ((m + amount) % 60 + 60) % 60)
    setFeedback('')
  }

  function updateHand(event, hand) {
    if (solved || !svgRef.current) return

    const svg = svgRef.current
    const matrix = svg.getScreenCTM()

    if (!matrix) return

    const cursor = svg.createSVGPoint()

    cursor.x = event.clientX
    cursor.y = event.clientY

    const local = cursor.matrixTransform(
      matrix.inverse()
    )

    const dx = local.x - 160
    const dy = local.y - 160

    if (Math.hypot(dx, dy) < 15) return

    const angle = (
      Math.atan2(dx, -dy) * 180 / Math.PI + 360
    ) % 360

    if (hand === 'hour') {
      const h = Math.round(angle / 30)

      setHour(((h % 12) + 12) % 12 || 12)
    } else {
      setMinute(Math.round(angle / 6) % 60)
    }

    setFeedback('')
  }

  function startDrag(event, hand) {
    if (solved) return

    event.preventDefault()
    event.stopPropagation()

    dragging.current = hand

    event.currentTarget.setPointerCapture(
      event.pointerId
    )
  }

  function moveDrag(event) {
    if (dragging.current) {
      updateHand(event, dragging.current)
    }
  }

  function endDrag() {
    dragging.current = null
  }

  function checkAnswer() {
    if (solved) return

    if (
      hour === target.hour &&
      minute === target.minute
    ) {
      setSolved(true)

      if (attempts === 0) {
        setScore(s => s + 1)
        setFeedback('Excellent! Correct time!')
      } else {
        setFeedback('Well done! You got it!')
      }
    } else {
      setAttempts(a => a + 1)
      setFeedback('Not quite. Try again!')
    }
  }

  function nextQuestion() {
    if (!solved) return

    if (question === 10) {
      setFinished(true)
      return
    }

    setQuestion(q => q + 1)
    setTarget(makeTarget(level, target))
    resetHands()
  }

  return (
    <main className="set-clock-game">
      <div className="sc-top">
        <button
          className="sc-back"
          onClick={onBack}
        >
          Back to Games
        </button>

        <h1>Set the Clock</h1>

        <div className="sc-score">
          Score: {score} / 10
        </div>
      </div>

      <div className="sc-levels">
        {['easy', 'medium', 'hard', 'mixed'].map(l => (
          <button
            key={l}
            className={level === l ? 'sc-active' : ''}
            onClick={() => restart(l)}
          >
            {l[0].toUpperCase() + l.slice(1)}
          </button>
        ))}
      </div>

      {finished ? (
        <section className="sc-finished">
          <div className="sc-trophy">🏆</div>
          <h2>Fantastic Work!</h2>
          <p>You completed all ten questions!</p>

          <h2>{score} / 10</h2>

          <p>Correct on the first attempt</p>

          <button
            className="sc-check"
            onClick={() => restart()}
          >
            Play Again
          </button>
        </section>
      ) : (
        <section className="sc-panel">
          <div className="sc-progress">
            Question {question} of 10
          </div>

          <p className="sc-instruction">
            Move the hands to show:
          </p>

          <h2 className="sc-target">
            {target.written
              ? spokenTime(target.hour, target.minute)
              : digitalTime(target.hour, target.minute)}
          </h2>

          <svg
            ref={svgRef}
            className="sc-clock"
            viewBox="0 0 320 320"
            onPointerMove={moveDrag}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onLostPointerCapture={endDrag}
            aria-label="Interactive analog clock"
          >
            <circle
              cx="160" cy="160" r="153"
              fill="white"
              stroke="#334155"
              strokeWidth="7"
            />

            {Array.from({ length: 60 }, (_, i) => {
              const outer = point(i * 6, 143)
              const inner = point(
                i * 6,
                i % 5 === 0 ? 129 : 137
              )

              return (
                <line
                  key={'tick-' + i}
                  x1={outer.x}
                  y1={outer.y}
                  x2={inner.x}
                  y2={inner.y}
                  stroke="#334155"
                  strokeWidth={i % 5 === 0 ? 3 : 1}
                />
              )
            })}

            {Array.from({ length: 12 }, (_, i) => {
              const number = i + 1
              const p = point(number * 30, 110)

              return (
                <text
                  key={number}
                  x={p.x}
                  y={p.y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="28"
                  fontWeight="bold"
                  fill="#172033"
                >
                  {number}
                </text>
              )
            })}

            <line
              x1="160" y1="160"
              x2={hourEnd.x}
              y2={hourEnd.y}
              stroke="#172033"
              strokeWidth="12"
              strokeLinecap="round"
              className="sc-hand"
              onPointerDown={e => startDrag(e, 'hour')}
            />

            <line
              x1="160" y1="160"
              x2={minuteEnd.x}
              y2={minuteEnd.y}
              stroke="#2563eb"
              strokeWidth="7"
              strokeLinecap="round"
              className="sc-hand"
              onPointerDown={e => startDrag(e, 'minute')}
            />

            <circle
              cx={hourEnd.x}
              cy={hourEnd.y}
              r="15"
              fill="transparent"
              className="sc-hand"
              onPointerDown={e => startDrag(e, 'hour')}
            />

            <circle
              cx={minuteEnd.x}
              cy={minuteEnd.y}
              r="15"
              fill="transparent"
              className="sc-hand"
              onPointerDown={e => startDrag(e, 'minute')}
            />

            <circle
              cx="160" cy="160" r="8"
              fill="#172033"
              pointerEvents="none"
            />
          </svg>

          <div className="sc-controls">
            <div className="sc-control-row">
              <strong>Hour hand</strong>

              <div>
                <button
                  disabled={solved}
                  onClick={() => adjustHour(-1)}
                  aria-label="Move hour hand backwards"
                >
                  -1
                </button>

                <button
                  disabled={solved}
                  onClick={() => adjustHour(1)}
                  aria-label="Move hour hand forwards"
                >
                  +1
                </button>
              </div>
            </div>

            <div className="sc-control-row sc-minute">
              <strong>Minute hand</strong>

              <div>
                {[-5, -1, 1, 5].map(amount => (
                  <button
                    key={amount}
                    disabled={solved}
                    onClick={() => adjustMinute(amount)}
                  >
                    {amount > 0 ? '+' : ''}{amount}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <p
            className={
              'sc-feedback ' +
              (solved ? 'sc-correct' : 'sc-incorrect')
            }
            aria-live="polite"
          >
            {feedback || 'Drag the hands or use the buttons.'}
          </p>

          <button
            className="sc-check"
            onClick={solved ? nextQuestion : checkAnswer}
          >
            {solved
              ? question === 10
                ? 'See Results'
                : 'Next Question'
              : 'Check Answer'}
          </button>
        </section>
      )}
    </main>
  )
}