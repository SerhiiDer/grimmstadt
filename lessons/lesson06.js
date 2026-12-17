// Урок 6. Формат описано в README.md
addLesson({
  n: 6,
  title: "Was gestern passiert ist",
  uk: "Що сталося вчора",
  topicDe: "Perfekt",
  topic: "Perfekt: минулий час у розмові",

  words: [
    ["der Kater", "die Kater", "кіт", "[Der Kater] trägt Stiefel.", "Кіт носить чоботи."],
    ["der Stiefel", "die Stiefel", "чобіт", "Er sucht [einen Stiefel].", "Він шукає чобіт."],
    ["die Brücke", "die Brücken", "міст", "Sie geht über [die Brücke].", "Вона йде через міст."],
    ["die Wahrheit", "die Wahrheiten", "правда", "Er sagt [die Wahrheit].", "Він каже правду."],
    ["das Geld", "die Gelder", "гроші", "Ich gebe ihm [das Geld].", "Я даю йому гроші."],
    ["der Jäger", "die Jäger", "мисливець", "[Der Jäger] geht in den Wald.", "Мисливець іде в ліс."],
    ["passieren", "es passiert, ist passiert", "ставатися", "Was ist gestern [passiert]?", "Що сталося вчора?"],
    ["erzählen", "er erzählt, hat erzählt", "розповідати", "Der Kater [erzählt von der] Nacht.", "Кіт розповідає про ніч.", "von + Dativ"],
    ["lügen", "er lügt, hat gelogen", "брехати", "Frau Roth hat [gelogen].", "Пані Рот збрехала."],
    ["treffen", "er trifft, hat getroffen", "зустрічати", "Sie hat den Wolf [getroffen].", "Вона зустріла вовка.", "+ Akkusativ"],
    ["einsteigen", "er steigt ein, ist eingestiegen", "сідати (в машину)", "Sie ist in das Taxi [eingestiegen].", "Вона сіла в таксі.", "in + Akkusativ"],
    ["mitnehmen", "er nimmt mit, hat mitgenommen", "брати з собою", "Er hat das Buch [mitgenommen].", "Він узяв книгу з собою.", "+ Akkusativ"],
    ["weinen", "er weint, hat geweint", "плакати", "Sie hat [geweint].", "Вона плакала."],
    ["vergessen", "er vergisst, hat vergessen", "забувати", "Ich habe den Namen [vergessen].", "Я забув ім’я.", "+ Akkusativ"],
    ["gestern", "", "учора", "Wo waren Sie [gestern]?", "Де ви були вчора?"],
    ["nie", "", "ніколи", "Ich habe [nie] gelogen.", "Я ніколи не брехав."],
    ["viel", "", "багато", "Ich habe [viel] gesehen.", "Я багато бачив."],
    ["zusammen", "", "разом", "Sie sind [zusammen] weggegangen.", "Вони пішли разом."],
    ["vielleicht", "", "можливо", "[Vielleicht] hat sie gelogen.", "Можливо, вона збрехала."],
    ["schon", "", "уже", "Ich habe das [schon] vergessen.", "Я це вже забув."]
  ],

  verbs: {
    titleDe: "Das Perfekt: haben oder sein",
    title: "Минулий час: haben чи sein",
    taskDe: "Schreib die Formen im Perfekt",
    task: "Впиши форми минулого часу (Perfekt)",
    text: `
      <p>Минулий час складається з двох частин: <i>haben</i> або <i>sein</i> плюс форма на <b>ge-</b>. Змінюється лише перша частина, друга завжди однакова.</p>
      <p class="de">ich habe gesehen, du hast gesehen</p>
      <p><b>Sein</b> беруть дієслова руху з місця на місце: <i>gehen, kommen, fahren, einsteigen</i>. А ще <i>bleiben</i> і <i>passieren</i>. Решта майже всі з <b>haben</b>.</p>
      <p>У вправі впиши обидві частини: <i>habe gesehen</i>.</p>`,
    list: [
      ["sehen", "бачити", "habe gesehen, hast gesehen, hat gesehen, haben gesehen, habt gesehen, haben gesehen", ""],
      ["sagen", "казати", "habe gesagt, hast gesagt, hat gesagt, haben gesagt, habt gesagt, haben gesagt", ""],
      ["gehen", "іти", "bin gegangen, bist gegangen, ist gegangen, sind gegangen, seid gegangen, sind gegangen", "012345"],
      ["kommen", "приходити", "bin gekommen, bist gekommen, ist gekommen, sind gekommen, seid gekommen, sind gekommen", "012345"]
    ]
  },

  grammar: `
    <p>Так німці розповідають про минуле в розмові. У тесті ти написав <i>sind gegangen</i> без помилок, тож основа в тебе є.</p>
    <h3>Рамка: початок і кінець</h3>
    <p class="de">Ich <b>habe</b> gestern ein Buch <b>gekauft</b>.</p>
    <p><i>Haben</i> або <i>sein</i> на другому місці, друга частина в самому кінці. Усе інше між ними.</p>
    <h3>Як зробити другу частину</h3>
    <table>
      <tr><th>звичайні</th><th>сильні</th></tr>
      <tr><td>ge-…-t</td><td>ge-…-en</td></tr>
      <tr><td>sagen<br><mark>gesagt</mark></td><td>sehen<br><mark>gesehen</mark></td></tr>
      <tr><td>kaufen<br><mark>gekauft</mark></td><td>nehmen<br><mark>genommen</mark></td></tr>
      <tr><td>warten<br><mark>gewartet</mark></td><td>sprechen<br><mark>gesprochen</mark></td></tr>
    </table>
    <p>У сильних голосна часто міняється. Тому на картках тепер є ще одна форма: <i>er lügt, hat gelogen</i>.</p>
    <h3>Коли ge- немає або воно всередині</h3>
    <p>З <i>be-, er-, ver-</i> та на <i>-ieren</i> немає <b>ge-</b>: <i>verstanden, erzählt, passiert</i>.</p>
    <p>У дієслів, що діляться, воно всередині: <i>mit<b>ge</b>nommen, ein<b>ge</b>stiegen, weg<b>ge</b>gangen</i>.</p>
    <h3>Haben чи sein?</h3>
    <p class="de">Sie ist gekommen. Sie hat gewartet.</p>
    <p>Переміщаєшся з місця на місце – <i>sein</i>. Інакше майже завжди <i>haben</i>.</p>
    <h3>Був і мав</h3>
    <p>Для <i>sein</i> і <i>haben</i> зазвичай беруть коротку форму: <i>ich <b>war</b>, ich <b>hatte</b></i>.</p>
    <h3>Разом із weil</h3>
    <p class="de">…, weil sie gelogen <b>hat</b>.</p>
    <p>Після <i>weil</i> та <i>dass</i> у самий кінець іде <i>haben</i> або <i>sein</i>.</p>`,

  translate: [
    ["Вчора я купив нову книжку.", ["Gestern habe ich {ein neues|das neue} Buch gekauft", "Ich habe gestern {ein neues|das neue} Buch gekauft"], "gestern, kaufen, neu, das Buch", "Речення з твого тесту. Рамка: habe на другому місці, gekauft у кінці."],
    ["Вчора ми пішли додому.", ["Gestern sind wir nach Hause gegangen", "Wir sind gestern nach Hause gegangen"], "gestern, nach Hause, gehen", "Рух, тому sein: sind gegangen."],
    ["Що сталося?", ["Was ist passiert"], "was, passieren", "Passieren береться із sein і без ge-."],
    ["Я бачив вовка.", ["Ich habe {den|einen} Wolf gesehen"], "sehen, der Wolf", "Sehen сильне: gesehen. Кого? Akkusativ."],
    ["Він нічого не сказав.", ["Er hat nichts gesagt"], "nichts, sagen", "Заперечення одне: nichts."],
    ["Вона сіла в таксі.", ["Sie ist {in das|ins|in ein} Taxi eingestiegen"], "einsteigen, das Taxi", "Рух, тому ist. Ge стоїть усередині: eingestiegen."],
    ["Ти зустрів детектива?", ["Hast du {den|einen} Detektiv getroffen"], "treffen, der Detektiv", "У питанні першим іде hast, а getroffen лишається в кінці."],
    ["Я не знаю, чому він сьогодні не прийшов.", ["Ich weiß nicht warum er heute nicht gekommen ist"], "wissen, warum, heute, kommen", "Речення з твого тесту. Після warum, як і після weil, ist іде в самий кінець."],
    ["Ми говорили про правду.", ["Wir haben über die Wahrheit {geredet|gesprochen}"], "reden, die Wahrheit", "Reden über + Akkusativ. Звичайне дієслово: geredet."],
    ["Кіт розповів про мисливця.", ["{Der|Ein} Kater hat von {dem|einem} Jäger erzählt", "{Der|Ein} Kater hat über {den|einen} Jäger erzählt"], "der Kater, erzählen, der Jäger", "Erzählen починається на er-, тому без ge-. Von + Dativ."],
    ["Вона збрехала, бо боялася.", ["Sie hat gelogen weil sie Angst hatte", "Sie hat gelogen weil sie Angst gehabt hat"], "lügen, weil, Angst haben", "Lügen – gelogen. Після weil дієслово в кінці: Angst hatte."],
    ["Він узяв книгу з собою й забув гроші.", ["Er hat {das|ein} Buch mitgenommen und {das|sein} Geld vergessen", "Er hat {das|ein} Buch mitgenommen und hat {das|sein} Geld vergessen", "Er hat {das|ein} Buch mitgenommen und er hat {das|sein} Geld vergessen"], "mitnehmen, das Buch, vergessen, das Geld", "Mitgenommen: ge всередині. Vergessen: ver-, тому без ge-."]
  ],

  story: [
    ["Ich stehe vor dem leeren Auto. Was ist passiert? Ich war nur zwei Stunden weg.", "Я стою перед порожньою машиною. Що сталося? Мене не було лише дві години."],
    ["Neben dem Auto steht ein altes Taxi. Der Fahrer sitzt auf dem Taxi, nicht im Taxi. Er trägt hohe Stiefel. Und er ist ein Kater.", "Поруч із машиною стоїть старе таксі. Водій сидить на таксі, а не в таксі. На ньому високі чоботи. І він кіт."],
    ["„Haben Sie eine Frau gesehen?“, frage ich. „Sie hat hier im Auto gewartet.“", "«Ви бачили жінку? – питаю я. – Вона чекала тут, у машині»."],
    ["„Ich habe viel gesehen“, sagt der Kater. „Aber ich habe schon viel vergessen.“", "«Я багато бачив, – каже кіт. – Але багато вже й забув»."],
    ["Ich gebe ihm Geld. Plötzlich hat er nichts mehr vergessen.", "Я даю йому гроші. Раптом він уже нічого не забув."],
    ["„Um vier Uhr ist ein großer Mann gekommen“, erzählt er. „Ohne Hut. Aber ich habe seine Ohren gesehen.“", "«О четвертій прийшов високий чоловік, – розповідає він. – Без капелюха. Але я бачив його вуха»."],
    ["„Hat er sie mitgenommen?“", "«Він забрав її з собою?»"],
    ["„Nein. Sie hat ihren Mantel in das Auto gelegt und ist zu ihm gegangen. Allein. Sie haben leise geredet. Er hat gefragt: ‚Hast du das Buch?‘ Und sie hat gesagt: ‚Ja.‘“", "«Ні. Вона поклала свій плащ у машину й пішла до нього. Сама. Вони тихо говорили. Він спитав: “Книга в тебе?” І вона сказала: “Так”»."],
    ["Ich öffne meine Tasche. Das Buch ist weg.", "Я відкриваю свою сумку. Книги немає."],
    ["„Dann sind sie zusammen über die Brücke gegangen“, sagt der Kater. „In die Mühlenstraße.“", "«Потім вони разом пішли через міст, – каже кіт. – На Мюленштрасе»."],
    ["„Sie hat also gelogen“, sage ich.", "«Отже, вона збрехала», – кажу я."],
    ["„Vielleicht. Aber sie hat geweint. Ich habe noch nie einen Dieb gesehen, der weint.“", "«Можливо. Але вона плакала. Я ще ніколи не бачив злодія, який плаче»."],
    ["Dann gibt er mir ein Stück Papier. „Das hat sie auf der Straße verloren.“", "Потім він дає мені клаптик паперу. «Це вона загубила на вулиці»."],
    ["Auf dem Papier steht nur ein Satz: „Es war einmal ein Jäger.“", "На папері лише одне речення: «Жив собі колись мисливець»."],
    ["Ich weiß nicht, warum, aber meine Hand ist plötzlich kalt.", "Не знаю чому, але моя рука раптом холодна."]
  ],

  quiz: [
    { t: "c", q: "Wer hat alles gesehen?", o: ["Der Schneider", "Der Kater", "Die Nachbarin"], a: 1, e: "Der Kater hat viel gesehen, а за гроші ще й усе згадав." },
    { t: "c", q: "Was hat Frau Roth gemacht?", o: ["Sie ist allein zu dem großen Mann gegangen", "Sie ist in das Taxi eingestiegen", "Sie hat im Auto geschlafen"], a: 0, e: "Sie ist zu ihm gegangen. Allein." },
    { t: "c", q: "Was ist nicht mehr in Emils Tasche?", o: ["Der Knopf", "Das Geld", "Das Buch"], a: 2, e: "Ich öffne meine Tasche. Das Buch ist weg." },
    { t: "c", q: "Wohin sind die zwei gegangen?", o: ["In die Bar", "In die Mühlenstraße", "Nach Hause"], a: 1, e: "Über die Brücke, in die Mühlenstraße. Цю адресу Еміль уже бачив на рахунку." }
  ],

  talk: {
    pitch: 1.25,
    who: "Der Kater",
    uk: "кіт-таксист",
    task: ["Er hat in der Nacht alles gesehen. Was ist passiert? Frag ihn!", "Він усе бачив тієї ночі. Що сталося? Розпитай його!"],
    role: "a tomcat in high boots who drives an old taxi at night. He is lazy, clever and a little greedy: his memory gets better when someone mentions money. It is early morning beside Emil's empty car.",
    recap: "A tomcat in boots, a taxi driver, saw what happened at four o'clock. A big man with big ears and no hat came. Frau Roth put her red coat into the car and went to him alone. He asked for the book and she had it: she had taken it from Emil's bag. They went over the bridge to Mühlenstraße together. She was crying. She lost a piece of paper with one sentence: 'Es war einmal ein Jäger.'",
    knows: "Everything in the recap, as an eyewitness. He was sitting on his taxi. The big man had a beautiful voice. The two spoke quietly for about ten minutes. He has driven a man in black to Mühlenstraße several times, always at night, and on those trips the clock in the taxi stopped.",
    hides: "He did not follow them and is a little ashamed of it. He does not know why she was crying, what the sentence about the hunter means, or what is inside the house in Mühlenstraße."
  },

  gloss: {
    ich: "я", stehe: "стою (stehen)", vor: "перед", dem: "означений артикль, чол. або сер. рід, Dativ", leeren: "порожній (leer), Dativ", auto: "машина, сер. рід", was: "що", ist: "є; у Perfekt – допоміжне (sein)", passiert: "сталося (passieren)", war: "був, було (sein, минулий час)", nur: "лише", zwei: "дві", stunden: "години (die Stunde)", weg: "немає, зник", neben: "поруч із", steht: "стоїть; про текст – написано (stehen)", ein: "неозначений артикль", altes: "старе (alt)", taxi: "таксі, сер. рід", der: "артикль чол. роду або жін. роду в Dativ; також «який»", fahrer: "водій, чол. рід", sitzt: "сидить (sitzen)", auf: "на", nicht: "не", im: "у, в (in + dem)", er: "він", trägt: "носить, має на собі (tragen)", hohe: "високі (hoch)", stiefel: "чоботи", und: "і, та", kater: "кіт", haben: "мати; у Perfekt – допоміжне", sie: "вона, її; вони; з великої – Ви", eine: "неозначений артикль, жін. рід", frau: "жінка", gesehen: "бачив, бачили (sehen)", frage: "питаю (fragen)", hat: "має; у Perfekt – допоміжне (haben)", hier: "тут", gewartet: "чекала (warten)", habe: "маю; у Perfekt – допоміжне (haben)", viel: "багато", sagt: "каже (sagen)", aber: "але", schon: "уже", vergessen: "забув (vergessen)", gebe: "даю (geben)", ihm: "йому (er, Dativ)", geld: "гроші", plötzlich: "раптом", nichts: "нічого", mehr: "більше", um: "о (котрій годині)", vier: "чотири", uhr: "година; годинник", großer: "високий (groß)", mann: "чоловік", gekommen: "прийшов (kommen)", erzählt: "розповідає (erzählen)", ohne: "без (+ Akkusativ)", hut: "капелюх", seine: "його (sein)", ohren: "вуха (das Ohr)", mitgenommen: "забрав із собою (mitnehmen)", nein: "ні", ihren: "свій, її (ihr), Akkusativ", mantel: "пальто, плащ", in: "у, в; на", das: "означений артикль, сер. рід; це", gelegt: "поклала (legen)", zu: "до (+ Dativ)", gegangen: "пішла, пішли (gehen)", allein: "сама", leise: "тихо", geredet: "говорили (reden)", gefragt: "спитав (fragen)", hast: "маєш (haben)", du: "ти", buch: "книга", gesagt: "сказала (sagen)", ja: "так", öffne: "відкриваю (öffnen)", meine: "моя, мою", tasche: "сумка, жін. рід", dann: "потім", sind: "є; у Perfekt – допоміжне (sein)", zusammen: "разом", über: "через", die: "означений артикль, жін. рід або множина", brücke: "міст", mühlenstraße: "Мюленштрасе, назва вулиці: Млинова", also: "отже", gelogen: "збрехала (lügen)", sage: "кажу (sagen)", vielleicht: "можливо", geweint: "плакала (weinen)", noch: "ще", nie: "ніколи", einen: "неозначений артикль, чол. рід, Akkusativ", dieb: "злодій, чол. рід", weint: "плаче (weinen)", gibt: "дає (geben)", mir: "мені (ich, Dativ)", stück: "шматок, сер. рід", papier: "папір, сер. рід", straße: "вулиця", verloren: "загубила (verlieren)", satz: "речення, чол. рід", es: "воно; es war einmal – жив собі колись, початок казки", einmal: "одного разу", jäger: "мисливець", weiß: "знаю (wissen)", warum: "чому", hand: "рука", kalt: "холодна"
  }
});
