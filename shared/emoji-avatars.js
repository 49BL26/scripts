/* ==========================================================================
   shared/emoji-avatars.js
   Curated, safe, single-variant avatar emoji matcher with additive weighting.
   ========================================================================== */
(function (global) {
  'use strict';

  const AVATAR_EMOJIS = {
    // Animals & Creatures
    "🦊": ["fox", "vixen", "kitsune", "red", "cunning", "robert", "rob", "bob", "bobby", "flynn", "finn"],
    "🐱": ["cat", "kitty", "kitten", "feline", "meow", "gary"],
    "🐶": ["dog", "puppy", "hound", "woof", "nina", "alexander", "chimera", "tucker", "caleb", "cal"],
    "🐺": ["wolf", "howl", "grimm", "jacob", "jake", "wilhelm", "william", "will", "bill", "billy", "liam", "fairytale", "lorcan"],
    "🦁": ["lion", "mane", "roar", "daniel", "dan", "danny", "judah", "aslan", "samson", "richard", "rick", "ricky", "dick", "rich", "mark", "marc", "andrew", "andy", "drew", "andrea", "ariel", "ari", "leonard", "leo", "lenny", "anders", "caspian"],
    "🐯": ["tiger", "bengal", "stripe", "striped"],
    "🐻": ["bear", "grizzly", "medved", "misha", "russia", "russian", "siberian"],
    "🐼": ["panda", "bamboo", "china", "cute"],
    "🐨": ["koala", "marsupial", "gumtree", "australia"],
    "🐗": ["boar", "wildboar", "warthog", "everett", "wilbur", "pumbaa", "pig"],
    "🐸": ["frog", "toad", "ribbit", "amphibian", "pond", "jeremiah", "jerry", "jeremy"],
    "🦉": ["owl", "hoot", "night", "wise", "bird", "gregory", "greg"],
    "🦅": ["eagle", "hawk", "falcon", "raptor", "adler"],
    "🐧": ["penguin", "arctic", "tuxedo", "ice", "linux"],
    "🦆": ["duck", "mallard", "quack", "duckling", "donald", "don", "donny"],
    "🦢": ["swan", "lake", "grace", "white"],
    "🦩": ["flamingo", "pink", "tropical", "wade"],
    "🦚": ["peacock", "feather", "plume", "proud", "chrome"],
    "🦜": ["parrot", "macaw", "talk"],
    "🐘": ["elephant", "mammoth", "trunk", "safari", "jumbo"],
    "🦏": ["rhino", "rhinoceros", "horn", "charge"],
    "🦛": ["hippo", "hippopotamus", "river", "heavy"],
    "🦒": ["giraffe", "tall", "spots", "neck", "jeffrey", "jeff"],
    "🦓": ["zebra", "stripes", "wild"],
    "🦘": ["kangaroo", "roo", "joey", "bounce"],
    "🦔": ["hedgehog", "sonic", "spiky", "quill", "edge"],
    "🐿️": ["squirrel", "chipmunk", "acorn", "nut", "tail"],
    "🦦": ["otter", "stoat", "weasel", "ferret", "mink"],
    "🦡": ["badger", "wolverine", "marten", "honeybadger", "burrow"],
    "🦝": ["raccoon", "trash", "bandit", "mask"],
    "🦨": ["skunk", "polecat", "zorrillo", "civet", "stinkbadger", "teledu", "hognose", "pepe", "lepew"],
    "🐰": ["rabbit", "bunny", "hare", "hop", "ears"],
    "🐭": ["mouse", "rat", "rodent", "cheese", "squeak"],
    "🐹": ["hamster", "gerbil", "guinea", "wheel", "cheeks"],
    "🐷": ["piggy", "hog", "oink"],
    "🐮": ["cow", "cattle", "moo", "dogcow"],
    "🐂": ["longhorn", "bevo", "bull", "steer", "ranch"],
    "🐴": ["horse", "pony", "stallion", "mustang", "gallop"],
    "🦄": ["unicorn", "magic", "horn", "myth", "rainbow"],
    "🐲": ["dragon", "drake", "wyvern", "salamander", "bonzo", "petra", "george"],
    "🦖": ["trex", "dinosaur", "dino", "rex", "jurassic"],
    "🦕": ["brontosaurus", "sauropod", "long"],
    "🐢": ["turtle", "tortoise", "shell", "slow"],
    "🐍": ["snake", "viper", "python", "cobra", "serpent"],
    "🦎": ["lizard", "gecko", "iguana", "chameleon", "reptile"],
    "🐊": ["crocodile", "alligator", "gator", "croc", "swamp"],
    "🦈": ["shark", "jaws", "fin", "ocean", "predator"],
    "🐬": ["dolphin", "porpoise", "swim", "smart"],
    "🐋": ["whale", "jonah", "leviathan", "nineveh", "tarshish", "orca"],
    "🐙": ["octopus", "kraken", "tentacle", "ink"],
    "🦑": ["squid", "calamari", "deep"],
    "🦀": ["crab", "lobster", "pinch", "claw", "beach", "larry", "lawrence"],
    "🐡": ["pufferfish", "blowfish", "pufrfish", "spike", "fish"],
    "🐠": ["fish", "tropical", "nemo", "reef"],
    "🐝": ["bee", "bumblebee", "honey", "buzz", "hive", "melissa", "mel", "missy", "deborah", "debra", "deb", "debbie", "pamela", "pam"],
    "🦋": ["butterfly", "moth", "monarch", "wings", "flutter", "vivian", "viv", "zoe", "zoey", "psyche"],
    "🦗": ["grasshopper", "cricket", "locust", "chirp", "john", "johnny", "jon", "shawn", "sean", "shaun", "jean", "johan", "hans", "ian", "jan", "juan"],
    "🐞": ["ladybug", "beetle", "bug", "spots", "lucky"],
    "🕷️": ["spider", "arachnid", "web", "tarantula", "eight"],
    "🦂": ["scorpion", "sting", "scorpio", "desert"],
    "🐜": ["ant", "bugger", "formic", "ender", "wiggin", "hivequeen", "anthony", "tony"],
    "🐑": ["sheep", "lamb", "shepherd", "psalm", "david", "dave", "flock", "rachel", "rach"],
    "🐦‍🔥": ["phoenix", "firebird", "rebirth", "ashes", "renee", "ren"],

    // Professions, Fantasy & Characters
    "🧑‍🚀": ["astronaut", "spaceman", "cosmonaut", "nasa", "orbit", "janet", "jan"],
    "🧑‍🍳": ["chef", "cook", "baker", "kitchen", "culinary"],
    "🧑‍⚕️": ["doctor", "medic", "nurse", "surgeon", "hospital"],
    "🧑‍🚒": ["firefighter", "fireman", "rescue", "firetruck"],
    "👮": ["police", "cop", "officer", "patrol"],
    "🧑‍🌾": ["farmer", "rancher", "gardener", "harvest", "tractor"],
    "🧑‍🔬": ["scientist", "chemist", "biologist", "lab", "research", "thomas", "tom", "tommy"],
    "🧑‍💻": ["programmer", "coder", "developer", "hacker", "tech"],
    "🧑‍🎨": ["painter", "illustrator", "designer", "canvas", "studio", "lisa"],
    "🧑‍🎤": ["singer", "rockstar", "vocalist", "popstar", "idol", "eulalie"],
    "🧑‍✈️": ["pilot", "aviator", "flight", "airline"],
    "🧑‍⚖️": ["judge", "lawyer", "attorney", "court", "justice", "justus", "justin"],
    "🧑‍🏫": ["teacher", "professor", "tutor", "educator", "school"],
    "🧑‍🔧": ["mechanic", "engineer", "plumber", "repair", "wrench"],
    "🧑‍🏭": ["welder", "worker", "builder", "factory", "ironworker"],
    "💂": ["guard", "sentry", "soldier", "royal", "palace", "scott", "scotty"],
    "🥷": ["ninja", "assassin", "shinobi", "stealth", "shadow"],
    "🕵️": ["spy", "detective", "agent", "spymaster", "sleuth", "nancy"],
    "🧙": ["wizard", "mage", "sorcerer", "gandalf", "mithrandir", "saruman", "radagast", "istari", "samantha", "sam"],
    "🧝": ["elf", "legolas", "elrond", "galadriel", "arwen", "feanor", "sindar", "quenya"],
    "🧚": ["fairy", "pixie", "sprite", "jennifer", "jen", "jenny"],
    "🧛": ["vampire", "dracula", "fangs", "bat"],
    "🧜": ["mermaid", "merman", "siren", "triton", "michelle", "shelly"],
    "🧞": ["genie", "djinn", "lamp", "wish"],
    "🧟": ["zombie", "undead", "walker", "brains", "monster"],
    "🏴‍☠️": ["pirate", "captain", "corsair", "buccaneer", "sailor", "eric", "erik"],
    "🤠": ["cowboy", "texas", "texan", "lonestar", "alamo", "howdy", "yall", "sheriff"],
    "🦸": ["hero", "superhero", "cape", "champion", "power", "alec", "evander", "lysander"],
    "🦹": ["villain", "supervillain", "nemesis", "evil"],
    "🤡": ["clown", "jester", "circus", "joker", "funny"],
    "🤖": ["robot", "droid", "bot", "android", "cyborg"],
    "👽": ["alien", "ufo", "martian", "extraterrestrial", "space"],
    "👻": ["ghost", "spooky", "phantom", "spirit", "boo"],
    "👾": ["invader", "arcade", "pixel", "retro", "gamer"],
    "🎃": ["pumpkin", "jackolantern", "halloween", "october", "jack", "kevin", "kev"],
    "☃️": ["snowman", "frosty", "winter", "snow", "cold"],

    // Food & Drink
    "🍎": ["apple", "mac", "fruit", "orchard"],
    "🍌": ["banana", "monkey", "yellow", "peel"],
    "🍉": ["watermelon", "melon", "summer", "slice"],
    "🍓": ["strawberry", "berry", "jam", "sweet", "shirley"],
    "🍑": ["peach", "nectarine", "fuzzy"],
    "🍍": ["pineapple", "hawaii", "crown"],
    "🥭": ["mango", "manila", "pinoy", "tagalog", "philippines", "adobo"],
    "🫒": ["olive", "olives", "mediterranean", "peace", "oliver", "ollie", "olivia", "liv"],
    "🥑": ["avocado", "guacamole", "toast", "green", "pit"],
    "🌶️": ["chili", "pepper", "spicy", "hot", "jalapeno"],
    "🌽": ["corn", "maize", "illinois", "midwest", "lincoln", "prairie", "chicago", "joseph", "joe", "joey"],
    "🥕": ["carrot", "orange", "veggie", "root"],
    "🍄": ["mushroom", "toadstool", "fungus", "shroom", "mario"],
    "🥨": ["pretzel", "brezel", "german", "deutsch", "bavaria", "oktoberfest"],
    "🥟": ["pierogi", "varenyky", "pelmeni", "poland", "polish", "ukraine", "ukrainian", "dumpling"],
    "🍕": ["pizza", "pepperoni", "italian"],
    "🍔": ["burger", "hamburger", "cheeseburger", "grill", "fastfood", "ronald", "ron", "ronnie", "frank", "franklin"],
    "🌮": ["taco", "tuesday", "mexican", "salsa", "crunch"],
    "🍣": ["sushi", "roll", "sashimi", "japanese"],
    "🍩": ["donut", "doughnut", "glaze", "sprinkles"],
    "🍪": ["cookie", "biscuit", "chocolate", "chip", "bake"],
    "🎂": ["cake", "lie", "glados", "aperture", "chell", "wheatley", "birthday"],
    "🧁": ["cupcake", "muffin", "frosting", "betty", "betsy", "beth"],
    "🍦": ["icecream", "cone", "gelato", "sundae"],
    "☕": ["coffee", "espresso", "latte", "cafe", "mug", "karen"],
    "🧋": ["boba", "bubbletea", "tapioca", "tea", "drink"],

      // Nature, Weather & Space
    "🔥": ["fire", "flame", "blaze", "mustang", "roy", "hawkeye", "alchemist", "kenneth", "ken", "kenny", "brandon", "aidan", "aiden"],
    "💧": ["water", "drop", "droplet", "rain", "aqua", "rebecca", "becky", "becca", "maren"],
    "⚡": ["lightning", "thunder", "bolt", "electric", "flash", "barak"],
    "❄️": ["snowflake", "frost", "nicholas", "nick", "nicky", "anna", "annie", "carol", "carolyn", "carrie"],
    "🌈": ["rainbow", "prism", "colors", "arc", "dorothy", "dot", "dottie"],
    "☀️": ["sun", "sunny", "solar", "sunshine", "day", "raymond", "ray", "solene"],
    "🌙": ["moon", "crescent", "lunar", "sleep", "cynthia", "cindy", "diane", "diana", "saskia"],
    "⭐": ["star", "gold", "nova", "astral", "shine", "mary", "maria", "jessica", "jess", "jessie", "angela", "angie", "zora"],
    "☄️": ["comet", "meteor", "asteroid", "shooting"],
    "🌍": ["earth", "world", "globe", "planet", "terra", "emma", "emmy"],
    "🌋": ["volcano", "lava", "mordor", "orodruin", "mountdoom", "mayon", "taal"],
    "🏞️": ["river", "valley", "canyon", "park", "jordan", "jordi", "arden"],
    "🌵": ["cactus", "succulent", "prickly", "western"],
    "🌲": ["pine", "tree", "forest", "woods", "ent", "treebeard", "fangorn", "mallorn", "gondor", "ashley", "ash", "oswin"],
    "🌱": ["sprout", "seedling", "bloom", "shoot", "chloe"],
    "🌿": ["fern", "herb", "frond", "foliage", "botanical"],
    "🌸": ["blossom", "sakura", "cherry", "spring", "susan", "sue", "susie", "sharon", "heather", "linda", "bryony"],
    "🌹": ["rose", "roses", "samwise", "gamgee", "shire", "gardener", "rosie"],
    "🌻": ["sunflower", "flower", "ukraine", "ukrainian", "kyiv", "slava"],
    "🍀": ["clover", "shamrock", "irish", "four", "patrick", "pat", "paddy", "patricia", "patty", "trish", "brian", "bryan", "laura", "lauren", "kathleen", "kate", "katie", "kathy"],
    "🎄": ["christmas", "xmas", "evergreen", "yuletide", "natalie", "nat", "noel", "noelle"],

    // Inside Jokes, References and Allusions
    "🗣️": ["schwa", "phoneme", "ipa", "glottal", "uvular", "linguist", "syntax", "morpheme", "barbara", "barb", "barbie"],
    "📜": ["sanskrit", "pie", "proto", "indo", "cognate", "etymology", "rosetta", "lexicon", "paul", "amos"],
    "🗼": ["babel", "tower", "translate", "translator", "wycliffe", "sil"],
    "🏛️": ["greek", "hellas", "athens", "koine", "logos", "sparta", "dennis"],
    "🕎": ["hebrew", "shalom", "torah", "israel", "menorah", "aleph"],
    "✝️": ["sola", "fide", "gratia", "scriptura", "luther", "reformed", "protestant", "gospel", "cross", "christopher", "chris", "topher", "christine", "christina", "tina"],
    "⛪": ["baptist", "sbc", "church", "pastor", "deacon", "samuel", "sammy", "aaron"],
    "🙏": ["pray", "prayer", "amen", "devotion", "timothy", "tim", "timmy"],
    "📖": ["bible", "scripture", "chapter", "verse", "judson", "adoniram", "missionary", "gideon"],
    "❔": ["question", "mystery", "riddle", "who", "micah", "mike"],
    "💪": ["strong", "strength", "muscle", "righthand", "benjamin", "ben", "benny", "benji"],
    "⚖️": ["scale", "scales", "balance", "verdict", "fair", "justice", "justus", "justin", "dan"],
    "🏆": ["trophy", "victory", "champion", "winner", "nike", "nicolas", "nicholas", "nick", "nico", "veronica", "ronnie", "vero"],
    "❤️": ["heart", "love", "beloved", "amy", "amanda", "mandy", "aislinn", "anouk", "corinne", "cordelia"],
    "🔴": ["crimson", "scarlet", "ruby", "russell", "russ"],
    "💍": ["ring", "sauron", "frodo", "gollum", "precious", "hobbit", "bilbo"],
    "🦾": ["edward", "ed", "eddie", "elric", "fullmetal", "automail", "prosthetic", "bionic"],
    "🛡️": ["shield", "armor", "alphonse", "al", "soulseal", "bloodseal", "knight", "michael", "mikey", "joshua", "josh", "sandra", "sandy"],
    "⚗️": ["alchemy", "transmute", "equivalent", "philosopher", "homunculus", "amestris"],
    "👁️": ["truth", "gate", "pride", "selim", "father", "eye"],
    "🚀": ["rocket", "spaceship", "battleschool", "eros", "mauler", "graff", "bean"],
    "🚌": ["jeepney", "bus", "transit", "commute"],
    "🚂": ["train", "locomotive", "steam", "rail", "choo"],
    "⛵": ["sailboat", "boat", "yacht", "sail", "jason", "jay"],
    "⚓": ["anchor", "navy", "harbor", "ship", "marine"],
    "🧭": ["compass", "north", "navigate", "direction", "explore"],
    "👑": ["crown", "king", "queen", "monarch", "charles", "charlie", "chuck", "james", "jim", "jimmy", "jamie", "ryan", "steven", "stephen", "steve", "stephanie", "steph", "elizabeth", "liz", "lizzie", "eliza", "sarah", "sara", "katherine", "catherine", "kathy", "kat", "donna", "josiah", "hezekiah", "asa", "solomon", "sol"],
    "💎": ["diamond", "gem", "jewel", "crystal", "emerald", "kimberly", "kim", "margaret", "maggie", "meg", "peggy"],
    "🗡️": ["sword", "blade", "dagger", "anduril", "narsil", "sting", "glamdring", "aragorn", "strider", "brenda"],
    "🏹": ["bow", "arrow", "archery", "hunter", "cupid", "jonathan", "jon", "jonny"],
    "🪄": ["wand", "spell", "trick"],
    "🔮": ["orb", "fortune", "mystic", "vision", "crispin"],
    "🎲": ["dice", "die", "roll", "random", "boardgame"],
    "♟️": ["chess", "pawn", "strategy", "checkmate", "board"],
    "🎮": ["game", "controller", "console", "play"],
    "🎯": ["target", "bullseye", "dart", "aim", "goal", "nicole", "nikki"],
    "🎸": ["guitar", "rock", "music", "electric", "band"],
    "🎹": ["piano", "keyboard", "keys", "synth"],
    "🎨": ["art", "artist", "paint", "palette", "draw"],
    "📚": ["books", "read", "library", "study", "novel", "matthew", "matt", "matty", "emily", "langston"],
    "🔑": ["key", "lock", "secret", "password", "unlock"],
    "💡": ["bulb", "idea", "light", "bright", "think"]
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
