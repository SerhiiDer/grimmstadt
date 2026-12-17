// Урок 2. Формат описано в README.md
addLesson({
  n: 2,
  title: "Das leere Haus",
  uk: "Порожній дім",
  topicDe: "Dativ",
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
    titleDe: "Starke Verben: e wird i oder ie",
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

  // переклад: [українською, [відповіді], слова-підказки, пояснення]. {a|b} – підходить будь-яке
  translate: [
    ["Я допомагаю сусідці.", ["Ich helfe {der|einer|meiner} Nachbarin"], "helfen, die Nachbarin", "Helfen + Dativ. Жіночий рід: der."],
    ["Вона їде автобусом.", ["Sie fährt mit {dem|einem} Bus"], "fahren, der Bus", "Їхати чимось – mit + Dativ. Fahren сильне: sie fährt."],
    ["Книга належить жінці.", ["{Das|Ein} Buch gehört {der|einer} Frau"], "das Buch, gehören, die Frau", "Gehören + Dativ: der Frau."],
    ["Ти говориш із детективом?", ["Sprichst du mit {dem|einem} Detektiv"], "sprechen, der Detektiv", "Sprechen сильне: du sprichst. Mit + Dativ: mit dem."],
    ["Він боїться вовка.", ["Er hat Angst vor {dem|einem} Wolf", "Er fürchtet {den|einen} Wolf"], "Angst haben, der Wolf", "Angst haben vor + Dativ: vor dem Wolf."],
    ["На кухні горить світло.", ["In der Küche brennt {Licht|das Licht|ein Licht}", "Das Licht brennt in der Küche", "Licht brennt in der Küche"], "die Küche, brennen, das Licht", "Де? Dativ: in der Küche. Дієслово на другому місці."],
    ["Дзеркало висить на стіні.", ["{Der|Ein} Spiegel hängt an {der|einer} Wand", "An {der|einer} Wand hängt {ein|der} Spiegel"], "der Spiegel, hängen, die Wand", "На стіні – an, а не auf. Де? Dativ: an der Wand."],
    ["Вона дає мені ключ.", ["Sie gibt mir {den|einen} Schlüssel"], "geben, der Schlüssel", "Кому? Mir, Dativ. Що? Den Schlüssel, Akkusativ."],
    ["Я живу в маленькому місті.", ["Ich {wohne|lebe} in {einer|der} kleinen Stadt"], "wohnen, klein, die Stadt", "Речення з твого тесту. Де? Dativ, жіночий рід: in einer kleinen Stadt."],
    ["Вовк іде слідом за мною.", ["{Der|Ein} Wolf folgt mir"], "der Wolf, folgen", "Folgen + Dativ, без прийменника: mir."],
    ["Голос лунає з дзеркала.", ["{Die|Eine} Stimme kommt aus {dem|einem} Spiegel", "Aus {dem|einem} Spiegel kommt {eine|die} Stimme"], "die Stimme, kommen, der Spiegel", "Aus + Dativ: aus dem Spiegel."],
    ["Він читає книгу, а я допомагаю бабусі.", ["Er liest {ein|das} Buch {und|aber} ich helfe {der|meiner|einer} Großmutter"], "lesen, das Buch, helfen, die Großmutter", "Книга – Akkusativ, бабусі – Dativ. Lesen: er liest."]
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

  // розмова з Claude: співрозмовник, українською, завдання, роль (англійською, йде в текст для Claude)
  talk: {
    pitch: 1.05,
    who: "Die Nachbarin",
    uk: "сусідка",
    task: ["Sie weiß etwas über das leere Haus, aber sie hat Angst. Frag sie!", "Вона щось знає про порожній дім, але боїться. Розпитай її!"],
    role: "the frightened neighbour who lives opposite the empty house. It is raining and she whispers. She does not trust Frau Roth and her red coat.",
    recap: "Emil and Frau Roth go to the grandmother's house. It is empty, but there is wine and warm cake on the kitchen table. The clock has stopped at five past twelve, since yesterday. In the mirror Emil sees the grandmother's shadow sitting on the bed. Her voice comes from the mirror: she is with him, he lives in the city, has big eyes, big ears and a beautiful voice, and he sings somewhere every night. Outside, a neighbour warns Emil that the wolf always follows the red coat.",
    knows: "She lives opposite. Yesterday, shortly after midnight, she saw a tall man with a hat at the grandmother's door. Then she heard a beautiful deep voice singing. She did not see the grandmother come out. She has heard that a singer with such a voice performs in the bar 'Zum siebten Zwerg'.",
    hides: "She did nothing and did not call for help, and she is ashamed of it. She names the bar only after several questions."
  },

  gloss: {
    wir: "ми", fahren: "їхати, їдемо", mit: "з, за допомогою (+ Dativ)", der: "артикль: чол. рід Nominativ або жін. рід Dativ", straßenbahn: "трамвай, жін. рід", regen: "дощ", fährt: "їде (fahren); fährt mit – їде разом", frau: "жінка; пані", roth: "прізвище Рот", sitzt: "сидить (sitzen)", neben: "поруч із", mir: "мені, мною (ich, Dativ)", und: "і, та", schweigt: "мовчить (schweigen)", das: "означений артикль, сер. рід", haus: "будинок", steht: "стоїть (stehen)", in: "у, в", einer: "неозначений артикль, жін. рід, Dativ", dunklen: "темний (dunkel)", straße: "вулиця", gibt: "дає (geben)", den: "означений артикль, чол. рід, Akkusativ", schlüssel: "ключ", ich: "я", zögere: "вагаюся (zögern)", dann: "потім", öffne: "відчиняю (öffnen)", die: "означений артикль, жін. рід або множина", tür: "двері", hallo: "агов, привіт", rufe: "гукаю (rufen)", keine: "жодна", antwort: "відповідь, жін. рід", küche: "кухня", brennt: "горить (brennen)", licht: "світло", auf: "на", dem: "означений артикль, чол. або сер. рід, Dativ", tisch: "стіл, чол. рід", stehen: "стоять", wein: "вино, чол. рід", kuchen: "пиріг, чол. рід", ist: "є (sein)", noch: "ще", warm: "теплий", zimmer: "кімната", oben: "нагорі", bett: "ліжко", leer: "порожній", an: "на (вертикальній поверхні), біля", wand: "стіна, жін. рід", hängt: "висить (hängen)", eine: "неозначений артикль, жін. рід", uhr: "годинник", aber: "але", sie: "вона, її; з великої – Ви", es: "воно; тут безособове", fünf: "п’ять", nach: "після", zwölf: "дванадцять", seit: "від, з (+ Dativ)", gestern: "учора", sehe: "бачу (sehen)", spiegel: "дзеркало", im: "у, в (in + dem)", auch: "також", einen: "неозначений артикль, чол. рід, Akkusativ", schatten: "тінь", er: "він", drehe: "обертаюся (sich umdrehen)", mich: "мене, себе (ich, Akkusativ)", um: "частина дієслова umdrehen – обернутися", sehen: "бачити", frage: "питаю (fragen)", ja: "так", sagt: "каже (sagen)", leise: "тихо", gehört: "належить (gehören + Dativ)", meiner: "моїй (meine, Dativ)", großmutter: "бабуся", aus: "з, зсередини (+ Dativ)", kommt: "приходить, лунає (kommen)", stimme: "голос", kind: "дитина, сер. рід", hilf: "допоможи! (helfen)", bin: "є (sein, ich bin)", bei: "у, при (+ Dativ)", ihm: "йому, ньому (er, Dativ)", wem: "кому, кого (wer, Dativ)", wohnt: "мешкає (wohnen)", stadt: "місто", hat: "має (haben)", große: "великі (groß)", augen: "очі (das Auge)", ohren: "вуха (das Ohr)", schöne: "гарна (schön)", jede: "кожна, кожну", nacht: "ніч", singt: "співає (singen)", still: "тихо", nur: "лише; nur noch – тепер уже лише", vor: "перед; Angst vor – страх перед", wartet: "чекає (warten)", nachbarin: "сусідка", spricht: "говорить (sprechen)", angst: "страх, жін. рід", gehen: "іти; gehen Sie – ідіть", nicht: "не", ihr: "їй, нею (sie, Dativ)", roten: "червоний (rot)", mantel: "пальто, плащ", folgt: "іде слідом (folgen + Dativ)", immer: "завжди", wolf: "вовк"
  }
});
