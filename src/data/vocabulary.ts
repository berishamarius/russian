import type { IconName, Language, Localized } from '../types'
import { extendedVocabulary, extendedVocabularyCategories } from './extendedVocabulary.ts'

export type VocabularyLevel = 'A1' | 'A2' | 'B1'
export type VocabularyKind = 'word' | 'phrase' | 'sentence'

export type VocabularyCategory = {
  id: string
  title: Localized
  icon: IconName
  color: string
  softColor: string
}

export type VocabularyEntry = {
  id: string
  german: string
  pronunciation?: string
  translation: Localized
  example: {
    german: string
    translation: Localized
  }
  category: string
  level: VocabularyLevel
  kind: VocabularyKind
  tags: string[]
}

type Row = [german: string, ru: string, uk: string, exampleGerman: string, exampleRu: string, exampleUk: string]

const loc = (ru: string, uk: string): Localized => ({ ru, uk })

export const vocabularyCategories: VocabularyCategory[] = [
  { id: 'life', title: loc('Повседневная жизнь', 'Повсякденне життя'), icon: 'home', color: '#4d8e75', softColor: '#e1f1e8' },
  { id: 'people', title: loc('Люди и общение', 'Люди та спілкування'), icon: 'hand', color: '#df755b', softColor: '#fce7e1' },
  { id: 'city', title: loc('Город и дорога', 'Місто та дорога'), icon: 'plane', color: '#347f9c', softColor: '#dff2f9' },
  { id: 'food', title: loc('Еда и покупки', 'Їжа та покупки'), icon: 'practice', color: '#d38a32', softColor: '#fff0d8' },
  { id: 'work', title: loc('Работа и службы', 'Робота та служби'), icon: 'briefcase', color: '#7669c9', softColor: '#ece9fb' },
  { id: 'communication', title: loc('Почта и переписка', 'Пошта та листування'), icon: 'mail', color: '#c55c81', softColor: '#f8e3eb' },
  { id: 'grammar', title: loc('Важная грамматика', 'Важлива граматика'), icon: 'grammar', color: '#347f9c', softColor: '#dff2f9' },
  { id: 'health', title: loc('Здоровье', 'Здоров’я'), icon: 'shield', color: '#4d8e75', softColor: '#e1f1e8' },
]

const rows: Record<string, Row[]> = {
  life: [
    ['das Haus', 'дом', 'будинок', 'Das Haus ist alt.', 'Дом старый.', 'Будинок старий.'],
    ['die Wohnung', 'квартира', 'квартира', 'Ich wohne in einer kleinen Wohnung.', 'Я живу в маленькой квартире.', 'Я живу в маленькій квартирі.'],
    ['das Zimmer', 'комната', 'кімната', 'Mein Zimmer ist hell.', 'Моя комната светлая.', 'Моя кімната світла.'],
    ['die Tür', 'дверь', 'двері', 'Bitte schließen Sie die Tür.', 'Пожалуйста, закройте дверь.', 'Будь ласка, зачиніть двері.'],
    ['das Fenster', 'окно', 'вікно', 'Das Fenster ist offen.', 'Окно открыто.', 'Вікно відчинено.'],
    ['der Schlüssel', 'ключ', 'ключ', 'Ich habe meinen Schlüssel verloren.', 'Я потерял свой ключ.', 'Я загубив свій ключ.'],
    ['die Miete', 'арендная плата', 'орендна плата', 'Die Miete ist diesen Monat höher.', 'В этом месяце арендная плата выше.', 'Цього місяця орендна плата вища.'],
    ['der Nachbar', 'сосед', 'сусід', 'Mein Nachbar ist sehr freundlich.', 'Мой сосед очень дружелюбный.', 'Мій сусід дуже привітний.'],
    ['aufstehen', 'вставать', 'вставати', 'Ich stehe um sieben Uhr auf.', 'Я встаю в семь часов.', 'Я встаю о сьомій.'],
    ['aufwachen', 'просыпаться', 'прокидатися', 'Ich wache früh auf.', 'Я просыпаюсь рано.', 'Я прокидаюсь рано.'],
    ['schlafen', 'спать', 'спати', 'Das Kind schläft schon.', 'Ребёнок уже спит.', 'Дитина вже спить.'],
    ['kochen', 'готовить', 'готувати', 'Heute koche ich Suppe.', 'Сегодня я готовлю суп.', 'Сьогодні я готую суп.'],
    ['putzen', 'чистить, убирать', 'чистити, прибирати', 'Ich putze jeden Samstag die Wohnung.', 'Я убираю квартиру каждую субботу.', 'Я прибираю квартиру щосуботи.'],
    ['einkaufen', 'делать покупки', 'робити покупки', 'Ich kaufe nach der Arbeit ein.', 'Я делаю покупки после работы.', 'Я роблю покупки після роботи.'],
    ['anrufen', 'звонить по телефону', 'телефонувати', 'Ich rufe dich heute Abend an.', 'Я позвоню тебе сегодня вечером.', 'Я зателефоную тобі сьогодні ввечері.'],
    ['der Morgen', 'утро', 'ранок', 'Der Morgen beginnt ruhig.', 'Утро начинается спокойно.', 'Ранок починається спокійно.'],
    ['der Abend', 'вечер', 'вечір', 'Am Abend lese ich.', 'Вечером я читаю.', 'Увечері я читаю.'],
    ['heute', 'сегодня', 'сьогодні', 'Heute habe ich viel zu tun.', 'Сегодня у меня много дел.', 'Сьогодні я маю багато справ.'],
    ['morgen', 'завтра', 'завтра', 'Morgen bin ich zu Hause.', 'Завтра я буду дома.', 'Завтра я буду вдома.'],
    ['gestern', 'вчера', 'вчора', 'Gestern war ich im Park.', 'Вчера я был в парке.', 'Учора я був у парку.'],
    ['Es ist schon spät.', 'Уже поздно.', 'Вже пізно.', 'Es ist schon spät. Ich gehe jetzt schlafen.', 'Уже поздно. Я ложусь спать.', 'Вже пізно. Я лягаю спати.'],
    ['Ich bin gleich zurück.', 'Я скоро вернусь.', 'Я скоро повернуся.', 'Ich bin in zehn Minuten gleich zurück.', 'Я вернусь через десять минут.', 'Я повернуся за десять хвилин.'],
    ['Kannst du mir helfen?', 'Ты можешь мне помочь?', 'Ти можеш мені допомогти?', 'Kannst du mir mit der Tasche helfen?', 'Ты можешь помочь мне с сумкой?', 'Ти можеш допомогти мені із сумкою?'],
    ['Das macht nichts.', 'Ничего страшного.', 'Нічого страшного.', 'Entschuldigung! – Das macht nichts.', 'Извините! — Ничего страшного.', 'Вибачте! — Нічого страшного.'],
  ],
  people: [
    ['der Mann', 'мужчина; муж', 'чоловік', 'Der Mann wartet draußen.', 'Мужчина ждёт снаружи.', 'Чоловік чекає надворі.'],
    ['die Frau', 'женщина; жена', 'жінка; дружина', 'Die Frau spricht Deutsch.', 'Женщина говорит по-немецки.', 'Жінка говорить німецькою.'],
    ['das Kind', 'ребёнок', 'дитина', 'Das Kind spielt im Garten.', 'Ребёнок играет в саду.', 'Дитина грає у саду.'],
    ['die Eltern', 'родители', 'батьки', 'Meine Eltern leben in Kiew.', 'Мои родители живут в Киеве.', 'Мої батьки живуть у Києві.'],
    ['der Freund', 'друг', 'друг', 'Mein Freund heißt Daniel.', 'Моего друга зовут Даниэль.', 'Мого друга звати Даніель.'],
    ['die Freundin', 'подруга; девушка', 'подруга; дівчина', 'Meine Freundin lernt viel.', 'Моя подруга много учится.', 'Моя подруга багато вчиться.'],
    ['die Familie', 'семья', 'сім’я', 'Meine Familie ist wichtig für mich.', 'Моя семья важна для меня.', 'Моя сім’я важлива для мене.'],
    ['jung', 'молодой', 'молодий', 'Sie ist jung und sportlich.', 'Она молодая и спортивная.', 'Вона молода й спортивна.'],
    ['alt', 'старый', 'старий', 'Dieses Gebäude ist alt.', 'Это здание старое.', 'Ця будівля стара.'],
    ['freundlich', 'дружелюбный', 'дружній', 'Die Lehrerin ist freundlich.', 'Учительница дружелюбная.', 'Вчителька дружня.'],
    ['kennen', 'знать, быть знакомым', 'знати, бути знайомим', 'Ich kenne diesen Mann.', 'Я знаю этого мужчину.', 'Я знаю цього чоловіка.'],
    ['mögen', 'любить, нравиться', 'любити, подобатися', 'Ich mag gute Musik.', 'Я люблю хорошую музыку.', 'Я люблю гарну музику.'],
    ['sprechen', 'говорить', 'говорити', 'Sprechen Sie bitte langsam.', 'Говорите, пожалуйста, медленно.', 'Говоріть, будь ласка, повільно.'],
    ['fragen', 'спрашивать', 'запитувати', 'Darf ich etwas fragen?', 'Можно кое-что спросить?', 'Можна дещо запитати?'],
    ['verstehen', 'понимать', 'розуміти', 'Ich verstehe das nicht.', 'Я этого не понимаю.', 'Я цього не розумію.'],
    ['Wie heißen Sie?', 'Как вас зовут?', 'Як вас звати?', 'Guten Tag. Wie heißen Sie?', 'Добрый день. Как вас зовут?', 'Добрий день. Як вас звати?'],
    ['Woher kommen Sie?', 'Откуда вы?', 'Звідки ви?', 'Woher kommen Sie ursprünglich?', 'Откуда вы родом?', 'Звідки ви родом?'],
    ['Freut mich!', 'Приятно познакомиться!', 'Приємно познайомитися!', 'Ich bin Anna. – Freut mich!', 'Я Анна. — Приятно познакомиться!', 'Я Анна. — Приємно познайомитися!'],
    ['Wie geht es Ihnen?', 'Как у вас дела?', 'Як у вас справи?', 'Hallo, wie geht es Ihnen heute?', 'Здравствуйте, как у вас сегодня дела?', 'Вітаю, як у вас сьогодні справи?'],
    ['Mir geht es gut.', 'У меня всё хорошо.', 'У мене все добре.', 'Danke, mir geht es gut.', 'Спасибо, у меня всё хорошо.', 'Дякую, у мене все добре.'],
    ['Können Sie das wiederholen?', 'Вы можете это повторить?', 'Ви можете це повторити?', 'Können Sie den letzten Satz wiederholen?', 'Вы можете повторить последнее предложение?', 'Ви можете повторити останнє речення?'],
    ['Ich spreche ein bisschen Deutsch.', 'Я немного говорю по-немецки.', 'Я трохи говорю німецькою.', 'Entschuldigung, ich spreche ein bisschen Deutsch.', 'Извините, я немного говорю по-немецки.', 'Вибачте, я трохи говорю німецькою.'],
    ['Bitte sprechen Sie langsam.', 'Пожалуйста, говорите медленно.', 'Будь ласка, говоріть повільно.', 'Bitte sprechen Sie etwas langsamer.', 'Пожалуйста, говорите немного медленнее.', 'Будь ласка, говоріть трохи повільніше.'],
  ],
  city: [
    ['die Stadt', 'город', 'місто', 'Die Stadt ist nicht groß.', 'Город небольшой.', 'Місто невелике.'],
    ['die Straße', 'улица', 'вулиця', 'Wir wohnen in dieser Straße.', 'Мы живём на этой улице.', 'Ми живемо на цій вулиці.'],
    ['der Bahnhof', 'вокзал', 'вокзал', 'Der Bahnhof ist links.', 'Вокзал находится слева.', 'Вокзал ліворуч.'],
    ['der Flughafen', 'аэропорт', 'аеропорт', 'Wir fahren zum Flughafen.', 'Мы едем в аэропорт.', 'Ми їдемо до аеропорту.'],
    ['die Haltestelle', 'остановка', 'зупинка', 'Die Haltestelle ist gegenüber.', 'Остановка напротив.', 'Зупинка навпроти.'],
    ['der Bus', 'автобус', 'автобус', 'Der Bus kommt um acht.', 'Автобус приезжает в восемь.', 'Автобус приїжджає о восьмій.'],
    ['der Zug', 'поезд', 'потяг', 'Der Zug hat Verspätung.', 'Поезд опаздывает.', 'Потяг запізнюється.'],
    ['das Fahrrad', 'велосипед', 'велосипед', 'Ich fahre mit dem Fahrrad.', 'Я езжу на велосипеде.', 'Я їжджу велосипедом.'],
    ['zu Fuß', 'пешком', 'пішки', 'Ich gehe zu Fuß zur Arbeit.', 'Я иду на работу пешком.', 'Я йду на роботу пішки.'],
    ['links', 'налево; слева', 'ліворуч', 'Biegen Sie links ab.', 'Поверните налево.', 'Поверніть ліворуч.'],
    ['rechts', 'направо; справа', 'праворуч', 'Die Bank ist rechts.', 'Банк справа.', 'Банк праворуч.'],
    ['geradeaus', 'прямо', 'прямо', 'Gehen Sie geradeaus.', 'Идите прямо.', 'Йдіть прямо.'],
    ['weit', 'далеко', 'далеко', 'Ist es weit von hier?', 'Это далеко отсюда?', 'Це далеко звідси?'],
    ['nah', 'близко', 'близько', 'Der Supermarkt ist ganz nah.', 'Супермаркет совсем близко.', 'Супермаркет зовсім близько.'],
    ['die Fahrkarte', 'билет на транспорт', 'квиток на транспорт', 'Ich kaufe eine Fahrkarte.', 'Я покупаю проездной билет.', 'Я купую проїзний квиток.'],
    ['umsteigen', 'пересаживаться', 'пересідати', 'Sie müssen hier umsteigen.', 'Вам нужно здесь пересесть.', 'Вам потрібно тут пересісти.'],
    ['einsteigen', 'садиться в транспорт', 'сідати в транспорт', 'Bitte vorne einsteigen.', 'Пожалуйста, входите спереди.', 'Будь ласка, сідайте спереду.'],
    ['aussteigen', 'выходить из транспорта', 'виходити з транспорту', 'Ich steige am Markt aus.', 'Я выхожу у рынка.', 'Я виходжу біля ринку.'],
    ['die Abfahrt', 'отправление', 'відправлення', 'Die Abfahrt ist um 16 Uhr.', 'Отправление в 16:00.', 'Відправлення о 16:00.'],
    ['die Ankunft', 'прибытие', 'прибуття', 'Die Ankunft verzögert sich.', 'Прибытие задерживается.', 'Прибуття затримується.'],
    ['Wo ist der Bahnhof?', 'Где вокзал?', 'Де вокзал?', 'Entschuldigung, wo ist der Bahnhof?', 'Извините, где вокзал?', 'Вибачте, де вокзал?'],
    ['Wie komme ich zum Zentrum?', 'Как мне добраться до центра?', 'Як мені дістатися до центру?', 'Können Sie mir sagen, wie ich zum Zentrum komme?', 'Вы можете подсказать, как добраться до центра?', 'Ви можете підказати, як дістатися до центру?'],
    ['Das ist nicht weit von hier.', 'Это недалеко отсюда.', 'Це недалеко звідси.', 'Das ist nicht weit von hier, etwa zehn Minuten.', 'Это недалеко отсюда, примерно десять минут.', 'Це недалеко звідси, приблизно десять хвилин.'],
  ],
  food: [
    ['das Brot', 'хлеб', 'хліб', 'Das Brot ist frisch.', 'Хлеб свежий.', 'Хліб свіжий.'],
    ['das Wasser', 'вода', 'вода', 'Ich hätte gern ein Wasser.', 'Я хотел бы воды.', 'Я хотів би води.'],
    ['der Kaffee', 'кофе', 'кава', 'Der Kaffee ist heiß.', 'Кофе горячий.', 'Кава гаряча.'],
    ['der Tee', 'чай', 'чай', 'Möchten Sie Tee oder Kaffee?', 'Вы хотите чай или кофе?', 'Ви бажаєте чай чи каву?'],
    ['die Milch', 'молоко', 'молоко', 'Der Kaffee kommt mit Milch.', 'Кофе с молоком.', 'Кава з молоком.'],
    ['der Apfel', 'яблоко', 'яблуко', 'Ich esse einen Apfel.', 'Я ем яблоко.', 'Я їм яблуко.'],
    ['das Gemüse', 'овощи', 'овочі', 'Ich kaufe frisches Gemüse.', 'Я покупаю свежие овощи.', 'Я купую свіжі овочі.'],
    ['das Obst', 'фрукты', 'фрукти', 'Obst ist heute im Angebot.', 'Фрукты сегодня по акции.', 'Фрукти сьогодні зі знижкою.'],
    ['das Fleisch', 'мясо', 'м’ясо', 'Ich esse kein Fleisch.', 'Я не ем мясо.', 'Я не їм м’яса.'],
    ['vegetarisch', 'вегетарианский', 'вегетаріанський', 'Gibt es etwas Vegetarisches?', 'Есть что-нибудь вегетарианское?', 'Є щось вегетаріанське?'],
    ['die Speisekarte', 'меню', 'меню', 'Die Speisekarte, bitte.', 'Меню, пожалуйста.', 'Меню, будь ласка.'],
    ['die Rechnung', 'счёт', 'рахунок', 'Kann ich bitte die Rechnung haben?', 'Можно мне, пожалуйста, счёт?', 'Можна мені, будь ласка, рахунок?'],
    ['bezahlen', 'платить', 'платити', 'Kann ich mit Karte bezahlen?', 'Я могу заплатить картой?', 'Я можу заплатити карткою?'],
    ['das Bargeld', 'наличные', 'готівка', 'Ich habe kein Bargeld dabei.', 'У меня с собой нет наличных.', 'У мене немає готівки із собою.'],
    ['billig', 'дешёвый', 'дешевий', 'Das Geschäft ist günstig und billig.', 'Магазин выгодный и дешёвый.', 'Магазин вигідний і дешевий.'],
    ['teuer', 'дорогой', 'дорогий', 'Das Kleid ist mir zu teuer.', 'Это платье для меня слишком дорогое.', 'Ця сукня для мене надто дорога.'],
    ['der Preis', 'цена', 'ціна', 'Der Preis stimmt nicht.', 'Цена не совпадает.', 'Ціна не збігається.'],
    ['das Angebot', 'предложение, акция', 'пропозиція, акція', 'Diese Woche ist Brot im Angebot.', 'На этой неделе хлеб по акции.', 'Цього тижня хліб зі знижкою.'],
    ['Ich hätte gern …', 'Мне бы хотелось …', 'Я хотів би …', 'Ich hätte gern einen Tee.', 'Мне бы хотелось чай.', 'Я хотів би чай.'],
    ['Ohne Zucker, bitte.', 'Без сахара, пожалуйста.', 'Без цукру, будь ласка.', 'Einen Kaffee ohne Zucker, bitte.', 'Кофе без сахара, пожалуйста.', 'Каву без цукру, будь ласка.'],
    ['Wie viel kostet das?', 'Сколько это стоит?', 'Скільки це коштує?', 'Wie viel kostet dieses Brot?', 'Сколько стоит этот хлеб?', 'Скільки коштує цей хліб?'],
    ['Ich schaue nur.', 'Я просто смотрю.', 'Я просто дивлюся.', 'Danke, ich schaue nur.', 'Спасибо, я просто смотрю.', 'Дякую, я просто дивлюся.'],
    ['Das ist lecker.', 'Это вкусно.', 'Це смачно.', 'Die Suppe ist sehr lecker.', 'Суп очень вкусный.', 'Суп дуже смачний.'],
  ],
  work: [
    ['die Arbeit', 'работа', 'робота', 'Die Arbeit beginnt um neun.', 'Работа начинается в девять.', 'Робота починається о дев’ятій.'],
    ['der Beruf', 'профессия', 'професія', 'Was ist Ihr Beruf?', 'Какая у вас профессия?', 'Яка у вас професія?'],
    ['der Kollege', 'коллега', 'колега', 'Mein Kollege hilft mir.', 'Мой коллега помогает мне.', 'Мій колега допомагає мені.'],
    ['die Chefin', 'руководительница', 'керівниця', 'Die Chefin ist heute im Büro.', 'Руководительница сегодня в офисе.', 'Керівниця сьогодні в офісі.'],
    ['das Büro', 'офис', 'офіс', 'Ich arbeite im Büro.', 'Я работаю в офисе.', 'Я працюю в офісі.'],
    ['der Termin', 'встреча; приём', 'зустріч; прийом', 'Ich habe morgen einen Termin.', 'У меня завтра встреча.', 'У мене завтра зустріч.'],
    ['die Bewerbung', 'заявление о приёме на работу', 'заява на роботу', 'Ich schicke meine Bewerbung per E-Mail.', 'Я отправляю резюме по электронной почте.', 'Я надсилаю резюме електронною поштою.'],
    ['der Lebenslauf', 'резюме; биография', 'резюме; життєпис', 'Mein Lebenslauf ist aktuell.', 'Моё резюме актуально.', 'Моє резюме актуальне.'],
    ['das Gehalt', 'зарплата', 'зарплата', 'Das Gehalt wird am Monatsersten bezahlt.', 'Зарплата выплачивается первого числа.', 'Зарплата виплачується першого числа.'],
    ['der Vertrag', 'договор', 'договір', 'Ich habe den Vertrag gelesen.', 'Я прочитал договор.', 'Я прочитав договір.'],
    ['unterschreiben', 'подписывать', 'підписувати', 'Bitte unterschreiben Sie hier.', 'Пожалуйста, подпишите здесь.', 'Будь ласка, підпишіть тут.'],
    ['bestätigen', 'подтверждать', 'підтверджувати', 'Bitte bestätigen Sie den Termin.', 'Пожалуйста, подтвердите встречу.', 'Будь ласка, підтвердьте зустріч.'],
    ['besprechen', 'обсуждать', 'обговорювати', 'Wir müssen das Problem besprechen.', 'Нам нужно обсудить проблему.', 'Нам потрібно обговорити проблему.'],
    ['erledigen', 'выполнять, улаживать', 'виконувати, вирішувати', 'Ich erledige die Aufgabe heute.', 'Я выполню задачу сегодня.', 'Я виконаю завдання сьогодні.'],
    ['die Aufgabe', 'задача, задание', 'завдання', 'Diese Aufgabe ist dringend.', 'Это срочное задание.', 'Це термінове завдання.'],
    ['die Abteilung', 'отдел', 'відділ', 'In welcher Abteilung arbeiten Sie?', 'В каком отделе вы работаете?', 'У якому відділі ви працюєте?'],
    ['das Amt', 'ведомство, служба', 'відомство, служба', 'Ich habe einen Termin beim Amt.', 'У меня встреча в ведомстве.', 'У мене зустріч у відомстві.'],
    ['der Nachweis', 'подтверждение, справка', 'підтвердження, довідка', 'Bitte bringen Sie einen Nachweis mit.', 'Пожалуйста, принесите справку.', 'Будь ласка, принесіть довідку.'],
    ['das Formular', 'форма, бланк', 'форма, бланк', 'Füllen Sie bitte das Formular aus.', 'Пожалуйста, заполните форму.', 'Будь ласка, заповніть форму.'],
    ['ausfüllen', 'заполнять', 'заповнювати', 'Ich fülle das Formular aus.', 'Я заполняю форму.', 'Я заповнюю форму.'],
    ['Könnten Sie mir weiterhelfen?', 'Вы могли бы мне помочь дальше?', 'Ви могли б допомогти мені далі?', 'Könnten Sie mir bei diesem Formular weiterhelfen?', 'Вы могли бы помочь мне с этой формой?', 'Ви могли б допомогти мені із цією формою?'],
    ['Ich bin damit einverstanden.', 'Я с этим согласен.', 'Я з цим погоджуюся.', 'Ich bin mit den Bedingungen einverstanden.', 'Я согласен с условиями.', 'Я погоджуюся з умовами.'],
    ['Das kann ich bis Freitag erledigen.', 'Я могу сделать это до пятницы.', 'Я можу зробити це до п’ятниці.', 'Die Prüfung? Das kann ich bis Freitag erledigen.', 'Проверка? Я могу сделать это до пятницы.', 'Перевірка? Я можу зробити це до п’ятниці.'],
  ],
  communication: [
    ['die Nachricht', 'сообщение; новость', 'повідомлення; новина', 'Danke für Ihre Nachricht.', 'Спасибо за ваше сообщение.', 'Дякую за ваше повідомлення.'],
    ['die E-Mail', 'электронное письмо', 'електронний лист', 'Ich habe Ihre E-Mail erhalten.', 'Я получил ваше письмо.', 'Я отримав вашого листа.'],
    ['senden', 'отправлять', 'надсилати', 'Ich sende Ihnen die Datei.', 'Я отправлю вам файл.', 'Я надішлю вам файл.'],
    ['bekommen', 'получать', 'отримувати', 'Hast du meine Nachricht bekommen?', 'Ты получил моё сообщение?', 'Ти отримав моє повідомлення?'],
    ['antworten', 'отвечать', 'відповідати', 'Ich antworte morgen.', 'Я отвечу завтра.', 'Я відповім завтра.'],
    ['die Antwort', 'ответ', 'відповідь', 'Vielen Dank für Ihre Antwort.', 'Большое спасибо за ваш ответ.', 'Щиро дякую за вашу відповідь.'],
    ['dringend', 'срочно', 'терміново', 'Bitte antworten Sie dringend.', 'Пожалуйста, ответьте срочно.', 'Будь ласка, відповідайте терміново.'],
    ['wichtig', 'важный; важно', 'важливий; важливо', 'Das ist sehr wichtig.', 'Это очень важно.', 'Це дуже важливо.'],
    ['die Anlage', 'приложение к письму', 'додаток до листа', 'Die Datei ist in der Anlage.', 'Файл находится во вложении.', 'Файл у вкладенні.'],
    ['anhängen', 'прикреплять', 'прикріплювати', 'Bitte hängen Sie das Foto an.', 'Пожалуйста, прикрепите фото.', 'Будь ласка, прикріпіть фото.'],
    ['der Betreff', 'тема письма', 'тема листа', 'Der Betreff fehlt.', 'Не указана тема письма.', 'Не вказана тема листа.'],
    ['die Adresse', 'адрес', 'адреса', 'Ist Ihre Adresse noch korrekt?', 'Ваш адрес всё ещё актуальный?', 'Ваша адреса ще актуальна?'],
    ['das Passwort', 'пароль', 'пароль', 'Das Passwort ist falsch.', 'Пароль неверный.', 'Пароль неправильний.'],
    ['anmelden', 'регистрироваться, входить', 'реєструватися, входити', 'Sie können sich hier anmelden.', 'Вы можете войти здесь.', 'Ви можете увійти тут.'],
    ['öffnen', 'открывать', 'відкривати', 'Bitte öffnen Sie den Link.', 'Пожалуйста, откройте ссылку.', 'Будь ласка, відкрийте посилання.'],
    ['Sehr geehrte Frau Müller,', 'Уважаемая госпожа Мюллер,', 'Шановна пані Мюллер,', 'Sehr geehrte Frau Müller, vielen Dank für Ihre Nachricht.', 'Уважаемая госпожа Мюллер, спасибо за ваше сообщение.', 'Шановна пані Мюллер, дякую за ваше повідомлення.'],
    ['Sehr geehrter Herr Klein,', 'Уважаемый господин Кляйн,', 'Шановний пане Кляйн,', 'Sehr geehrter Herr Klein, ich melde mich wegen des Termins.', 'Уважаемый господин Кляйн, я обращаюсь по поводу встречи.', 'Шановний пане Кляйн, я звертаюся щодо зустрічі.'],
    ['Vielen Dank im Voraus.', 'Заранее спасибо.', 'Заздалегідь дякую.', 'Vielen Dank im Voraus für Ihre Hilfe.', 'Заранее спасибо за вашу помощь.', 'Заздалегідь дякую за вашу допомогу.'],
    ['Mit freundlichen Grüßen', 'С уважением', 'З повагою', 'Mit freundlichen Grüßen, Anna', 'С уважением, Анна', 'З повагою, Анна.'],
    ['Bis später!', 'До встречи позже!', 'До зустрічі пізніше!', 'Ich muss jetzt los. Bis später!', 'Мне нужно идти. До встречи позже!', 'Мені потрібно йти. До зустрічі пізніше!'],
    ['Könnten Sie mir das bestätigen?', 'Не могли бы вы подтвердить это?', 'Чи могли б ви це підтвердити?', 'Könnten Sie mir den Termin bitte bestätigen?', 'Не могли бы вы подтвердить встречу?', 'Чи могли б ви підтвердити зустріч?'],
    ['Ich schreibe dir später.', 'Я напишу тебе позже.', 'Я напишу тобі пізніше.', 'Ich bin gerade unterwegs. Ich schreibe dir später.', 'Я сейчас в дороге. Напишу тебе позже.', 'Я зараз у дорозі. Напишу тобі пізніше.'],
    ['Gibt es Neuigkeiten?', 'Есть новости?', 'Є новини?', 'Gibt es schon Neuigkeiten zu meinem Antrag?', 'Уже есть новости по моему заявлению?', 'Уже є новини щодо моєї заяви?'],
  ],
  grammar: [
    ['ich', 'я', 'я', 'Ich lerne Deutsch.', 'Я учу немецкий.', 'Я вчу німецьку.'],
    ['du', 'ты', 'ти', 'Du wohnst in Berlin.', 'Ты живёшь в Берлине.', 'Ти живеш у Берліні.'],
    ['er / sie / es', 'он / она / оно', 'він / вона / воно', 'Er arbeitet, sie lernt und es regnet.', 'Он работает, она учится, а на улице дождь.', 'Він працює, вона вчиться, а надворі дощ.'],
    ['wir', 'мы', 'ми', 'Wir verstehen die Aufgabe.', 'Мы понимаем задание.', 'Ми розуміємо завдання.'],
    ['ihr', 'вы (неформально, множество)', 'ви (неформально, множина)', 'Ihr kommt morgen.', 'Вы приходите завтра.', 'Ви приходите завтра.'],
    ['Sie', 'вы (вежливо)', 'ви (ввічливо)', 'Wie heißen Sie?', 'Как вас зовут?', 'Як вас звати?'],
    ['sein', 'быть', 'бути', 'Ich bin müde.', 'Я устал.', 'Я втомлений.'],
    ['haben', 'иметь', 'мати', 'Ich habe eine Frage.', 'У меня есть вопрос.', 'Я маю питання.'],
    ['werden', 'становиться; вспомогательный глагол будущего', 'ставати; допоміжне дієслово майбутнього', 'Es wird kälter.', 'Становится холоднее.', 'Стає холодніше.'],
    ['können', 'мочь, уметь', 'могти, уміти', 'Ich kann dir helfen.', 'Я могу тебе помочь.', 'Я можу тобі допомогти.'],
    ['müssen', 'быть должным, нужно', 'мусити, потрібно', 'Wir müssen gehen.', 'Нам нужно идти.', 'Нам потрібно йти.'],
    ['wollen', 'хотеть', 'хотіти', 'Ich will besser sprechen.', 'Я хочу лучше говорить.', 'Я хочу краще говорити.'],
    ['möchten', 'хотел бы', 'хотів би', 'Ich möchte etwas bestellen.', 'Я хотел бы что-нибудь заказать.', 'Я хотів би щось замовити.'],
    ['deshalb', 'поэтому', 'тому', 'Ich bin müde, deshalb gehe ich nach Hause.', 'Я устал, поэтому иду домой.', 'Я втомився, тому йду додому.'],
    ['obwohl', 'хотя', 'хоча', 'Ich gehe spazieren, obwohl es regnet.', 'Я иду гулять, хотя идёт дождь.', 'Я йду гуляти, хоч іде дощ.'],
    ['weil', 'потому что', 'тому що', 'Ich bleibe zu Hause, weil ich krank bin.', 'Я остаюсь дома, потому что болею.', 'Я залишаюся вдома, тому що хворію.'],
    ['der / die / das', 'артикли мужского / женского / среднего рода', 'артиклі чоловічого / жіночого / середнього роду', 'Der Tisch, die Lampe, das Haus.', 'Стол, лампа, дом.', 'Стіл, лампа, будинок.'],
    ['ein / eine / ein', 'неопределённый артикль', 'неозначений артикль', 'Ich habe ein Auto und eine Wohnung.', 'У меня есть машина и квартира.', 'Я маю автомобіль і квартиру.'],
    ['nicht', 'не', 'не', 'Das ist nicht richtig.', 'Это неправильно.', 'Це неправильно.'],
    ['kein / keine', 'никакой, отсутствующий', 'жодний, відсутній', 'Ich habe keine Zeit.', 'У меня нет времени.', 'Я не маю часу.'],
    ['Heute gehe ich einkaufen.', 'Сегодня я иду за покупками.', 'Сьогодні я йду за покупками.', 'Heute gehe ich nach der Arbeit einkaufen.', 'Сегодня после работы я иду за покупками.', 'Сьогодні після роботи я йду за покупками.'],
    ['Kannst du morgen kommen?', 'Ты можешь прийти завтра?', 'Ти можеш прийти завтра?', 'Kannst du morgen um zehn Uhr kommen?', 'Ты можешь прийти завтра в десять?', 'Ти можеш прийти завтра о десятій?'],
    ['Ich freue mich auf das Treffen.', 'Я с нетерпением жду встречи.', 'Я з нетерпінням чекаю на зустріч.', 'Ich freue mich auf das nächste Treffen.', 'Я с нетерпением жду следующей встречи.', 'Я з нетерпінням чекаю на наступну зустріч.'],
  ],
  health: [
    ['der Arzt', 'врач (мужчина)', 'лікар (чоловік)', 'Ich muss zum Arzt.', 'Мне нужно к врачу.', 'Мені потрібно до лікаря.'],
    ['die Ärztin', 'врач (женщина)', 'лікарка', 'Die Ärztin ist sehr freundlich.', 'Врач очень дружелюбная.', 'Лікарка дуже привітна.'],
    ['der Apotheker', 'фармацевт', 'фармацевт', 'Der Apotheker berät mich.', 'Фармацевт меня консультирует.', 'Фармацевт консультує мене.'],
    ['die Apotheke', 'аптека', 'аптека', 'Die Apotheke ist schon geöffnet.', 'Аптека уже открыта.', 'Аптека вже відчинена.'],
    ['krank', 'больной', 'хворий', 'Ich bin heute krank.', 'Я сегодня болею.', 'Я сьогодні хворію.'],
    ['gesund', 'здоровый', 'здоровий', 'Bleiben Sie gesund!', 'Будьте здоровы!', 'Будьте здорові!'],
    ['der Schmerz', 'боль', 'біль', 'Ich habe starke Schmerzen.', 'У меня сильная боль.', 'У мене сильний біль.'],
    ['der Kopf', 'голова', 'голова', 'Mein Kopf tut weh.', 'У меня болит голова.', 'У мене болить голова.'],
    ['der Rücken', 'спина', 'спина', 'Mein Rücken schmerzt.', 'У меня болит спина.', 'У мене болить спина.'],
    ['der Bauch', 'живот', 'живіт', 'Ich habe Bauchschmerzen.', 'У меня болит живот.', 'У мене болить живіт.'],
    ['das Fieber', 'температура, лихорадка', 'температура, гарячка', 'Das Kind hat Fieber.', 'У ребёнка температура.', 'У дитини температура.'],
    ['der Husten', 'кашель', 'кашель', 'Ich habe seit drei Tagen Husten.', 'У меня уже три дня кашель.', 'У мене вже три дні кашель.'],
    ['die Medizin', 'лекарство; медицина', 'ліки; медицина', 'Diese Medizin hilft gut.', 'Это лекарство хорошо помогает.', 'Ці ліки добре допомагають.'],
    ['das Rezept', 'рецепт', 'рецепт', 'Ich brauche ein Rezept.', 'Мне нужен рецепт.', 'Мені потрібен рецепт.'],
    ['versichert', 'застрахованный', 'застрахований', 'Ich bin gesetzlich versichert.', 'Я застрахован государственным страхованием.', 'Я застрахований державним страхуванням.'],
    ['die Versichertenkarte', 'карта страхового полиса', 'картка медичного страхування', 'Hier ist meine Versichertenkarte.', 'Вот моя карта медицинского страхования.', 'Ось моя картка медичного страхування.'],
    ['Ich möchte einen Termin.', 'Я хотел бы записаться на приём.', 'Я хотів би записатися на прийом.', 'Ich möchte einen Termin beim Arzt vereinbaren.', 'Я хотел бы записаться к врачу.', 'Я хотів би записатися до лікаря.'],
    ['Seit wann tut es weh?', 'С каких пор болит?', 'Відколи болить?', 'Seit wann tut Ihnen der Rücken weh?', 'С каких пор у вас болит спина?', 'Відколи у вас болить спина?'],
    ['Ich bin gegen Penicillin allergisch.', 'У меня аллергия на пенициллин.', 'У мене алергія на пеніцилін.', 'Bitte beachten Sie: Ich bin gegen Penicillin allergisch.', 'Учтите, пожалуйста: у меня аллергия на пенициллин.', 'Будь ласка, врахуйте: у мене алергія на пеніцилін.'],
    ['Rufen Sie bitte einen Arzt.', 'Пожалуйста, вызовите врача.', 'Будь ласка, викличте лікаря.', 'Mir ist schlecht. Rufen Sie bitte einen Arzt.', 'Мне плохо. Пожалуйста, вызовите врача.', 'Мені погано. Будь ласка, викличте лікаря.'],
    ['Wo gibt es eine Apotheke?', 'Где есть аптека?', 'Де є аптека?', 'Entschuldigung, wo gibt es eine Apotheke?', 'Извините, где здесь аптека?', 'Вибачте, де тут аптека?'],
    ['Mir ist schwindelig.', 'У меня кружится голова.', 'У мене паморочиться в голові.', 'Mir ist schwindelig. Ich muss mich setzen.', 'У меня кружится голова. Мне нужно сесть.', 'У мене паморочиться в голові. Мені потрібно сісти.'],
    ['Ich brauche Hilfe.', 'Мне нужна помощь.', 'Мені потрібна допомога.', 'Ich brauche bitte Hilfe.', 'Мне нужна помощь, пожалуйста.', 'Мені потрібна допомога, будь ласка.'],
  ],
}

const categoryLevels: Record<string, VocabularyLevel[]> = {
  life: ['A1', 'A1', 'A1', 'A1', 'A1', 'A1', 'A2', 'A1', 'A1', 'A1', 'A1', 'A1', 'A1', 'A2', 'A2', 'A1', 'A1', 'A1', 'A1', 'A1', 'A2', 'A1', 'A1', 'A1'],
  people: ['A1', 'A1', 'A1', 'A1', 'A1', 'A1', 'A1', 'A1', 'A1', 'A1', 'A2', 'A1', 'A1', 'A2', 'A1', 'A1', 'A1', 'A1', 'A1', 'A1', 'A2', 'A1', 'A1'],
}

export const vocabulary: VocabularyEntry[] = Object.entries(rows).flatMap(([category, categoryRows]) =>
  categoryRows.map(([german, ru, uk, exampleGerman, exampleRu, exampleUk], index): VocabularyEntry => {
    const kind: VocabularyKind = german.includes('.') || german.includes('?') || german.includes('!') ? (german.split(/\s/).length > 4 ? 'sentence' : 'phrase') : german.includes(' ') ? 'phrase' : 'word'
    return {
      id: `${category}-${String(index + 1).padStart(2, '0')}`,
      german,
      translation: loc(ru, uk),
      example: { german: exampleGerman, translation: loc(exampleRu, exampleUk) },
      category,
      level: categoryLevels[category]?.[index] ?? (index < 8 ? 'A1' : index < 18 ? 'A2' : 'B1'),
      kind,
      tags: [category, kind, categoryLevels[category]?.[index] ?? (index < 18 ? 'A2' : 'B1')],
    }
  }),
)

export const vocabularyLibrary = [...vocabulary, ...extendedVocabulary]
export const vocabularyLibraryCategories = [...vocabularyCategories, ...extendedVocabularyCategories]

export function entriesFor(category: string, level: VocabularyLevel | 'all', language: Language) {
  void language
  return vocabularyLibrary.filter((entry) => (category === 'all' || entry.category === category) && (level === 'all' || entry.level === level))
}

export const vocabularySummary = {
  total: vocabularyLibrary.length,
  levelCounts: vocabularyLibrary.reduce<Record<VocabularyLevel, number>>((counts, entry) => {
    counts[entry.level] += 1
    return counts
  }, { A1: 0, A2: 0, B1: 0 }),
}
