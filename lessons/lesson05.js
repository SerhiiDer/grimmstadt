// Урок 5. Формат описано в README.md
addLesson({
  n: 5,
  title: "Weil niemand redet",
  uk: "Бо ніхто не говорить",
  topicDe: "Wortstellung: weil, dass, wenn",
  topic: "Порядок слів: weil, dass, wenn",

  words: [
    ["der Schneider", "die Schneider", "кравець", "[Der Schneider] arbeitet in der Nacht.", "Кравець працює вночі."],
    ["das Geschäft", "die Geschäfte", "крамниця; справа, бізнес", "[Das Geschäft] ist klein.", "Крамниця маленька."],
    ["der Knopf", "die Knöpfe", "ґудзик; кнопка", "Er gibt mir [einen Knopf].", "Він дає мені ґудзик."],
    ["die Rechnung", "die Rechnungen", "рахунок", "Ich lese [die Rechnung].", "Я читаю рахунок."],
    ["die Adresse", "die Adressen", "адреса", "Ich suche [eine Adresse].", "Я шукаю адресу."],
    ["der Morgen", "die Morgen", "ранок", "[Der Morgen] ist grau.", "Ранок сірий."],
    ["reden", "er redet", "говорити, балакати", "Niemand [redet über den] Mann.", "Ніхто не говорить про цього чоловіка.", "über + Akkusativ"],
    ["fragen", "er fragt", "питати (про щось)", "Ich [frage nach der] Adresse.", "Я питаю про адресу.", "nach + Dativ"],
    ["glauben", "er glaubt", "вірити (кому?); думати", "Ich [glaube dem] Schneider.", "Я вірю кравцеві.", "+ Dativ"],
    ["behalten", "er behält", "лишати собі, зберігати", "Er [behält den] Knopf.", "Він лишає ґудзик собі.", "+ Akkusativ"],
    ["verlieren", "er verliert", "губити, втрачати", "Sie [verliert das] Buch.", "Вона губить книгу.", "+ Akkusativ"],
    ["verstehen", "er versteht", "розуміти", "Ich [verstehe den] Satz nicht.", "Я не розумію цього речення.", "+ Akkusativ"],
    ["bleiben", "er bleibt", "лишатися", "Frau Roth [bleibt] im Auto.", "Пані Рот лишається в машині."],
    ["weil", "", "бо, тому що", "Ich bleibe zu Hause, [weil] ich krank bin.", "Я лишаюся вдома, бо я хворий."],
    ["dass", "", "що (сполучник)", "Er sagt, [dass] er nichts weiß.", "Він каже, що нічого не знає."],
    ["wenn", "", "якщо; коли", "[Wenn] es regnet, bleibe ich im Büro.", "Якщо йде дощ, я лишаюся в офісі."],
    ["warum", "", "чому", "[Warum] redet niemand?", "Чому ніхто не говорить?"],
    ["müde", "", "втомлений", "Frau Roth ist [müde].", "Пані Рот втомлена."],
    ["schnell", "", "швидкий, швидко", "Ich gehe [schnell] zurück.", "Я швидко йду назад."],
    ["allein", "", "сам, один", "Ich gehe [allein] in die Stadt.", "Я йду в місто сам."]
  ],

  verbs: {
    titleDe: "Trennbare Verben",
    title: "Дієслова, що діляться",
    text: `
      <p>У деяких дієслів префікс відривається й летить у <b>кінець речення</b>:</p>
      <p class="de">aufstehen: Ich stehe um sechs Uhr auf.</p>
      <p>Відриваються короткі слова, які живуть і самі по собі: <i>auf, an, mit, zu, zurück, weg, aus, ein</i>.</p>
      <p>Не відриваються <i>be-, ge-, er-, ver-, ent-, zer-</i>: <i>ich <b>ver</b>stehe, ich <b>be</b>halte</i>. На слух просто: якщо наголос на префіксі, він відривається. <i><b>AUF</b>stehen</i>, але <i>ver<b>STE</b>hen</i>.</p>
      <p>Корінь міняється так само, як без префікса: <i>sehen – er sieht</i>, тому <i>ansehen – er sieht an</i>.</p>
      <p>У вправі впиши обидві частини: <i>stehe auf</i>.</p>`,
    list: [
      ["aufstehen", "вставати", "stehe auf, stehst auf, steht auf, stehen auf, steht auf, stehen auf", ""],
      ["zurückkommen", "повертатися", "komme zurück, kommst zurück, kommt zurück, kommen zurück, kommt zurück, kommen zurück", ""],
      ["ansehen", "дивитися на, оглядати (+ Akkusativ)", "sehe an, siehst an, sieht an, sehen an, seht an, sehen an", "12"],
      ["zuhören", "слухати когось (+ Dativ)", "höre zu, hörst zu, hört zu, hören zu, hört zu, hören zu", ""]
    ]
  },

  grammar: `
    <p>У тесті було: <i>Ich bleibe zu Hause, weil ich <s>bin krank</s></i>. Ця помилка найчастіша в усіх, і правило тут одне.</p>
    <h3>Після weil, dass, wenn дієслово йде в кінець</h3>
    <p class="de">Ich bin krank.<br>…, weil ich krank <b>bin</b>.</p>
    <p class="de">Er weiß nichts.<br>Er sagt, dass er nichts <b>weiß</b>.</p>
    <p>Перед ними завжди кома, як і в нас.</p>
    <table>
      <tr><td>weil</td><td>бо, тому що</td></tr>
      <tr><td>dass</td><td>що (після «каже», «знаю», «думаю»)</td></tr>
      <tr><td>wenn</td><td>якщо; коли (щоразу, як)</td></tr>
    </table>
    <h3>Якщо речення починається з wenn</h3>
    <p class="de">Wenn es regnet, <b>bleibe</b> ich im Büro.</p>
    <p>Уся частина з <i>wenn</i> займає перше місце, тому далі одразу дієслово. Виходить дієслово, кома, дієслово: <i>regnet, bleibe</i>.</p>
    <h3>Префікс повертається додому</h3>
    <p class="de">Ich stehe auf.<br>…, weil ich <b>aufstehe</b>.</p>
    <p>У кінці речення дієслово знову ціле.</p>
    <h3>Dass і das</h3>
    <p><i>Da<b>ss</b></i> – сполучник «що». <i>Da<b>s</b></i> – артикль або «це». На слух однакові, а пишуться по-різному.</p>
    <h3>А und і aber?</h3>
    <p>Після <i>und, aber, oder</i> нічого не міняється: <i>Ich bin müde, aber ich <b>bleibe</b>.</i></p>`,

  // переклад: [українською, [відповіді], слова-підказки, пояснення]. {a|b} – підходить будь-яке
  translate: [
    ["Я лишаюся вдома, бо я хворий.", ["Ich bleibe zu Hause weil ich krank bin", "Ich bleibe zuhause weil ich krank bin"], "bleiben, zu Hause, weil, krank", "Після weil дієслово в кінці: krank bin. Речення з твого тесту."],
    ["Він каже, що нічого не знає.", ["Er sagt dass er nichts weiß"], "sagen, dass, nichts, wissen", "Після dass дієслово в кінці: nichts weiß."],
    ["Якщо йде дощ, я лишаюся в офісі.", ["Wenn es regnet {|dann} bleibe ich im Büro", "Ich bleibe im Büro wenn es regnet"], "wenn, es regnet, bleiben, das Büro", "Частина з wenn стоїть першою, тому далі одразу дієслово: bleibe ich."],
    ["Ніхто не говорить, бо всі бояться.", ["Niemand {redet|spricht} weil alle Angst haben"], "niemand, reden, weil, alle, Angst haben", "Alle – це множина: Angst haben."],
    ["Я знаю, що вовк у місті.", ["Ich weiß dass {der|ein} Wolf in der Stadt ist"], "wissen, dass, der Wolf, die Stadt", "Після dass дієслово в кінці: ist. Де? Dativ: in der Stadt."],
    ["Я вірю кравцеві.", ["Ich glaube {dem|einem} Schneider"], "glauben, der Schneider", "Glauben + Dativ: вірити кому? Dem Schneider."],
    ["Він питає про адресу.", ["Er fragt nach {der|einer} Adresse"], "fragen, die Adresse", "Fragen nach + Dativ: nach der Adresse."],
    ["Вона втомлена, бо мало спить.", ["Sie ist müde weil sie wenig schläft"], "müde, weil, wenig, schlafen", "Schlafen сильне: sie schläft. І стоїть у кінці."],
    ["Якщо ти говориш, ти втрачаєш свій кінець.", ["Wenn du {redest|sprichst} {|dann} verlierst du dein Ende", "Du verlierst dein Ende wenn du {redest|sprichst}"], "wenn, reden, verlieren, dein, das Ende", "Дієслово, кома, дієслово: redest, verlierst."],
    ["Я встаю, бо чую голос.", ["Ich stehe auf weil ich {eine|die} Stimme höre"], "aufstehen, weil, die Stimme, hören", "Auf відривається: ich stehe auf. Після weil дієслово в кінці."],
    ["Чоловік каже, що не має імені.", ["{Der|Ein} Mann sagt dass er keinen Namen hat"], "der Mann, sagen, dass, kein, der Name, haben", "Der Name, в Akkusativ: keinen Namen."],
    ["Ґудзик належить до плаща, бо він чорний.", ["Der Knopf gehört {zum Mantel|zu dem Mantel|zu einem Mantel} weil er schwarz ist", "{Ein|Dieser} Knopf gehört {zum Mantel|zu dem Mantel} weil er schwarz ist"], "der Knopf, gehören zu, der Mantel, weil, schwarz", "Gehören zu + Dativ: бути частиною чогось. Zu dem = zum."]
  ],

  story: [
    ["Es ist drei Uhr in der Nacht. Frau Roth bleibt im Auto, weil sie müde ist. Ich gehe allein durch die Straßen und frage nach einem Mann ohne Schatten.", "Третя година ночі. Пані Рот лишається в машині, бо вона втомлена. Я йду сам вулицями й питаю про чоловіка без тіні."],
    ["Niemand redet. Ein Mann sagt, dass er nichts weiß. Eine alte Frau schließt das Fenster, wenn sie mich sieht. Ein Kind geht schnell weg, weil es Angst hat.", "Ніхто не говорить. Один чоловік каже, що нічого не знає. Стара жінка зачиняє вікно, коли бачить мене. Дитина швидко йде геть, бо боїться."],
    ["Nur in einem kleinen Geschäft brennt noch Licht. Dort sitzt ein Schneider. Er ist klein, aber er hat keine Angst. An der Wand hängt ein alter Gürtel. Auf dem Gürtel steht: „Sieben auf einen Streich.“", "Лише в одній маленькій крамниці ще горить світло. Там сидить кравець. Він малий, але не боїться. На стіні висить старий пояс. На поясі написано: «Сімох за один удар»."],
    ["„Ich suche einen reichen Mann“, sage ich. „Er hat keinen Schatten. Warum redet niemand?“", "«Я шукаю багатого чоловіка, – кажу я. – У нього немає тіні. Чому ніхто не говорить?»"],
    ["„Weil jeder sein Ende behalten will“, sagt der Schneider. „Wenn ich rede, verliere ich mein Ende. Dann bin ich nur ein kleiner Mann in einem kleinen Geschäft.“", "«Бо кожен хоче зберегти свій кінець, – каже кравець. – Якщо я говоритиму, я втрачу свій кінець. Тоді я лише малий чоловік у малій крамниці»."],
    ["„Und wenn niemand redet“, sage ich, „dann verlieren alle ihr Ende.“", "«А якщо ніхто не говоритиме, – кажу я, – то свій кінець втратять усі»."],
    ["Er sieht mich lange an. Dann steht er auf und gibt mir einen schwarzen Knopf.", "Він довго дивиться на мене. Потім встає і дає мені чорний ґудзик."],
    ["„Der Knopf gehört zu seinem Mantel“, sagt er leise. „Ich kenne den Mantel gut. Aber wenn der Mann hier im Licht steht, sehe ich an der Wand nichts. Keinen Schatten. Nichts.“", "«Ґудзик від його плаща, – тихо каже він. – Я добре знаю цей плащ. Але коли той чоловік стоїть тут на світлі, на стіні я не бачу нічого. Жодної тіні. Нічого»."],
    ["„Wie heißt er?“", "«Як його звати?»"],
    ["„Er sagt, dass er es nicht weiß.“", "«Він каже, що не знає»."],
    ["Auf dem Tisch liegt eine Rechnung. Der Schneider zeigt auf die Rechnung und schließt die Augen. Ich verstehe. Wenn er nichts sieht, weiß er nichts. Ich lese die Adresse: Mühlenstraße zwölf.", "На столі лежить рахунок. Кравець показує на рахунок і заплющує очі. Я розумію. Якщо він нічого не бачить, то нічого не знає. Я читаю адресу: Мюленштрасе, дванадцять."],
    ["Ich gehe schnell zurück. Der Morgen ist grau. Die Tür ist offen, und das Auto ist leer.", "Я швидко йду назад. Ранок сірий. Дверцята відчинені, і машина порожня."],
    ["Nur ihr roter Mantel liegt noch da.", "Лише її червоний плащ іще лежить."]
  ],

  quiz: [
    { t: "c", q: "Warum bleibt Frau Roth im Auto?", o: ["Weil sie Angst hat", "Weil sie müde ist", "Weil es regnet"], a: 1, e: "Frau Roth bleibt im Auto, weil sie müde ist. Принаймні так думає Еміль." },
    { t: "c", q: "Warum redet niemand?", o: ["Weil jeder sein Ende behalten will", "Weil alle schlafen", "Weil niemand Emil versteht"], a: 0, e: "Weil jeder sein Ende behalten will." },
    { t: "c", q: "Was gibt der Schneider Emil?", o: ["Einen Mantel", "Einen Schlüssel", "Einen schwarzen Knopf"], a: 2, e: "Er gibt mir einen schwarzen Knopf." },
    { t: "c", q: "Was findet Emil im Auto?", o: ["Frau Roth", "Ihren roten Mantel", "Das alte Buch"], a: 1, e: "Nur ihr roter Mantel liegt noch da." }
  ],

  // розмова з Claude: співрозмовник, українською, завдання, роль; recap, knows і hides ідуть у файл справи
  talk: {
    pitch: 1.1,
    who: "Der Schneider",
    uk: "кравець",
    task: ["Er kennt den Mantel von dem Mann ohne Schatten. Warum redet er so leise? Frag ihn!", "Він знає плащ чоловіка без тіні. Чому він говорить так тихо? Розпитай його!"],
    role: "the small brave tailor with the old belt 'Sieben auf einen Streich'. It is night in his little shop. He is proud and funny, but he speaks quietly because he is afraid to lose his own ending.",
    recap: "Emil walks through the night asking about a man without a shadow. Nobody talks, because everyone wants to keep their own ending. Only a small tailor helps: he gives Emil a black button from the man's coat and lets him read an address on a bill, Mühlenstraße 12. When Emil comes back, the car is empty. Only Frau Roth's red coat is left.",
    knows: "He makes coats for the man without a shadow. The man comes at night, is polite, pays well and wears black. In the light there is no shadow on the wall. The man says he does not know his own name. The clock in the shop stops at five past twelve whenever he comes. The bill goes to Mühlenstraße 12.",
    hides: "He is ashamed that he took the money. He has never been to Mühlenstraße and does not know what is there. He does not know where Frau Roth is."
  },

  gloss: {
    es: "воно, його; тут часто безособове", ist: "є (sein)", drei: "три", uhr: "година; годинник", in: "у, в", der: "артикль: чол. рід Nominativ або жін. рід Dativ", nacht: "ніч", frau: "жінка; пані", roth: "прізвище Рот", bleibt: "лишається (bleiben)", im: "у, в (in + dem)", auto: "машина, сер. рід", weil: "бо, тому що", sie: "вона; вони; з великої – Ви", müde: "втомлена", ich: "я", gehe: "іду (gehen)", allein: "сам", durch: "через, крізь (+ Akkusativ)", die: "означений артикль, жін. рід або множина", straßen: "вулиці (die Straße)", und: "і, та; а", frage: "питаю (fragen nach – питати про)", nach: "про; після (+ Dativ)", einem: "неозначений артикль, Dativ", mann: "чоловік", ohne: "без (+ Akkusativ)", schatten: "тінь", niemand: "ніхто", redet: "говорить (reden)", ein: "неозначений артикль", sagt: "каже (sagen)", dass: "що (сполучник)", er: "він", nichts: "нічого", weiß: "знає, знаю (wissen)", eine: "неозначений артикль, жін. рід", alte: "стара (alt)", schließt: "зачиняє, заплющує (schließen)", das: "означений артикль, сер. рід", fenster: "вікно, сер. рід", wenn: "якщо; коли", mich: "мене (ich, Akkusativ)", sieht: "бачить (sehen); sieht an – дивиться на", kind: "дитина, сер. рід", geht: "іде (gehen)", schnell: "швидко", weg: "геть", angst: "страх, жін. рід", hat: "має (haben)", nur: "лише", kleinen: "маленький (klein), Dativ", geschäft: "крамниця", brennt: "горить (brennen)", noch: "ще", licht: "світло", dort: "там", sitzt: "сидить (sitzen)", schneider: "кравець", klein: "малий", aber: "але", keine: "жодного, немає (kein)", an: "на, біля; частина дієслова ansehen – дивитися на", wand: "стіна, жін. рід", hängt: "висить (hängen)", alter: "старий (alt)", gürtel: "пояс, чол. рід", auf: "на; steht auf – встає", dem: "означений артикль, чол. або сер. рід, Dativ", steht: "стоїть; про текст – написано; steht auf – встає", sieben: "сім; тут «сімох»", einen: "неозначений артикль, чол. рід, Akkusativ; тут «один»", streich: "удар, чол. рід; слова з казки про хороброго кравчика", suche: "шукаю (suchen)", reichen: "багатий (reich), Akkusativ", sage: "кажу (sagen)", keinen: "жодного, немає (kein), Akkusativ", warum: "чому", jeder: "кожен", sein: "свій, його", ende: "кінець", behalten: "зберегти, лишити собі", will: "хоче (wollen)", rede: "говорю (reden)", verliere: "втрачаю (verlieren)", mein: "мій", dann: "тоді, потім", bin: "є (sein, ich bin)", kleiner: "малий (klein)", verlieren: "втрачають", alle: "усі", ihr: "свій, їхній; її", lange: "довго", gibt: "дає (geben)", mir: "мені (ich, Dativ)", schwarzen: "чорний (schwarz), Akkusativ", knopf: "ґудзик", gehört: "належить; gehört zu – бути частиною", zu: "до (+ Dativ)", seinem: "його, Dativ (sein)", mantel: "пальто, плащ", leise: "тихо", kenne: "знаю (kennen)", den: "означений артикль, чол. рід, Akkusativ", gut: "добре", hier: "тут", sehe: "бачу (sehen)", wie: "як", heißt: "зветься (heißen)", nicht: "не", tisch: "стіл, чол. рід", liegt: "лежить (liegen)", rechnung: "рахунок", zeigt: "показує (zeigen auf)", augen: "очі (das Auge)", verstehe: "розумію (verstehen)", lese: "читаю (lesen)", adresse: "адреса", mühlenstraße: "Мюленштрасе, назва вулиці: Млинова", zwölf: "дванадцять", zurück: "назад", morgen: "ранок", grau: "сірий", tür: "двері", offen: "відчинений", leer: "порожній", roter: "червоний (rot)", da: "тут, там"
  }
});
