const TOPICS = [
  {
    id: "space", title: "Space & Astronomy", emoji: "🚀",
    description: "Planets, stars, galaxies and cosmic curiosities.",
    notes: `# Space & Astronomy
## The Solar System
Our solar system has **8 planets**: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune. Pluto was reclassified as a dwarf planet in 2006.
## The Sun
A yellow dwarf star, ~4.6 billion years old. It accounts for ~99.86% of the solar system's mass.
## Galaxies
Our galaxy is the **Milky Way**, a barred spiral with 100–400 billion stars.
## Fun Facts
- A day on Venus is longer than its year.
- Jupiter has 95 known moons.
- Sunlight takes ~8 min 20 s to reach Earth.`,
    questions: [
      { q: "How many planets are in our solar system?", options: ["7","8","9","10"], answer: 1 },
      { q: "Which is the largest planet?", options: ["Saturn","Earth","Jupiter","Neptune"], answer: 2 },
      { q: "What galaxy do we live in?", options: ["Andromeda","Milky Way","Triangulum","Sombrero"], answer: 1 },
      { q: "What is the closest star to Earth?", options: ["Alpha Centauri","Sirius","The Sun","Proxima Centauri"], answer: 2 },
      { q: "How long does sunlight take to reach Earth?", options: ["8 seconds","8 minutes","8 hours","1 day"], answer: 1 },
      { q: "Which planet has the most moons?", options: ["Saturn","Jupiter","Uranus","Neptune"], answer: 1 },
      { q: "Black holes were first imaged in?", options: ["1999","2009","2019","2023"], answer: 2 },
      { q: "Which planet rotates on its side?", options: ["Uranus","Neptune","Venus","Mars"], answer: 0 },
    ],
  },
  {
    id: "history", title: "World History", emoji: "🏛️",
    description: "Empires, revolutions, and turning points.",
    notes: `# World History
## Ancient Civilizations
- **Mesopotamia** (~3500 BCE) — birthplace of writing.
- **Ancient Egypt** — pyramids, pharaohs, hieroglyphs.
## Modern Era
- **1492** — Columbus reaches the Americas.
- **1789** — French Revolution.
- **1969** — Apollo 11 moon landing.`,
    questions: [
      { q: "In which year did WWII end?", options: ["1943","1945","1947","1950"], answer: 1 },
      { q: "Who was the first emperor of Rome?", options: ["Julius Caesar","Augustus","Nero","Hadrian"], answer: 1 },
      { q: "The pyramids of Giza were built in?", options: ["Egypt","Mexico","Sudan","Iraq"], answer: 0 },
      { q: "The French Revolution began in?", options: ["1776","1789","1804","1815"], answer: 1 },
      { q: "Who wrote 'The Republic'?", options: ["Aristotle","Socrates","Plato","Homer"], answer: 2 },
      { q: "Apollo 11 landed on the Moon in?", options: ["1965","1969","1971","1975"], answer: 1 },
      { q: "Cuneiform writing originated in?", options: ["Egypt","China","Mesopotamia","Greece"], answer: 2 },
      { q: "The Berlin Wall fell in?", options: ["1985","1989","1991","1993"], answer: 1 },
    ],
  },
  {
    id: "science", title: "Science & Nature", emoji: "🧪",
    description: "Physics, biology, and how the world works.",
    notes: `# Science & Nature
## Physics
- Newton's three laws describe motion.
- E = mc² — Einstein's mass–energy equivalence.
- Speed of light: ~299,792 km/s.
## Biology
- All living things are made of cells.
- DNA has a double-helix structure (Watson & Crick, 1953).`,
    questions: [
      { q: "What does DNA stand for?", options: ["Deoxyribonucleic Acid","Dinucleic Acid","Diribose Nucleic Acid","Deoxy Nitric Acid"], answer: 0 },
      { q: "What is the chemical symbol for gold?", options: ["Go","Gd","Au","Ag"], answer: 2 },
      { q: "Who proposed E = mc²?", options: ["Newton","Einstein","Bohr","Hawking"], answer: 1 },
      { q: "Photosynthesis produces?", options: ["CO₂","Nitrogen","Oxygen","Methane"], answer: 2 },
      { q: "How many bones in the adult human body?", options: ["196","206","216","226"], answer: 1 },
      { q: "Lightest element on the periodic table?", options: ["Helium","Hydrogen","Oxygen","Carbon"], answer: 1 },
      { q: "Speed of light is approximately?", options: ["300,000 km/s","150,000 km/s","30,000 km/s","3,000 km/s"], answer: 0 },
      { q: "Earth's age is roughly?", options: ["4.5 million years","450 million years","4.5 billion years","45 billion years"], answer: 2 },
    ],
  },
  {
    id: "geography", title: "Geography", emoji: "🌍",
    description: "Countries, capitals, rivers, and landforms.",
    notes: `# Geography
## Continents & Oceans
7 continents and 5 oceans.
## Records
- Everest is tallest mountain
- Nile is longest river
- Russia is largest country`,
    questions: [
      { q: "Capital of Australia?", options: ["Sydney","Melbourne","Canberra","Perth"], answer: 2 },
      { q: "Largest ocean?", options: ["Atlantic","Indian","Pacific","Arctic"], answer: 2 },
      { q: "Tallest mountain?", options: ["K2","Everest","Kangchenjunga","Lhotse"], answer: 1 },
      { q: "How many continents are there?", options: ["5","6","7","8"], answer: 2 },
      { q: "Largest hot desert?", options: ["Gobi","Sahara","Kalahari","Atacama"], answer: 1 },
      { q: "Capital of Canada?", options: ["Toronto","Vancouver","Ottawa","Montreal"], answer: 2 },
      { q: "Longest river?", options: ["Amazon","Nile","Yangtze","Mississippi"], answer: 1 },
      { q: "Largest country?", options: ["Canada","China","USA","Russia"], answer: 3 },
    ],
  },
  {
    id: "tech", title: "Tech & Computing", emoji: "💻",
    description: "From ARPANET to modern web.",
    notes: `# Tech & Computing
- ARPANET 1969
- WWW invented 1991
- HTML CSS JS basics`,
    questions: [
      { q: "Who invented WWW?", options: ["Bill Gates","Tim Berners-Lee","Steve Jobs","Linus Torvalds"], answer: 1 },
      { q: "How many bits in a byte?", options: ["4","8","16","32"], answer: 1 },
      { q: "HTML stands for?", options: ["Hyper Trainer Marking Language","HyperText Markup Language","HighText Machine Language","Hyperlinks Markup Language"], answer: 1 },
      { q: "iPhone first released?", options: ["2005","2007","2009","2010"], answer: 1 },
      { q: "ARPANET launched?", options: ["1959","1969","1979","1989"], answer: 1 },
      { q: "Browser language?", options: ["Python","Java","JavaScript","C++"], answer: 2 },
      { q: "HTTPS uses?", options: ["AES","TLS","DES","RSA"], answer: 1 },
      { q: "Transformer introduced?", options: ["2012","2015","2017","2020"], answer: 2 },
    ],
  },
  {
    id: "arts", title: "Arts & Literature", emoji: "🎨",
    description: "Paintings, books, artists.",
    notes: `# Arts
- Mona Lisa by Da Vinci
- Starry Night by Van Gogh
- Shakespeare plays`,
    questions: [
      { q: "Mona Lisa painter?", options: ["Michelangelo","Da Vinci","Raphael","Donatello"], answer: 1 },
      { q: "Romeo and Juliet author?", options: ["Dickens","Shakespeare","Austen","Hemingway"], answer: 1 },
      { q: "Starry Night painter?", options: ["Monet","Van Gogh","Cezanne","Matisse"], answer: 1 },
      { q: "Pride and Prejudice author?", options: ["Brontë","Austen","Eliot","Woolf"], answer: 1 },
      { q: "Beethoven symphonies?", options: ["7","8","9","10"], answer: 2 },
      { q: "Cubism pioneer?", options: ["Dali","Picasso","Warhol","Pollock"], answer: 1 },
      { q: "One Hundred Years of Solitude author?", options: ["Borges","Neruda","García Márquez","Allende"], answer: 2 },
      { q: "The Beatles formed in?", options: ["Liverpool","London","Manchester","Dublin"], answer: 0 },
    ],
  }
];