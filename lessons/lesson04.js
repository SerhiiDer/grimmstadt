// Урок 4. Формат описано в README.md
addLesson({
  n: 4,
  title: "Sieben kleine Zeugen",
  uk: "Семеро маленьких свідків",
  topicDe: "Adjektivendungen",
  topic: "Закінчення прикметників",

  words: [
    ["das Auge", "die Augen", "око", "[Das Auge] ist gelb.", "Око жовте."],
    ["der Mann", "die Männer", "чоловік", "Vor mir steht [ein Mann].", "Переді мною стоїть чоловік."],
    ["der Zeuge", "die Zeugen", "свідок", "[Der Zeuge] sagt nichts.", "Свідок нічого не каже."],
    ["der Gast", "die Gäste", "гість, відвідувач", "[Der Gast] trinkt Kaffee.", "Відвідувач п’є каву."],
    ["der Name", "die Namen", "ім’я, прізвище", "[Der Name] ist wichtig.", "Ім’я важливе."],
    ["die Geschichte", "die Geschichten", "історія", "Das ist [eine Geschichte] ohne Ende.", "Це історія без кінця."],
    ["gefallen", "es gefällt", "подобатися", "Das Bild [gefällt mir].", "Картина мені подобається.", "+ Dativ"],
    ["zeigen", "er zeigt", "показувати, вказувати", "Er [zeigt auf das] Bild.", "Він показує на картину.", "auf + Akkusativ"],
    ["verkaufen", "er verkauft", "продавати", "Er [verkauft das] Buch an einen Mann.", "Він продає книгу одному чоловікові.", "+ Akkusativ"],
    ["lachen", "er lacht", "сміятися", "Herr Wolf [lacht über den] Detektiv.", "Пан Вольф сміється з детектива.", "über + Akkusativ"],
    ["geben", "er gibt", "давати (кому?)", "Ich [gebe dem] Mann das Papier.", "Я даю чоловікові папір.", "+ Dativ"],
    ["lesen", "er liest", "читати", "Er [liest den] Satz.", "Він читає речення.", "+ Akkusativ"],
    ["schlafen", "er schläft", "спати", "Die junge Frau [schläft].", "Молода жінка спить."],
    ["groß", "", "великий; високий", "Der Mann ist [groß].", "Чоловік високий."],
    ["jung", "", "молодий", "Die Frau ist [jung].", "Жінка молода."],
    ["freundlich", "", "привітний", "Der Wolf ist nicht [freundlich].", "Вовк не привітний."],
    ["reich", "", "багатий", "Der Mann ohne Schatten ist [reich].", "Чоловік без тіні багатий."],
    ["wichtig", "", "важливий", "Das Ende ist [wichtig].", "Кінець важливий."],
    ["laut", "", "гучний; вголос", "Er liest den Satz [laut].", "Він читає речення вголос."],
    ["langsam", "", "повільний, повільно", "Ich drehe mich [langsam] um.", "Я повільно обертаюся."],
    ["nichts", "", "нічого", "Wir sagen [nichts].", "Ми нічого не кажемо."]
  ],

  // відмінювання: [дієслово, переклад, "ich, du, er, wir, ihr, sie", які форми виділити (0–5)]
  verbs: {
    titleDe: "Modalverben und wissen",
    title: "Модальні дієслова і wissen",
    text: `
      <p>Могти, мусити, хотіти, знати. Тут два правила:</p>
      <p>1. Форми <i>ich</i> та <i>er</i> однакові й без закінчення: <i>ich kann, er kann</i>.<br>2. В однині інша голосна, ніж у множині: <i>ich k<b>a</b>nn, wir k<b>ö</b>nnen</i>.</p>
      <p>Після модального друге дієслово стоїть у кінці й не змінюється:</p>
      <p class="de">Ich kann den Satz lesen.</p>
      <p><i>Wissen</i> не модальне, але поводиться так само. <i>Wissen</i> – знати факт, <i>kennen</i> – бути знайомим: <i>Ich weiß es. Ich kenne ihn.</i></p>`,
    list: [
      ["können", "могти, вміти", "kann, kannst, kann, können, könnt, können", "012"],
      ["müssen", "мусити", "muss, musst, muss, müssen, müsst, müssen", "012"],
      ["wollen", "хотіти", "will, willst, will, wollen, wollt, wollen", "012"],
      ["wissen", "знати", "weiß, weißt, weiß, wissen, wisst, wissen", "012"]
    ]
  },

  grammar: `
    <p>Найстрашніша таблиця німецької тримається на одній ідеї: <b>хтось у групі слів має показати рід</b>. Якщо це зробив артикль, прикметник відпочиває. Якщо ні, працює прикметник.</p>
    <h3>Артикль показав рід</h3>
    <p class="de">der alte Mann<br>die junge Frau<br>das kleine Zimmer</p>
    <p>Після <i>der, die, das</i> в однині просто <b>-e</b>.</p>
    <h3>Артикль промовчав</h3>
    <p class="de">ein alter Mann<br>ein kleines Zimmer</p>
    <p><i>Ein</i> однаковий для чоловічого й середнього роду, тож рід показує прикметник: <i>de<b>r</b></i> дає <i>alte<b>r</b></i>, <i>da<b>s</b></i> дає <i>kleine<b>s</b></i>. З жіночим усе видно одразу: <i>eine junge Frau</i>.</p>
    <h3>Коли завжди -en</h3>
    <p class="de">Ich sehe einen alten Mann.<br>ein Mann mit einem alten Mantel</p>
    <p>Якщо є артикль, то <b>-en</b> буде у двох випадках:</p>
    <p>1. чоловічий рід в Akkusativ: <i>den alt<b>en</b> Mann, einen alt<b>en</b> Mann</i>;<br>2. увесь Dativ: <i>dem alt<b>en</b> Mann, einer klein<b>en</b> Stadt</i>.</p>
    <h3>Множина</h3>
    <p class="de">sieben kleine Männer<br>die sieben kleinen Männer</p>
    <p>Без артикля <b>-e</b>, після <i>die</i> або <i>meine</i> – <b>-en</b>.</p>
    <p>Повна таблиця є за кнопкою «Таблиця», розділ «Прикметники». А якщо прикметник стоїть після іменника, закінчення немає: <i>Der Mann ist alt.</i></p>`,

  // переклад: [українською, [відповіді], слова-підказки, пояснення]. {a|b} – підходить будь-яке
  translate: [
    ["Я бачу старого чоловіка.", ["Ich sehe {einen|den} alten Mann"], "sehen, alt, der Mann", "Чоловічий рід в Akkusativ: einen alten Mann."],
    ["У нього великі очі.", ["Er hat große Augen"], "haben, groß, die Augen", "Множина без артикля: große."],
    ["Молода жінка спить.", ["{Die|Eine} junge Frau schläft"], "jung, die Frau, schlafen", "І після die, і після eine: junge. Schlafen: sie schläft."],
    ["Це маленька кімната.", ["Das ist ein kleines Zimmer", "Das ist das kleine Zimmer", "Es ist ein kleines Zimmer"], "klein, das Zimmer", "Ein мовчить про рід, тому kleines."],
    ["Старий чоловік читає книгу.", ["Der alte Mann liest {ein|das} Buch", "Ein alter Mann liest {ein|das} Buch"], "alt, der Mann, lesen, das Buch", "Der alte Mann, але ein alter Mann."],
    ["Картина мені подобається.", ["{Das|Ein} Bild gefällt mir", "Mir gefällt das Bild"], "das Bild, gefallen", "Gefallen + Dativ: mir. Das Bild gefällt."],
    ["Я можу прочитати це речення.", ["Ich kann {den|diesen} Satz lesen"], "können, der Satz, lesen", "Після kann друге дієслово йде в кінець: lesen."],
    ["Ти мусиш чекати.", ["Du musst warten"], "müssen, warten", "Du musst + warten у кінці."],
    ["Він не хоче співати.", ["Er will nicht singen", "Er möchte nicht singen"], "wollen, singen", "Er will, без закінчення -t. Nicht стоїть перед singen."],
    ["Ми нічого не знаємо.", ["Wir wissen nichts"], "wissen, nichts", "Заперечення одне: nichts. Другого nicht не треба."],
    ["Вовк продає кінці багатому чоловікові.", ["Der Wolf verkauft die Enden an {einen|den} reichen Mann", "Der Wolf verkauft Enden an {einen|den} reichen Mann", "Der Wolf verkauft {einem|dem} reichen Mann {die Enden|Enden}"], "der Wolf, verkaufen, die Enden, reich, der Mann", "Verkaufen an + Akkusativ: an einen reichen Mann. Dativ без an теж можна: einem reichen Mann."],
    ["Чоловік із сірою бородою показує на стару картину.", ["{Der|Ein} Mann mit {dem|einem} grauen Bart zeigt auf das alte Bild", "{Der|Ein} Mann mit {dem|einem} grauen Bart zeigt auf ein altes Bild", "{Der|Ein} Mann mit grauem Bart zeigt auf das alte Bild", "{Der|Ein} Mann mit grauem Bart zeigt auf ein altes Bild"], "der Mann, grau, der Bart, zeigen, alt, das Bild", "Mit + Dativ: mit dem grauen Bart. Zeigen auf + Akkusativ: auf das alte Bild."]
  ],

  story: [
    ["Ich drehe mich langsam um. Vor mir steht ein großer Mann mit einem grauen Bart. Er hat gelbe Augen und ein freundliches Lächeln. Das freundliche Lächeln gefällt mir nicht.", "Я повільно обертаюся. Переді мною стоїть високий чоловік із сірою бородою. У нього жовті очі й привітна усмішка. Привітна усмішка мені не подобається."],
    ["„Mein Name ist Wolf“, sagt er. „Ein ganz normaler Name. Was machen Sie in meinem kleinen Zimmer?“", "«Моє прізвище Вольф, – каже він. – Цілком звичайне прізвище. Що ви робите в моїй маленькій кімнаті?»"],
    ["„Ich suche eine alte Frau“, sage ich.", "«Я шукаю стару жінку», – кажу я."],
    ["Er lacht. „Eine alte Frau und ein Wolf. Das ist eine sehr alte Geschichte, Herr Falk.“", "Він сміється. «Стара жінка і вовк. Це дуже стара історія, пане Фальк»."],
    ["Plötzlich ist es dunkel. Ich höre schnelle Schritte. Dann brennt das Licht wieder, und Herr Wolf ist weg. Nur sein grauer Hut liegt noch da.", "Раптом стає темно. Я чую швидкі кроки. Потім світло знову горить, а пана Вольфа немає. Лише його сірий капелюх іще лежить."],
    ["Ich gehe zurück in die Bar. Die Gäste sind weg. Nur an einem langen Tisch sitzen sieben kleine Männer. Sie tragen rote Mützen und trinken heiße Milch. Auch der Barmann sitzt dort.", "Я повертаюся в бар. Відвідувачів немає. Лише за довгим столом сидять семеро маленьких чоловіків. На них червоні шапки, і вони п’ють гаряче молоко. Бармен теж сидить там."],
    ["„Wir sind Zeugen“, sagt der erste Mann. „Wir sehen alles“, sagt der zweite. „Aber wir sagen nichts“, sagt der dritte.", "«Ми свідки», – каже перший чоловік. «Ми все бачимо», – каже другий. «Але нічого не кажемо», – каже третій."],
    ["Ich lege das kleine Stück Papier auf den Tisch. Plötzlich ist es sehr still.", "Я кладу клаптик паперу на стіл. Раптом стає дуже тихо."],
    ["„Das ist unser Ende“, sagt der Barmann leise. „Wir suchen es seit drei Tagen. Und seit drei Tagen schläft sie.“", "«Це наш кінець, – тихо каже бармен. – Ми шукаємо його вже три дні. І вже три дні вона спить»."],
    ["Er zeigt auf das alte Bild über der Theke. Die junge Frau hat schwarze Haare, weiße Haut und rote Lippen. Und sie hat geschlossene Augen.", "Він показує на стару картину над стійкою. У молодої жінки чорне волосся, біла шкіра й червоні губи. І заплющені очі."],
    ["„Geben Sie uns das Ende“, sagt er. „Dann sagen wir Ihnen alles.“", "«Віддайте нам кінець, – каже він. – Тоді ми вам усе скажемо»."],
    ["Ich gebe ihm das Papier. Er liest den kurzen Satz laut. Auf dem alten Bild öffnet die junge Frau die Augen.", "Я даю йому папір. Він читає коротке речення вголос. На старій картині молода жінка розплющує очі."],
    ["„Der Wolf arbeitet nicht allein“, sagt der Barmann. „Er verkauft die Enden an einen reichen Mann.“", "«Вовк працює не сам, – каже бармен. – Він продає кінці одному багатому чоловікові»."],
    ["„Wie heißt der Mann?“", "«Як звати цього чоловіка?»"],
    ["„Er hat keinen Namen“, sagt der kleine Mann. „Und er hat keinen Schatten.“", "«У нього немає імені, – каже маленький чоловік. – І в нього немає тіні»."]
  ],

  quiz: [
    { t: "c", q: "Was gefällt Emil nicht?", o: ["Das freundliche Lächeln", "Der graue Hut", "Die heiße Milch"], a: 0, e: "Das freundliche Lächeln gefällt mir nicht." },
    { t: "c", q: "Was trinken die sieben Männer?", o: ["Kalten Kaffee", "Roten Wein", "Heiße Milch"], a: 2, e: "Sie trinken heiße Milch." },
    { t: "c", q: "Was macht die junge Frau auf dem Bild am Ende?", o: ["Sie schläft", "Sie öffnet die Augen", "Sie singt ein Lied"], a: 1, e: "Бармен прочитав кінець уголос, і die junge Frau öffnet die Augen." },
    { t: "c", q: "An wen verkauft der Wolf die Enden?", o: ["An den Barmann", "An Frau Roth", "An einen Mann ohne Schatten"], a: 2, e: "An einen reichen Mann. Er hat keinen Namen und keinen Schatten." }
  ],

  // розмова з Claude: співрозмовник, українською, завдання, роль (англійською, йде в текст для Claude)
  talk: {
    pitch: 0.6,
    who: "Herr Wolf",
    uk: "пан Вольф",
    task: ["Er ist höflich und hat eine schöne Stimme, aber er sagt nicht die Wahrheit. Finde die Lüge!", "Він чемний і має гарний голос, але не каже правди. Знайди брехню!"],
    role: "Herr Wolf, a tall, charming singer with a grey beard, yellow eyes and a beautiful voice. Emil meets him again later that night in the empty street behind the bar. He is polite and amused, and he lies.",
    recap: "The singer is called Herr Wolf. He jokes about an old woman and a wolf, then the light goes out and he is gone; only his grey hat is left. In the bar sit seven small men in red caps, witnesses who say nothing. The paper is their ending: for three days the young woman in their picture has been asleep. Emil gives it back, the barman reads it aloud, and she opens her eyes. In return they tell him that the wolf does not work alone. He sells the endings to a rich man who has no name and no shadow.",
    knows: "He sings in the bar every night. He sells endings to the man without a shadow, who pays well. He knows that the grandmother is alive.",
    hides: "Everything above. He says he was at home last night, although he sang in the bar. He says he has never met the grandmother, but he praises her cake. Let Emil catch exactly these two contradictions. When caught he laughs and admits only that he 'knows the house'. He never says where the grandmother is and never gives more about the rich man than 'Ich kenne keinen Namen'."
  },

  gloss: {
    ich: "я", drehe: "обертаюся (sich umdrehen)", mich: "мене, себе (ich, Akkusativ)", langsam: "повільно", um: "частина дієслова umdrehen – обернутися", vor: "перед", mir: "мені, мною (ich, Dativ)", steht: "стоїть (stehen)", ein: "неозначений артикль", großer: "великий, високий (groß)", mann: "чоловік", mit: "з (+ Dativ)", einem: "неозначений артикль, Dativ", grauen: "сірий (grau), Dativ", bart: "борода, чол. рід", er: "він", hat: "має (haben)", gelbe: "жовті (gelb)", augen: "очі (das Auge)", und: "і, та; а", freundliches: "привітна (freundlich), рід показує прикметник", lächeln: "усмішка, сер. рід", das: "означений артикль, сер. рід; це", freundliche: "привітна (freundlich), рід показує артикль", gefällt: "подобається (gefallen + Dativ)", nicht: "не", mein: "мій", name: "ім’я, прізвище", ist: "є (sein)", wolf: "вовк; тут ще й прізвище Вольф", sagt: "каже (sagen)", ganz: "цілком", normaler: "звичайний (normal)", was: "що", machen: "робити, робите", sie: "вона; вони; з великої – Ви", in: "у, в", meinem: "мій, Dativ (mein)", kleinen: "маленький (klein), Dativ", zimmer: "кімната", suche: "шукаю (suchen)", eine: "неозначений артикль, жін. рід", alte: "стара, старе (alt)", frau: "жінка; пані", sage: "кажу (sagen)", lacht: "сміється (lachen)", sehr: "дуже", geschichte: "історія", herr: "пан", falk: "прізвище Фальк", plötzlich: "раптом", es: "воно, його; тут безособове", dunkel: "темно", höre: "чую (hören)", schnelle: "швидкі (schnell)", schritte: "кроки (der Schritt)", dann: "потім, тоді", brennt: "горить (brennen)", licht: "світло", wieder: "знову", weg: "немає, зник", nur: "лише", sein: "його", grauer: "сірий (grau)", hut: "капелюх", liegt: "лежить (liegen)", noch: "ще", da: "тут, там", gehe: "іду (gehen)", zurück: "назад", die: "означений артикль, жін. рід або множина", bar: "бар, жін. рід", gäste: "гості, відвідувачі (der Gast)", sind: "є (sein)", an: "за, біля; verkaufen an – продавати комусь", langen: "довгий (lang), Dativ", tisch: "стіл", sitzen: "сидять", sieben: "сім", kleine: "маленькі, маленький (klein)", männer: "чоловіки (der Mann)", tragen: "носять, мають на собі", rote: "червоні (rot)", mützen: "шапки (die Mütze)", trinken: "п’ють", heiße: "гаряче (heiß)", milch: "молоко, жін. рід", auch: "теж", der: "артикль: чол. рід Nominativ або жін. рід Dativ", barmann: "бармен", sitzt: "сидить (sitzen)", dort: "там", wir: "ми", zeugen: "свідки (der Zeuge)", erste: "перший", sehen: "бачимо", alles: "усе", zweite: "другий", aber: "але", sagen: "казати, кажемо", nichts: "нічого", dritte: "третій", lege: "кладу (legen)", stück: "шматок, сер. рід", papier: "папір, сер. рід", auf: "на", den: "означений артикль, чол. рід, Akkusativ", still: "тихо", unser: "наш", ende: "кінець", leise: "тихо", suchen: "шукаємо", seit: "від, уже протягом (+ Dativ)", drei: "три", tagen: "дні (der Tag), Dativ множини", schläft: "спить (schlafen)", zeigt: "показує (zeigen auf)", bild: "картина", über: "над", theke: "барна стійка, жін. рід", junge: "молода (jung)", schwarze: "чорні (schwarz)", haare: "волосся, множина (das Haar)", weiße: "біла (weiß)", haut: "шкіра, жін. рід", lippen: "губи (die Lippe)", geschlossene: "заплющені (schließen)", geben: "давати; geben Sie – дайте", uns: "нам, нас", ihnen: "Вам (Sie, Dativ)", gebe: "даю (geben)", ihm: "йому (er, Dativ)", liest: "читає (lesen)", kurzen: "коротке (kurz), Akkusativ", satz: "речення, чол. рід", laut: "вголос, гучно", dem: "означений артикль, чол. або сер. рід, Dativ", alten: "стара (alt), Dativ", öffnet: "відкриває (öffnen)", arbeitet: "працює (arbeiten)", allein: "сам, один", verkauft: "продає (verkaufen)", enden: "кінці (das Ende)", einen: "неозначений артикль, чол. рід, Akkusativ", reichen: "багатий (reich), Akkusativ", wie: "як", heißt: "зветься (heißen)", keinen: "жодного, немає (kein), Akkusativ", namen: "ім’я, Akkusativ (der Name)", schatten: "тінь"
  }
});
