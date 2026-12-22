import { topicArtwork } from './TopicArtwork'

export function topicPath(topic) {
  return topic && topicArtwork[topic]
    ? `/games/${topicArtwork[topic].id}`
    : '/'
}

export function topicFromPath() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'

  return Object.keys(topicArtwork).find(
    topic => topicPath(topic) === path
  ) || null
}

export function updateTopicURL(topic) {
  const path = topicPath(topic)

  if (window.location.pathname !== path) {
    window.history.pushState({}, '', path)
  }
}

export function updateTopicMetadata(topic) {
  const item = topicArtwork[topic]

  const title = item
    ? `${topic} Games | English Game Hub`
    : 'English Game Hub | Free English and Maths Learning Games'

  const description = item
    ? `${item.description} Play free interactive ${topic.toLowerCase()} games for children, teachers and classrooms.`
    : 'Make learning fun with free interactive English and maths games for children, teachers and classrooms. Practise grammar, phonics, vocabulary, fractions, telling the time and more.'

  const url = `https://englishgamehub.com${topicPath(topic)}`

  document.title = title

  document.querySelector('meta[name="description"]')
    ?.setAttribute('content', description)

  document.querySelector('link[rel="canonical"]')
    ?.setAttribute('href', url)

  document.querySelector('meta[property="og:title"]')
    ?.setAttribute('content', title)

  document.querySelector('meta[property="og:description"]')
    ?.setAttribute('content', description)

  document.querySelector('meta[property="og:url"]')
    ?.setAttribute('content', url)
}