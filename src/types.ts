export type Language = 'ru' | 'uk'
export type Localized = Record<Language, string>
export type Tab = 'learn' | 'vocabulary' | 'practice' | 'inbox' | 'progress'

export type Question = {
  id: string
  kind: 'translate' | 'complete' | 'understand'
  prompt: Localized
  german: string
  options: string[]
  correct: number
  explanation: Localized
}

export type Lesson = {
  id: string
  title: Localized
  level: 'A1' | 'A2' | 'B1'
  minutes: number
  questions: Question[]
}

export type Topic = {
  id: string
  title: Localized
  description: Localized
  color: string
  softColor: string
  icon: IconName
  lessons: Lesson[]
}

export type ScenarioStep = {
  from: 'contact' | 'user' | 'prompt'
  text: string
  translation: Localized
  choices?: string[]
  correct?: number
  explanation?: Localized
}

export type Scenario = {
  id: string
  type: 'chat' | 'email'
  title: Localized
  contact: string
  context: Localized
  steps: ScenarioStep[]
}

export type IconName =
  | 'home'
  | 'practice'
  | 'message'
  | 'chart'
  | 'book'
  | 'hand'
  | 'briefcase'
  | 'plane'
  | 'grammar'
  | 'device'
  | 'arrow'
  | 'check'
  | 'close'
  | 'headphones'
  | 'flame'
  | 'star'
  | 'clock'
  | 'chevron'
  | 'settings'
  | 'mail'
  | 'send'
  | 'user'
  | 'lock'
  | 'spark'
  | 'target'
  | 'volume'
  | 'repeat'
  | 'play'
  | 'more'
  | 'calendar'
  | 'shield'
  | 'swap'
