// Easy Flashcard - simple logic (no libraries)
// Built-in: 172 German words shuffled and split into 2 sets of 86.
// Custom: upload a .txt or .docx file (word = meaning, separated by commas / new lines)
//         -> one file becomes one named set, saved in this browser.
// Rules: meaning shown -> type the answer (with der/die/das for nouns) -> flip & auto-check.
// Correct: card goes to the "Learned" pile and never repeats (until restart).
// Wrong: card goes back into the deck at a random spot within the next 20 cards.

(function () {
  "use strict";

  var SET_COUNT = 2;
  var REINSERT_WINDOW = 20; // wrong card returns within the next 20 cards
  var STORAGE_KEY = "germanFlashcards.customSets.v1";
  var MODE_KEY = "easyFlashcard.mode.v1"; // "write" = type & auto-check, "read" = tap & rate yourself

  // ---------- elements ----------
  var $ = function (id) { return document.getElementById(id); };
  var startScreen = $("start-screen"), studyScreen = $("study"), finishScreen = $("finish-screen");
  var statsEl = $("stats");
  var setBtns = [$("set1"), $("set2")];
  var reshuffleBtn = $("reshuffle");
  var cardEl = $("card"), badgeEl = $("badge"), promptEl = $("prompt"), answerEl = $("answer");
  var checkBtn = $("check-btn"), nextBtn = $("next-btn");
  var verdictEl = $("verdict"), yourEl = $("your-answer"), correctEl = $("correct-answer"), promptSmallEl = $("prompt-small");
  var doneCountEl = $("done-count"), doneListEl = $("done-list"), pileEmptyEl = $("pile-empty");
  var restartSetBtn = $("restart-set"), backToSetsBtn = $("back-to-sets");
  var finishTitle = $("finish-title"), finishText = $("finish-text");
  var finishRestart = $("finish-restart"), finishSets = $("finish-sets");
  // custom sets / upload
  var myEmpty = $("my-empty"), myList = $("my-sets-list");
  var fileInput = $("file-input"), fileNameEl = $("file-name");
  var uploadError = $("upload-error"), uploadPreview = $("upload-preview"), uploadInfo = $("upload-info");
  var setNameInput = $("set-name"), saveSetBtn = $("save-set"), cancelUploadBtn = $("cancel-upload");
  // study mode (write / read)
  var modeBtns = [$("mode-write"), $("mode-read")], modeHint = $("mode-hint");
  var frontHint = $("front-hint"), yourLine = $("your-line"), correctLabel = $("correct-label");
  var rateBtns = $("rate-btns"), rateRight = $("rate-right"), rateWrong = $("rate-wrong");

  // ---------- state ----------
  var builtinSets = [];   // [ [86 cards], [86 cards] ]
  var customSets = [];    // [{ id, name, cards: [...] }]
  var queue = [];         // cards still to learn (current card is NOT in queue)
  var current = null;     // card currently on the table
  var done = [];          // correctly answered cards
  var flipped = false;
  var setSize = 0;
  var currentCards = [];  // all cards of the set being studied
  var currentName = "";
  var pendingCards = null; // parsed cards waiting to be saved
  var pendingDefaultName = "";
  var mode = "write";     // "write" (type + auto-check) or "read" (tap to reveal + rate yourself)

  // ---------- helpers ----------
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  // "Für" / "fuer" / "FÜR" all become "fuer"; punctuation and extra spaces ignored.
  function norm(s) {
    return String(s).toLowerCase()
      .replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss")
      .replace(/[.,!?;:'"`´’\-–—]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }
  // extra-forgiving variant: "fur" also matches "für"
  function flat(s) {
    return norm(s).replace(/ae/g, "a").replace(/oe/g, "o").replace(/ue/g, "u");
  }
  function matches(given, expected) {
    return norm(given) === norm(expected) || flat(given) === flat(expected);
  }
  function isCorrect(given, card) {
    if (matches(given, card.de)) return true;
    if (card.alt && card.alt.some(function (a) { return matches(given, a); })) return true;
    return false;
  }

  function typeLabel(card) {
    if (card.type === "noun") return "Noun · type with der / die / das";
    if (card.type === "verb") return "Verb · infinitive";
    if (card.type === "adj") return "Adjective";
    return "Word · type the answer";
  }
  function badgeClass(card) {
    if (card.type === "adj") return "badge adj";
    if (card.type === "noun") return "badge noun";
    if (card.type === "verb") return "badge verb";
    return "badge word";
  }

  // fill a span with a German answer, colouring der/die/das
  function fillGerman(el, card, deText) {
    el.textContent = "";
    var text = deText || card.de;
    var parts = text.split(" ");
    if (card.type === "noun" && parts.length > 1) {
      var art = parts.shift();
      var artSpan = document.createElement("span");
      artSpan.className = "c-" + art;
      artSpan.textContent = art + " ";
      el.appendChild(artSpan);
      el.appendChild(document.createTextNode(parts.join(" ")));
    } else {
      el.textContent = text;
    }
  }

  // correct answer line (shows all accepted answers when there are synonyms, e.g. Heft / Notizbuch)
  function showCorrect(card) {
    correctEl.textContent = "";
    var answers = card.alt && card.alt.length ? card.alt : [card.de];
    answers.forEach(function (a, i) {
      if (i > 0) correctEl.appendChild(document.createTextNode(" / "));
      var span = document.createElement("span");
      fillGerman(span, card, a);
      correctEl.appendChild(span);
    });
  }

  function showScreen(which) {
    startScreen.classList.add("hidden");
    studyScreen.classList.add("hidden");
    finishScreen.classList.add("hidden");
    which.classList.remove("hidden");
  }

  function mixText(cards) {
    var c = { noun: 0, verb: 0, adj: 0, word: 0 };
    cards.forEach(function (w) { if (c[w.type] === undefined) c.word++; else c[w.type]++; });
    var parts = [];
    if (c.noun) parts.push(c.noun + (c.noun === 1 ? " noun" : " nouns"));
    if (c.verb) parts.push(c.verb + (c.verb === 1 ? " verb" : " verbs"));
    if (c.adj) parts.push(c.adj + (c.adj === 1 ? " adjective" : " adjectives"));
    if (c.word) parts.push(c.word + (c.word === 1 ? " word" : " words"));
    return parts.join(" · ");
  }

  // ---------- study mode (Write / Read) ----------
  function loadMode() {
    try {
      var m = localStorage.getItem(MODE_KEY);
      if (m === "read" || m === "write") mode = m;
    } catch (e) { /* ignore */ }
  }
  function applyMode() {
    modeBtns.forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-mode") === mode); });
    if (mode === "read") {
      modeHint.textContent = "Read mode: tap the card to see the answer, then mark yourself right or wrong.";
    } else {
      modeHint.textContent = "Write mode: type the answer, then flip — it is checked automatically.";
    }
    cardEl.classList.toggle("read-mode", mode === "read");
  }
  function setMode(m) {
    mode = (m === "read") ? "read" : "write";
    try { localStorage.setItem(MODE_KEY, mode); } catch (e) { /* ignore */ }
    applyMode();
  }

  // ---------- built-in sets ----------
  function makeBuiltinSets() {
    var pool = shuffle(WORDS);
    var per = Math.ceil(pool.length / SET_COUNT); // 86
    builtinSets = [];
    for (var i = 0; i < SET_COUNT; i++) builtinSets.push(pool.slice(i * per, (i + 1) * per));
    setBtns.forEach(function (btn, i) {
      var set = builtinSets[i] || [];
      btn.querySelector(".set-name").textContent = "Set " + (i + 1);
      btn.querySelector(".set-count").textContent = set.length + " cards";
      btn.querySelector(".set-mix").textContent = mixText(set);
    });
  }

  // ---------- custom sets (localStorage) ----------
  function loadCustomSets() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      var arr = raw ? JSON.parse(raw) : [];
      if (Array.isArray(arr)) {
        customSets = arr.filter(function (s) { return s && s.name && Array.isArray(s.cards) && s.cards.length; });
      }
    } catch (e) {
      customSets = [];
    }
  }
  function saveCustomSets() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(customSets)); } catch (e) { /* storage full / disabled - ignore */ }
  }

  function renderCustomSets() {
    myList.textContent = "";
    myEmpty.classList.toggle("hidden", customSets.length > 0);
    customSets.forEach(function (set) {
      var wrap = document.createElement("div");
      wrap.className = "my-set";

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "my-set-btn";
      var nm = document.createElement("span"); nm.className = "set-name"; nm.textContent = set.name;
      var ct = document.createElement("span"); ct.className = "set-count"; ct.textContent = set.cards.length + (set.cards.length === 1 ? " card" : " cards");
      var mx = document.createElement("span"); mx.className = "set-mix"; mx.textContent = mixText(set.cards);
      btn.appendChild(nm); btn.appendChild(ct); btn.appendChild(mx);
      btn.addEventListener("click", function () { startSet(set.cards, set.name); });

      var del = document.createElement("button");
      del.type = "button";
      del.className = "del-btn";
      del.title = "Delete this set";
      del.setAttribute("aria-label", "Delete set " + set.name);
      del.textContent = "×";
      del.addEventListener("click", function () {
        if (!window.confirm('Delete the set "' + set.name + '"?')) return;
        customSets = customSets.filter(function (s) { return s.id !== set.id; });
        saveCustomSets();
        renderCustomSets();
      });

      wrap.appendChild(btn);
      wrap.appendChild(del);
      myList.appendChild(wrap);
    });
  }

  // ---------- list / file parsing ----------
  // "der garten" -> "der Garten"; leaves other words as typed
  function fmtGerman(s) {
    s = String(s).replace(/\s+/g, " ").trim();
    var m = s.match(/^(der|die|das)\s+(.+)$/i);
    if (m) {
      var rest = m[2].trim();
      rest = rest.charAt(0).toUpperCase() + rest.slice(1);
      return m[1].toLowerCase() + " " + rest;
    }
    return s;
  }

  function parseEntry(entry) {
    var eq = entry.indexOf("=");
    if (eq < 0) return null;
    var left = entry.slice(0, eq).trim();
    var right = entry.slice(eq + 1).replace(/\s+/g, " ").trim();
    if (!left || !right) return null;
    var parts = left.split("/").map(fmtGerman).filter(function (p) { return p.length > 0; });
    if (!parts.length) return null;
    var de = parts[0];
    var card = { de: de, en: right, type: /^(der|die|das)\s/i.test(de) ? "noun" : "word" };
    var uniq = parts.filter(function (p, i, a) { return a.indexOf(p) === i; });
    if (uniq.length > 1) card.alt = uniq;
    return card;
  }

  function parseList(text) {
    var entries = String(text).replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n").split(/[,\n;]+/);
    var cards = [], skipped = 0, dupes = 0, seen = {};
    entries.forEach(function (raw) {
      var e = raw.replace(/\s+/g, " ").trim();
      if (!e) return;
      var c = parseEntry(e);
      if (!c) { skipped++; return; }
      var key = c.de.toLowerCase();
      if (seen[key]) { dupes++; return; }
      seen[key] = true;
      cards.push(c);
    });
    return { cards: cards, skipped: skipped, dupes: dupes };
  }

  // Read a .docx (ZIP) in the browser without any library: find word/document.xml, inflate it, strip XML.
  async function docxToText(buffer) {
    var u8 = new Uint8Array(buffer);
    var dv = new DataView(buffer);
    if (u8.length < 22) throw new Error("This file is empty or not a valid .docx file.");
    // 1) End Of Central Directory record (search from the end)
    var eocd = -1;
    var stop = Math.max(0, u8.length - 22 - 65535);
    for (var i = u8.length - 22; i >= stop; i--) {
      if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
    }
    if (eocd < 0) throw new Error("Not a valid .docx file. Please save it as .docx or .txt.");
    var count = dv.getUint16(eocd + 10, true);
    var off = dv.getUint32(eocd + 16, true);
    var dec = new TextDecoder("utf-8");
    var target = null;
    for (var n = 0; n < count; n++) {
      if (off + 46 > u8.length || dv.getUint32(off, true) !== 0x02014b50) break;
      var method = dv.getUint16(off + 10, true);
      var compSize = dv.getUint32(off + 20, true);
      var nameLen = dv.getUint16(off + 28, true);
      var extraLen = dv.getUint16(off + 30, true);
      var commentLen = dv.getUint16(off + 32, true);
      var localOff = dv.getUint32(off + 42, true);
      var name = dec.decode(u8.subarray(off + 46, off + 46 + nameLen));
      if (name === "word/document.xml") { target = { method: method, compSize: compSize, localOff: localOff }; break; }
      off += 46 + nameLen + extraLen + commentLen;
    }
    if (!target) throw new Error("No readable text found in this .docx file.");
    var lo = target.localOff;
    if (dv.getUint32(lo, true) !== 0x04034b50) throw new Error("Damaged .docx file.");
    var lnameLen = dv.getUint16(lo + 26, true);
    var lextraLen = dv.getUint16(lo + 28, true);
    var dataStart = lo + 30 + lnameLen + lextraLen;
    var comp = u8.subarray(dataStart, dataStart + target.compSize);
    var xmlBytes;
    if (target.method === 0) {
      xmlBytes = comp;
    } else if (target.method === 8) {
      if (typeof DecompressionStream === "undefined") {
        throw new Error("This browser is too old to read .docx files. Please upload a .txt file instead.");
      }
      var stream = new Blob([comp]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
      xmlBytes = new Uint8Array(await new Response(stream).arrayBuffer());
    } else {
      throw new Error("Unsupported compression in this .docx file. Please save it as .txt instead.");
    }
    var xml = dec.decode(xmlBytes);
    // paragraphs -> new lines, tabs -> spaces, then strip all XML tags
    xml = xml.replace(/<w:tab\s*\/>/g, " ").replace(/<w:br[^>]*\/>/g, "\n").replace(/<\/w:p>/g, "\n");
    var text = xml.replace(/<[^>]+>/g, "");
    text = text.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&");
    return text;
  }

  async function readFileText(file) {
    var name = String(file.name || "").toLowerCase();
    var isDocx = /\.docx$/.test(name) || file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
    var isTxt = /\.txt$/.test(name) || file.type === "text/plain";
    if (!isDocx && !isTxt) {
      throw new Error("Unsupported file type. Please choose a .txt or .docx file.");
    }
    var buf = await file.arrayBuffer();
    if (isDocx) return await docxToText(buf);
    var u8 = new Uint8Array(buf);
    if (u8.length >= 2 && u8[0] === 0xFF && u8[1] === 0xFE) return new TextDecoder("utf-16le").decode(buf);
    if (u8.length >= 2 && u8[0] === 0xFE && u8[1] === 0xFF) return new TextDecoder("utf-16be").decode(buf);
    return new TextDecoder("utf-8").decode(buf);
  }

  // ---------- upload UI ----------
  function hideUploadError() { uploadError.classList.add("hidden"); uploadError.textContent = ""; }
  function showUploadError(msg) { uploadError.textContent = msg; uploadError.classList.remove("hidden"); }
  function resetUpload(clearFileName) {
    pendingCards = null;
    pendingDefaultName = "";
    uploadPreview.classList.add("hidden");
    fileInput.value = "";
    if (clearFileName) fileNameEl.textContent = "";
  }

  fileInput.addEventListener("change", async function () {
    hideUploadError();
    uploadPreview.classList.add("hidden");
    pendingCards = null;
    var file = fileInput.files && fileInput.files[0];
    if (!file) { fileNameEl.textContent = ""; return; }
    fileNameEl.textContent = file.name;
    try {
      var text = await readFileText(file);
      var res = parseList(text);
      if (!res.cards.length) {
        showUploadError("No words found in this file.\nUse the format:  der Garten = garden, das Auto = car");
        fileNameEl.textContent = "";
        fileInput.value = "";
        return;
      }
      pendingCards = res.cards;
      pendingDefaultName = (file.name.replace(/\.[^.]+$/, "") || "My words").slice(0, 40);
      uploadInfo.textContent = "";
      var okLine = document.createElement("div");
      var ok = document.createElement("span"); ok.className = "ok"; ok.textContent = res.cards.length + (res.cards.length === 1 ? " card" : " cards") + " found";
      okLine.appendChild(ok);
      okLine.appendChild(document.createTextNode("  ·  " + mixText(res.cards)));
      uploadInfo.appendChild(okLine);
      if (res.skipped || res.dupes) {
        var skipLine = document.createElement("div");
        skipLine.className = "skip";
        var bits = [];
        if (res.skipped) bits.push(res.skipped + " skipped (no “=” or empty side)");
        if (res.dupes) bits.push(res.dupes + " duplicate" + (res.dupes === 1 ? "" : "s") + " ignored");
        skipLine.textContent = bits.join("  ·  ");
        uploadInfo.appendChild(skipLine);
      }
      setNameInput.value = pendingDefaultName;
      uploadPreview.classList.remove("hidden");
      setNameInput.focus();
      setNameInput.select();
    } catch (err) {
      showUploadError(err && err.message ? err.message : String(err));
      fileNameEl.textContent = "";
      fileInput.value = "";
    }
  });

  saveSetBtn.addEventListener("click", function () {
    if (!pendingCards || !pendingCards.length) return;
    var name = setNameInput.value.replace(/\s+/g, " ").trim() || pendingDefaultName || "My words";
    name = name.slice(0, 40);
    var set = { id: "c" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7), name: name, cards: pendingCards.slice() };
    customSets.push(set);
    saveCustomSets();
    renderCustomSets();
    resetUpload(false);
    fileNameEl.textContent = "Saved “" + name + "” (" + set.cards.length + " cards) — start it above under “My own sets”.";
  });

  cancelUploadBtn.addEventListener("click", function () {
    hideUploadError();
    resetUpload(true);
  });

  // ---------- study ----------
  function startSet(cards, name) {
    if (!cards || !cards.length) return;
    currentCards = cards.slice();
    currentName = name || "My words";
    queue = shuffle(cards);
    done = [];
    current = null;
    setSize = cards.length;
    doneListEl.textContent = "";
    doneCountEl.textContent = "0";
    pileEmptyEl.classList.remove("hidden");
    showScreen(studyScreen);
    nextCard();
  }

  function updateStats() {
    var learned = done.length;
    var cardNo = Math.min(learned + (current ? 1 : 0), setSize);
    statsEl.textContent = currentName + "  ·  Card " + cardNo + " of " + setSize
      + "  ·  Learned " + learned + "  ·  Left " + (setSize - learned);
  }

  function nextCard() {
    if (queue.length === 0) {
      finish();
      return;
    }
    current = queue.shift();
    flipped = false;
    cardEl.classList.remove("flipped");
    var read = (mode === "read");
    cardEl.classList.toggle("read-mode", read);

    badgeEl.textContent = typeLabel(current);
    badgeEl.className = badgeClass(current);
    promptEl.textContent = current.en;

    answerEl.value = "";
    answerEl.disabled = false;
    yourEl.textContent = "";
    yourEl.className = "";
    correctEl.textContent = "";
    verdictEl.textContent = "";
    // Read mode: no typing, no auto-check - tap the card to reveal, then rate yourself
    frontHint.textContent = read ? "Tap the card to see the answer" : "Press Enter ↵";
    verdictEl.classList.toggle("hidden", read);
    yourLine.classList.toggle("hidden", read);
    correctLabel.textContent = read ? "Answer" : "Correct";
    rateBtns.classList.toggle("hidden", !read);
    nextBtn.classList.toggle("hidden", read);
    updateStats();

    // write mode: focus the input after the flip-back starts (tiny delay feels smoother)
    if (!read) setTimeout(function () { answerEl.focus(); }, 50);
    else if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
  }

  // ---------- Read mode: tap card -> reveal answer -> self rate ----------
  function revealRead() {
    if (mode !== "read" || flipped || !current) return;
    flipped = true;
    answerEl.blur();
    showCorrect(current);
    promptSmallEl.textContent = current.en + "  =  " + (current.alt && current.alt.length ? current.alt.join(" / ") : current.de);
    cardEl.classList.add("flipped");
    setTimeout(function () { try { rateRight.focus({ preventScroll: true }); } catch (e) { rateRight.focus(); } }, 240);
  }

  function rate(ok) {
    if (mode !== "read" || !flipped || !current) return;
    var card = current;
    if (ok) addToPile(card);
    else reinsert(card);
    nextCard();
  }

  function addToPile(card) {
    done.push(card);
    doneCountEl.textContent = String(done.length);
    pileEmptyEl.classList.add("hidden");

    var li = document.createElement("li");
    var de = document.createElement("span");
    de.className = "de";
    fillGerman(de, card);
    var en = document.createElement("span");
    en.className = "en";
    en.textContent = card.en;
    li.appendChild(de);
    li.appendChild(en);
    doneListEl.appendChild(li);
    doneListEl.scrollTop = doneListEl.scrollHeight;
  }

  function reinsert(card) {
    // put it back somewhere within the next 20 cards (not right at the front if possible)
    var maxPos = Math.min(REINSERT_WINDOW, queue.length);
    var minPos = queue.length > 0 ? 1 : 0;
    var pos = minPos + Math.floor(Math.random() * (maxPos - minPos + 1));
    queue.splice(pos, 0, card);
  }

  function check() {
    if (mode !== "write" || flipped || !current) return;
    var given = answerEl.value.trim();
    if (!given) {
      answerEl.focus();
      return;
    }
    flipped = true;
    answerEl.disabled = true;
    answerEl.blur();

    var ok = isCorrect(given, current);
    if (ok) {
      verdictEl.textContent = "✓ Correct!";
      verdictEl.className = "verdict ok";
      yourEl.textContent = given;
      yourEl.className = "";
      addToPile(current);
    } else {
      verdictEl.textContent = "✗ Not quite";
      verdictEl.className = "verdict bad";
      yourEl.textContent = given;
      yourEl.className = "wrong";
      reinsert(current);
    }
    showCorrect(current);
    promptSmallEl.textContent = current.en + "  =  " + (current.alt && current.alt.length ? current.alt.join(" / ") : current.de);
    updateStats();

    cardEl.classList.add("flipped");
    nextBtn.textContent = queue.length === 0 && ok ? "Finish →" : "Next →";
    setTimeout(function () { nextBtn.focus(); }, 240);
  }

  function finish() {
    current = null;
    showScreen(finishScreen);
    finishTitle.textContent = currentName + " complete!";
    finishText.textContent = "You learned all " + setSize + " cards in this set. 🎉";
    statsEl.textContent = currentName + " complete  ·  Learned " + done.length + " of " + setSize;
  }

  function showStartScreen() {
    statsEl.textContent = "";
    makeBuiltinSets();
    renderCustomSets();
    showScreen(startScreen);
  }

  // ---------- events ----------
  setBtns.forEach(function (btn, i) {
    btn.addEventListener("click", function () { startSet(builtinSets[i], "Set " + (i + 1)); });
  });
  reshuffleBtn.addEventListener("click", function () { makeBuiltinSets(); });
  checkBtn.addEventListener("click", check);
  nextBtn.addEventListener("click", function () { if (flipped && mode === "write") nextCard(); });
  modeBtns.forEach(function (btn) {
    btn.addEventListener("click", function () { setMode(btn.getAttribute("data-mode")); });
  });
  // Read mode: tapping the card flips it
  cardEl.addEventListener("click", function (e) {
    if (mode !== "read" || flipped) return;
    if (e.target && e.target.closest && e.target.closest("button, input")) return;
    revealRead();
  });
  rateRight.addEventListener("click", function () { rate(true); });
  rateWrong.addEventListener("click", function () { rate(false); });
  restartSetBtn.addEventListener("click", function () { startSet(currentCards, currentName); });
  backToSetsBtn.addEventListener("click", function () {
    hideUploadError();
    resetUpload(true);
    showStartScreen();
  });
  finishRestart.addEventListener("click", function () { startSet(currentCards, currentName); });
  finishSets.addEventListener("click", function () {
    hideUploadError();
    resetUpload(true);
    showStartScreen();
  });

  document.addEventListener("keydown", function (e) {
    if (studyScreen.classList.contains("hidden")) return;
    var k = e.key;
    if (mode === "read") {
      if (!flipped) {
        if (k === "Enter" || k === " ") { e.preventDefault(); revealRead(); }
      } else if (k === "1") {
        e.preventDefault(); rate(true);
      } else if (k === "2") {
        e.preventDefault(); rate(false);
      }
      return;
    }
    if (k !== "Enter") return;
    e.preventDefault();
    if (!flipped) check();
    else nextCard();
  });

  // ---------- go ----------
  loadCustomSets();
  loadMode();
  applyMode();
  makeBuiltinSets();
  renderCustomSets();
  showScreen(startScreen);
})();
