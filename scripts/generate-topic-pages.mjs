import fs from 'node:fs'
import path from 'node:path'
import { topicArtwork } from '../src/TopicArtwork.js'
import { topicContent } from '../src/TopicContent.js'

const origin = 'https://englishgamehub.com'
const dist = path.resolve('dist')
const template = fs.readFileSync(
  path.join(dist, 'index.html'), 'utf8'
)

function escapeHTML(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

const entries = Object.entries(topicArtwork)

if (entries.length !== 36) {
  throw new Error('Expected 36 existing topics.')
}

const ids = entries.map(([, item]) => item.id)

if (new Set(ids).size !== entries.length) {
  throw new Error('Duplicate topic URLs.')
}

for (const [topic, item] of entries) {
  if (!topicContent[topic]) {
    throw new Error(`Missing content: ${topic}`)
  }

  if (!/^[a-z0-9-]+$/.test(item.id)) {
    throw new Error(`Invalid topic ID: ${item.id}`)
  }
}

const urls = [origin + '/']

for (const [topic, item] of entries) {
  const [intro, example] = topicContent[topic]

  const title = `${topic} Games | English Game Hub`
  const description =
    `${item.description} Play free interactive ${topic.toLowerCase()} games for children, teachers and classrooms.`

  const url = `${origin}/games/${item.id}`
  urls.push(url)

  let html = template
    .replace(/<title>[\s\S]*?<\/title>/,
      `<title>${escapeHTML(title)}</title>`)
    .replace(/<meta name="description"[^>]*>/,
      `<meta name="description" content="${escapeHTML(description)}" />`)
    .replace(/<link rel="canonical"[^>]*>/,
      `<link rel="canonical" href="${url}" />`)
    .replace(/<meta property="og:title"[^>]*>/,
      `<meta property="og:title" content="${escapeHTML(title)}" />`)
    .replace(/<meta property="og:description"[^>]*>/,
      `<meta property="og:description" content="${escapeHTML(description)}" />`)
    .replace(/<meta property="og:url"[^>]*>/,
      `<meta property="og:url" content="${url}" />`)
    .replace(/<meta name="twitter:title"[^>]*>/,
      `<meta name="twitter:title" content="${escapeHTML(title)}" />`)
    .replace(/<meta name="twitter:description"[^>]*>/,
      `<meta name="twitter:description" content="${escapeHTML(description)}" />`)

  const initialContent = `
    <div id="root">
      <main>
        <h1>${escapeHTML(topic)} Games</h1>
        <p>${escapeHTML(intro)}</p>
        <p><strong>Example:</strong> ${escapeHTML(example)}</p>
        <p>Choose an interactive game to practise this topic.</p>
        <a href="/">Explore all learning topics</a>
      </main>
    </div>`

  if (!html.includes('<div id="root"></div>')) {
    throw new Error('Unable to locate root element.')
  }

  html = html.replace(
    '<div id="root"></div>',
    initialContent
  )

  const directory = path.join(dist, 'games', item.id)

  fs.mkdirSync(directory, { recursive: true })
  fs.writeFileSync(
    path.join(directory, 'index.html'), html
  )

  console.log(`Created /games/${item.id}`)
}

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls.map(url => `  <url><loc>${url}</loc></url>`),
  '</urlset>',
  ''
].join('\n')

fs.writeFileSync(
  path.join(dist, 'sitemap.xml'), sitemap
)

fs.writeFileSync(
  path.resolve('public/sitemap.xml'), sitemap
)

console.log(`Generated ${entries.length} topic pages.`)
console.log(`Sitemap contains ${urls.length} URLs.`)