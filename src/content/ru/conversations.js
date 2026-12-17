/**
 * Interactive conversation scenarios.
 * Each step is either:
 *   { speaker: 'npc', ru, en, literal? }                       – a line you hear
 *   { speaker: 'you', prompt, options: [{ ru, en, correct, feedback }] } – you choose a reply
 * Transliteration is generated automatically.
 */
const conversations = [
  {
    id: 'passport-control',
    title: 'At passport control',
    category: 'airport',
    level: 1,
    scenario: 'You have just landed in Moscow. The border officer is waiting for your documents.',
    steps: [
      { speaker: 'npc', ru: 'Здравствуйте! Ваш паспорт, пожалуйста.', en: 'Hello! Your passport, please.' },
      {
        speaker: 'you', prompt: 'Hand over your passport politely.',
        options: [
          { ru: 'Здравствуйте. Вот, пожалуйста.', en: 'Hello. Here you are.', correct: true, feedback: '«Вот, пожалуйста» is the natural phrase when handing something to someone.' },
          { ru: 'Спасибо, не надо.', en: 'Thanks, I don’t need it.', correct: false, feedback: 'This turns down an offer. The officer is asking you for something.' },
          { ru: 'До свидания!', en: 'Goodbye!', correct: false, feedback: 'That ends the conversation, and it has only just started.' },
        ],
      },
      { speaker: 'npc', ru: 'Цель вашего визита?', en: 'What is the purpose of your visit?', literal: 'The purpose of your visit?' },
      {
        speaker: 'you', prompt: 'Explain that you are a tourist staying one week.',
        options: [
          { ru: 'Туризм. Я здесь на неделю.', en: 'Tourism. I’m here for a week.', correct: true, feedback: 'Short and clear. «На неделю» means “for a week” (planned length of stay).' },
          { ru: 'Мне двадцать лет.', en: 'I’m twenty years old.', correct: false, feedback: 'That answers “How old are you?”, not the purpose of your visit.' },
          { ru: 'Я не знаю.', en: 'I don’t know.', correct: false, feedback: 'Grammatically fine, but it would worry a border officer. Say why you are visiting.' },
        ],
      },
      { speaker: 'npc', ru: 'Где вы будете жить?', en: 'Where will you be staying?', literal: 'Where will you live?' },
      {
        speaker: 'you', prompt: 'Say you are staying at a hotel in the centre.',
        options: [
          { ru: 'В гостинице в центре.', en: 'In a hotel in the centre.', correct: true, feedback: 'Correct. в + prepositional case: гостиница → в гостинице, центр → в центре.' },
          { ru: 'Сколько стоит?', en: 'How much is it?', correct: false, feedback: 'This asks for a price. The officer wants to know where you will stay.' },
          { ru: 'Идите прямо.', en: 'Go straight ahead.', correct: false, feedback: 'This is a direction you give to someone else.' },
        ],
      },
      { speaker: 'npc', ru: 'Хорошо. Добро пожаловать!', en: 'Fine. Welcome!' },
      {
        speaker: 'you', prompt: 'Respond to the welcome.',
        options: [
          { ru: 'Спасибо!', en: 'Thank you!', correct: true, feedback: 'Simple and polite.' },
          { ru: 'Приятного аппетита!', en: 'Enjoy your meal!', correct: false, feedback: 'This is only said to people who are about to eat.' },
          { ru: 'Не за что.', en: 'You’re welcome.', correct: false, feedback: '«Не за что» answers someone’s thanks; here you should thank them.' },
        ],
      },
    ],
  },
  {
    id: 'hotel-check-in',
    title: 'Checking into a hotel',
    category: 'hotel',
    level: 1,
    scenario: 'You arrive at your hotel in the evening. You booked three nights online.',
    steps: [
      { speaker: 'npc', ru: 'Добрый вечер! Чем могу помочь?', en: 'Good evening! How can I help?', literal: 'With what can I help?' },
      {
        speaker: 'you', prompt: 'Say that you have a reservation.',
        options: [
          { ru: 'Добрый вечер! У меня бронь.', en: 'Good evening! I have a reservation.', correct: true, feedback: '«У меня бронь» is the everyday way to say “I have a booking”.' },
          { ru: 'Счёт, пожалуйста.', en: 'The bill, please.', correct: false, feedback: 'This is for the end of a meal or stay, not for arriving.' },
          { ru: 'Где остановка автобуса?', en: 'Where is the bus stop?', correct: false, feedback: 'A valid question, but not what you need at check-in.' },
        ],
      },
      { speaker: 'npc', ru: 'Ваш паспорт, пожалуйста. Вы у нас на три ночи?', en: 'Your passport, please. You’re with us for three nights?' },
      {
        speaker: 'you', prompt: 'Confirm and hand over your passport.',
        options: [
          { ru: 'Да, на три ночи. Вот паспорт.', en: 'Yes, for three nights. Here’s my passport.', correct: true, feedback: 'You repeat the key detail to confirm it: a natural habit in Russian too.' },
          { ru: 'Нет, спасибо.', en: 'No, thank you.', correct: false, feedback: 'This declines something. The receptionist is checking your booking.' },
          { ru: 'Очень вкусно!', en: 'It’s delicious!', correct: false, feedback: '«Вкусно» is about food.' },
        ],
      },
      { speaker: 'npc', ru: 'Ваш номер на пятом этаже. Вот ключ.', en: 'Your room is on the fifth floor. Here is the key.' },
      {
        speaker: 'you', prompt: 'Thank them and ask a useful question.',
        options: [
          { ru: 'Спасибо! Завтрак включён?', en: 'Thank you! Is breakfast included?', correct: true, feedback: 'Good question to ask at check-in.' },
          { ru: 'Спасибо! Где лифт?', en: 'Thank you! Where is the lift?', correct: true, feedback: 'Very practical: the fifth floor is a long climb!' },
          { ru: 'Я потерял паспорт.', en: 'I’ve lost my passport.', correct: false, feedback: 'You just handed it over.' },
        ],
      },
      { speaker: 'npc', ru: 'Завтрак с семи до десяти на первом этаже.', en: 'Breakfast is from seven to ten on the ground floor.', literal: '…on the first floor.' },
      {
        speaker: 'you', prompt: 'End the conversation politely.',
        options: [
          { ru: 'Отлично, спасибо! Спокойной ночи.', en: 'Great, thank you! Good night.', correct: true, feedback: '«Спокойной ночи» (good night) is said when parting late in the evening.' },
          { ru: 'Пока!', en: 'Bye!', correct: false, feedback: '«Пока» is informal. With hotel staff, use «До свидания» or «Спасибо».' },
          { ru: 'Мне нужен врач.', en: 'I need a doctor.', correct: false, feedback: 'Useful in an emergency, but not here.' },
        ],
      },
    ],
  },
  {
    id: 'ordering-food',
    title: 'Ordering at a café',
    category: 'food',
    level: 1,
    scenario: 'You sit down in a small café for lunch. The waiter comes over.',
    steps: [
      { speaker: 'npc', ru: 'Здравствуйте! Вы готовы заказать?', en: 'Hello! Are you ready to order?' },
      {
        speaker: 'you', prompt: 'Order soup and a salad.',
        options: [
          { ru: 'Да. Мне, пожалуйста, суп и салат.', en: 'Yes. Soup and a salad for me, please.', correct: true, feedback: '«Мне, пожалуйста…» is the most common way to order.' },
          { ru: 'Да, я из Кении.', en: 'Yes, I’m from Kenya.', correct: false, feedback: 'Nice to share, but the waiter asked about your order.' },
          { ru: 'Да, где туалет?', en: 'Yes, where is the toilet?', correct: false, feedback: 'You said “yes” you’re ready, but then didn’t order.' },
        ],
      },
      { speaker: 'npc', ru: 'Что будете пить?', en: 'What would you like to drink?', literal: 'What will you drink?' },
      {
        speaker: 'you', prompt: 'Ask for tea with lemon.',
        options: [
          { ru: 'Чай с лимоном, пожалуйста.', en: 'Tea with lemon, please.', correct: true, feedback: 'с + instrumental case: лимон → с лимоном.' },
          { ru: 'Направо, потом прямо.', en: 'Right, then straight on.', correct: false, feedback: 'These are directions.' },
          { ru: 'Мне плохо.', en: 'I feel unwell.', correct: false, feedback: 'This says you feel ill.' },
        ],
      },
      { speaker: 'npc', ru: 'Хорошо. Что-нибудь ещё?', en: 'Okay. Anything else?' },
      {
        speaker: 'you', prompt: 'Say that’s everything.',
        options: [
          { ru: 'Нет, спасибо, это всё.', en: 'No, thank you, that’s all.', correct: true, feedback: '«Это всё» = “that’s all”.' },
          { ru: 'Очень вкусно, спасибо!', en: 'It’s delicious, thank you!', correct: false, feedback: 'You haven’t tasted anything yet. Save this for later!' },
          { ru: 'Где касса?', en: 'Where is the ticket office?', correct: false, feedback: 'In a café you pay at the table or at the counter; this is not the moment.' },
        ],
      },
      { speaker: 'npc', ru: 'Вот ваш счёт. Картой или наличными?', en: 'Here is your bill. Card or cash?' },
      {
        speaker: 'you', prompt: 'Choose how to pay.',
        options: [
          { ru: 'Картой, пожалуйста.', en: 'By card, please.', correct: true, feedback: 'Instrumental case shows the means: карта → картой.' },
          { ru: 'Наличными.', en: 'Cash.', correct: true, feedback: 'Correct: наличные → наличными (instrumental).' },
          { ru: 'Меня зовут Анна.', en: 'My name is Anna.', correct: false, feedback: 'The waiter didn’t ask your name.' },
        ],
      },
    ],
  },
  {
    id: 'asking-directions',
    title: 'Asking for directions',
    category: 'transport',
    level: 1,
    scenario: 'You are looking for the metro. You stop a passer-by in the street.',
    steps: [
      {
        speaker: 'you', prompt: 'Get the passer-by’s attention and ask where the metro is.',
        options: [
          { ru: 'Извините, где метро?', en: 'Excuse me, where is the metro?', correct: true, feedback: 'Start with «Извините» to politely stop a stranger.' },
          { ru: 'Привет! Как дела?', en: 'Hi! How are you?', correct: false, feedback: 'Too familiar for a stranger, and it doesn’t ask the way.' },
          { ru: 'Метро!', en: 'Metro!', correct: false, feedback: 'Understandable, but abrupt. Add «Извините, где…?».' },
        ],
      },
      { speaker: 'npc', ru: 'Метро? Идите прямо, потом налево.', en: 'The metro? Go straight ahead, then left.' },
      {
        speaker: 'you', prompt: 'Ask if it is far.',
        options: [
          { ru: 'Это далеко?', en: 'Is it far?', correct: true, feedback: 'Russian yes/no questions are often just statements with rising intonation.' },
          { ru: 'Сколько вам лет?', en: 'How old are you?', correct: false, feedback: 'Too personal and off-topic.' },
          { ru: 'Спасибо, не надо.', en: 'Thanks, I don’t need it.', correct: false, feedback: 'You do need the directions!' },
        ],
      },
      { speaker: 'npc', ru: 'Нет, недалеко. Минут пять пешком.', en: 'No, not far. About five minutes on foot.', literal: 'Minutes five on foot.' },
      {
        speaker: 'you', prompt: 'Thank them warmly.',
        options: [
          { ru: 'Большое спасибо!', en: 'Thank you very much!', correct: true, feedback: 'Perfect. Notice «минут пять»: putting the number after the noun means “about five”.' },
          { ru: 'Счастливого пути!', en: 'Have a good trip!', correct: false, feedback: 'This is said to someone setting off on a journey, not to thank them.' },
          { ru: 'Я не знаю.', en: 'I don’t know.', correct: false, feedback: 'Nobody asked you a question.' },
        ],
      },
      { speaker: 'npc', ru: 'Не за что!', en: 'You’re welcome!' },
    ],
  },
  {
    id: 'train-ticket',
    title: 'Buying a train ticket',
    category: 'transport',
    level: 2,
    scenario: 'You are at the ticket office of a Moscow railway station and want to go to Saint Petersburg tomorrow morning.',
    steps: [
      { speaker: 'npc', ru: 'Здравствуйте! Куда едете?', en: 'Hello! Where are you travelling to?', literal: 'Where are (you) going?' },
      {
        speaker: 'you', prompt: 'Ask for one ticket to Saint Petersburg.',
        options: [
          { ru: 'Один билет до Санкт-Петербурга, пожалуйста.', en: 'One ticket to Saint Petersburg, please.', correct: true, feedback: 'до + genitive: Санкт-Петербург → до Санкт-Петербурга.' },
          { ru: 'Я иду пешком.', en: 'I’m walking.', correct: false, feedback: 'You’re at a ticket office, so you probably want a train!' },
          { ru: 'У меня аллергия.', en: 'I have an allergy.', correct: false, feedback: 'Not relevant to buying a ticket.' },
        ],
      },
      { speaker: 'npc', ru: 'На какое число?', en: 'For what date?', literal: 'For which number?' },
      {
        speaker: 'you', prompt: 'Say: for tomorrow morning.',
        options: [
          { ru: 'На завтра, на утро.', en: 'For tomorrow, in the morning.', correct: true, feedback: '«На» + time expression gives the date you are booking for.' },
          { ru: 'Нас четыре человека.', en: 'There are four of us.', correct: false, feedback: 'That’s the number of travellers, not the date.' },
          { ru: 'Вчера.', en: 'Yesterday.', correct: false, feedback: 'You can’t book a train for yesterday!' },
        ],
      },
      { speaker: 'npc', ru: 'В одну сторону или туда и обратно?', en: 'One way or return?' },
      {
        speaker: 'you', prompt: 'Choose the ticket type you need.',
        options: [
          { ru: 'В одну сторону, пожалуйста.', en: 'One way, please.', correct: true, feedback: 'Correct phrase for a single ticket.' },
          { ru: 'Туда и обратно, пожалуйста.', en: 'Return, please.', correct: true, feedback: 'Correct phrase for a return ticket.' },
          { ru: 'Налево.', en: 'To the left.', correct: false, feedback: 'A direction, not a ticket type.' },
        ],
      },
      { speaker: 'npc', ru: 'С вас пять тысяч рублей.', en: 'That’ll be five thousand roubles.', literal: 'From you five thousand roubles.' },
      {
        speaker: 'you', prompt: 'Ask if you can pay by card.',
        options: [
          { ru: 'Можно оплатить картой?', en: 'Can I pay by card?', correct: true, feedback: 'Useful everywhere: shops, cafés, stations.' },
          { ru: 'Это мой друг.', en: 'This is my friend.', correct: false, feedback: 'Not related to paying.' },
          { ru: 'Не беспокоить.', en: 'Do not disturb.', correct: false, feedback: 'This is a hotel door sign.' },
        ],
      },
      { speaker: 'npc', ru: 'Конечно. Вот ваш билет. Поезд отправляется с третьей платформы.', en: 'Of course. Here is your ticket. The train departs from platform three.' },
    ],
  },
  {
    id: 'meeting-someone',
    title: 'Meeting someone new',
    category: 'social',
    level: 2,
    scenario: 'At a student event you meet Masha, who is from Moscow. You speak informally (ты), as young people usually do.',
    steps: [
      { speaker: 'npc', ru: 'Привет! Я Маша. А как тебя зовут?', en: 'Hi! I’m Masha. And what’s your name?' },
      {
        speaker: 'you', prompt: 'Introduce yourself.',
        options: [
          { ru: 'Привет! Меня зовут Алекс. Очень приятно.', en: 'Hi! My name is Alex. Nice to meet you.', correct: true, feedback: 'Matching her informal «Привет» is natural here.' },
          { ru: 'Сколько стоит?', en: 'How much is it?', correct: false, feedback: 'This asks for a price.' },
          { ru: 'До свидания!', en: 'Goodbye!', correct: false, feedback: 'You’ve only just met!' },
        ],
      },
      { speaker: 'npc', ru: 'Очень приятно! Откуда ты?', en: 'Nice to meet you! Where are you from?' },
      {
        speaker: 'you', prompt: 'Say you are from Canada and ask her back.',
        options: [
          { ru: 'Я из Канады. А ты?', en: 'I’m from Canada. And you?', correct: true, feedback: 'из + genitive: Канада → из Канады. «А ты?» bounces the question back.' },
          { ru: 'Мне плохо.', en: 'I feel unwell.', correct: false, feedback: 'This says you feel ill.' },
          { ru: 'Я студент.', en: 'I’m a student.', correct: false, feedback: 'True, perhaps, but she asked where you are from.' },
        ],
      },
      { speaker: 'npc', ru: 'Я из Москвы. Ты говоришь по-русски?', en: 'I’m from Moscow. Do you speak Russian?' },
      {
        speaker: 'you', prompt: 'Say: a little, you’ve just started learning.',
        options: [
          { ru: 'Немного. Я только начал учить русский.', en: 'A little. I’ve only just started learning Russian.', correct: true, feedback: 'Great answer. A woman would say «начала».' },
          { ru: 'Да, я в Москве.', en: 'Yes, I’m in Moscow.', correct: false, feedback: 'She asked about language, not location.' },
          { ru: 'Нет, спасибо.', en: 'No, thank you.', correct: false, feedback: 'This declines an offer; it doesn’t answer the question.' },
        ],
      },
      { speaker: 'npc', ru: 'Молодец! Давай встретимся завтра в кафе?', en: 'Well done! Shall we meet at a café tomorrow?' },
      {
        speaker: 'you', prompt: 'Accept the invitation.',
        options: [
          { ru: 'Давай! Во сколько?', en: 'Sure! What time?', correct: true, feedback: '«Давай!» is an informal “Let’s!”. «Во сколько?» asks “At what time?”.' },
          { ru: 'С удовольствием!', en: 'With pleasure!', correct: true, feedback: 'A warm way to accept an invitation.' },
          { ru: 'Счёт, пожалуйста.', en: 'The bill, please.', correct: false, feedback: 'You’re not in the café yet!' },
        ],
      },
      { speaker: 'npc', ru: 'В шесть. Пока!', en: 'At six. Bye!' },
    ],
  },
];

export default conversations;
