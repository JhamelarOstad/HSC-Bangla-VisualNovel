# HSC-Bangla-VisualNovel
Free visual novels of HSC Bangla stories, with simple Bangla explanations and board MCQs. Made with Claude.

**Play:** https://jhamelarostad.github.io/HSC-Bangla-VisualNovel/

## Folders
- `index.html`, `home.css`: the home page with the list of stories
- `player/`: the player, art and sounds that every story shares
- `oporichita/`: অপরিচিতা (`story.js` is the text and scenes, `quiz.js` is the MCQs)
- `masi-pisi/`: মাসি-পিসি
- `sirajuddaula/`: সিরাজউদ্দৌলা (retold), one folder per act (`1/` to `4/`). `settings.js` holds the names and notices all four share.
- `bilasi/`: বিলাসী
- `meghnad/`: বিভীষণের প্রতি মেঘনাদ
- `lalsalu/`: লালসালু, retold in parts. `lalsalu/index.html` lists the parts and each part has its own folder (`1/`, ...). `home` in `story.js` names the button that goes back to the list. Its art is in `player/art-lalsalu.js`.
- `raincoat/`: রেইনকোট (retold)
- `kopildas/`: কপিলদাস মুর্মুর শেষ কাজ (retold)
- `necklace/`: নেকলেস (our own translation from the French, which is in the public domain)

## Adding a story
1. Copy `oporichita/` to a new folder. The folder name becomes the story's address, so don't change it after sharing the link.
2. Replace `story.js`, `quiz.js` and `cover.png`, give the story its own `key` in `story.js`, and change the title, description and links at the top of its `index.html`.
3. Add new people and places to `player/art.js`, or to a file that loads after it (`art-village.js` has the village ones, `art-lanka.js` the epic ones, `art-dhaka.js` 1971 Dhaka, `art-santal.js` a Santal village, after `art-village.js`, `art-paris.js` 1880s Paris, `art-nabab.js` Nawabi Bengal, after `art-village.js`). In `story.js`, `credits: true` shows the credits on the start screen and `cover` picks its picture. For poems, `verse: true` turns " / " into a line break.
4. Add the story to the list in the main `index.html`, at its place in book order.

A long story can be split into parts, one folder each. In `story.js`, `next: '../2/'` makes the last screen lead to the next part, and `home: 'All parts'` names the button on the start screen. Without `next`, the story finishes with the goodbye screen.

## Retold stories
Some originals are still under copyright, so their story is told in our own words. Set `retold: true` in `story.js`, add `<em id="src"></em>` inside the text box in `index.html` (see `raincoat/`), and use these extra marks. Never paste the original text.
- `# id | bg | title | page`: the book page shown beside the scene title
- `[word]`: a key word from the book, shown highlighted
- `= page | text` or `= page | who: text`: a short line quoted from the book, shown with its page
- `warn: '...'` changes the notice shown before the start
