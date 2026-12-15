// Урок 1. Формат описано в README.md
addLesson({
  n: 1,
  title: "Die Frau im roten Mantel",
  uk: "Жінка в червоному плащі",
  topic: "Nominativ і Akkusativ",

  // [слово, множина або форма er, переклад, приклад, переклад прикладу, керування дієслова]. У [дужках] те, що треба вписати на перевірці
  words: [
    ["der Regen", "", "дощ", "[Der Regen] fällt auf die Stadt.", "Дощ падає на місто."],
    ["die Stadt", "die Städte", "місто", "[Die Stadt] schläft nicht.", "Місто не спить."],
    ["die Nacht", "die Nächte", "ніч", "[Die Nacht] ist lang.", "Ніч довга."],
    ["der Detektiv", "die Detektive", "детектив", "[Der Detektiv] trinkt Kaffee.", "Детектив п’є каву."],
    ["das Büro", "die Büros", "офіс, бюро", "[Das Büro] ist klein.", "Офіс маленький."],
    ["die Frau", "die Frauen", "жінка; пані", "Ich sehe [eine Frau].", "Я бачу жінку."],
    ["der Mantel", "die Mäntel", "пальто, плащ", "Sie trägt [einen Mantel].", "На ній плащ."],
    ["die Tür", "die Türen", "двері", "Jemand öffnet [die Tür].", "Хтось відчиняє двері."],
    ["die Großmutter", "die Großmütter", "бабуся", "Ich suche [meine Großmutter].", "Я шукаю свою бабусю."],
    ["das Buch", "die Bücher", "книга", "[Das Buch] ist alt.", "Книга стара."],
    ["das Ende", "die Enden", "кінець", "Das Märchen hat [kein Ende].", "Казка не має кінця."],
    ["der Brief", "die Briefe", "лист", "Ich finde [einen Brief].", "Я знаходжу лист."],
    ["suchen", "er sucht", "шукати", "Ich [suche den] Wolf.", "Я шукаю вовка.", "+ Akkusativ"],
    ["öffnen", "er öffnet", "відчиняти, відкривати", "Er [öffnet das] Buch.", "Він відкриває книгу.", "+ Akkusativ"],
    ["plötzlich", "", "раптом, раптово", "[Plötzlich] ist es still.", "Раптом стає тихо."],
    ["finden", "er findet", "знаходити", "Ich [finde den] Schlüssel nicht.", "Я не знаходжу ключа.", "+ Akkusativ"],
    ["nehmen", "er nimmt", "брати", "Er [nimmt den] Mantel.", "Він бере плащ.", "+ Akkusativ"],
    ["tragen", "er trägt", "носити, мати на собі", "Sie [trägt einen] roten Mantel.", "На ній червоний плащ.", "+ Akkusativ"],
    ["warten", "er wartet", "чекати", "Der Wolf [wartet auf das] Mädchen.", "Вовк чекає на дівчинку.", "auf + Akkusativ"],
    ["manchmal", "", "іноді", "[Manchmal] finde ich die Menschen.", "Іноді я знаходжу людей."],
    ["schwer", "", "важкий", "Das Buch ist alt und [schwer].", "Книга стара й важка."]
  ],

  // відмінювання: [дієслово, переклад, "ich, du, er, wir, ihr, sie", які форми виділити (0–5)]
  verbs: {
    title: "Звичайні дієслова, sein і haben",
    text: `
      <p>Відкидаєш <b>-en</b> і додаєш закінчення: <i>such-en</i>, <i>ich such<b>e</b></i>, <i>du such<b>st</b></i>, <i>er such<b>t</b></i>. Форми для <i>wir</i> і <i>sie / Sie</i> такі самі, як у словнику.</p>
      <p>Якщо корінь закінчується на <b>-t</b> або <b>-d</b>, перед закінченням з’являється <b>e</b>, бо інакше не вимовиш: <i>du wart<b>e</b>st, er find<b>e</b>t</i>.</p>
      <p><i>Sein</i> і <i>haben</i> неправильні. Їх треба просто вивчити, вони потрібні всюди.</p>`,
    list: [
      ["suchen", "шукати", "suche, suchst, sucht, suchen, sucht, suchen", ""],
      ["warten", "чекати", "warte, wartest, wartet, warten, wartet, warten", "124"],
      ["sein", "бути", "bin, bist, ist, sind, seid, sind", "012345"],
      ["haben", "мати", "habe, hast, hat, haben, habt, haben", "12"]
    ]
  },

  grammar: `
    <p>У тесті тут було найбільше помилок, тому з цього й почнемо. Відмінок показує, <b>хто діє</b>, а <b>на кого або що</b> спрямована дія.</p>
    <h3>Хто? Nominativ</h3>
    <p class="de">Der Detektiv trinkt Kaffee.</p>
    <p>Детектив діє, він підмет. Артикль такий, як у словнику.</p>
    <h3>Кого? Що? Akkusativ</h3>
    <p class="de">Frau Roth sucht den Detektiv.</p>
    <p>Тепер шукають його. Змінився артикль, а саме слово ні.</p>
    <table>
      <tr><th></th><th>чол.</th><th>жін.</th><th>сер.</th><th>мн.</th></tr>
      <tr><th>Хто?</th><td>der<br>ein</td><td>die<br>eine</td><td>das<br>ein</td><td>die<br>–</td></tr>
      <tr><th>Кого?</th><td><mark>den<br>einen</mark></td><td>die<br>eine</td><td>das<br>ein</td><td>die<br>–</td></tr>
    </table>
    <p><b>Головне:</b> змінюється лише чоловічий рід. <i>Der</i> стає <i>den</i>, <i>ein</i> стає <i>einen</i>. Решта лишається як була.</p>
    <p>Так само поводяться <i>kein</i> і <i>mein</i>: <i>keinen Mantel</i>, <i>meinen Brief</i>, але <i>kein Buch</i>, <i>meine Tür</i>.</p>
    <h3>Порядок слів не рятує</h3>
    <p class="de">Den Mann sucht die Frau.</p>
    <p>Це «чоловіка шукає жінка», а не навпаки. Дивись на артикль, а не на те, що стоїть першим.</p>
    <h3>Дієслово вчи з прийменником</h3>
    <p class="de">Ich warte auf den Brief.</p>
    <p><i>Warten auf</i> + Akkusativ: чекати на кого? на що? Тут пощастило, українською так само. Часто прийменники не збігаються, тому на картках вони стоять поруч із дієсловом.</p>`,

  // t: c – вибір, f – вписати, o – скласти речення, t – перекласти
  tasks: [
    { t: "c", q: "___ Regen fällt auf die Stadt.", o: ["Der", "Den", "Dem"], a: 0, e: "Дощ падає сам, він підмет. Отже, Nominativ: der." },
    { t: "c", q: "Ich höre ___ Regen.", o: ["der", "den", "dem"], a: 1, e: "Чую кого? що? Akkusativ, чоловічий рід: der стає den." },
    { t: "c", q: "Ich sehe ___ Hund.", o: ["der", "einem", "den"], a: 2, e: "Речення з твого тесту. Бачу кого? Akkusativ: den Hund. Einem – це Dativ, він буде в уроці 2." },
    { t: "f", q: "Sie trägt ___ Mantel.", h: "ein", a: ["einen"], e: "Der Mantel, чоловічий рід. В Akkusativ ein стає einen." },
    { t: "c", q: "Frau Roth öffnet ___ Tür.", o: ["der", "den", "die"], a: 2, e: "Це Akkusativ, але жіночий рід не змінюється: die Tür." },
    { t: "f", q: "Ich habe ___ Buch.", h: "ein", a: ["ein"], e: "Das Buch, середній рід. В Akkusativ лишається ein." },
    { t: "c", q: "Das Märchen hat ___ Ende.", o: ["keinen", "kein", "keine"], a: 1, e: "Das Ende, середній рід: kein, без закінчення." },
    { t: "f", q: "Ich finde ___ Brief im Buch.", h: "der", a: ["den"], e: "Знаходжу що? Akkusativ: den Brief." },
    { t: "c", q: "„Den Detektiv sucht die Frau.“ Хто кого шукає?", o: ["Детектив шукає жінку", "Жінка шукає детектива"], a: 1, e: "Den Detektiv – це Akkusativ, тобто шукають його. Діє die Frau." },
    { t: "o", uk: "Я шукаю свою бабусю.", w: ["Ich", "suche", "meine", "Großmutter"], e: "Дієслово стоїть на другому місці. Жіночий рід: meine." },
    { t: "f", q: "Ich trinke heute ___ Kaffee.", h: "kein", a: ["keinen"], e: "Der Kaffee, чоловічий рід. Akkusativ: keinen Kaffee." },
    { t: "c", q: "___ Mantel ist nass.", o: ["Den", "Der", "Das"], a: 1, e: "Плащ мокрий. Він підмет: der Mantel." },
    { t: "f", q: "Emil nimmt ___ Mantel.", h: "sein", a: ["seinen"], e: "Бере що? Sein змінюється так само, як ein: seinen Mantel." },
    { t: "t", uk: "Жінка відчиняє двері.", a: ["Die Frau öffnet die Tür", "Die Frau macht die Tür auf"], e: "Обидва слова жіночого роду, тож die в обох випадках." },
    { t: "t", uk: "Детектив шукає лист.", a: ["Der Detektiv sucht den Brief", "Der Detektiv sucht einen Brief", "Ein Detektiv sucht einen Brief", "Ein Detektiv sucht den Brief"], e: "Хто? Der Detektiv. Що? Den Brief або einen Brief." },
    { t: "c", q: "Der Wolf wartet ___ das Mädchen.", o: ["für", "auf", "an"], a: 1, e: "Warten auf + Akkusativ: чекати на когось." },
    { t: "f", q: "Ich warte auf ___ Brief.", h: "der", a: ["den"], e: "Warten auf + Akkusativ. Der Brief стає den Brief." }
  ],

  // абзаци: [німецькою, українською]
  story: [
    ["Es ist Nacht. Der Regen fällt auf die Stadt. Ich sitze im Büro und trinke Kaffee. Der Kaffee ist kalt.", "Ніч. Дощ падає на місто. Я сиджу в офісі й п’ю каву. Кава холодна."],
    ["Ich heiße Emil Falk. Ich bin Detektiv. Ich suche Menschen. Manchmal finde ich sie.", "Мене звати Еміль Фальк. Я детектив. Я шукаю людей. Іноді знаходжу."],
    ["Plötzlich höre ich Schritte. Jemand öffnet die Tür. Ich sehe eine Frau. Sie trägt einen roten Mantel. Der Mantel ist nass.", "Раптом я чую кроки. Хтось відчиняє двері. Я бачу жінку. На ній червоний плащ. Плащ мокрий."],
    ["„Sind Sie der Detektiv?“, fragt sie.", "«Ви детектив?» – питає вона."],
    ["„Ja. Und wer sind Sie?“", "«Так. А ви хто?»"],
    ["„Mein Name ist Roth. Ich suche meine Großmutter. Sie ist nicht mehr da.“", "«Моє прізвище Рот. Я шукаю свою бабусю. Її більше немає вдома»."],
    ["„Haben Sie ein Foto?“", "«У вас є фото?»"],
    ["„Nein. Ich habe nur ein Buch.“", "«Ні. Я маю лише книгу»."],
    ["Sie legt das Buch auf den Tisch. Es ist alt und schwer. Ich öffne es und lese ein Märchen. Ein Mädchen geht in den Wald. Es besucht die Großmutter. Dort wartet der Wolf. Und dann kommt nichts. Die Seite ist weiß.", "Вона кладе книгу на стіл. Книга стара й важка. Я відкриваю її й читаю казку. Дівчинка йде в ліс. Вона відвідує бабусю. Там чекає вовк. А далі нічого. Сторінка біла."],
    ["„Das Märchen hat kein Ende“, sage ich.", "«У казки немає кінця», – кажу я."],
    ["„Gestern hatte es ein Ende“, sagt Frau Roth. „Heute ist das Ende weg. Und meine Großmutter auch.“", "«Учора кінець був, – каже пані Рот. – Сьогодні він зник. І моя бабуся теж»."],
    ["Im Buch finde ich einen Brief. Der Brief hat nur zwei Sätze:", "У книзі я знаходжу лист. У листі лише два речення:"],
    ["„Heute nehme ich das Ende. Morgen nehme ich die Stadt.“", "«Сьогодні я забираю кінець. Завтра заберу місто»."],
    ["Ich nehme meinen Mantel. Der Regen wartet schon.", "Я беру свій плащ. Дощ уже чекає."]
  ],

  quiz: [
    { t: "c", q: "Was trägt Frau Roth?", o: ["Einen roten Mantel", "Einen alten Hut", "Ein Foto"], a: 0, e: "Sie trägt einen roten Mantel." },
    { t: "c", q: "Wen sucht Frau Roth?", o: ["Den Wolf", "Ihre Großmutter", "Den Detektiv Falk"], a: 1, e: "Детектива вона вже знайшла. Шукає бабусю: meine Großmutter." },
    { t: "c", q: "Was ist mit dem Märchen los?", o: ["Es ist sehr lang", "Es hat keinen Wolf", "Es hat kein Ende"], a: 2, e: "Das Märchen hat kein Ende. Die Seite ist weiß." },
    { t: "c", q: "Was will der Autor des Briefes morgen nehmen?", o: ["Das Buch", "Die Stadt", "Den Mantel"], a: 1, e: "Morgen nehme ich die Stadt." }
  ],

  gloss: {
    es: "воно; тут також безособове", ist: "є (sein)", nacht: "ніч", der: "означений артикль, чол. рід", regen: "дощ", fällt: "падає (fallen)", auf: "на", die: "означений артикль, жін. рід або множина", stadt: "місто", ich: "я", sitze: "сиджу (sitzen)", im: "у, в (in + dem)", büro: "офіс", und: "і, та", trinke: "п’ю (trinken)", kaffee: "кава, чол. рід", kalt: "холодний", heiße: "мене звати (heißen)", emil: "ім’я Еміль", falk: "прізвище Фальк", bin: "є (sein, ich bin)", detektiv: "детектив", suche: "шукаю (suchen)", menschen: "люди (der Mensch)", manchmal: "іноді", finde: "знаходжу (finden)", sie: "вона, її; вони, їх; з великої – Ви", plötzlich: "раптом", höre: "чую (hören)", schritte: "кроки (der Schritt)", jemand: "хтось", öffnet: "відчиняє (öffnen)", tür: "двері", sehe: "бачу (sehen)", eine: "неозначений артикль, жін. рід", frau: "жінка; пані", trägt: "носить, має на собі (tragen)", einen: "неозначений артикль, чол. рід, Akkusativ", roten: "червоний (rot)", mantel: "пальто, плащ", nass: "мокрий", sind: "є (sein, Sie sind)", fragt: "питає (fragen)", ja: "так", wer: "хто", mein: "мій", name: "ім’я, прізвище", roth: "прізвище Рот, звучить як rot – червоний", meine: "моя, мою", großmutter: "бабуся", nicht: "не", mehr: "більше; nicht mehr – більше не", da: "тут, на місці", haben: "мати (Sie haben – ви маєте)", ein: "неозначений артикль", foto: "фото, сер. рід", nein: "ні", habe: "маю (haben)", nur: "лише", buch: "книга", legt: "кладе (legen)", das: "означений артикль, сер. рід", den: "означений артикль, чол. рід, Akkusativ", tisch: "стіл, чол. рід", alt: "старий", schwer: "важкий", öffne: "відкриваю (öffnen)", lese: "читаю (lesen)", märchen: "казка, сер. рід", mädchen: "дівчинка, дівчина, сер. рід", geht: "іде (gehen)", in: "у, в", wald: "ліс, чол. рід", besucht: "відвідує (besuchen)", dort: "там", wartet: "чекає (warten)", wolf: "вовк, чол. рід", dann: "потім, далі", kommt: "приходить (kommen)", nichts: "нічого", seite: "сторінка, жін. рід", weiß: "білий", hat: "має (haben)", kein: "жодного, немає", ende: "кінець, сер. рід", sage: "кажу (sagen)", gestern: "учора", hatte: "мав, мало (haben, минулий час)", sagt: "каже (sagen)", heute: "сьогодні", weg: "зник, немає", auch: "теж", brief: "лист", zwei: "два", sätze: "речення, множина (der Satz)", nehme: "беру (nehmen)", morgen: "завтра", meinen: "мій, Akkusativ (mein)", schon: "уже"
  }
});
