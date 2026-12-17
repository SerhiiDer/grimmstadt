// План історії. Щоб додати урок: поклади файл lessonNN.js у цю папку
// і постав ready: true у відповідному рядку. Нові розділи дописуй у кінець.
window.PLAN = [
  { n: 1, title: "Die Frau im roten Mantel", uk: "Жінка в червоному плащі", topicDe: "Nominativ und Akkusativ", topic: "Nominativ і Akkusativ", partDe: "Teil 1. Der Fall Rotkäppchen", part: "Частина 1. Справа Червоної Шапочки", ready: true },
  { n: 2, title: "Das leere Haus", uk: "Порожній дім", topicDe: "Dativ", topic: "Dativ", ready: true },
  { n: 3, title: "Der Sänger mit den großen Ohren", uk: "Співак із великими вухами", topicDe: "Wohin? und wo?", topic: "Куди? і де?", ready: true },
  { n: 4, title: "Sieben kleine Zeugen", uk: "Семеро маленьких свідків", topicDe: "Adjektivendungen", topic: "Закінчення прикметників", ready: true },
  { n: 5, title: "Weil niemand redet", uk: "Бо ніхто не говорить", topicDe: "Wortstellung: weil, dass, wenn", topic: "Порядок слів: weil, dass, wenn", ready: true },
  { n: 6, title: "Was gestern passiert ist", uk: "Що сталося вчора", topicDe: "Perfekt", topic: "Perfekt: минулий час у розмові", ready: true },
  { n: 7, title: "Es war einmal", uk: "Жили-були", topicDe: "Präteritum, die Sprache der Märchen", topic: "Präteritum, мова казок" },
  { n: 8, title: "Der Mann, dem ich half", uk: "Чоловік, якому я допоміг", topicDe: "Relativsätze", topic: "Відносні речення" },
  { n: 9, title: "Wenn ich ein Ende hätte", uk: "Якби я мав кінець", topicDe: "Konjunktiv II", topic: "Konjunktiv II" },
  { n: 10, title: "Das letzte Kapitel", uk: "Останній розділ", topicDe: "Rotkäppchen in einfacher Sprache", topic: "Спрощена Rotkäppchen" },
  { n: 11, title: "Vier Musiker ohne Stadt", uk: "Четверо музикантів без міста", topicDe: "Passiv", topic: "Passiv", partDe: "Teil 2. Wer stiehlt die Enden?", part: "Частина 2. Хто краде кінці" },
  { n: 12, title: "Brot im Wald", uk: "Хліб у лісі", topicDe: "um … zu, damit", topic: "um … zu, damit" },
  { n: 13, title: "Das Haus aus Zucker", uk: "Будинок із цукру", topicDe: "obwohl, trotzdem", topic: "obwohl, trotzdem" },
  { n: 14, title: "Hundert Jahre Schlaf", uk: "Сто років сну", topicDe: "Plusquamperfekt, nachdem", topic: "Plusquamperfekt, nachdem" },
  { n: 15, title: "Wie heißt er nur?", uk: "Як же його звати?", topicDe: "Indirekte Fragen", topic: "Непрямі питання" },
  { n: 16, title: "Der goldene Schuh", uk: "Золотий черевичок", topicDe: "Adjektive vergleichen", topic: "Порівняння прикметників" },
  { n: 17, title: "Das Ende des Waldes", uk: "Кінець лісу", topicDe: "Genitiv", topic: "Genitiv" },
  { n: 18, title: "Die alte Sprache", uk: "Стара мова", topicDe: "Alte Formen im Märchen", topic: "Старі форми в казках" },
  { n: 19, title: "Der Mann ohne Schatten", uk: "Чоловік без тіні", topicDe: "Wiederholung und ein langer Text", topic: "Повторення і довгий текст" },
  { n: 20, title: "Rotkäppchen", uk: "Червона Шапочка", topicDe: "Das Original der Brüder Grimm", topic: "Повний оригінал братів Грімм" }
];
window.LESSONS = {};
window.addLesson = l => { window.LESSONS[l.n] = l; };
for (const p of window.PLAN) if (p.ready)
  document.write('<script src="lessons/lesson' + String(p.n).padStart(2, "0") + '.js"><\/script>');
