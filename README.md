# HSC-Bangla-VisualNovel
Free visual novels of HSC Bangla stories, with simple Bangla explanations and board MCQs. Made with Claude.

**Play:** https://jhamelarostad.github.io/HSC-Bangla-VisualNovel/

## Folders
- `index.html`, `home.css`: the home page with the list of stories
- `player/`: the player, art and sounds that every story shares
- `oporichita/`: অপরিচিতা (`story.js` is the text and scenes, `quiz.js` is the MCQs)

## Adding a story
1. Copy `oporichita/` to a new folder. The folder name becomes the story's address, so don't change it after sharing the link.
2. Replace `story.js`, `quiz.js` and `cover.png`, give the story its own `key` in `story.js`, and change the title, description and links at the top of its `index.html`.
3. Add new people and places to `player/art.js`.
4. Add the story to the list in the main `index.html`.
