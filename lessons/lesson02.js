// Урок 2. Формат описано в README.md
addLesson({
  n: 2,
  title: "Das leere Haus",
  uk: "Порожній дім",
  topic: "Dativ",

  words: [
    ["das Haus", "die Häuser", "будинок, дім", "[Das Haus] ist leer.", "Дім порожній."],
    ["die Straße", "die Straßen", "вулиця", "[Die Straße] ist dunkel und still.", "Вулиця темна й тиха."],
    ["das Zimmer", "die Zimmer", "кімната", "[Das Zimmer] ist oben.", "Кімната нагорі."],
    ["das Bett", "die Betten", "ліжко", "Ich sehe [das Bett] im Spiegel.", "Я бачу ліжко в дзеркалі."],
    ["die Küche", "die Küchen", "кухня", "[Die Küche] ist sehr klein.", "Кухня дуже маленька."],
    ["der Spiegel", "die Spiegel", "дзеркало", "[Der Spiegel] spricht mit mir.", "Дзеркало говорить зі мною."],
    ["die Uhr", "die Uhren", "годинник", "An der Wand hängt [eine Uhr].", "На стіні висить годинник."],
    ["der Schlüssel", "die Schlüssel", "ключ", "Sie gibt mir [den Schlüssel].", "Вона дає мені ключ."],
    ["das Licht", "die Lichter", "світло; вогник", "[Das Licht] ist schwach.", "Світло слабке."],
    ["der Schatten", "die Schatten", "тінь", "Ich sehe [einen Schatten].", "Я бачу тінь."],
    ["die Stimme", "die Stimmen", "голос", "Aus dem Spiegel kommt [eine Stimme].", "З дзеркала лунає голос."],
    ["die Nachbarin", "die Nachbarinnen", "сусідка", "[Die Nachbarin] weiß alles.", "Сусідка знає все."],
    ["helfen", "er hilft", "допомагати", "Ich [helfe der] Frau.", "Я допомагаю жінці.", "+ Dativ"],
    ["gehören", "es gehört", "належати", "Das Buch [gehört mir].", "Книга належить мені.", "+ Dativ"],
    ["zögern", "er zögert", "вагатися", "Ich [zögere] vor der Tür.", "Я вагаюся перед дверима."],
    ["sprechen", "er spricht", "говорити", "Die Nachbarin [spricht mit dem] Detektiv.", "Сусідка говорить із детективом.", "mit + Dativ"],
    ["hängen", "er hängt", "висіти", "Der Spiegel [hängt an der] Wand.", "Дзеркало висить на стіні.", "an + Dativ"],
    ["folgen", "er folgt", "йти слідом", "Der Wolf [folgt der] Frau.", "Вовк іде слідом за жінкою.", "+ Dativ"],
    ["Angst haben", "er hat Angst", "боятися", "Sie [hat Angst vor dem] Wolf.", "Вона боїться вовка.", "vor + Dativ"],
    ["leer", "", "порожній", "Das Bett ist [leer].", "Ліжко порожнє."],
    ["leise", "", "тихо; тихий", "Sie spricht [leise].", "Вона говорить тихо."],
    ["noch", "", "ще", "Der Kuchen ist [noch] warm.", "Пиріг ще теплий."]
  ],

  // відмінювання: [дієслово, переклад, "ich, du, er, wir, ihr, sie", які форми виділити (0–5)]
  verbs: {
    title: "Сильні дієслова: e стає i або ie",
    text: `
      <p>Це ті самі «особливі». Називаються <b>сильні дієслова</b>, <i>starke Verben</i>. У багатьох із них змінюється голосна в корені, але <b>лише у двох формах</b>: <i>du</i> та <i>er / sie / es</i>.</p>
      <p class="de">ich spreche, du sprichst, er spricht</p>
      <p>Коротка <i>e</i> зазвичай стає <b>i</b>: <i>helfen – hilft, sprechen – spricht</i>. Довга часто стає <b>ie</b>: <i>lesen – liest, sehen – sieht</i>.</p>
      <p><i>Nehmen</i> дивніше за інших: <i>du ni<b>mm</b>st, er ni<b>mm</b>t</i>. А в <i>lesen</i> форми <i>du</i> та <i>er</i> однакові: <i>liest</i>.</p>
      <p>З вигляду слова сильне дієслово не впізнати, тому на картках поруч завжди є форма <i>er</i>.</p>`,
    list: [
      ["lesen", "читати", "lese, liest, liest, lesen, lest, lesen", "12"],
      ["sprechen", "говорити", "spreche, sprichst, spricht, sprechen, sprecht, sprechen", "12"],
      ["helfen", "допомагати", "helfe, hilfst, hilft, helfen, helft, helfen", "12"],
      ["nehmen", "брати", "nehme, nimmst, nimmt, nehmen, nehmt, nehmen", "12"]
    ]
  },

  grammar: `
    <p>Dativ відповідає на питання <b>кому?</b> А ще він стоїть після певних прийменників, незалежно від змісту.</p>
    <table>
      <tr><th></th><th>чол.</th><th>жін.</th><th>сер.</th><th>мн.</th></tr>
      <tr><th>Хто?</th><td>der</td><td>die</td><td>das</td><td>die</td></tr>
      <tr><th>Кому?</th><td><mark>dem<br>einem</mark></td><td><mark>der<br>einer</mark></td><td><mark>dem<br>einem</mark></td><td><mark>den</mark><br>–</td></tr>
    </table>
    <p>Тут змінюються всі роди. Пастка: <i>der</i> може бути й жіночим родом у Dativ. <i>Mit der Frau</i> – «з жінкою».</p>
    <h3>Завжди Dativ після цих слів</h3>
    <p class="de">aus, bei, mit, nach, seit, von, zu</p>
    <p>У тесті було <i>mit den Bus</i>. Після <i>mit</i> завжди Dativ: <i>mit <b>dem</b> Bus</i>.</p>
    <h3>Де? Теж Dativ</h3>
    <p class="de">Der Kuchen steht auf dem Tisch.</p>
    <p>Коли щось уже десь є, після <i>in, auf, an, vor, neben</i> іде Dativ. Якщо питаємо «куди?», буде Akkusativ: <i>Sie legt das Buch auf <b>den</b> Tisch</i>. Це докладно розберемо в уроці 3.</p>
    <h3>Дієслова, що люблять Dativ</h3>
    <p class="de">helfen, gehören, folgen</p>
    <p>Допомагати, належати – кому? А ось <i>folgen</i> треба запам’ятати: українською «йти за кимось», німецькою <i>jemand<b>em</b> folgen</i>.</p>
    <h3>Дієслова з прийменником</h3>
    <p class="de">sprechen mit, Angst haben vor</p>
    <p>Обидва вимагають Dativ: <i>Ich spreche mit <b>der</b> Frau. Ich habe Angst vor <b>dem</b> Wolf.</i> Українською боятися кого, без прийменника, а німецькою дослівно «мати страх перед кимось».</p>
    <h3>Мені, тобі, йому</h3>
    <table>
      <tr><td>ich<br><mark>mir</mark></td><td>du<br><mark>dir</mark></td><td>er, es<br><mark>ihm</mark></td><td>sie<br><mark>ihr</mark></td><td>Sie<br><mark>Ihnen</mark></td></tr>
    </table>`,

  tasks: [
    { t: "c", q: "Sie fährt mit ___ Bus zur Arbeit.", o: ["den", "dem", "der"], a: 1, e: "Речення з твого тесту. Після mit завжди Dativ: der Bus стає dem Bus." },
    { t: "c", q: "Wir fahren mit ___ Straßenbahn.", o: ["die", "dem", "der"], a: 2, e: "Die Straßenbahn, жіночий рід. Dativ: mit der Straßenbahn." },
    { t: "f", q: "In ___ Küche brennt Licht.", h: "die", a: ["der"], e: "Де? Dativ. Жіночий рід: die стає der." },
    { t: "c", q: "Die Großmutter ist bei ___.", o: ["er", "ihn", "ihm"], a: 2, e: "Після bei завжди Dativ: er стає ihm." },
    { t: "f", q: "Auf ___ Tisch steht ein Kuchen.", h: "der", a: ["dem"], e: "Пиріг уже стоїть. Де? Dativ: auf dem Tisch." },
    { t: "c", q: "Ich helfe ___ Frau.", o: ["der", "die", "den"], a: 0, e: "Helfen – кому? Dativ: der Frau." },
    { t: "f", q: "Der Schlüssel gehört ___ Nachbarin.", h: "die", a: ["der"], e: "Gehören – кому? Dativ, жіночий рід: der Nachbarin." },
    { t: "c", q: "Das Haus steht in ___ dunklen Straße.", o: ["eine", "einer", "einem"], a: 1, e: "Де? Dativ. Die Straße: in einer Straße." },
    { t: "f", q: "Ich spreche mit ___ Detektiv.", h: "ein", a: ["einem"], e: "Після mit Dativ, чоловічий рід: einem." },
    { t: "c", q: "Frau Roth gibt ___ Detektiv den Schlüssel.", o: ["der", "den", "dem"], a: 2, e: "Дає що? Den Schlüssel, Akkusativ. Кому? Dem Detektiv, Dativ." },
    { t: "c", q: "Die Stimme kommt aus ___ Spiegel.", o: ["dem", "den", "der"], a: 0, e: "Після aus завжди Dativ: aus dem Spiegel." },
    { t: "c", q: "Увага, перевірка: Ich sehe ___ Schatten.", o: ["dem", "den", "der"], a: 1, e: "Бачу кого? що? Це Akkusativ з уроку 1: den Schatten." },
    { t: "o", uk: "Тінь належить моїй бабусі.", w: ["Der", "Schatten", "gehört", "meiner", "Großmutter"], e: "Gehören + Dativ: meine стає meiner." },
    { t: "f", q: "Ich wohne in ___ kleinen Stadt.", h: "ein", a: ["einer"], e: "Теж із тесту. Die Stadt, жіночий рід. Де? Dativ: in einer kleinen Stadt." },
    { t: "t", uk: "Я допомагаю сусідці.", a: ["Ich helfe der Nachbarin", "Ich helfe meiner Nachbarin", "Ich helfe einer Nachbarin"], e: "Helfen + Dativ: der Nachbarin." },
    { t: "c", q: "Die Nachbarin hat Angst ___ dem Wolf.", o: ["von", "vor", "mit"], a: 1, e: "Angst haben vor + Dativ: боятися когось." },
    { t: "f", q: "Der Schatten spricht mit ___ Nachbarin.", h: "die", a: ["der"], e: "Sprechen mit + Dativ. Жіночий рід: die стає der." }
  ],

  story: [
    ["Wir fahren mit der Straßenbahn. Der Regen fährt mit. Frau Roth sitzt neben mir und schweigt.", "Ми їдемо трамваєм. Дощ їде з нами. Пані Рот сидить поруч зі мною і мовчить."],
    ["Das Haus steht in einer dunklen Straße. Frau Roth gibt mir den Schlüssel. Ich zögere. Dann öffne ich die Tür.", "Дім стоїть на темній вулиці. Пані Рот дає мені ключ. Я вагаюся. Потім відчиняю двері."],
    ["„Hallo?“, rufe ich. Keine Antwort.", "«Агов?» – гукаю я. Жодної відповіді."],
    ["In der Küche brennt Licht. Auf dem Tisch stehen Wein und Kuchen. Der Kuchen ist noch warm.", "На кухні горить світло. На столі стоять вино і пиріг. Пиріг ще теплий."],
    ["Das Zimmer ist oben. Das Bett ist leer. An der Wand hängt eine Uhr, aber sie steht. Es ist fünf nach zwölf. Seit gestern.", "Кімната нагорі. Ліжко порожнє. На стіні висить годинник, але він стоїть. П’ять по дванадцятій. Від учора."],
    ["Dann sehe ich den Spiegel. Im Spiegel sehe ich das Zimmer, das Bett und Frau Roth. Aber ich sehe auch einen Schatten. Er sitzt auf dem Bett.", "Потім я бачу дзеркало. У дзеркалі бачу кімнату, ліжко і пані Рот. Але бачу ще й тінь. Вона сидить на ліжку."],
    ["Ich drehe mich um. Das Bett ist leer.", "Я обертаюся. Ліжко порожнє."],
    ["„Sehen Sie den Schatten?“, frage ich.", "«Ви бачите тінь?» – питаю я."],
    ["„Ja“, sagt Frau Roth leise. „Er gehört meiner Großmutter.“", "«Так, – тихо каже пані Рот. – Вона належить моїй бабусі»."],
    ["Aus dem Spiegel kommt eine Stimme. „Kind, hilf mir! Ich bin bei ihm.“", "З дзеркала лунає голос. «Дитино, допоможи мені! Я в нього»."],
    ["„Bei wem?“, frage ich.", "«У кого?» – питаю я."],
    ["„Er wohnt in der Stadt. Er hat große Augen, große Ohren und eine schöne Stimme. Jede Nacht singt er in …“", "«Він живе в місті. У нього великі очі, великі вуха і гарний голос. Щоночі він співає в…»"],
    ["Dann ist es still. Im Spiegel sehe ich nur noch mich.", "Потім стає тихо. У дзеркалі я бачу вже тільки себе."],
    ["Vor dem Haus wartet eine Nachbarin. Sie spricht mit mir, aber sie hat Angst vor Frau Roth.", "Перед будинком чекає сусідка. Вона говорить зі мною, але боїться пані Рот."],
    ["„Gehen Sie nicht mit ihr“, sagt sie. „Dem roten Mantel folgt immer der Wolf.“", "«Не йдіть із нею, – каже вона. – За червоним плащем завжди йде вовк»."]
  ],

  quiz: [
    { t: "c", q: "Was steht auf dem Tisch?", o: ["Ein Spiegel", "Wein und Kuchen", "Kaffee"], a: 1, e: "Auf dem Tisch stehen Wein und Kuchen." },
    { t: "c", q: "Wem gehört der Schatten?", o: ["Der Nachbarin", "Dem Wolf", "Der Großmutter"], a: 2, e: "„Er gehört meiner Großmutter“, sagt Frau Roth." },
    { t: "c", q: "Wo hört Emil die Stimme?", o: ["Sie kommt aus dem Spiegel", "Sie kommt aus der Küche", "Sie kommt von der Straße"], a: 0, e: "Aus dem Spiegel kommt eine Stimme." },
    { t: "c", q: "Wer folgt dem roten Mantel?", o: ["Die Nachbarin", "Der Wolf", "Der Regen"], a: 1, e: "Dem roten Mantel folgt immer der Wolf. Підмет тут у кінці: der Wolf." }
  ],

  gloss: {
    wir: "ми", fahren: "їхати, їдемо", mit: "з, за допомогою (+ Dativ)", der: "артикль: чол. рід Nominativ або жін. рід Dativ", straßenbahn: "трамвай, жін. рід", regen: "дощ", fährt: "їде (fahren); fährt mit – їде разом", frau: "жінка; пані", roth: "прізвище Рот", sitzt: "сидить (sitzen)", neben: "поруч із", mir: "мені, мною (ich, Dativ)", und: "і, та", schweigt: "мовчить (schweigen)", das: "означений артикль, сер. рід", haus: "будинок", steht: "стоїть (stehen)", in: "у, в", einer: "неозначений артикль, жін. рід, Dativ", dunklen: "темний (dunkel)", straße: "вулиця", gibt: "дає (geben)", den: "означений артикль, чол. рід, Akkusativ", schlüssel: "ключ", ich: "я", zögere: "вагаюся (zögern)", dann: "потім", öffne: "відчиняю (öffnen)", die: "означений артикль, жін. рід або множина", tür: "двері", hallo: "агов, привіт", rufe: "гукаю (rufen)", keine: "жодна", antwort: "відповідь, жін. рід", küche: "кухня", brennt: "горить (brennen)", licht: "світло", auf: "на", dem: "означений артикль, чол. або сер. рід, Dativ", tisch: "стіл, чол. рід", stehen: "стоять", wein: "вино, чол. рід", kuchen: "пиріг, чол. рід", ist: "є (sein)", noch: "ще", warm: "теплий", zimmer: "кімната", oben: "нагорі", bett: "ліжко", leer: "порожній", an: "на (вертикальній поверхні), біля", wand: "стіна, жін. рід", hängt: "висить (hängen)", eine: "неозначений артикль, жін. рід", uhr: "годинник", aber: "але", sie: "вона, її; з великої – Ви", es: "воно; тут безособове", fünf: "п’ять", nach: "після", zwölf: "дванадцять", seit: "від, з (+ Dativ)", gestern: "учора", sehe: "бачу (sehen)", spiegel: "дзеркало", im: "у, в (in + dem)", auch: "також", einen: "неозначений артикль, чол. рід, Akkusativ", schatten: "тінь", er: "він", drehe: "обертаюся (sich umdrehen)", mich: "мене, себе (ich, Akkusativ)", um: "частина дієслова umdrehen – обернутися", sehen: "бачити", frage: "питаю (fragen)", ja: "так", sagt: "каже (sagen)", leise: "тихо", gehört: "належить (gehören + Dativ)", meiner: "моїй (meine, Dativ)", großmutter: "бабуся", aus: "з, зсередини (+ Dativ)", kommt: "приходить, лунає (kommen)", stimme: "голос", kind: "дитина, сер. рід", hilf: "допоможи! (helfen)", bin: "є (sein, ich bin)", bei: "у, при (+ Dativ)", ihm: "йому, ньому (er, Dativ)", wem: "кому, кого (wer, Dativ)", wohnt: "мешкає (wohnen)", stadt: "місто", hat: "має (haben)", große: "великі (groß)", augen: "очі (das Auge)", ohren: "вуха (das Ohr)", schöne: "гарна (schön)", jede: "кожна, кожну", nacht: "ніч", singt: "співає (singen)", still: "тихо", nur: "лише; nur noch – тепер уже лише", vor: "перед; Angst vor – страх перед", wartet: "чекає (warten)", nachbarin: "сусідка", spricht: "говорить (sprechen)", angst: "страх, жін. рід", gehen: "іти; gehen Sie – ідіть", nicht: "не", ihr: "їй, нею (sie, Dativ)", roten: "червоний (rot)", mantel: "пальто, плащ", folgt: "іде слідом (folgen + Dativ)", immer: "завжди", wolf: "вовк"
  }
});
