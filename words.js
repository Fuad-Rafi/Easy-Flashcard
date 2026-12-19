// All 172 words from Learn German with KKS - Basic Lessons 08-10
// de = German (nouns include der/die/das), en = English, type = noun | verb | adj, alt = other accepted answers
const WORDS = [
  {
    "de": "der Mann",
    "en": "man",
    "type": "noun"
  },
  {
    "de": "die Frau",
    "en": "woman",
    "type": "noun"
  },
  {
    "de": "das Kind",
    "en": "child",
    "type": "noun"
  },
  {
    "de": "der Tisch",
    "en": "table",
    "type": "noun"
  },
  {
    "de": "der Stuhl",
    "en": "chair",
    "type": "noun"
  },
  {
    "de": "das Haus",
    "en": "house",
    "type": "noun"
  },
  {
    "de": "die Wohnung",
    "en": "apartment, flat",
    "type": "noun"
  },
  {
    "de": "das Auto",
    "en": "car",
    "type": "noun"
  },
  {
    "de": "die Straße",
    "en": "street",
    "type": "noun"
  },
  {
    "de": "der Hund",
    "en": "dog",
    "type": "noun"
  },
  {
    "de": "die Katze",
    "en": "cat",
    "type": "noun"
  },
  {
    "de": "der Baum",
    "en": "tree",
    "type": "noun"
  },
  {
    "de": "die Blume",
    "en": "flower",
    "type": "noun"
  },
  {
    "de": "das Buch",
    "en": "book",
    "type": "noun"
  },
  {
    "de": "die Zeitung",
    "en": "newspaper",
    "type": "noun"
  },
  {
    "de": "der Computer",
    "en": "computer",
    "type": "noun"
  },
  {
    "de": "das Handy",
    "en": "mobile phone",
    "type": "noun"
  },
  {
    "de": "der Freund",
    "en": "friend (male)",
    "type": "noun"
  },
  {
    "de": "die Freundin",
    "en": "friend (female)",
    "type": "noun"
  },
  {
    "de": "der Lehrer",
    "en": "teacher (male)",
    "type": "noun"
  },
  {
    "de": "die Lehrerin",
    "en": "teacher (female)",
    "type": "noun"
  },
  {
    "de": "die Schule",
    "en": "school",
    "type": "noun"
  },
  {
    "de": "die Universität",
    "en": "university",
    "type": "noun"
  },
  {
    "de": "der Stift",
    "en": "pen",
    "type": "noun"
  },
  {
    "de": "das Heft",
    "en": "notebook",
    "type": "noun",
    "alt": [
      "das Heft",
      "das Notizbuch"
    ]
  },
  {
    "de": "das Notizbuch",
    "en": "notebook",
    "type": "noun",
    "alt": [
      "das Heft",
      "das Notizbuch"
    ]
  },
  {
    "de": "die Uhr",
    "en": "watch, clock",
    "type": "noun"
  },
  {
    "de": "die Tasche",
    "en": "bag",
    "type": "noun"
  },
  {
    "de": "der Schlüssel",
    "en": "key",
    "type": "noun"
  },
  {
    "de": "der Laden",
    "en": "shop, store",
    "type": "noun"
  },
  {
    "de": "das Brot",
    "en": "bread",
    "type": "noun"
  },
  {
    "de": "die Butter",
    "en": "butter",
    "type": "noun"
  },
  {
    "de": "die Milch",
    "en": "milk",
    "type": "noun"
  },
  {
    "de": "der Apfel",
    "en": "apple",
    "type": "noun"
  },
  {
    "de": "die Banane",
    "en": "banana",
    "type": "noun"
  },
  {
    "de": "das Wasser",
    "en": "water",
    "type": "noun"
  },
  {
    "de": "der Kaffee",
    "en": "coffee",
    "type": "noun"
  },
  {
    "de": "der Tee",
    "en": "tea",
    "type": "noun"
  },
  {
    "de": "der Zucker",
    "en": "sugar",
    "type": "noun"
  },
  {
    "de": "das Salz",
    "en": "salt",
    "type": "noun"
  },
  {
    "de": "der Teller",
    "en": "plate",
    "type": "noun"
  },
  {
    "de": "das Glas",
    "en": "glass",
    "type": "noun"
  },
  {
    "de": "die Gabel",
    "en": "fork",
    "type": "noun"
  },
  {
    "de": "das Messer",
    "en": "knife",
    "type": "noun"
  },
  {
    "de": "der Löffel",
    "en": "spoon",
    "type": "noun"
  },
  {
    "de": "die Tür",
    "en": "door",
    "type": "noun"
  },
  {
    "de": "das Fenster",
    "en": "window",
    "type": "noun"
  },
  {
    "de": "der Tag",
    "en": "day",
    "type": "noun"
  },
  {
    "de": "die Woche",
    "en": "week",
    "type": "noun"
  },
  {
    "de": "der Monat",
    "en": "month",
    "type": "noun"
  },
  {
    "de": "das Jahr",
    "en": "year",
    "type": "noun"
  },
  {
    "de": "der Mitbewohner",
    "en": "male flatmate / roommate",
    "type": "noun"
  },
  {
    "de": "die Mitbewohnerin",
    "en": "female flatmate / roommate",
    "type": "noun"
  },
  {
    "de": "der Garten",
    "en": "garden",
    "type": "noun"
  },
  {
    "de": "der Park",
    "en": "park",
    "type": "noun"
  },
  {
    "de": "der Name",
    "en": "name",
    "type": "noun"
  },
  {
    "de": "die Aktivität",
    "en": "activity",
    "type": "noun"
  },
  {
    "de": "die Realität",
    "en": "reality",
    "type": "noun"
  },
  {
    "de": "der Mantel",
    "en": "coat",
    "type": "noun"
  },
  {
    "de": "der Spiegel",
    "en": "mirror",
    "type": "noun"
  },
  {
    "de": "der Fernseher",
    "en": "television",
    "type": "noun"
  },
  {
    "de": "das Frühstück",
    "en": "breakfast",
    "type": "noun"
  },
  {
    "de": "das Abendessen",
    "en": "dinner, evening meal",
    "type": "noun"
  },
  {
    "de": "der Brief",
    "en": "letter",
    "type": "noun"
  },
  {
    "de": "das Kino",
    "en": "cinema, movie theater",
    "type": "noun"
  },
  {
    "de": "der Bus",
    "en": "bus",
    "type": "noun"
  },
  {
    "de": "sein",
    "en": "to be",
    "type": "verb"
  },
  {
    "de": "haben",
    "en": "to have",
    "type": "verb"
  },
  {
    "de": "gehen",
    "en": "to go",
    "type": "verb"
  },
  {
    "de": "kommen",
    "en": "to come",
    "type": "verb"
  },
  {
    "de": "machen",
    "en": "to do, to make",
    "type": "verb"
  },
  {
    "de": "wohnen",
    "en": "to live, to reside",
    "type": "verb"
  },
  {
    "de": "trinken",
    "en": "to drink",
    "type": "verb"
  },
  {
    "de": "essen",
    "en": "to eat",
    "type": "verb"
  },
  {
    "de": "lesen",
    "en": "to read",
    "type": "verb"
  },
  {
    "de": "sprechen",
    "en": "to speak",
    "type": "verb"
  },
  {
    "de": "schreiben",
    "en": "to write",
    "type": "verb"
  },
  {
    "de": "lernen",
    "en": "to learn",
    "type": "verb"
  },
  {
    "de": "hören",
    "en": "to hear, to listen to",
    "type": "verb"
  },
  {
    "de": "sehen",
    "en": "to see, to watch",
    "type": "verb"
  },
  {
    "de": "lieben",
    "en": "to love",
    "type": "verb"
  },
  {
    "de": "kaufen",
    "en": "to buy",
    "type": "verb"
  },
  {
    "de": "arbeiten",
    "en": "to work",
    "type": "verb"
  },
  {
    "de": "spielen",
    "en": "to play",
    "type": "verb"
  },
  {
    "de": "helfen",
    "en": "to help",
    "type": "verb"
  },
  {
    "de": "suchen",
    "en": "to search, to look for",
    "type": "verb"
  },
  {
    "de": "kochen",
    "en": "to cook",
    "type": "verb"
  },
  {
    "de": "fahren",
    "en": "to drive, to travel",
    "type": "verb"
  },
  {
    "de": "schlafen",
    "en": "to sleep",
    "type": "verb"
  },
  {
    "de": "sagen",
    "en": "to say, to tell",
    "type": "verb"
  },
  {
    "de": "nehmen",
    "en": "to take",
    "type": "verb"
  },
  {
    "de": "verstehen",
    "en": "to understand",
    "type": "verb"
  },
  {
    "de": "möchten",
    "en": "to want, would like (polite form)",
    "type": "verb"
  },
  {
    "de": "laufen",
    "en": "to run, to walk",
    "type": "verb"
  },
  {
    "de": "beginnen",
    "en": "to begin, to start",
    "type": "verb"
  },
  {
    "de": "bringen",
    "en": "to bring",
    "type": "verb"
  },
  {
    "de": "dürfen",
    "en": "to be allowed to, may",
    "type": "verb"
  },
  {
    "de": "öffnen",
    "en": "to open",
    "type": "verb"
  },
  {
    "de": "antworten",
    "en": "to answer, to reply",
    "type": "verb"
  },
  {
    "de": "fragen",
    "en": "to ask",
    "type": "verb"
  },
  {
    "de": "baden",
    "en": "to bathe, to take a bath",
    "type": "verb"
  },
  {
    "de": "brauchen",
    "en": "to need",
    "type": "verb"
  },
  {
    "de": "aufhören",
    "en": "to stop",
    "type": "verb"
  },
  {
    "de": "bekommen",
    "en": "to receive, to get",
    "type": "verb"
  },
  {
    "de": "einkaufen",
    "en": "to shop, to go shopping",
    "type": "verb"
  },
  {
    "de": "tanzen",
    "en": "to dance",
    "type": "verb"
  },
  {
    "de": "reisen",
    "en": "to travel",
    "type": "verb"
  },
  {
    "de": "malen",
    "en": "to paint",
    "type": "verb"
  },
  {
    "de": "anrufen",
    "en": "to call (on the phone)",
    "type": "verb"
  },
  {
    "de": "feiern",
    "en": "to celebrate",
    "type": "verb"
  },
  {
    "de": "schwimmen",
    "en": "to swim",
    "type": "verb"
  },
  {
    "de": "besuchen",
    "en": "to visit",
    "type": "verb"
  },
  {
    "de": "bleiben",
    "en": "to stay, to remain",
    "type": "verb"
  },
  {
    "de": "zeigen",
    "en": "to show",
    "type": "verb"
  },
  {
    "de": "schicken",
    "en": "to send",
    "type": "verb"
  },
  {
    "de": "warten",
    "en": "to wait",
    "type": "verb"
  },
  {
    "de": "schließen",
    "en": "to close",
    "type": "verb"
  },
  {
    "de": "können",
    "en": "can, to be able to",
    "type": "verb"
  },
  {
    "de": "groß",
    "en": "big, tall",
    "type": "adj"
  },
  {
    "de": "klein",
    "en": "small",
    "type": "adj"
  },
  {
    "de": "schön",
    "en": "beautiful, nice",
    "type": "adj"
  },
  {
    "de": "alt",
    "en": "old",
    "type": "adj"
  },
  {
    "de": "jung",
    "en": "young",
    "type": "adj"
  },
  {
    "de": "gut",
    "en": "good",
    "type": "adj"
  },
  {
    "de": "schlecht",
    "en": "bad",
    "type": "adj"
  },
  {
    "de": "lang",
    "en": "long",
    "type": "adj"
  },
  {
    "de": "kurz",
    "en": "short",
    "type": "adj"
  },
  {
    "de": "hoch",
    "en": "high, tall",
    "type": "adj"
  },
  {
    "de": "sonnig",
    "en": "sunny",
    "type": "adj"
  },
  {
    "de": "neu",
    "en": "new",
    "type": "adj"
  },
  {
    "de": "altmodisch",
    "en": "old-fashioned",
    "type": "adj"
  },
  {
    "de": "teuer",
    "en": "expensive",
    "type": "adj"
  },
  {
    "de": "billig",
    "en": "cheap",
    "type": "adj"
  },
  {
    "de": "freundlich",
    "en": "friendly",
    "type": "adj"
  },
  {
    "de": "unfreundlich",
    "en": "unfriendly",
    "type": "adj"
  },
  {
    "de": "schnell",
    "en": "fast",
    "type": "adj"
  },
  {
    "de": "langsam",
    "en": "slow",
    "type": "adj"
  },
  {
    "de": "leicht",
    "en": "easy, light",
    "type": "adj"
  },
  {
    "de": "schwierig",
    "en": "difficult",
    "type": "adj"
  },
  {
    "de": "heiß",
    "en": "hot",
    "type": "adj"
  },
  {
    "de": "kalt",
    "en": "cold",
    "type": "adj"
  },
  {
    "de": "süß",
    "en": "sweet",
    "type": "adj"
  },
  {
    "de": "salzig",
    "en": "salty",
    "type": "adj"
  },
  {
    "de": "frisch",
    "en": "fresh",
    "type": "adj"
  },
  {
    "de": "trocken",
    "en": "dry",
    "type": "adj"
  },
  {
    "de": "nass",
    "en": "wet",
    "type": "adj"
  },
  {
    "de": "sauber",
    "en": "clean",
    "type": "adj"
  },
  {
    "de": "schmutzig",
    "en": "dirty",
    "type": "adj"
  },
  {
    "de": "ruhig",
    "en": "quiet, calm",
    "type": "adj"
  },
  {
    "de": "laut",
    "en": "loud",
    "type": "adj"
  },
  {
    "de": "hell",
    "en": "bright, light",
    "type": "adj"
  },
  {
    "de": "dunkel",
    "en": "dark",
    "type": "adj"
  },
  {
    "de": "warm",
    "en": "warm",
    "type": "adj"
  },
  {
    "de": "bequem",
    "en": "comfortable",
    "type": "adj"
  },
  {
    "de": "unbequem",
    "en": "uncomfortable",
    "type": "adj"
  },
  {
    "de": "rot",
    "en": "red",
    "type": "adj"
  },
  {
    "de": "ehrlich",
    "en": "honest",
    "type": "adj"
  },
  {
    "de": "gesund",
    "en": "healthy",
    "type": "adj"
  },
  {
    "de": "krank",
    "en": "sick, ill",
    "type": "adj"
  },
  {
    "de": "dumm",
    "en": "dumb, stupid",
    "type": "adj"
  },
  {
    "de": "klug",
    "en": "smart, clever",
    "type": "adj"
  },
  {
    "de": "sicher",
    "en": "safe, sure",
    "type": "adj"
  },
  {
    "de": "unsicher",
    "en": "unsafe, unsure",
    "type": "adj"
  },
  {
    "de": "langweilig",
    "en": "boring",
    "type": "adj"
  },
  {
    "de": "interessant",
    "en": "interesting",
    "type": "adj"
  },
  {
    "de": "geduldig",
    "en": "patient",
    "type": "adj"
  },
  {
    "de": "mutig",
    "en": "brave, courageous",
    "type": "adj"
  },
  {
    "de": "gelb",
    "en": "yellow",
    "type": "adj"
  },
  {
    "de": "blau",
    "en": "blue",
    "type": "adj"
  },
  {
    "de": "grün",
    "en": "green",
    "type": "adj"
  },
  {
    "de": "weiß",
    "en": "white",
    "type": "adj"
  },
  {
    "de": "grau",
    "en": "gray",
    "type": "adj"
  }
];
