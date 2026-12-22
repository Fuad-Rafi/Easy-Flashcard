# Easy Flashcard

**Live app:** https://fuad-rafi.github.io/Easy-Flashcard/

A very simple, fast flashcard app for learning vocabulary. Plain HTML + CSS + JavaScript, no libraries, no build step, works offline.

## Use it

Open `index.html` in any browser (or the GitHub Pages URL above).

- **Built-in deck (German A1):** 172 words from *Learn German with KKS* – Basic Lessons 08–10 (nouns with der/die/das, verbs, adjectives). They are shuffled and split into **2 sets of 86**.

### Two study modes (toggle on the start screen, remembered on your device)

**✍️ Write mode (default)**
- The meaning (English) appears. Type the answer (for German nouns: with `der` / `die` / `das`) and press **Enter**.
- The card flips and shows if your answer was correct, plus the right answer (German articles colour-coded: der = blue, die = red, das = green).
- Check is forgiving: upper/lower case, extra spaces, `ae/oe/ue/ss` (and `a/o/u`) for `ä/ö/ü/ß` are accepted. For the "notebook" card both `das Heft` and `das Notizbuch` are accepted.

**👁 Read mode (no typing, self-check)**
- The meaning (English) appears — no text box. **Tap the card** to flip it and see the answer.
- Then mark yourself: **✓ I got it right** or **✗ I got it wrong** (keyboard: Enter/Space = flip, `1` = right, `2` = wrong).

**Same rules in both modes**
- **Right:** the card goes to the *Learned* pile on the right and does not come back this session.
- **Wrong:** the card goes back into the deck at a random position within the next 20 cards.

## Add your own words (any language)

Upload a **.txt** or **.docx** file on the start screen. One file becomes one set, and you can give the set a custom name. Your sets are saved in the browser (localStorage) on that device.

Try it with [`demo-words.txt`](demo-words.txt) (5 words) included in this repo.

**Format:** entries separated by commas or new lines, each one `word = meaning`:

```
der garten = garden, das auto = car
die wohnung = apartment / flat
gehen = to go
```

- `der garten` becomes `der Garten` automatically (noun capitalised after der/die/das).
- Starts with `der` / `die` / `das` → treated as a **noun** (article required when answering).
- Anything else → generic **word** card.
- Use `/` on the left side for accepted alternatives: `das heft / das notizbuch = notebook`.
- Entries without `=` are skipped and reported.
- Old `.doc` files are not supported – save them as `.docx` or `.txt`.

## Files

| File | Purpose |
|---|---|
| `index.html` | Page structure |
| `style.css` | Styling and card flip |
| `app.js` | All logic (sets, parsing, .docx reading, checking, localStorage) |
| `words.js` | The 172 built-in words |
