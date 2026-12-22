/* KEY_ROT_NAMES — 40 retail key cards × 4 rotations (160 unique names).
   How names are chosen:
   1. Origin row (p1–p7):
      p1 = Greek
      p2 = Hebrew
      p3 = Latin
      p4 = Modern English vocabulary words
      p5 = Surnames used as first names
      p6 = Diminutives
      p7 = Derivatives
   2. Majority gender (last letter of tag):
      r = red majority (9 red)  -> girl name
      b = blue majority (9 blue) -> boy name
   3. Rotation column (array index 0..3 -> 0°, 90°, 180°, 270°):
      [0] 0°   -> stops / affricates (/p b t d k g tʃ dʒ/)
      [1] 90°  -> fricatives (/f v θ s z ʃ/)
      [2] 180° -> sonorants (/m n l ɹ w/)
      [3] 270° -> vowels
   4. Uniqueness: all 160 names appear once across the deck (e.g. Felix sits at
      p3b#1 90° rather than p3b#3 0°, and Iris sits at p1r#3 270° while p4r#3
      270° uses Ivy). */
const KEY_ROT_NAMES = {
    'p1r#1': ['Catherine', 'Phoebe',    'Melanie',   'Irene'],
    'p1r#2': ['Penelope',  'Sophia',    'Melissa',   'Athena'],
    'p1r#3': ['Cora',      'Zoe',       'Lydia',     'Iris'],
    'p1b#1': ['Peter',     'Theodore',  'Nicholas',  'Andrew'],
    'p1b#2': ['Gregory',   'Stephen',   'Luke',      'Alexander'],
    'p1b#3': ['Damon',     'Sebastian', 'Leon',      'Orion'],

    'p2r#1': ['Deborah',   'Shoshana',  'Miriam',    'Elizabeth'],
    'p2r#2': ['Tamar',     'Sarah',     'Ruth',      'Abigail'],
    'p2r#3': ['Dinah',     'Salome',    'Leah',      'Esther'],
    'p2b#1': ['David',     'Samuel',    'Michael',   'Adam'],
    'p2b#2': ['Benjamin',  'Zachary',   'Matthew',   'Aaron'],
    'p2b#3': ['Jacob',     'Seth',      'Nathan',    'Eli'],

    'p3r#1': ['Claire',    'Valeria',   'Laura',     'Aurora'],
    'p3r#2': ['Julia',     'Sabina',    'Natalie',   'Octavia'],
    'p3r#3': ['Camilla',   'Flavia',    'Livia',     'Aurelia'],
    'p3b#1': ['Paul',      'Felix',     'Marcus',    'Anthony'],
    'p3b#2': ['Dominic',   'Vincent',   'Martin',    'Adrian'],
    'p3b#3': ['Titus',     'Fabian',    'Lucas',     'Oliver'],

    'p4r#1': ['Paige',     'Faith',     'Lily',      'Amber'],
    'p4r#2': ['Daisy',     'Summer',    'Ruby',      'Autumn'],
    'p4r#3': ['Jade',      'Violet',    'Willow',    'Ivy'],
    'p4b#1': ['Cliff',     'Forest',    'River',     'Ash'],
    'p4b#2': ['Dean',      'Flint',     'Miles',     'Oak'],
    'p4b#3': ['Clay',      'Stone',     'Wade',      'Earl'],

    'p5r#1': ['Taylor',    'Sutton',    'Morgan',    'Avery'],
    'p5r#2': ['Kendall',   'Sawyer',    'Madison',   'Emerson'],
    'p5r#3': ['Bailey',    'Sloane',    'Mackenzie', 'Addison'],
    'p5b#1': ['Parker',    'Spencer',   'Logan',     'Ellis'],
    'p5b#2': ['Cooper',    'Fletcher',  'Nolan',     'Owen'],
    'p5b#3': ['Jackson',   'Foster',    'Miller',    'Austin'],

    'p6r#1': ['Kate',      'Sue',       'Meg',       'Abbie'],
    'p6r#2': ['Bea',       'Flo',       'Liv',       'Izzy'],
    'p6r#3': ['Dot',       'Steph',     'Nell',      'Ellie'],
    'p6b#1': ['Ben',       'Sam',       'Max',       'Andy'],
    'p6b#2': ['Tom',       'Fred',      'Leo',       'Ed'],
    'p6b#3': ['Charlie',   'Sid',       'Nick',      'Art'],

    'p7r#1': ['Carla',     'Frances',   'Martina',   'Andrea'],
    'p7r#2': ['Paula',     'Simone',    'Nicole',    'Antonia'],
    'p7b#1': ['Diego',     'Francine',  'Mario',     'Angelo'],
    'p7b#2': ['Bruno',     'Simon',     'Nico',      'Eric']
};
