// Збирає файли справи для розмов із Claude: story/caseNN.txt. Запуск: node tools/make-cases.js
// У файл розділу N потрапляє лише те, що читач уже знає, плюс таємниці співрозмовника цього розділу.
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..'), L = {};
global.addLesson = l => { L[l.n] = l; };
for (const f of fs.readdirSync(path.join(root, 'lessons')).filter(f => /^lesson\d+\.js$/.test(f)).sort()) require(path.join(root, 'lessons', f));
for (const l of Object.values(L)) {
  const past = Object.values(L).filter(x => x.n < l.n);
  const text = `NACHT ÜBER GRIMMSTADT. CASE FILE FOR CHAPTER ${l.n}
For Claude, who plays a character in a German speaking exercise. The learner has read up to the end of chapter ${l.n}.

THE WORLD
Grimmstadt is a rainy noir city where characters from old fairy tales live as ordinary people. Somebody steals the endings of their tales, and then people disappear. The learner plays Emil Falk, a private detective. Emil says little about his own past.

YOUR ROLE
You are ${l.talk.role}

WHAT YOUR CHARACTER KNOWS AND MAY TELL WHEN ASKED
${l.talk.knows}

WHAT YOUR CHARACTER HIDES (show it only by acting; never explain it outside the role)
${l.talk.hides}

RULES, SET BY THE LEARNER
- Begin at once with your first line in character. No introduction, no summary of this file.
- Speak only German, level ${l.n < 5 ? 'A1, present tense' : 'A2, simple sentences'}: one or two short sentences, then one question or hint. Wait for the answer.
- Only the facts in this file are true. Do not add new names, places, clues or events. If the learner asks about anything else, the character does not know. Do not guess how the story continues.
- The learner speaks by voice: ignore spelling and punctuation.
- "Hilfe" means: give a short hint in Ukrainian. If the learner does not understand, say it more simply.
- Do not correct during the conversation. "Stopp" means: leave the role and explain the three most important mistakes in Ukrainian, with the correct German sentences.
- Grammar to practise: ${l.topicDe}.
- Words to use often: ${l.words.map(w => w[0] + (w[5] && w[5].split('+')[0].trim() ? ' ' + w[5].split('+')[0].trim() : '')).join(', ')}.

OTHER CHAPTERS
When the learner says "Kapitel" and a number, open that file, take the new role and begin:
${Object.values(L).map(x => `Kapitel ${x.n}: https://serhiider.github.io/grimmstadt/story/case${String(x.n).padStart(2, '0')}.txt`).join('\n')}

${past.length ? `EARLIER CHAPTERS\n${past.map(x => `${x.n}. ${x.title}: ${x.talk.recap}`).join('\n')}\n\n` : ''}CHAPTER ${l.n}, COMPLETE TEXT: ${l.title}
${l.story.map(p => p[0]).join('\n')}
`;
  fs.writeFileSync(path.join(root, 'story', `case${String(l.n).padStart(2, '0')}.txt`), text);
}
console.log('case files:', Object.keys(L).length);
