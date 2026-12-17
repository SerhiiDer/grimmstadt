// Урок 3. Формат описано в README.md
addLesson({
  n: 3,
  title: "Der Sänger mit den großen Ohren",
  uk: "Співак із великими вухами",
  topicDe: "Wohin? und wo?",
  topic: "Куди? і де?",

  words: [
    ["die Bühne", "die Bühnen", "сцена", "Der Sänger kommt auf [die Bühne].", "Співак виходить на сцену."],
    ["der Stuhl", "die Stühle", "стілець", "Der Hut liegt auf [dem Stuhl].", "Капелюх лежить на стільці."],
    ["das Bild", "die Bilder", "картина", "An der Wand hängt [ein Bild].", "На стіні висить картина."],
    ["der Hut", "die Hüte", "капелюх", "Er trägt [einen Hut].", "На ньому капелюх."],
    ["das Lied", "die Lieder", "пісня", "[Das Lied] hat kein Ende.", "Пісня не має кінця."],
    ["die Hand", "die Hände", "рука (кисть)", "Er hat ein Glas in [der Hand].", "У нього в руці склянка."],
    ["das Glas", "die Gläser", "склянка", "[Das Glas] ist leer.", "Склянка порожня."],
    ["gehen", "er geht", "іти", "Er [geht in die] Bar.", "Він іде в бар.", "in + Akkusativ"],
    ["stellen", "er stellt", "ставити", "Er [stellt das] Glas auf den Tisch.", "Він ставить склянку на стіл.", "+ Akkusativ"],
    ["stehen", "er steht", "стояти", "Der Mann [steht auf dem] Stuhl.", "Чоловік стоїть на стільці.", "auf + Dativ"],
    ["legen", "er legt", "класти", "Sie [legt die] Hand auf den Tisch.", "Вона кладе руку на стіл.", "+ Akkusativ"],
    ["liegen", "er liegt", "лежати", "Das Buch [liegt auf dem] Tisch.", "Книга лежить на столі.", "auf + Dativ"],
    ["sich setzen", "er setzt sich", "сідати", "Ich [setze mich an den] Tisch.", "Я сідаю за стіл.", "an + Akkusativ"],
    ["denken", "er denkt", "думати", "Ich [denke an die] Großmutter.", "Я думаю про бабусю.", "an + Akkusativ"],
    ["singen", "er singt", "співати", "Er [singt ein] Lied.", "Він співає пісню.", "+ Akkusativ"],
    ["schließen", "er schließt", "закривати, зачиняти", "Ich [schließe die] Tür.", "Я зачиняю двері.", "+ Akkusativ"],
    ["kennen", "er kennt", "знати, бути знайомим", "Ich [kenne das] Lied.", "Я знаю цю пісню.", "+ Akkusativ"],
    ["hinter", "", "за, позаду", "Der Wolf steht [hinter] mir.", "Вовк стоїть позаду мене."],
    ["dunkel", "", "темний, темно", "In der Bar ist es [dunkel].", "У барі темно."],
    ["tief", "", "глибокий; низький (про голос)", "Seine Stimme ist [tief].", "Його голос низький."],
    ["niemand", "", "ніхто", "[Niemand] spricht.", "Ніхто не говорить."],
    ["etwas", "", "щось", "Suchen Sie [etwas]?", "Ви щось шукаєте?"]
  ],

  // відмінювання: [дієслово, переклад, "ich, du, er, wir, ihr, sie", які форми виділити (0–5)]
  verbs: {
    titleDe: "Starke Verben: a wird ä",
    title: "Сильні дієслова: a стає ä",
    text: `
      <p>Друга група. Правило те саме: міняються лише <i>du</i> та <i>er / sie / es</i>, тільки тут <b>a</b> стає <b>ä</b>.</p>
      <p class="de">ich fahre, du fährst, er fährt</p>
      <p>Увага на <i>ihr</i>: там голосна не змінюється. <i>Er f<b>ä</b>hrt</i>, але <i>ihr f<b>a</b>hrt</i>.</p>
      <p><i>Sich setzen</i> звичайне, але має при собі займенник, і той теж змінюється: <i>ich setze <b>mich</b>, du setzt <b>dich</b>, er setzt <b>sich</b></i>. Українською це просто «-ся».</p>`,
    list: [
      ["fahren", "їхати", "fahre, fährst, fährt, fahren, fahrt, fahren", "12"],
      ["tragen", "носити", "trage, trägst, trägt, tragen, tragt, tragen", "12"],
      ["schlafen", "спати", "schlafe, schläfst, schläft, schlafen, schlaft, schlafen", "12"],
      ["sich setzen", "сідати", "setze mich, setzt dich, setzt sich, setzen uns, setzt euch, setzen sich", ""]
    ]
  },

  grammar: `
    <p>Дев’ять прийменників уміють і Akkusativ, і Dativ: <i>in, an, auf, unter, über, vor, hinter, neben, zwischen</i>. Вирішує одне питання.</p>
    <h3>Куди? Akkusativ</h3>
    <p class="de">Ich gehe in die Bar.</p>
    <p>Є рух до місця. Я ще не там, я туди йду.</p>
    <h3>Де? Dativ</h3>
    <p class="de">Ich sitze in der Bar.</p>
    <p>Я вже на місці.</p>
    <table>
      <tr><th></th><th>чол.</th><th>жін.</th><th>сер.</th></tr>
      <tr><th>Куди?</th><td>in den Wald</td><td>in die Bar</td><td>in das Haus<br><mark>ins</mark></td></tr>
      <tr><th>Де?</th><td>in dem Wald<br><mark>im</mark></td><td>in der Bar</td><td>in dem Haus<br><mark>im</mark></td></tr>
    </table>
    <h3>Дієслова ходять парами</h3>
    <p>Одне означає дію (куди?), друге – стан (де?).</p>
    <table>
      <tr><th>Куди? Akk.</th><th>Де? Dat.</th></tr>
      <tr><td>stellen<br><small>ставити</small></td><td>stehen<br><small>стояти</small></td></tr>
      <tr><td>legen<br><small>класти</small></td><td>liegen<br><small>лежати</small></td></tr>
      <tr><td>sich setzen<br><small>сідати</small></td><td>sitzen<br><small>сидіти</small></td></tr>
      <tr><td>hängen<br><small>вішати</small></td><td>hängen<br><small>висіти</small></td></tr>
    </table>
    <p class="de">Er legt das Buch auf den Tisch.<br>Das Buch liegt auf dem Tisch.</p>
    <p>Перше речення було в твоєму тесті: книгу кладуть, тому <i>auf <b>den</b> Tisch</i>.</p>
    <h3>Коли ні «куди», ні «де»</h3>
    <p>Після деяких дієслів прийменник просто треба запам’ятати: <i>denken <b>an</b></i> + Akkusativ, думати про. Тому він і стоїть на картці.</p>`,

  // переклад: [українською, [відповіді], слова-підказки, пояснення]. {a|b} – підходить будь-яке
  translate: [
    ["Я йду в ліс.", ["Ich gehe in {den|einen} Wald"], "gehen, der Wald", "Куди? Akkusativ: in den Wald."],
    ["Він сидить у барі.", ["Er sitzt in {der|einer} Bar"], "sitzen, die Bar", "Де? Dativ: in der Bar."],
    ["Вона кладе книгу на стіл.", ["Sie legt {das|ein} Buch auf {den|einen} Tisch"], "legen, das Buch, der Tisch", "Кладе куди? Akkusativ: auf den Tisch."],
    ["Капелюх лежить на стільці.", ["{Der|Ein} Hut liegt auf {dem|einem} Stuhl", "Auf {dem|einem} Stuhl liegt {ein|der} Hut"], "der Hut, liegen, der Stuhl", "Лежить де? Dativ: auf dem Stuhl."],
    ["Ти сідаєш за стіл.", ["Du setzt dich an {den|einen} Tisch"], "sich setzen, der Tisch", "Du setzt dich. Куди? Akkusativ: an den Tisch."],
    ["Склянка стоїть на столі.", ["{Das|Ein} Glas steht auf {dem|einem} Tisch", "Auf {dem|einem} Tisch steht {ein|das} Glas"], "das Glas, stehen, der Tisch", "Стоїть де? Dativ: auf dem Tisch."],
    ["Вона думає про бабусю.", ["Sie denkt an {die|ihre|eine} Großmutter"], "denken, die Großmutter", "Denken an + Akkusativ: an die Großmutter."],
    ["Вовк спить під ліжком.", ["{Der|Ein} Wolf schläft unter {dem|einem} Bett"], "der Wolf, schlafen, das Bett", "Schlafen: er schläft. Де? Dativ: unter dem Bett."],
    ["Він вішає плащ на стіну.", ["Er hängt {den|einen|seinen} Mantel an {die|eine} Wand"], "hängen, der Mantel, die Wand", "Вішає куди? Akkusativ: an die Wand."],
    ["Співак стоїть за сценою.", ["{Der|Ein} Sänger steht hinter {der|einer} Bühne"], "der Sänger, stehen, die Bühne", "Стоїть де? Dativ: hinter der Bühne."],
    ["Ніхто не знає цієї пісні.", ["Niemand kennt {das|dieses} Lied"], "niemand, kennen, das Lied", "Заперечення тут одне, воно вже в niemand. Знати пісню – kennen."],
    ["Ми їдемо в місто і шукаємо вовка.", ["Wir fahren in die Stadt und suchen {den|einen} Wolf", "Wir fahren in die Stadt und wir suchen {den|einen} Wolf"], "fahren, die Stadt, suchen, der Wolf", "Куди? Akkusativ: in die Stadt. Кого? Den Wolf."]
  ],

  story: [
    ["Am Abend gehe ich in die Bar „Zum siebten Zwerg“. Frau Roth kommt nicht mit. Sie wartet im Auto.", "Увечері я йду в бар «У сьомого гнома». Пані Рот зі мною не йде. Вона чекає в машині."],
    ["In der Bar ist es dunkel. Ich setze mich an die Theke. Neben mir sitzt ein Mann und schläft. Über der Theke hängt ein Bild. Auf dem Bild sehe ich sieben kleine Männer und eine junge Frau.", "У барі темно. Я сідаю за стійку. Поруч зі мною сидить чоловік і спить. Над стійкою висить картина. На картині я бачу сімох маленьких чоловіків і молоду жінку."],
    ["Der Barmann ist sehr klein. Er steht auf einem Stuhl. Er stellt ein Glas auf die Theke.", "Бармен дуже маленький. Він стоїть на стільці. Він ставить на стійку склянку."],
    ["„Ich trinke nicht“, sage ich.", "«Я не п’ю», – кажу я."],
    ["„Heute trinken Sie“, sagt er leise. „Er singt gleich. Ohne Glas ist das schwer.“", "«Сьогодні п’єте, – тихо каже він. – Він зараз співатиме. Без склянки це важко»."],
    ["Dann kommt ein Mann auf die Bühne. Er trägt einen grauen Mantel und einen Hut. Unter dem Hut sehe ich zwei große Ohren.", "Потім на сцену виходить чоловік. На ньому сірий плащ і капелюх. Під капелюхом я бачу два великі вуха."],
    ["Er stellt sich vor das Mikrofon und singt. Seine Stimme ist tief und schön. Alle schließen die Augen. Niemand spricht. Niemand trinkt.", "Він стає перед мікрофоном і співає. Його голос низький і гарний. Усі заплющують очі. Ніхто не говорить. Ніхто не п’є."],
    ["Ich schließe die Augen nicht. Ich denke an die Großmutter.", "Я очей не заплющую. Я думаю про бабусю."],
    ["Ich kenne das Lied. Es ist ein altes Märchen. Aber am Ende fehlt etwas. Er singt, und plötzlich ist es still.", "Я знаю цю пісню. Це стара казка. Але в кінці чогось бракує. Він співає, і раптом стає тихо."],
    ["Der Sänger geht hinter die Bühne. Ich gehe auch hinter die Bühne. Dort ist ein kleines Zimmer. An der Wand hängt sein Mantel. Auf dem Stuhl liegt sein Hut. Aber der Sänger ist nicht da.", "Співак іде за сцену. Я теж іду за сцену. Там маленька кімната. На стіні висить його плащ. На стільці лежить його капелюх. Але співака немає."],
    ["Unter dem Stuhl liegt ein Stück Papier. Ich nehme es in die Hand. Auf dem Papier steht nur ein Satz:", "Під стільцем лежить клаптик паперу. Я беру його в руку. На папері лише одне речення:"],
    ["„Und wenn sie nicht gestorben sind, dann leben sie noch heute.“", "«І якщо вони не померли, то живуть і досі»."],
    ["Es ist ein Ende. Ein gestohlenes Ende.", "Це кінець. Украдений кінець."],
    ["Da legt jemand eine Hand auf meine Schulter. Die Hand ist sehr schwer. Und sehr haarig.", "Тут хтось кладе руку мені на плече. Рука дуже важка. І дуже волохата."],
    ["„Guten Abend, Herr Falk“, sagt eine schöne Stimme hinter mir. „Suchen Sie etwas?“", "«Добрий вечір, пане Фальк, – каже гарний голос позаду мене. – Ви щось шукаєте?»"]
  ],

  quiz: [
    { t: "c", q: "Wo wartet Frau Roth?", o: ["In der Bar", "Hinter der Bühne", "Im Auto"], a: 2, e: "Sie wartet im Auto. Де? Dativ." },
    { t: "c", q: "Was hängt über der Theke?", o: ["Ein Bild", "Ein Spiegel", "Ein Hut"], a: 0, e: "Über der Theke hängt ein Bild." },
    { t: "c", q: "Was ist mit dem Lied los?", o: ["Es ist sehr laut", "Am Ende fehlt etwas", "Niemand kennt es"], a: 1, e: "Aber am Ende fehlt etwas." },
    { t: "c", q: "Was findet Emil unter dem Stuhl?", o: ["Einen Hut", "Einen Schlüssel", "Ein Stück Papier"], a: 2, e: "Unter dem Stuhl liegt ein Stück Papier, а на ньому чийсь кінець." }
  ],

  // розмова з Claude: співрозмовник, українською, завдання, роль (англійською, йде в текст для Claude)
  talk: {
    pitch: 0.9,
    who: "Der Barmann",
    uk: "бармен",
    task: ["Er kennt den Sänger mit den großen Ohren. Wo ist der Sänger? Frag ihn!", "Він знає співака з великими вухами. Де той співак? Розпитай його!"],
    role: "the very small barman of the bar 'Zum siebten Zwerg'. He stands on a chair behind the counter. He answers evasively and with dry humour. The singer has just left the stage.",
    recap: "Emil goes to the bar 'Zum siebten Zwerg'. Above the counter hangs a picture of seven small men and a young woman. A tall singer with big ears under his hat sings an old tale, but its ending is missing. Emil follows him behind the stage. The small room is empty, with a coat and a hat. Under the chair lies a piece of paper: 'Und wenn sie nicht gestorben sind, dann leben sie noch heute.' It is a stolen ending. Then a heavy, hairy hand lies on Emil's shoulder.",
    knows: "The singer has come every night for two weeks. He drinks only water and pays with old coins. His room is behind the stage. Everybody in the bar closes their eyes when he sings. The songs are old tales, and lately they have no ending. The barman has six brothers.",
    hides: "The picture above the counter makes him sad and he will not say why: 'Fragen Sie nicht nach dem Bild.' He is afraid of the singer and refuses to say his name."
  },

  gloss: {
    am: "у, біля (an + dem); am Abend – увечері", abend: "вечір, чол. рід", gehe: "іду (gehen)", ich: "я", in: "у, в: куди? Akkusativ, де? Dativ", die: "означений артикль, жін. рід або множина", bar: "бар, жін. рід", zum: "до, біля (zu + dem); тут частина назви", siebten: "сьомий", zwerg: "гном, чол. рід", frau: "жінка; пані", roth: "прізвище Рот", kommt: "приходить, виходить (kommen); kommt mit – іде разом", nicht: "не", mit: "разом (частина дієслова mitkommen)", sie: "вона, її; вони; з великої – Ви", wartet: "чекає (warten)", im: "у, в (in + dem), де?", auto: "машина, сер. рід", der: "артикль: чол. рід Nominativ або жін. рід Dativ", ist: "є (sein)", es: "воно, його; тут часто безособове", dunkel: "темно", setze: "саджаю; setze mich – сідаю (sich setzen)", mich: "мене, себе (ich, Akkusativ)", an: "до, біля, на", theke: "барна стійка, жін. рід", neben: "поруч із", mir: "мені, мною (ich, Dativ)", sitzt: "сидить (sitzen)", ein: "неозначений артикль; один", mann: "чоловік", und: "і, та", schläft: "спить (schlafen)", über: "над", hängt: "висить (hängen)", bild: "картина", auf: "на: куди? Akkusativ, де? Dativ", dem: "означений артикль, чол. або сер. рід, Dativ", sehe: "бачу (sehen)", sieben: "сім", kleine: "маленькі (klein)", männer: "чоловіки (der Mann)", eine: "неозначений артикль, жін. рід", junge: "молода (jung)", barmann: "бармен, чол. рід", sehr: "дуже", klein: "маленький", er: "він", steht: "стоїть (stehen); про текст – написано", einem: "неозначений артикль, Dativ", stuhl: "стілець", stellt: "ставить (stellen); stellt sich – стає", glas: "склянка", trinke: "п’ю (trinken)", sage: "кажу (sagen)", heute: "сьогодні", trinken: "пити, п’єте", sagt: "каже (sagen)", leise: "тихо", singt: "співає (singen)", gleich: "зараз, за мить", ohne: "без (+ Akkusativ)", das: "означений артикль, сер. рід; це", schwer: "важкий, важко", dann: "потім; то", trägt: "носить, має на собі (tragen)", einen: "неозначений артикль, чол. рід, Akkusativ", grauen: "сірий (grau)", mantel: "пальто, плащ", hut: "капелюх", unter: "під", zwei: "два", große: "великі (groß)", ohren: "вуха (das Ohr)", sich: "себе, -ся", vor: "перед", mikrofon: "мікрофон, сер. рід", seine: "його (sein)", stimme: "голос", tief: "низький, глибокий", schön: "гарний", alle: "усі", schließen: "закривають, заплющують", augen: "очі (das Auge)", niemand: "ніхто", spricht: "говорить (sprechen)", trinkt: "п’є (trinken)", schließe: "закриваю, заплющую (schließen)", denke: "думаю (denken an – думати про)", großmutter: "бабуся", kenne: "знаю (kennen)", lied: "пісня", altes: "стара (alt)", märchen: "казка, сер. рід", aber: "але", ende: "кінець", fehlt: "бракує (fehlen)", etwas: "щось", plötzlich: "раптом", still: "тихо", sänger: "співак, чол. рід", geht: "іде (gehen)", hinter: "за, позаду", bühne: "сцена", auch: "теж", dort: "там", kleines: "маленька (klein)", zimmer: "кімната", wand: "стіна, жін. рід", sein: "його", liegt: "лежить (liegen)", da: "тут, там; раптом", stück: "шматок, сер. рід", papier: "папір, сер. рід", nehme: "беру (nehmen)", hand: "рука", nur: "лише", satz: "речення, чол. рід", wenn: "якщо", gestorben: "померли (sterben)", sind: "є (sein, sie sind)", leben: "живуть", noch: "ще; noch heute – і досі", gestohlenes: "украдений (stehlen)", legt: "кладе (legen)", jemand: "хтось", meine: "моя, моє", schulter: "плече, жін. рід", haarig: "волохатий", guten: "добрий (gut)", herr: "пан", falk: "прізвище Фальк", schöne: "гарний (schön)", suchen: "шукати, шукаєте"
  }
});
