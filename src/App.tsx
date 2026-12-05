import { useEffect, useMemo, useState } from 'react'
import { allQuestions, scenarios, topics, ui } from './content'
import { featureTranslations } from './data/i18n'
import { entriesFor, vocabularyLibrary, vocabularyLibraryCategories, vocabularySummary } from './data/vocabulary'
import type { VocabularyLevel } from './data/vocabulary'
import Icon from './Icon'
import type { Language, Lesson, Question, Scenario, Tab, Topic } from './types'

type Progress = {
  xp: number
  correct: number
  answers: number
  lessons: string[]
  scenarios: string[]
  saved: string[]
  studyDates: string[]
  dailySteps: Record<string, number>
}

function appName(language: Language) {
  return language === 'ru' ? 'Понимаю' : 'Розумію'
}

function Brand({ language }: { language: Language }) {
  return (
    <>
      <span className="brand-mark"><Icon name="message" size={21} /></span>
      <span>{appName(language)}<span>.DE</span></span>
    </>
  )
}

const emptyProgress: Progress = {
  xp: 0,
  correct: 0,
  answers: 0,
  lessons: [],
  scenarios: [],
  saved: [],
  studyDates: [],
  dailySteps: {},
}

function readLocal<T>(key: string, fallback: T): T {
  try {
    const stored = localStorage.getItem(key)
    return stored ? JSON.parse(stored) as T : fallback
  } catch {
    return fallback
  }
}

function readLanguage(): Language | null {
  try {
    const stored = localStorage.getItem('deindeutsch-language')
    return stored === 'ru' || stored === 'uk' ? stored : null
  } catch {
    return null
  }
}

function todayKey() {
  return new Date().toLocaleDateString('sv-SE')
}

function currentStreak(dates: string[]) {
  if (!dates.length) return 0
  const unique = new Set(dates)
  const cursor = new Date(`${todayKey()}T12:00:00`)
  if (!unique.has(todayKey())) {
    cursor.setDate(cursor.getDate() - 1)
  }
  let count = 0
  while (unique.has(cursor.toLocaleDateString('sv-SE'))) {
    count += 1
    cursor.setDate(cursor.getDate() - 1)
  }
  return count
}

function speakGerman(text: string) {
  if (!('speechSynthesis' in window)) return
  window.speechSynthesis.cancel()
  const speech = new SpeechSynthesisUtterance(text.replace(/_+/g, ''))
  speech.lang = 'de-DE'
  speech.rate = 0.82
  window.speechSynthesis.speak(speech)
}

function LanguagePicker({
  language,
  onChange,
  compact = false,
}: {
  language: Language
  onChange: (language: Language) => void
  compact?: boolean
}) {
  return (
    <div className={`language-picker ${compact ? 'compact' : ''}`}>
      <button className={language === 'ru' ? 'selected' : ''} onClick={() => onChange('ru')} type="button">
        <span className="language-code">RU</span>
        <span>Русский</span>
        <span className="radio-dot" />
      </button>
      <button className={language === 'uk' ? 'selected' : ''} onClick={() => onChange('uk')} type="button">
        <span className="language-code">UA</span>
        <span>Українська</span>
        <span className="radio-dot" />
      </button>
    </div>
  )
}

function Onboarding({ onComplete }: { onComplete: (language: Language) => void }) {
  const [language, setLanguage] = useState<Language>('ru')
  const t = ui[language]
  return (
    <div className="onboarding">
      <div className="onboarding-glow glow-one" />
      <div className="onboarding-glow glow-two" />
      <div className="brand onboarding-brand">
        <Brand language={language} />
      </div>
      <main className="onboarding-card">
        <span className="section-icon"><Icon name="message" size={30} /></span>
        <p className="eyebrow">{t.appTag}</p>
        <h1>{t.welcome}</h1>
        <p className="onboarding-copy">{t.welcomeBody}</p>
        <LanguagePicker language={language} onChange={setLanguage} />
        <button className="primary-button full-button" onClick={() => onComplete(language)} type="button">
          {t.start}<Icon name="arrow" size={19} />
        </button>
        <div className="privacy-note"><Icon name="lock" size={16} />{t.localNote}</div>
      </main>
      <p className="onboarding-footer">18 {language === 'ru' ? 'практических уроков · А1—В1' : 'практичних уроків · А1—В1'}</p>
    </div>
  )
}

function LessonCard({
  lesson,
  completed,
  onOpen,
  language,
}: {
  lesson: Lesson
  completed: boolean
  onOpen: () => void
  language: Language
}) {
  return (
    <button className={`lesson-card ${completed ? 'is-complete' : ''}`} onClick={onOpen} type="button">
      <span className="lesson-state"><Icon name={completed ? 'check' : 'play'} size={completed ? 18 : 17} /></span>
      <span className="lesson-info">
        <strong>{lesson.title[language]}</strong>
        <span>{lesson.level} <span className="dot-separator">·</span> {lesson.minutes} {ui[language].minutes}</span>
      </span>
      <Icon name="chevron" size={18} />
    </button>
  )
}

function TopicCard({
  topic,
  progress,
  language,
  onOpen,
}: {
  topic: Topic
  progress: Progress
  language: Language
  onOpen: () => void
}) {
  const completed = topic.lessons.filter((lesson) => progress.lessons.includes(lesson.id)).length
  const percent = Math.round((completed / topic.lessons.length) * 100)
  return (
    <button className="topic-card" onClick={onOpen} type="button" style={{ '--topic': topic.color, '--topic-soft': topic.softColor } as React.CSSProperties}>
      <span className="topic-icon"><Icon name={topic.icon} size={25} /></span>
      <span className="topic-copy">
        <strong>{topic.title[language]}</strong>
        <span>{topic.description[language]}</span>
      </span>
      <span className="topic-progress">
        <span>{completed}/{topic.lessons.length}</span>
        <span className="mini-ring" style={{ '--ring-progress': `${percent * 3.6}deg` } as React.CSSProperties} />
      </span>
    </button>
  )
}

function Feedback({
  checked,
  selected,
  correct,
  explanation,
  language,
  continueLabel,
  onContinue,
}: {
  checked: boolean
  selected: number | null
  correct: number
  explanation: string
  language: Language
  continueLabel: string
  onContinue: () => void
}) {
  if (!checked || selected === null) return null
  const success = selected === correct
  return (
    <div className={`feedback ${success ? 'success' : 'error'}`}>
      <span className="feedback-icon"><Icon name={success ? 'check' : 'close'} size={19} /></span>
      <div className="feedback-copy">
        <strong>{success ? ui[language].correct : ui[language].notQuite}</strong>
        <p>{explanation}</p>
      </div>
      <button className="feedback-next" onClick={onContinue} type="button">{continueLabel}<Icon name="arrow" size={18} /></button>
    </div>
  )
}

function QuestionFlow({
  title,
  questions,
  language,
  onClose,
  onComplete,
}: {
  title: string
  questions: Question[]
  language: Language
  onClose: () => void
  onComplete: (correct: number, total: number) => void
}) {
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [checked, setChecked] = useState(false)
  const [correctCount, setCorrectCount] = useState(0)
  const [finished, setFinished] = useState(false)
  const question = questions[index]
  const completed = index / questions.length
  const t = ui[language]

  const check = () => {
    if (selected === null) return
    setChecked(true)
    if (selected === question.correct) setCorrectCount((value) => value + 1)
  }

  const next = () => {
    if (index === questions.length - 1) {
      setFinished(true)
      onComplete(correctCount, questions.length)
      return
    }
    setIndex((value) => value + 1)
    setSelected(null)
    setChecked(false)
  }

  if (finished) {
    const xp = correctCount * 10
    return (
      <div className="quiz-screen">
        <div className="completion-panel">
          <div className="completion-art">
            <span className="orbit orbit-a" />
            <span className="orbit orbit-b" />
            <Icon name="star" size={48} />
          </div>
          <p className="eyebrow">{title}</p>
          <h1>{t.lessonDone}</h1>
          <p>{t.lessonDoneText}</p>
          <div className="completion-stats">
            <div><Icon name="check" size={21} /><strong>{correctCount}/{questions.length}</strong><span>{t.correct.toLowerCase()}</span></div>
            <div><Icon name="spark" size={21} /><strong>+{xp}</strong><span>{t.xp}</span></div>
          </div>
          <button className="primary-button full-button" onClick={onClose} type="button">{t.home}<Icon name="arrow" size={18} /></button>
        </div>
      </div>
    )
  }

  return (
    <div className="quiz-screen">
      <header className="lesson-header">
        <button className="icon-button" onClick={onClose} aria-label={t.back} type="button"><Icon name="close" size={20} /></button>
        <div className="lesson-progress"><span style={{ width: `${Math.max(4, ((index + 1) / questions.length) * 100)}%` }} /></div>
        <span className="lesson-count">{index + 1}/{questions.length}</span>
      </header>
      <main className="question-area">
        <div className="question-label"><Icon name="spark" size={17} />{question.kind === 'translate' ? t.translation : question.kind === 'complete' ? t.completion : t.understanding}</div>
        <div className="question-top">
          <h1>{question.prompt[language]}</h1>
          {question.german && (
            <button className="listen-button" onClick={() => speakGerman(question.german)} title={t.listen} type="button">
              <Icon name="volume" size={20} />
            </button>
          )}
        </div>
        {question.kind === 'complete' && <p className="german-sentence">{question.german}</p>}
        <p className="question-help">{t.chooseAnswer}</p>
        <div className="answer-list">
          {question.options.map((option, optionIndex) => {
            const isCorrect = checked && optionIndex === question.correct
            const isWrong = checked && optionIndex === selected && optionIndex !== question.correct
            return (
              <button
                key={option}
                className={`answer-option ${selected === optionIndex ? 'selected' : ''} ${isCorrect ? 'correct-answer' : ''} ${isWrong ? 'wrong-answer' : ''}`}
                onClick={() => !checked && setSelected(optionIndex)}
                disabled={checked}
                type="button"
              >
                <span className="answer-number">{checked && isCorrect ? <Icon name="check" size={17} /> : checked && isWrong ? <Icon name="close" size={16} /> : optionIndex + 1}</span>
                <span>{option}</span>
              </button>
            )
          })}
        </div>
      </main>
      {!checked ? (
        <div className="quiz-action">
          <button className="primary-button full-button" disabled={selected === null} onClick={check} type="button">{t.check}<Icon name="check" size={19} /></button>
        </div>
      ) : (
        <Feedback checked={checked} selected={selected} correct={question.correct} explanation={question.explanation[language]} language={language} continueLabel={index === questions.length - 1 ? t.finish : t.next} onContinue={next} />
      )}
      <div className="sr-only" aria-hidden="true">{Math.round(completed * 100)}</div>
    </div>
  )
}

function ScenarioFlow({
  scenario,
  language,
  onClose,
  onComplete,
}: {
  scenario: Scenario
  language: Language
  onClose: () => void
  onComplete: (correct: number, total: number) => void
}) {
  const [stepIndex, setStepIndex] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [checked, setChecked] = useState(false)
  const [historyCount, setHistoryCount] = useState(1)
  const [correctCount, setCorrectCount] = useState(0)
  const [finished, setFinished] = useState(false)
  const t = ui[language]
  const decisionSteps = scenario.steps.filter((step) => step.from === 'prompt')
  const visibleSteps = scenario.steps.slice(0, historyCount)
  const currentStep = scenario.steps[stepIndex]

  useEffect(() => {
    if (currentStep?.from !== 'prompt' && stepIndex < scenario.steps.length - 1) {
      const timer = window.setTimeout(() => {
        setStepIndex((value) => value + 1)
        setHistoryCount((value) => value + 1)
      }, 280)
      return () => window.clearTimeout(timer)
    }
  }, [currentStep, scenario.steps.length, stepIndex])

  const submitReply = () => {
    if (selected === null || currentStep.correct === undefined) return
    setChecked(true)
    if (selected === currentStep.correct) setCorrectCount((value) => value + 1)
  }

  const continueScenario = () => {
    if (stepIndex >= scenario.steps.length - 1) {
      setFinished(true)
      onComplete(correctCount, decisionSteps.length)
      return
    }
    setStepIndex((value) => value + 1)
    setHistoryCount((value) => value + 1)
    setSelected(null)
    setChecked(false)
  }

  if (finished) {
    return (
      <div className="quiz-screen">
        <div className="completion-panel">
          <div className="completion-art communication"><Icon name={scenario.type === 'chat' ? 'message' : 'mail'} size={45} /></div>
          <p className="eyebrow">{scenario.title[language]}</p>
          <h1>{t.scenarioDone}</h1>
          <p>{scenario.context[language]}</p>
          <div className="completion-stats">
            <div><Icon name="check" size={21} /><strong>{correctCount}/{decisionSteps.length}</strong><span>{t.correct.toLowerCase()}</span></div>
            <div><Icon name="spark" size={21} /><strong>+{correctCount * 15}</strong><span>{t.xp}</span></div>
          </div>
          <button className="primary-button full-button" onClick={onClose} type="button">{t.home}<Icon name="arrow" size={18} /></button>
        </div>
      </div>
    )
  }

  return (
    <div className={`scenario-screen ${scenario.type}`}>
      <header className="scenario-header">
        <button className="icon-button" onClick={onClose} aria-label={t.back} type="button"><Icon name="close" size={20} /></button>
        <div className="contact-avatar"><Icon name={scenario.type === 'chat' ? 'user' : 'mail'} size={21} /></div>
        <div><strong>{scenario.contact}</strong><span>{scenario.type === 'chat' ? (language === 'ru' ? 'в сети' : 'у мережі') : t.email}</span></div>
        <span className="scenario-level">{scenario.type === 'email' ? 'A2' : 'A1'}</span>
      </header>
      <div className="scenario-context"><span><Icon name="spark" size={16} />{t.scenario}</span><p>{scenario.context[language]}</p></div>
      <main className="conversation">
        <div className="conversation-date">{language === 'ru' ? 'Сегодня' : 'Сьогодні'}</div>
        {visibleSteps.map((step, visibleIndex) => {
          if (step.from === 'prompt') return null
          return (
            <div className="message-row contact-message" key={`${step.text}-${visibleIndex}`}>
              <div className="bubble">{step.text}<button onClick={() => speakGerman(step.text)} aria-label={t.listen} type="button"><Icon name="volume" size={15} /></button></div>
              <span className="translation">{step.translation[language]}</span>
            </div>
          )
        })}
        {checked && currentStep.choices && selected !== null && (
          <div className="message-row user-message">
            <div className="bubble">{currentStep.choices[selected]}</div>
            <span className="message-status"><Icon name={selected === currentStep.correct ? 'check' : 'close'} size={14} /></span>
          </div>
        )}
      </main>
      {currentStep?.from === 'contact' && stepIndex === scenario.steps.length - 1 && (
        <div className="reply-drawer final-scenario-action">
          <button className="primary-button full-button" onClick={() => { setFinished(true); onComplete(correctCount, decisionSteps.length) }} type="button">
            {t.finish}<Icon name="check" size={18} />
          </button>
        </div>
      )}
      {currentStep?.from === 'prompt' && (
        <div className="reply-drawer">
          <div className="reply-heading">
            <div><span className="eyebrow">{t.meaning}</span><strong>{currentStep.translation[language]}</strong></div>
            <Icon name="swap" size={20} />
          </div>
          {!checked ? (
            <>
              <p>{t.chooseReply}</p>
              <div className="reply-options">
                {currentStep.choices?.map((choice, choiceIndex) => (
                  <button className={selected === choiceIndex ? 'selected' : ''} key={choice} onClick={() => setSelected(choiceIndex)} type="button">
                    <span>{choice}</span><Icon name="send" size={16} />
                  </button>
                ))}
              </div>
              <button className="primary-button full-button" disabled={selected === null} onClick={submitReply} type="button">{t.sendReply}<Icon name="send" size={18} /></button>
            </>
          ) : (
            <Feedback checked={checked} selected={selected} correct={currentStep.correct ?? 0} explanation={currentStep.explanation?.[language] ?? ''} language={language} continueLabel={stepIndex === scenario.steps.length - 1 ? t.finish : t.next} onContinue={continueScenario} />
          )}
        </div>
      )}
    </div>
  )
}

function VocabularyPage({
  language,
  known,
  onMarkKnown,
}: {
  language: Language
  known: string[]
  onMarkKnown: (id: string, learned: boolean) => void
}) {
  const copy = featureTranslations[language]
  const [category, setCategory] = useState('all')
  const [level, setLevel] = useState<VocabularyLevel | 'all'>('all')
  const [index, setIndex] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const entries = entriesFor(category, level, language)
  const current = entries[index % Math.max(entries.length, 1)]
  const categoryMeta = vocabularyLibraryCategories.find((item) => item.id === category)
  const knownInSet = entries.filter((entry) => known.includes(entry.id)).length

  const filter = (nextCategory: string, nextLevel: VocabularyLevel | 'all') => {
    setCategory(nextCategory)
    setLevel(nextLevel)
    setIndex(0)
    setRevealed(false)
  }

  const moveToNext = (learned: boolean) => {
    if (current) onMarkKnown(current.id, learned)
    setRevealed(false)
    setIndex((value) => value + 1)
  }

  return (
    <section className="vocabulary-page">
      <div className="page-intro compact-intro vocabulary-intro">
        <span className="page-icon amber"><Icon name="book" size={34} /></span>
        <p className="eyebrow">{vocabularySummary.total} {copy.vocabulary.toLowerCase()} · A1–B1</p>
        <h1>{copy.wordsTitle}</h1>
        <p>{copy.wordsSubtitle}</p>
      </div>
      <div className="vocabulary-toolbar">
        <div className="filter-scroll" aria-label={copy.category}>
          <button className={category === 'all' ? 'active' : ''} onClick={() => filter('all', level)} type="button">{copy.allTopics}</button>
          {vocabularyLibraryCategories.map((item) => <button key={item.id} className={category === item.id ? 'active' : ''} onClick={() => filter(item.id, level)} type="button"><Icon name={item.icon} size={15} />{item.title[language]}</button>)}
        </div>
        <div className="level-filter" aria-label="Sprachniveau">
          {(['all', 'A1', 'A2', 'B1'] as const).map((item) => <button key={item} className={level === item ? 'active' : ''} onClick={() => filter(category, item)} type="button">{item === 'all' ? copy.allLevels : item}</button>)}
        </div>
      </div>
      <div className="vocabulary-progress">
        <div><strong>{knownInSet}</strong><span>{copy.known}</span></div>
        <span className="vocabulary-progress-bar"><i style={{ width: `${entries.length ? (knownInSet / entries.length) * 100 : 0}%` }} /></span>
        <div><strong>{Math.max(0, entries.length - knownInSet)}</strong><span>{copy.remaining}</span></div>
      </div>
      {current && (
        <article
          className={`flashcard ${revealed ? 'revealed' : ''}`}
          style={{ '--card-color': categoryMeta?.color ?? '#d38a32', '--card-soft': categoryMeta?.softColor ?? '#fff0d8' } as React.CSSProperties}
        >
          <div className="flashcard-meta">
            <span>{current.level}</span>
            <span>{copy[current.kind]}</span>
            <button onClick={() => speakGerman(current.german)} aria-label={ui[language].listen} type="button"><Icon name="volume" size={19} /></button>
          </div>
          <button className="flashcard-content" onClick={() => setRevealed((value) => !value)} type="button">
            <span className="flashcard-german">{current.german}</span>
            {revealed ? (
              <span className="flashcard-translation">{current.translation[language]}</span>
            ) : (
              <span className="reveal-hint"><Icon name="swap" size={17} />{copy.tapToReveal}</span>
            )}
          </button>
          <div className="flashcard-example">
            <span>{copy.example}</span>
            <button onClick={() => speakGerman(current.example.german)} type="button">{current.example.german}<Icon name="volume" size={15} /></button>
            {revealed && <p>{current.example.translation[language]}</p>}
          </div>
          <div className="flashcard-actions">
            <button className="secondary-action" onClick={() => moveToNext(false)} type="button"><Icon name="repeat" size={17} />{copy.needsPractice}</button>
            <button className="known-action" onClick={() => moveToNext(true)} type="button"><Icon name="check" size={17} />{copy.gotIt}</button>
          </div>
        </article>
      )}
      <div className="vocabulary-count">{index % Math.max(entries.length, 1) + 1} / {entries.length}</div>
      <div className="library-summary">
        {vocabularyLibraryCategories.map((item) => {
          const count = vocabularyLibrary.filter((entry) => entry.category === item.id).length
          return <button key={item.id} onClick={() => filter(item.id, 'all')} className={category === item.id ? 'selected' : ''} type="button"><span style={{ color: item.color, background: item.softColor }}><Icon name={item.icon} size={18} /></span><strong>{item.title[language]}</strong><i>{count}</i></button>
        })}
      </div>
    </section>
  )
}

function App() {
  const [language, setLanguage] = useState<Language | null>(readLanguage)
  const [progress, setProgress] = useState<Progress>(() => ({ ...emptyProgress, ...readLocal('deindeutsch-progress', emptyProgress) }))
  const [tab, setTab] = useState<Tab>('learn')
  const [activeTopic, setActiveTopic] = useState<string | null>(null)
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null)
  const [practiceQuestions, setPracticeQuestions] = useState<Question[] | null>(null)
  const [activeScenario, setActiveScenario] = useState<Scenario | null>(null)
  const [settingsOpen, setSettingsOpen] = useState(false)

  const t = ui[language ?? 'ru']

  useEffect(() => {
    if (language) {
      localStorage.setItem('deindeutsch-language', language)
      document.documentElement.lang = language
      document.title = `${appName(language)}.DE — Deutsch lernen`
    }
  }, [language])

  useEffect(() => {
    localStorage.setItem('deindeutsch-progress', JSON.stringify(progress))
  }, [progress])

  const completeQuiz = (correct: number, total: number, lessonId?: string) => {
    setProgress((current) => {
      const lessons = lessonId && !current.lessons.includes(lessonId) ? [...current.lessons, lessonId] : current.lessons
      const date = todayKey()
      const studyDates = current.studyDates.includes(date) ? current.studyDates : [...current.studyDates, date]
      return {
        ...current,
        xp: current.xp + correct * 10,
        correct: current.correct + correct,
        answers: current.answers + total,
        lessons,
        studyDates,
        dailySteps: { ...current.dailySteps, [date]: (current.dailySteps?.[date] ?? 0) + 1 },
      }
    })
  }

  const completeScenario = (correct: number, total: number, scenarioId: string) => {
    setProgress((current) => ({
      ...current,
      xp: current.xp + correct * 15,
      correct: current.correct + correct,
      answers: current.answers + total,
      scenarios: current.scenarios.includes(scenarioId) ? current.scenarios : [...current.scenarios, scenarioId],
      studyDates: current.studyDates.includes(todayKey()) ? current.studyDates : [...current.studyDates, todayKey()],
      dailySteps: { ...current.dailySteps, [todayKey()]: (current.dailySteps?.[todayKey()] ?? 0) + 1 },
    }))
  }

  const resetProgress = () => {
    if (!window.confirm(t.resetConfirm)) return
    setProgress(emptyProgress)
  }

  const markVocabulary = (id: string, learned: boolean) => {
    setProgress((current) => ({
      ...current,
      saved: learned ? (current.saved.includes(id) ? current.saved : [...current.saved, id]) : current.saved.filter((savedId) => savedId !== id),
    }))
  }

  const startPractice = () => {
    const shuffled = [...allQuestions].sort(() => Math.random() - 0.5).slice(0, 5)
    setPracticeQuestions(shuffled)
  }

  const accuracy = progress.answers ? Math.round((progress.correct / progress.answers) * 100) : 0
  const level = progress.xp >= 600 ? 'B1' : progress.xp >= 200 ? 'A2' : 'A1'
  const streak = currentStreak(progress.studyDates)
  const selectedTopic = topics.find((topic) => topic.id === activeTopic)
  const nextLesson = topics.flatMap((topic) => topic.lessons).find((lesson) => !progress.lessons.includes(lesson.id)) ?? topics[0].lessons[0]
  const todayLessons = Math.min(progress.dailySteps?.[todayKey()] ?? 0, 3)
  const completedCount = progress.lessons.length
  const totalLessons = topics.reduce((sum, topic) => sum + topic.lessons.length, 0)

  const tabItems = useMemo<Array<{ id: Tab; icon: 'home' | 'book' | 'practice' | 'message' | 'chart'; label: string }>>(() => [
    { id: 'learn', icon: 'home', label: t.learn },
    { id: 'vocabulary', icon: 'book', label: featureTranslations[language ?? 'ru'].vocabulary },
    { id: 'practice', icon: 'practice', label: t.practice },
    { id: 'inbox', icon: 'message', label: featureTranslations[language ?? 'ru'].inbox },
    { id: 'progress', icon: 'chart', label: t.progress },
  ], [language, t.learn, t.practice, t.progress])

  if (!language) return <Onboarding onComplete={setLanguage} />

  if (activeLesson) {
    return <QuestionFlow key={activeLesson.id} title={activeLesson.title[language]} questions={activeLesson.questions} language={language} onClose={() => setActiveLesson(null)} onComplete={(correct, total) => completeQuiz(correct, total, activeLesson.id)} />
  }

  if (practiceQuestions) {
    return <QuestionFlow key={practiceQuestions.map((question) => question.id).join('-')} title={t.practiceTitle} questions={practiceQuestions} language={language} onClose={() => setPracticeQuestions(null)} onComplete={completeQuiz} />
  }

  if (activeScenario) {
    return <ScenarioFlow key={activeScenario.id} scenario={activeScenario} language={language} onClose={() => setActiveScenario(null)} onComplete={(correct, total) => completeScenario(correct, total, activeScenario.id)} />
  }

  return (
    <div className="app-shell">
      <div className="desktop-glow" />
      <header className="topbar">
        <button className="brand" onClick={() => { setTab('learn'); setActiveTopic(null) }} type="button">
          <Brand language={language} />
        </button>
        <div className="topbar-actions">
          <span className="streak-pill"><Icon name="flame" size={16} /><strong>{streak}</strong></span>
          <button className="icon-button" onClick={() => setSettingsOpen(true)} aria-label={t.settings} type="button"><Icon name="settings" size={20} /></button>
        </div>
      </header>

      <main className="main-content">
        {tab === 'learn' && !selectedTopic && (
          <>
            <section className="hero-section">
              <div className="hero-copy">
                <span className="eyebrow">{t.greeting}</span>
                <h1>{t.subtitle}</h1>
                <div className="daily-goal">
                  <span className="daily-icon"><Icon name="target" size={21} /></span>
                  <div><strong>{t.dailyGoal}</strong><span>{language === 'ru' ? `${todayLessons} из 3 шагов выполнено` : `${todayLessons} з 3 кроків виконано`}</span></div>
                  <div className="goal-dots">{[0, 1, 2].map((value) => <i key={value} className={value < todayLessons ? 'done' : ''} />)}</div>
                </div>
              </div>
              <div className="continue-card">
                <div className="continue-visual">
                  <span className="visual-ring ring-one" />
                  <span className="visual-ring ring-two" />
                  <div><Icon name="book" size={38} /></div>
                </div>
                <div className="continue-content">
                  <span className="level-tag">{nextLesson.level}</span>
                  <h2>{nextLesson.title[language]}</h2>
                  <p>{nextLesson.questions.length} {t.question.toLowerCase()} · {nextLesson.minutes} {t.minutes}</p>
                  <button className="primary-button" onClick={() => setActiveLesson(nextLesson)} type="button">{t.continue}<Icon name="arrow" size={18} /></button>
                </div>
              </div>
            </section>
            <section className="content-section">
              <div className="section-heading"><div><p className="eyebrow">{t.library}</p><h2>{t.yourPath}</h2></div><span>{completedCount}/{totalLessons} {t.completed}</span></div>
              <p className="section-note">{t.changeAnytime}</p>
              <div className="topic-list">{topics.map((topic) => <TopicCard key={topic.id} topic={topic} progress={progress} language={language} onOpen={() => setActiveTopic(topic.id)} />)}</div>
            </section>
          </>
        )}

        {tab === 'learn' && selectedTopic && (
          <section className="topic-detail">
            <button className="back-button" onClick={() => setActiveTopic(null)} type="button"><Icon name="arrow" size={18} />{t.back}</button>
            <div className="topic-detail-hero" style={{ '--topic': selectedTopic.color, '--topic-soft': selectedTopic.softColor } as React.CSSProperties}>
              <span className="topic-icon large"><Icon name={selectedTopic.icon} size={34} /></span>
              <div><span className="level-tag">{selectedTopic.lessons[0].level}</span><h1>{selectedTopic.title[language]}</h1><p>{selectedTopic.description[language]}</p></div>
            </div>
            <div className="topic-lessons">
              <div className="section-heading"><h2>{t.lessons}</h2><span>{selectedTopic.lessons.filter((lesson) => progress.lessons.includes(lesson.id)).length}/{selectedTopic.lessons.length}</span></div>
              {selectedTopic.lessons.map((lesson) => <LessonCard key={lesson.id} lesson={lesson} language={language} completed={progress.lessons.includes(lesson.id)} onOpen={() => setActiveLesson(lesson)} />)}
            </div>
          </section>
        )}

        {tab === 'vocabulary' && (
          <VocabularyPage language={language} known={progress.saved} onMarkKnown={markVocabulary} />
        )}

        {tab === 'practice' && (
          <section className="practice-page">
            <div className="page-intro">
              <span className="page-icon"><Icon name="practice" size={35} /></span>
              <p className="eyebrow">{t.offlineReady}</p>
              <h1>{t.practiceTitle}</h1>
              <p>{t.practiceText}</p>
            </div>
            <div className="practice-feature">
              <div className="practice-card-art">
                <span><Icon name="grammar" size={31} /></span>
                <span><Icon name="headphones" size={31} /></span>
                <span><Icon name="message" size={31} /></span>
              </div>
              <div><strong>5 {t.question.toLowerCase()}</strong><h2>{language === 'ru' ? 'Смешанная тренировка' : 'Змішане тренування'}</h2><p>{language === 'ru' ? 'Случайные задания из всех тем. Каждый раз новый набор.' : 'Випадкові завдання з усіх тем. Щоразу новий набір.'}</p></div>
              <button className="primary-button full-button" onClick={startPractice} type="button">{t.startPractice}<Icon name="play" size={18} /></button>
            </div>
            <div className="practice-tip">
              <Icon name="shield" size={22} />
              <div><strong>{t.privacyTitle}</strong><p>{t.privacyText}</p></div>
            </div>
            <div className="skill-grid">
              {topics.slice(0, 4).map((topic) => <button key={topic.id} onClick={() => { setTab('learn'); setActiveTopic(topic.id) }} type="button"><Icon name={topic.icon} size={21} /><span>{topic.title[language]}</span><Icon name="chevron" size={16} /></button>)}
            </div>
          </section>
        )}

        {tab === 'inbox' && (
          <section className="inbox-page">
            <div className="page-intro compact-intro">
              <span className="page-icon coral"><Icon name="message" size={35} /></span>
              <p className="eyebrow">A1 · A2 · B1</p>
              <h1>{t.inboxTitle}</h1>
              <p>{t.inboxText}</p>
            </div>
            <div className="scenario-list">
              {scenarios.map((scenario) => (
                <button className="scenario-card" key={scenario.id} onClick={() => setActiveScenario(scenario)} type="button">
                  <span className={`scenario-type ${scenario.type}`}><Icon name={scenario.type === 'chat' ? 'message' : 'mail'} size={22} /></span>
                  <span className="scenario-card-copy"><span>{scenario.type === 'chat' ? t.chat : t.email} · {scenario.steps.filter((step) => step.from === 'prompt').length} {t.question.toLowerCase()}</span><strong>{scenario.title[language]}</strong><p>{scenario.contact}</p></span>
                  <span className="scenario-arrow">{progress.scenarios.includes(scenario.id) ? <Icon name="check" size={18} /> : <Icon name="chevron" size={18} />}</span>
                </button>
              ))}
            </div>
            <div className="communication-note"><Icon name="headphones" size={20} /><span>{language === 'ru' ? 'Все ответы можно прослушать прямо в ситуации.' : 'Усі відповіді можна прослухати прямо в ситуації.'}</span></div>
          </section>
        )}

        {tab === 'progress' && (
          <section className="progress-page">
            <div className="progress-header">
              <div className="page-intro compact-intro">
                <p className="eyebrow">{t.progressTitle}</p>
                <h1>{t.progressText}</h1>
              </div>
              <div className="level-card"><div className="level-ring"><strong>{level}</strong><span>{t.level}</span></div><div><strong>{progress.xp}</strong><span>{t.xp}</span></div></div>
            </div>
            <div className="stat-grid">
              <div><span className="stat-icon flame"><Icon name="flame" size={22} /></span><strong>{streak}</strong><span>{t.days}</span></div>
              <div><span className="stat-icon target"><Icon name="target" size={22} /></span><strong>{accuracy}%</strong><span>{t.accuracy}</span></div>
              <div><span className="stat-icon book"><Icon name="book" size={22} /></span><strong>{completedCount}</strong><span>{t.completedLessons}</span></div>
            </div>
            <div className="progress-section">
              <h2>{t.byTopic}</h2>
              {topics.map((topic) => {
                const completed = topic.lessons.filter((lesson) => progress.lessons.includes(lesson.id)).length
                const percent = Math.round(completed / topic.lessons.length * 100)
                return <div className="progress-row" key={topic.id}><span className="progress-topic-icon" style={{ color: topic.color, background: topic.softColor }}><Icon name={topic.icon} size={19} /></span><div><div className="progress-row-label"><strong>{topic.title[language]}</strong><span>{completed}/{topic.lessons.length}</span></div><div className="wide-progress"><span style={{ width: `${percent}%`, background: topic.color }} /></div></div></div>
              })}
            </div>
            <button className="settings-card" onClick={() => setSettingsOpen(true)} type="button"><span><Icon name="settings" size={21} /></span><div><strong>{t.settings}</strong><p>{t.language}: {language === 'ru' ? t.russian : t.ukrainian}</p></div><Icon name="chevron" size={18} /></button>
          </section>
        )}
      </main>

      <nav className="bottom-nav" aria-label="Navigation">
        {tabItems.map((item) => <button className={tab === item.id ? 'active' : ''} key={item.id} onClick={() => { setTab(item.id); setActiveTopic(null) }} type="button"><span className="nav-icon"><Icon name={item.icon} size={22} /></span><span>{item.label}</span></button>)}
      </nav>

      {settingsOpen && (
        <div className="modal-backdrop" onMouseDown={(event) => event.currentTarget === event.target && setSettingsOpen(false)}>
          <section className="settings-modal" role="dialog" aria-modal="true" aria-label={t.settings}>
            <div className="modal-heading"><h2>{t.settings}</h2><button className="icon-button" onClick={() => setSettingsOpen(false)} aria-label={t.back} type="button"><Icon name="close" size={20} /></button></div>
            <div className="setting-label"><Icon name="message" size={20} /><div><strong>{t.language}</strong><span>{language === 'ru' ? 'Интерфейс и подсказки' : 'Інтерфейс і підказки'}</span></div></div>
            <LanguagePicker compact language={language} onChange={setLanguage} />
            <div className="privacy-card"><Icon name="lock" size={22} /><div><strong>{t.privacyTitle}</strong><p>{t.privacyText}</p></div></div>
            <button className="reset-button" onClick={resetProgress} type="button"><Icon name="repeat" size={17} />{t.reset}</button>
          </section>
        </div>
      )}
    </div>
  )
}

export default App
