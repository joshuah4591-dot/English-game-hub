import { useState } from 'react'
import { topicArtwork } from './TopicArtwork'
import { topicPath } from './TopicRoutes'

const categories = [
  {
    title: 'Grammar',
    icon: '📚',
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
    icon: '🔤',
    topics: [
      'Basic Phonics',
      'Advanced Phonics'
    ]
  },
  {
    title: 'Vocabulary',
    icon: '🍎',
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
    icon: '📅',
    topics: [
      'Days of the Week',
      'Months of the Year'
    ]
  },
  {
    title: 'Mathematics',
    icon: '🔢',
    topics: [
      'Ordinal Numbers',
      'Division',
      'Basic Shapes',
      '2D Shapes - Size and Comparison',
      'Understanding Fractions',
      'Comparing Fractions',
      'Addition with Fractions',
      'Subtraction with Fractions',
      'Multiplication with Fractions',
      'Division with Fractions',
      'Percentages',
      'Length - cm and mm Conversions',
      'Length - m and cm Conversions',
      'Reading Analog Clocks',
      'AM and PM',
      'Quadrilaterals',
      'Triangles'
    ]
  }
]

export default function TopicNavigation({
  selectedTopic,
  onSelect
}) {
  const [search, setSearch] = useState('')

  return (
    <div style={{ marginBottom: '30px' }}>

      <input
        type="search"
        placeholder="Search for a topic..."
        aria-label="Search for a topic"
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{
          width: '100%',
          padding: '16px',
          border: '2px solid #c084fc',
          borderRadius: '15px',
          fontSize: '18px',
          fontFamily: 'inherit',
          boxSizing: 'border-box',
          marginBottom: '20px'
        }}
      />

      {categories.map(category => {
        const topics = category.topics.filter(
          topic => topic.toLowerCase().includes(
            search.toLowerCase()
          )
        )

        if (!topics.length) return null

        return (
          <section
            key={category.title}
            style={{ marginBottom: '25px' }}
          >
            <h2 style={{ marginBottom: '12px' }}>
              {category.icon} {category.title}
            </h2>

            <div className="game-grid">

              {topics.map(topic => (
                <article
                  key={topic}
                  className="game-card illustrated-topic-card"
                  style={{
                    border: selectedTopic === topic
                      ? '3px solid #9333ea'
                      : undefined
                  }}
                >
                  <div className="game-thumbnail topic-thumbnail">
                    <img
                      src={`/topic-art/${topicArtwork[topic].id}.svg`}
                      alt=""
                      loading="lazy"
                      width="480"
                      height="320"
                    />
                  </div>

                  <h3>{topic}</h3>

                  <p className="topic-description">
                    {topicArtwork[topic].description}
                  </p>

                  <a
                    className="play-button"
                    href={topicPath(topic)}
                    style={{
                      textDecoration: 'none',
                      textAlign: 'center',
                      display: 'block',
                      boxSizing: 'border-box'
                    }}
                    onClick={event => {
                      if (
                        event.ctrlKey ||
                        event.metaKey ||
                        event.shiftKey ||
                        event.altKey
                      ) return

                      event.preventDefault()
                      onSelect(topic)
                    }}
                  >
                    Explore Games
                  </a>
                </article>
              ))}

            </div>
          </section>
        )
      })}

      <button
        className="main-button"
        onClick={() => {
          setSearch('')
          onSelect(null)
        }}
      >
        Show All Topics
      </button>

    </div>
  )
}