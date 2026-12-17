/**
 * Listening comprehension items: a short Russian sentence (played with speech synthesis)
 * and an English question about it. `answer` is the index of the correct option.
 */
const listening = [
  { id: 'train-eight', ru: 'Поезд отправляется в восемь часов.', en: 'The train departs at eight o’clock.', question: 'When does the train leave?', options: ['At 8:00', 'At 6:00', 'At 10:00'], answer: 0 },
  { id: 'room-floor', ru: 'Ваш номер на третьем этаже.', en: 'Your room is on the third floor.', question: 'Which floor is the room on?', options: ['The fifth floor', 'The third floor', 'The first floor'], answer: 1 },
  { id: 'price-500', ru: 'Это стоит пятьсот рублей.', en: 'That costs five hundred roubles.', question: 'How much does it cost?', options: ['50 roubles', '5,000 roubles', '500 roubles'], answer: 2 },
  { id: 'pharmacy-right', ru: 'Аптека справа, рядом с банком.', en: 'The pharmacy is on the right, next to the bank.', question: 'Where is the pharmacy?', options: ['On the right, next to the bank', 'On the left, next to the hotel', 'Opposite the station'], answer: 0 },
  { id: 'boarding-20', ru: 'Посадка начинается через двадцать минут.', en: 'Boarding starts in twenty minutes.', question: 'When does boarding start?', options: ['In 2 minutes', 'In 20 minutes', 'In 12 minutes'], answer: 1 },
  { id: 'closed-today', ru: 'Извините, сегодня мы закрыты.', en: 'Sorry, we are closed today.', question: 'What is the speaker telling you?', options: ['They open late today', 'They are closed tomorrow', 'They are closed today'], answer: 2 },
  { id: 'breakfast-time', ru: 'Завтрак с семи до десяти.', en: 'Breakfast is from seven to ten.', question: 'When is breakfast served?', options: ['7:00–10:00', '8:00–10:00', '7:00–11:00'], answer: 0 },
  { id: 'tea-no-sugar', ru: 'Мне, пожалуйста, чай без сахара.', en: 'Tea without sugar for me, please.', question: 'What does the customer order?', options: ['Coffee with milk', 'Tea without sugar', 'Tea with lemon'], answer: 1 },
  { id: 'next-stop', ru: 'Следующая остановка — вокзал.', en: 'The next stop is the railway station.', question: 'What is the next stop?', options: ['The airport', 'The city centre', 'The railway station'], answer: 2 },
  { id: 'olga-kazan', ru: 'Меня зовут Ольга, я из Казани.', en: 'My name is Olga, I’m from Kazan.', question: 'Where is Olga from?', options: ['Kazan', 'Moscow', 'Saint Petersburg'], answer: 0 },
  { id: 'flight-delay', ru: 'Рейс задерживается на два часа.', en: 'The flight is delayed by two hours.', question: 'What has happened to the flight?', options: ['It is cancelled', 'It is delayed by two hours', 'It leaves in two hours'], answer: 1 },
  { id: 'straight-right', ru: 'Идите прямо, потом направо.', en: 'Go straight ahead, then right.', question: 'Which directions are you given?', options: ['Right, then straight on', 'Straight on, then left', 'Straight on, then right'], answer: 2 },
  { id: 'headache', ru: 'У меня болит голова.', en: 'I have a headache.', question: 'What is wrong with the speaker?', options: ['A headache', 'A stomach ache', 'A toothache'], answer: 0 },
  { id: 'gate-12', ru: 'Выход на посадку номер двенадцать.', en: 'Boarding gate number twelve.', question: 'Which gate is it?', options: ['Gate 2', 'Gate 12', 'Gate 20'], answer: 1 },
  { id: 'menu-english', ru: 'У вас есть меню на английском?', en: 'Do you have a menu in English?', question: 'What is the customer asking for?', options: ['A table for two', 'The bill', 'A menu in English'], answer: 2 },
];

export default listening;
