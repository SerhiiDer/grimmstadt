// План історії. Щоб додати урок: поклади файл lessonNN.js у цю папку
// і постав ready: true у відповідному рядку. Нові розділи дописуй у кінець.
window.PLAN = [
  { n: 1, title: "Die Frau im roten Mantel", uk: "Жінка в червоному плащі", topic: "Nominativ і Akkusativ", part: "Частина 1. Справа Червоної Шапочки", ready: true },
  { n: 2, title: "Das leere Haus", uk: "Порожній дім", topic: "Dativ", ready: true },
  { n: 3, title: "Der Sänger mit den großen Ohren", uk: "Співак із великими вухами", topic: "Куди? і де?", ready: true },
  { n: 4, title: "Sieben kleine Zeugen", uk: "Семеро маленьких свідків", topic: "Закінчення прикметників", ready: true },
  { n: 5, title: "Weil niemand redet", uk: "Бо ніхто не говорить", topic: "Порядок слів: weil, dass, wenn" },
  { n: 6, title: "Was gestern passiert ist", uk: "Що сталося вчора", topic: "Perfekt" },
  { n: 7, title: "Es war einmal", uk: "Жили-були", topic: "Präteritum, мова казок" },
  { n: 8, title: "Der Mann, dem ich half", uk: "Чоловік, якому я допоміг", topic: "Відносні речення" },
  { n: 9, title: "Wenn ich ein Ende hätte", uk: "Якби я мав кінець", topic: "Konjunktiv II" },
  { n: 10, title: "Das letzte Kapitel", uk: "Останній розділ", topic: "Спрощена Rotkäppchen" },
  { n: 11, title: "Vier Musiker ohne Stadt", uk: "Четверо музикантів без міста", topic: "Passiv", part: "Частина 2. Хто краде кінці" },
  { n: 12, title: "Brot im Wald", uk: "Хліб у лісі", topic: "um … zu, damit" },
  { n: 13, title: "Das Haus aus Zucker", uk: "Будинок із цукру", topic: "obwohl, trotzdem" },
  { n: 14, title: "Hundert Jahre Schlaf", uk: "Сто років сну", topic: "Plusquamperfekt, nachdem" },
  { n: 15, title: "Wie heißt er nur?", uk: "Як же його звати?", topic: "Непрямі питання" },
  { n: 16, title: "Der goldene Schuh", uk: "Золотий черевичок", topic: "Порівняння прикметників" },
  { n: 17, title: "Das Ende des Waldes", uk: "Кінець лісу", topic: "Genitiv" },
  { n: 18, title: "Die alte Sprache", uk: "Стара мова", topic: "Старі форми в казках" },
  { n: 19, title: "Der Mann ohne Schatten", uk: "Чоловік без тіні", topic: "Повторення і довгий текст" },
  { n: 20, title: "Rotkäppchen", uk: "Червона Шапочка", topic: "Повний оригінал братів Грімм" }
];
window.LESSONS = {};
window.addLesson = l => { window.LESSONS[l.n] = l; };
for (const p of window.PLAN) if (p.ready)
  document.write('<script src="lessons/lesson' + String(p.n).padStart(2, "0") + '.js"><\/script>');
