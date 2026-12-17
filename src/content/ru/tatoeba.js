/**
 * Example sentences imported from Tatoeba (https://tatoeba.org), licensed CC BY 2.0 FR.
 * Attribution is kept per sentence: Russian sentence id + contributor, English translation id + contributor.
 * Text is copied exactly as published (Tatoeba does not mark stress). Retrieved 2026-12-12 via api.tatoeba.org.
 * Do not edit the text; to change a sentence, import a different one with its own attribution.
 */

const t = (id, ru, owner, en, enId, enOwner) => ({ id, ru, owner, en, enId, enOwner, license: 'CC BY 2.0 FR' });

export const SENTENCES = [
  t(13993978, "Меня зовут Адам.", "marafon", "My name is Adam.", 13993967, "TsarNikolai"),
  t(2568210, "Я студент.", "marafon", "I am a student.", 252287, "CK"),
  t(13143024, "Я живу в Лондоне.", "marafon", "I live in London.", 13143022, "araneo"),
  t(3892861, "Я немного говорю по-русски.", "Balamax", "I speak a little Russian.", 9484089, "Adelpa"),
  t(12940642, "Моя мама здесь.", "marafon", "My mum is here.", 12940488, "araneo"),
  t(13950851, "Мой брат дома.", "marafon", "My brother is at home.", 13950841, "Vortarulo"),
  t(13715429, "У меня есть рюкзак.", "gregoryguy", "I have a backpack.", 13715430, "rul"),
  t(5365864, "Извините, где метро?", "nina99nv", "Excuse me, where is the metro?", 4577199, "smomo"),
  t(7697949, "Извините, где вокзал?", "odexed", "Excuse me, where is the train station?", 7789270, "sharris123"),
  t(13044183, "Вы знаете, где вокзал?", "marafon", "Do you know where the train station is?", 6722333, "Eccles17"),
  t(2753108, "Сегодня холодно.", "marafon", "It's cold today.", 242809, "CK"),
  t(6202276, "Я пью чай.", "Wezel", "I'm drinking tea.", 6196132, "CK"),
  t(1881211, "Два кофе с молоком, пожалуйста.", "Aleksander", "Two coffees with milk, please.", 484733, "FeuDRenais"),
  t(861993, "Сколько стоит?", "afyodor", "How much is it?", 2418, "brauliobezerra"),
  t(11120162, "Я обычно рано встаю.", "marafon", "I usually get up early.", 5338671, "Adelpa"),
  t(8785184, "Я встаю, потом одеваюсь.", "marafon", "I get up, then get dressed.", 13581959, "Native77"),
  t(5112730, "Обычно я пью кофе с молоком.", "Karok", "I usually drink my coffee with milk.", 5112670, "CarpeLanam"),
  t(13983275, "Я читаю каждый день.", "marafon", "I read every day.", 13983191, "maaster"),
  t(13884901, "Я работаю в небольшой компании.", "marafon", "I work for a small company.", 8932690, "CK"),
  t(6405243, "В выходные я дома.", "marafon", "I'm home for the weekend.", 2545380, "CK"),
  t(12471862, "Что делаете в выходные?", "marafon", "What will you be doing at the weekend?", 11930955, "sundown"),
  t(6592315, "Мы едем на море.", "nina99nv", "We're going to the seaside.", 10744325, "sundown"),
  t(13661975, "Мы поехали в Казань.", "marafon", "We went to Kazan.", 13661124, "TATAR1"),
  t(3304341, "Я купил билет.", "Selena777", "I bought a ticket.", 3090977, "CK"),
  t(3625871, "На поезде дешевле.", "marafon", "It's cheaper to go by train.", 2713232, "CK"),
  t(13922103, "Мы опоздали на поезд.", "marafon", "We missed our train.", 2684689, "CK"),
  t(13482541, "Мы поехали на автобусе.", "Wezel", "We went by bus.", 9510279, "sundown"),
  t(5781696, "Я изучаю русский язык.", "marafon", "I study Russian.", 8999655, "Ricardo14"),
  t(9131166, "Мне нравится изучать русский язык.", "Selena777", "I like to study Russian.", 8999652, "Ricardo14"),
  t(12551131, "Чтобы выучить язык, нужно время.", "marafon", "It takes time to learn a language.", 12945131, "sundown"),
  t(6554664, "Важно, чтобы вы выучили иностранный язык.", "marafon", "It is important that you learn a foreign language.", 3526833, "Dejo"),
  t(11808531, "Моя мечта — изучать русский в Москве.", "sivelock", "My dream is to study Russian in Moscow.", 8775486, "LinaTamazight"),
  t(1400885, "Мне нравится читать книги.", "al_ex_an_der", "I like reading books.", 261749, "CK"),
  t(3253059, "Я давно мечтаю об этой поездке.", "marafon", "I've been dreaming of this trip for a long time.", 3180843, "patgfisher"),
  t(11443039, "Если будет время, зайду.", "marafon", "If I have time, I'll drop by.", 2952931, "CK"),
  t(7245064, "Я опоздал, потому что проспал.", "odexed", "I am late because I overslept.", 2694250, "vijaysharma"),
  t(8755093, "Я пришёл, потому что хотел.", "marafon", "I came because I wanted to.", 3689978, "karloelkebekio"),
  t(4053644, "Он изучал русский, когда был молодым.", "Balamax", "He learned Russian when he was young.", 3273518, "CN"),
  t(13259244, "Я хотел бы учиться.", "Ooneykcall", "I'd like to learn.", 3542133, "adamtrousers"),
  t(6023050, "Я прочитал эту книгу.", "nina99nv", "I've read that book.", 2360220, "CK"),
  t(5411, "Что ты делаешь?", "Aleksej", "What are you doing?", 16492, "CK"),
  t(10450239, "Я сделала копию.", "Balamax", "I made a copy.", 5840415, "CK"),
  t(424297, "Я пишу письмо.", "Hellerick", "I am writing a letter.", 257508, "CK"),
  t(13039598, "Я написал роман.", "marafon", "I wrote a novel.", 13039548, "rul"),
  t(2185664, "Я люблю музыку.", "sharptoothed", "I am fond of music.", 256323, "CM"),
  t(828983, "Я смотрю телевизор.", "Arkadeko", "I watch television.", 39164, "CK"),
  t(2236070, "Посмотрим.", "Wezzel", "Let's see.", 2111618, "CK"),
  t(2094506, "Это не мой дом.", "marafon", "This is not my home.", 1787924, "sadhen"),
  t(5271706, "Я не говорю по-русски.", "marafon", "I don't speak Russian.", 5701891, "dasbeispielholz"),
  t(13208385, "Это мой дом!", "marafon", "That's my house!", 13223472, "rul"),
  t(1431177, "У меня нет времени.", "elsteris", "I have no time.", 249910, "CK"),
  t(1585975, "Он пьёт чай без молока.", "ABChessel", "He drinks his tea without milk.", 8912459, "DemonicSatori"),
  t(13717727, "Я пишу письмо маме.", "gregoryguy", "I am writing a letter to my mom.", 13717728, "terrywallwork"),
  t(13443233, "Я работаю поваром.", "ninefi", "I work as a cook.", 6979834, "Eccles17"),
  t(12632316, "Я пришёл с братом.", "marafon", "I came with my brother.", 12632211, "Aghanim"),
];

export const sentencesById = new Map(SENTENCES.map((x) => [x.id, x]));

export function tatoebaUrl(id) {
  return `https://tatoeba.org/en/sentences/show/${id}`;
}

export function sentence(id) {
  const s = sentencesById.get(id);
  if (!s) throw new Error(`Unknown Tatoeba sentence ${id}`);
  return s;
}
