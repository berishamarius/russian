import type { Language } from '../types'

export type TranslationKey =
  | 'learn'
  | 'vocabulary'
  | 'practice'
  | 'inbox'
  | 'progress'
  | 'wordsTitle'
  | 'wordsSubtitle'
  | 'allTopics'
  | 'allLevels'
  | 'word'
  | 'phrase'
  | 'sentence'
  | 'tapToReveal'
  | 'gotIt'
  | 'needsPractice'
  | 'category'
  | 'known'
  | 'remaining'
  | 'example'

export type TranslationMap = Record<TranslationKey, string>
export type I18n = Record<Language, TranslationMap>

export const featureTranslations: I18n = {
  ru: {
    learn: 'Учиться',
    vocabulary: 'Слова',
    practice: 'Практика',
    inbox: 'Диалоги',
    progress: 'Прогресс',
    wordsTitle: 'Слова и живые фразы',
    wordsSubtitle: 'Учите то, что действительно встречается в повседневной жизни, работе и поездках.',
    allTopics: 'Все темы',
    allLevels: 'Все уровни',
    word: 'Слово',
    phrase: 'Фраза',
    sentence: 'Предложение',
    tapToReveal: 'Нажмите, чтобы увидеть перевод',
    gotIt: 'Запомнил(а)',
    needsPractice: 'Ещё потренировать',
    category: 'Тема',
    known: 'освоено',
    remaining: 'осталось',
    example: 'Пример в контексте',
  },
  uk: {
    learn: 'Вчитися',
    vocabulary: 'Слова',
    practice: 'Практика',
    inbox: 'Діалоги',
    progress: 'Прогрес',
    wordsTitle: 'Слова та живі фрази',
    wordsSubtitle: 'Вивчайте те, що справді трапляється в повсякденному житті, на роботі та в подорожах.',
    allTopics: 'Усі теми',
    allLevels: 'Усі рівні',
    word: 'Слово',
    phrase: 'Фраза',
    sentence: 'Речення',
    tapToReveal: 'Натисніть, щоб побачити переклад',
    gotIt: 'Запам’ятав(ла)',
    needsPractice: 'Ще попрактикувати',
    category: 'Тема',
    known: 'опановано',
    remaining: 'залишилося',
    example: 'Приклад у контексті',
  },
}

export function translate(language: Language, key: TranslationKey) {
  return featureTranslations[language][key]
}
