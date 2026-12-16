// Curated clean avatar emojis (no skin tones, no offensive/awkward variants)
// Format: emoji: [5 keywords]
const AVATAR_EMOJIS = {
  // Animals & Creatures
  "🦊": ["fox", "vixen", "kitsune", "red", "cunning"],
  "🐱": ["cat", "kitty", "kitten", "feline", "meow"],
  "🐶": ["dog", "puppy", "hound", "canine", "woof"],
  "🐺": ["wolf", "direwolf", "howl", "pack", "lupine"],
  "🦁": ["lion", "leo", "simba", "mane", "roar"],
  "🐯": ["tiger", "bengal", "stripe", "striped", "meow"],
  "🐻": ["bear", "grizzly", "teddy", "cub", "forest"],
  "🐼": ["panda", "bamboo", "bear", "china", "cute"],
  "🐨": ["koala", "marsupial", "gumtree", "australia", "bear"],
  "🐸": ["frog", "toad", "ribbit", "amphibian", "pond"],
  "🦉": ["owl", "hoot", "night", "wise", "bird"],
  "🦅": ["eagle", "hawk", "falcon", "raptor", "bird"],
  "🐧": ["penguin", "arctic", "tuxedo", "ice", "linux"],
  "🦆": ["duck", "mallard", "quack", "duckling", "bird"],
  "🦢": ["swan", "lake", "grace", "white", "bird"],
  "🦩": ["flamingo", "pink", "tropical", "bird", "wade"],
  "🦚": ["peacock", "feather", "plume", "proud", "chrome"],
  "🦜": ["parrot", "macaw", "pirate", "talk", "bird"],
  "🐘": ["elephant", "mammoth", "trunk", "safari", "jumbo"],
  "🦏": ["rhino", "rhinoceros", "horn", "charge", "safari"],
  "🦛": ["hippo", "hippopotamus", "river", "water", "heavy"],
  "🦒": ["giraffe", "tall", "spots", "neck", "safari"],
  "🦓": ["zebra", "stripes", "safari", "horse", "wild"],
  "🦘": ["kangaroo", "roo", "joey", "bounce", "australia"],
  "🦔": ["hedgehog", "sonic", "spiky", "quill", "edge"],
  "🐿️": ["squirrel", "chipmunk", "acorn", "nut", "tail"],
  "🦦": ["otter", "river", "swim", "playful", "sea"],
  "🦥": ["sloth", "slow", "lazy", "hang", "chill"],
  "🦡": ["badger", "honey", "stripe", "burrow", "tough"],
  "🦝": ["raccoon", "trash", "bandit", "mask", "night"],
  "🦨": ["skunk", "polecat", "zorrillo", "civet", "stinkbadger", "teledu", "hognose", "pepe", "lepew"],
  "🐰": ["rabbit", "bunny", "hare", "hop", "ears"],
  "🐭": ["mouse", "rat", "rodent", "cheese", "squeak"],
  "🐹": ["hamster", "gerbil", "guinea", "wheel", "cheeks"],
  "🐷": ["pig", "piggy", "hog", "boar", "oink"],
  "🐮": ["cow", "bull", "cattle", "moo", "dogcow"],
  "🐴": ["horse", "pony", "stallion", "mustang", "gallop"],
  "🦄": ["unicorn", "magic", "horn", "myth", "rainbow"],
  "🐲": ["dragon", "drake", "wyvern", "fire", "myth"],
  "🦖": ["trex", "dinosaur", "dino", "rex", "jurassic"],
  "🦕": ["brontosaurus", "sauropod", "dino", "dinosaur", "long"],
  "🐢": ["turtle", "tortoise", "shell", "slow", "sea"],
  "🐍": ["snake", "viper", "python", "cobra", "serpent"],
  "🦎": ["lizard", "gecko", "iguana", "chameleon", "reptile"],
  "🐊": ["crocodile", "alligator", "gator", "croc", "swamp"],
  "🦈": ["shark", "jaws", "fin", "ocean", "predator"],
  "🐬": ["dolphin", "porpoise", "ocean", "swim", "smart"],
  "🐳": ["whale", "orca", "spout", "ocean", "giant"],
  "🐙": ["octopus", "kraken", "tentacle", "squid", "ink"],
  "🦑": ["squid", "calamari", "tentacle", "deep", "ocean"],
  "🦀": ["crab", "lobster", "pinch", "claw", "beach"],
  "🐡": ["pufferfish", "blowfish", "pufrfish", "spike", "fish"],
  "🐠": ["fish", "tropical", "nemo", "reef", "swim"],
  "🐝": ["bee", "bumblebee", "honey", "buzz", "hive"],
  "🦋": ["butterfly", "moth", "monarch", "wings", "flutter"],
  "🐞": ["ladybug", "beetle", "bug", "spots", "lucky"],
  "🕷️": ["spider", "arachnid", "web", "tarantula", "eight"],
  "🦂": ["scorpion", "sting", "scorpio", "desert", "claw"],

  // Sci-Fi, Fantasy & Fun Characters
  "🤖": ["robot", "droid", "bot", "android", "cyborg"],
  "👽": ["alien", "ufo", "martian", "extraterrestrial", "space"],
  "👻": ["ghost", "spooky", "phantom", "spirit", "boo"],
  "👾": ["invader", "arcade", "pixel", "retro", "gamer"],
  "🎃": ["pumpkin", "jackolantern", "halloween", "spooky", "october"],
  "🧙": ["wizard", "mage", "sorcerer", "magic", "merlin"],
  "🧚": ["fairy", "pixie", "sprite", "wings", "magic"],
  "🧛": ["vampire", "dracula", "fangs", "bat", "night"],
  "🧜": ["mermaid", "merman", "siren", "ocean", "triton"],
  "🧝": ["elf", "elven", "legolas", "forest", "archer"],
  "🧞": ["genie", "djinn", "lamp", "wish", "magic"],
  "🧟": ["zombie", "undead", "walker", "brains", "monster"],
  "🥷": ["ninja", "shinobi", "stealth", "shadow", "katana"],
  "🕵️": ["detective", "spy", "spymaster", "sleuth", "agent"],
  "🤠": ["cowboy", "western", "sheriff", "rodeo", "texas"],
  "🦸": ["hero", "superhero", "cape", "champion", "power"],
  "🦹": ["villain", "supervillain", "nemesis", "evil", "mask"],
  "🤡": ["clown", "jester", "circus", "joker", "funny"],
  "☃️": ["snowman", "frosty", "winter", "snow", "cold"],

  // Professions & Roles
  "🧑‍🚀": ["astronaut", "spaceman", "cosmonaut", "nasa", "orbit"],
  "🧑‍🍳": ["chef", "cook", "baker", "kitchen", "culinary"],
  "🧑‍⚕️": ["doctor", "medic", "nurse", "surgeon", "hospital"],
  "🧑‍🚒": ["firefighter", "fireman", "rescue", "firetruck", "blaze"],
  "👮": ["police", "cop", "officer", "sheriff", "patrol"],
  "🧑‍🌾": ["farmer", "rancher", "gardener", "harvest", "tractor"],
  "🧑‍🔬": ["scientist", "chemist", "biologist", "lab", "research"],
  "🧑‍💻": ["programmer", "coder", "developer", "hacker", "tech"],
  "🧑‍🎨": ["painter", "illustrator", "designer", "canvas", "studio"],
  "🧑‍🎤": ["singer", "rockstar", "vocalist", "popstar", "idol"],
  "🧑‍✈️": ["pilot", "aviator", "captain", "flight", "airline"],
  "🧑‍⚖️": ["judge", "lawyer", "attorney", "court", "justice"],
  "🧑‍🏫": ["teacher", "professor", "tutor", "educator", "school"],
  "🧑‍🔧": ["mechanic", "engineer", "plumber", "repair", "wrench"],
  "🧑‍🏭": ["welder", "worker", "builder", "factory", "ironworker"],
  "💂": ["guard", "sentry", "soldier", "royal", "palace"],
  "🥷": ["ninja", "assassin", "shinobi", "stealth", "shadow"],
  "🕵️": ["spy", "detective", "agent", "investigator", "sleuth"],
  "🧙": ["wizard", "mage", "sorcerer", "warlock", "alchemist"],
  "🏴‍☠️": ["pirate", "captain", "corsair", "buccaneer", "sailor"]

  // Nature, Weather & Space
  "🔥": ["fire", "flame", "blaze", "inferno", "lit"],
  "💧": ["water", "drop", "droplet", "rain", "aqua"],
  "⚡": ["lightning", "thunder", "bolt", "electric", "flash"],
  "❄️": ["snowflake", "snow", "ice", "frost", "winter"],
  "🌈": ["rainbow", "prism", "colors", "pride", "arc"],
  "☀️": ["sun", "sunny", "solar", "sunshine", "day"],
  "🌙": ["moon", "crescent", "lunar", "night", "sleep"],
  "⭐": ["star", "gold", "nova", "astral", "shine"],
  "☄️": ["comet", "meteor", "asteroid", "shooting", "space"],
  "🌍": ["earth", "world", "globe", "planet", "terra"],
  "🌋": ["volcano", "lava", "magma", "eruption", "mountain"],
  "🌵": ["cactus", "desert", "succulent", "prickly", "western"],
  "🌲": ["pine", "evergreen", "tree", "forest", "woods"],
  "🌸": ["blossom", "sakura", "cherry", "flower", "spring"],
  "🌻": ["sunflower", "flower", "yellow", "bloom", "garden"],
  "🍀": ["clover", "shamrock", "lucky", "irish", "four"],

  // Objects, Games & Travel
  "🚀": ["rocket", "spaceship", "launch", "nasa", "shuttle"],
  "🛸": ["ufo", "saucer", "flying", "abduct"],
  "🚂": ["train", "locomotive", "steam", "rail", "choo"],
  "⛵": ["sailboat", "boat", "yacht", "sail", "ocean"],
  "⚓": ["anchor", "navy", "harbor", "ship", "marine"],
  "🧭": ["compass", "north", "navigate", "direction", "explore"],
  "👑": ["crown", "king", "queen", "royal", "monarch"],
  "💎": ["diamond", "gem", "jewel", "crystal", "emerald"],
  "🗡️": ["sword", "blade", "dagger", "knight", "excalibur"],
  "🛡️": ["shield", "armor", "guard", "defend", "knight"],
  "🏹": ["bow", "arrow", "archery", "hunter", "cupid"],
  "🪄": ["wand", "magic", "spell", "wizard", "trick"],
  "🔮": ["crystal", "orb", "fortune", "mystic", "vision"],
  "🎲": ["dice", "die", "roll", "random", "boardgame"],
  "♟️": ["chess", "pawn", "strategy", "checkmate", "board"],
  "🎮": ["game", "gamer", "controller", "console", "play"],
  "🎯": ["target", "bullseye", "dart", "aim", "goal"],
  "🎸": ["guitar", "rock", "music", "electric", "band"],
  "🎹": ["piano", "keyboard", "keys", "music", "synth"],
  "🎨": ["art", "artist", "paint", "palette", "draw"],
  "📚": ["books", "read", "library", "study", "novel"],
  "🔑": ["key", "lock", "secret", "password", "unlock"],
  "💡": ["bulb", "idea", "light", "bright", "think"]

  // Inside jokes, references and allusions
  "💍": ["ring", "sauron", "frodo", "gollum", "precious", "mordor", "hobbit", "bilbo", "samwise"],
  "🧙": ["wizard", "mage", "sorcerer", "gandalf", "mithrandir", "saruman", "radagast", "istari"],
  "🧝": ["elf", "legolas", "elrond", "galadriel", "arwen", "feanor", "sindar", "quenya"],
  "🌋": ["volcano", "lava", "mordor", "orodruin", "mountdoom", "mayon", "taal"],
  "🗡️": ["sword", "blade", "dagger", "anduril", "narsil", "sting", "glamdring", "aragorn", "strider"],
  "🌲": ["pine", "tree", "forest", "woods", "ent", "treebeard", "fangorn", "mallorn", "gondor"],
  "🦾": ["edward", "elric", "fullmetal", "automail", "prosthetic", "bionic"],
  "🛡️": ["shield", "armor", "alphonse", "soulseal", "bloodseal", "knight"],
  "🐶": ["dog", "puppy", "hound", "woof", "nina", "alexander", "chimera", "tucker"],
  "🔥": ["fire", "flame", "blaze", "mustang", "roy", "hawkeye", "alchemist"],
  "⚗️": ["alchemy", "transmute", "equivalent", "philosopher", "homunculus", "amestris"],
  "👁️": ["truth", "gate", "pride", "selim", "father", "eye"],
  "🐜": ["ant", "bugger", "formic", "ender", "wiggin", "hivequeen"],
  "🐲": ["dragon", "drake", "wyvern", "salamander", "bonzo", "petra", "dragonarmy"],
  "🚀": ["rocket", "spaceship", "battleschool", "eros", "mauler", "graff", "bean"],
  "🎂": ["cake", "lie", "glados", "aperture", "chell", "wheatley", "birthday"],
  "🐺": ["wolf", "howl", "grimm", "jacob", "wilhelm", "william", "fairytale"],
  "🗣️": ["schwa", "phoneme", "ipa", "glottal", "uvular", "linguist", "syntax", "morpheme"],
  "📜": ["sanskrit", "pie", "proto", "indo", "cognate", "etymology", "rosetta", "lexicon"],
  "🗼": ["babel", "tower", "translate", "translator", "wycliffe", "sil"],
  "🐻": ["bear", "grizzly", "medved", "misha", "russia", "russian", "siberian"],
  "🥨": ["pretzel", "brezel", "german", "deutsch", "bavaria", "oktoberfest"],
  "🥟": ["pierogi", "varenyky", "pelmeni", "poland", "polish", "ukraine", "ukrainian", "dumpling"],
  "🌻": ["sunflower", "flower", "yellow", "ukraine", "ukrainian", "kyiv", "slava"],
  "🏛️": ["greek", "hellas", "athens", "koine", "logos", "sparta"],
  "🥭": ["mango", "manila", "pinoy", "tagalog", "philippines", "adobo"],
  "🚌": ["jeepney", "bus", "transit", "commute"],
  "🤠": ["cowboy", "texas", "texan", "lonestar", "alamo", "howdy", "yall"],
  "🐂": ["longhorn", "bevo", "bull", "steer", "cattle", "ranch"],
  "🌽": ["corn", "maize", "illinois", "midwest", "lincoln", "prairie", "chicago"],
  "✝️": ["sola", "fide", "gratia", "scriptura", "gospel", "cross"],
  "⛪": ["baptist", "sbc", "church", "pastor", "deacon"],
  "🐋": ["whale", "jonah", "leviathan", "nineveh", "tarshish", "orca"],
  "🦁": ["lion", "mane", "roar", "daniel", "judah", "aslan", "samson"],
  "🐑": ["sheep", "lamb", "shepherd", "psalm", "david", "flock"]
};

const LEET_MAP = {
'0': 'o', '1': 'i', '3': 'e', '4': 'a',
'5': 's', '7': 't', '8': 'b', '9': 'g'
};

function deLeet(str) {
return String(str || '')
.toLowerCase()
.split('')
.map(c => LEET_MAP[c] || c)
.join('');
}
function stripNumbers(str) {
return String(str || '').replace(/[0-9]/g, '');
}
function simpleHash(str) {
let h = 0;
const s = String(str || '');
for (let i = 0; i < s.length; i++) {
h = ((h << 5) - h) + s.charCodeAt(i);
h |= 0;
}
return Math.abs(h);
}
function assignCharIcon(rawName) {
const clean = deLeet(stripNumbers(rawName)).toLowerCase().trim();
if (!clean) return '👤';
let bestEmoji = null;
let bestScore = 0;
for (const [emoji, words] of Object.entries(AVATAR_EMOJIS)) {
let exactScore = 0;
let subTotal = 0;
let hasPrimarySub = false;
for (const w of words) {
if (clean === w) {
exactScore = Math.max(exactScore, 100 + w.length);
} else if (w.length >= 4 && w.startsWith(clean) && clean.length >= 3) {
subTotal += 50 + clean.length;
hasPrimarySub = true;
} else if (w.length >= 4 && clean.includes(w)) {
subTotal += 40 + w.length;
hasPrimarySub = true;
} else if (clean.length >= 4 && w.includes(clean)) {
subTotal += 30 + clean.length;
hasPrimarySub = true;
} else if (w.length === 3 && clean.includes(w)) {
subTotal += 25;
}
}
const totalScore = exactScore > 0
? exactScore
: (hasPrimarySub ? Math.min(99, subTotal) : 0);
if (totalScore > bestScore) {
bestScore = totalScore;
bestEmoji = emoji;
}
}
if (bestEmoji) return bestEmoji;
const pool = Object.keys(AVATAR_EMOJIS);
return pool[simpleHash(rawName) % pool.length];
}
global.AVATAR_EMOJIS = AVATAR_EMOJIS;
global.assignCharIcon = assignCharIcon;
})(window);
