const defaults = {
  ambience: 20,
  effects: 75,
  celebration: 85,
  muted: false
}

const storageKey = 'english-game-hub-audio'

function loadSettings() {
  try {
    const saved = JSON.parse(
      localStorage.getItem(storageKey) || '{}'
    )

    return {
      ...defaults,
      ...saved
    }
  } catch {
    return { ...defaults }
  }
}

let settings = loadSettings()
let currentTheme = null
let background = null

const activeSounds = new Set()
const listeners = new Set()

const themes = {
  snakes: {
    ambience: 'jungle',
    dice: 'dice-roll',
    step: 'board-step',
    snake: 'snake-hiss',
    ladder: 'ladder-climb',
    trap: 'trap-rumble'
  },

  race: {
    ambience: 'stadium',
    correct: 'car-accelerate',
    wrong: 'crowd-boo',
    start: 'engine-start'
  },

  balloon: {
    ambience: 'carnival',
    correct: 'balloon-pop',
    wrong: 'balloon-deflate'
  },

  treasure: {
    ambience: 'ocean',
    correct: 'golden-key',
    chest: 'treasure-chest',
    coins: 'coins'
  },

  mole: {
    ambience: 'garden',
    correct: 'hammer-bonk',
    wrong: 'mole-squeak'
  },

  memory: {
    ambience: 'gentle-ambience',
    flip: 'card-flip',
    correct: 'card-match'
  },

  train: {
    ambience: 'railway',
    correct: 'train-coupling',
    whistle: 'train-whistle',
    depart: 'train-departure'
  },

  clock: {
    ambience: 'clock-ticking',
    click: 'clock-click',
    correct: 'clock-chime'
  }
}

function volumeFor(category) {
  if (settings.muted) return 0

  const value = Number(settings[category])

  return Number.isFinite(value)
    ? Math.max(0, Math.min(100, value)) / 100
    : 0
}

function createSound(name, category, loop = false) {
  const generatedSounds = [
    'ladder-climb',
    'trap-rumble',
    'board-step',
    'correct',
    'wrong'
  ]

  const extension = generatedSounds.includes(name)
    ? 'wav'
    : 'mp3'

  const audio = new Audio(
    `/audio/${name}.${extension}`
  )

  if (name === 'dice-roll') {
    audio.addEventListener('timeupdate', () => {
      if (audio.currentTime >= 1.4) {
        audio.pause()
        audio.dispatchEvent(new Event('ended'))
      }
    })
  }

  if (
    name === 'snake-hiss' ||
    name === 'ladder-climb'
  ) {
    const targetDuration = 2

    const matchDuration = () => {
      if (
        Number.isFinite(audio.duration) &&
        audio.duration > 0
      ) {
        audio.playbackRate =
          audio.duration / targetDuration

        audio.preservesPitch = true
      }
    }

    audio.addEventListener(
      'loadedmetadata',
      matchDuration,
      { once: true }
    )

    if (audio.readyState >= 1) {
      matchDuration()
    }
  }

  audio.preload = 'auto'
  audio.loop = loop
  audio.volume = volumeFor(category)

  return {
    audio,
    category,
    name
  }
}

function removeSound(sound) {
  sound.audio.pause()
  activeSounds.delete(sound)
}

function updateVolumes() {
  if (background) {
    background.audio.volume = volumeFor('ambience')
  }

  for (const sound of activeSounds) {
    sound.audio.volume = volumeFor(sound.category)
  }
}

export function getAudioSettings() {
  return { ...settings }
}

export function subscribeAudio(listener) {
  listeners.add(listener)

  return () => listeners.delete(listener)
}

export function setAudioSettings(changes) {
  settings = {
    ...settings,
    ...changes
  }

  try {
    localStorage.setItem(
      storageKey,
      JSON.stringify(settings)
    )
  } catch {
    // Audio remains usable without saved preferences.
  }

  updateVolumes()

  if (settings.muted) {
    if (background) background.audio.pause()

    for (const sound of [...activeSounds]) {
      removeSound(sound)
    }
  } else if (currentTheme) {
    resumeAmbience()
  }

  for (const listener of listeners) {
    listener(getAudioSettings())
  }
}

export function resetAudioSettings() {
  setAudioSettings({ ...defaults })
}

export function resumeAmbience() {
  if (!currentTheme || settings.muted) return

  const name = themes[currentTheme]?.ambience

  if (!name) return

  if (!background) {
    background = createSound(
      name,
      'ambience',
      true
    )
  }

  const sound = background

  sound.audio.volume = volumeFor('ambience')

  sound.audio.play().catch(() => {
    // Browsers may require a user interaction.
    // Missing audio must never interrupt gameplay.
  })
}

export function stopAudio() {
  if (background) {
    background.audio.pause()
    background = null
  }

  for (const sound of [...activeSounds]) {
    removeSound(sound)
  }

  currentTheme = null
}

export function startAudioTheme(theme) {
  if (!themes[theme]) return

  if (currentTheme !== theme) {
    stopAudio()
    currentTheme = theme
  }

  resumeAmbience()
}

export function playGameSound(event, theme = currentTheme) {
  if (settings.muted) return

  const category = event === 'victory'
    ? 'celebration'
    : 'effects'

  if (volumeFor(category) === 0) return

  const name = themes[theme]?.[event] || event

  const sound = createSound(
    name,
    category
  )

  activeSounds.add(sound)

  sound.audio.addEventListener(
    'ended',
    () => removeSound(sound),
    { once: true }
  )

  sound.audio.addEventListener(
    'error',
    () => removeSound(sound),
    { once: true }
  )

  sound.audio.play().catch(() => {
    removeSound(sound)
  })
}

export function playAnswerSound(correct, theme = currentTheme) {
  playGameSound(
    correct ? 'correct' : 'wrong',
    theme
  )
}

export function playVictorySound() {
  playGameSound('victory')
}

export function getAudioThemes() {
  return Object.keys(themes)
}