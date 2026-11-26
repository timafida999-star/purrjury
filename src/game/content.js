export const coats = [
  { id: 'ginger', name: 'Ginger', color: '#e58a3a' },
  { id: 'black', name: 'Midnight', color: '#2f2c38' },
  { id: 'grey', name: 'Smoke', color: '#8e919c' },
  { id: 'cream', name: 'Cream', color: '#ecd2a6' },
  { id: 'white', name: 'Snow', color: '#f4f0e8' },
  { id: 'brown', name: 'Cocoa', color: '#7b5034' },
]

export const patterns = [
  { id: 'solid', name: 'Solid' },
  { id: 'tabby', name: 'Tabby' },
  { id: 'tuxedo', name: 'Tuxedo' },
  { id: 'calico', name: 'Calico' },
  { id: 'spots', name: 'Spots' },
]

export const eyeColors = [
  { id: 'amber', name: 'Amber', color: '#f0b429' },
  { id: 'green', name: 'Emerald', color: '#5fbf6a' },
  { id: 'blue', name: 'Sky', color: '#5aa9e6' },
  { id: 'copper', name: 'Copper', color: '#d9733b' },
]

export const accessories = [
  { id: 'none', name: 'None' },
  { id: 'bowtie', name: 'Bow tie' },
  { id: 'crown', name: 'Crown' },
  { id: 'glasses', name: 'Glasses' },
  { id: 'monocle', name: 'Monocle' },
  { id: 'scarf', name: 'Scarf' },
]

export const personalities = [
  { id: 'drama', tag: 'drama', name: 'Drama Queen', icon: '🎭', desc: 'Every moment is a stage. Every stage needs fainting.' },
  { id: 'philosopher', tag: 'logic', name: 'Philosopher', icon: '📜', desc: 'Has read Kant. Also knocked Kant off the shelf.' },
  { id: 'gremlin', tag: 'chaos', name: 'Chaos Gremlin', icon: '🌪️', desc: 'Rules are suggestions. Tables are launch pads.' },
  { id: 'aristocrat', tag: 'lazy', name: 'Lazy Aristocrat', icon: '👑', desc: 'Too important to stand trial. Prefers to lie trial.' },
  { id: 'angel', tag: 'cute', name: 'Sweet Angel', icon: '🌸', desc: 'Weaponised big eyes. Has never once been convicted.' },
]

export const tags = {
  logic: { label: 'Logic', color: '#5aa9e6' },
  drama: { label: 'Drama', color: '#e0628a' },
  chaos: { label: 'Chaos', color: '#f0643c' },
  lazy: { label: 'Lazy', color: '#9b8f7a' },
  cute: { label: 'Cute', color: '#f29bb0' },
  brain: { label: 'Galaxy brain', color: '#9b7bff' },
}

export const catNames = [
  'Sir Fluffington', 'Barsik', 'Mochi', 'Duchess Whiskerina', 'Baursak', 'Professor Purr',
  'Kotleta', 'Nugget', 'Lord Biscuit', 'Pelmen', 'Captain Meowgi', 'Tuzik the Terrible',
  'Lady Marmalade', 'Shashlyk', 'Count Clawdius', 'Muffin', 'Sultan', 'Pirozhok',
]

export const crimes = [
  {
    id: 'mug', icon: '☕', title: 'The Mug Incident', thing: 'mug',
    charge: "knocking Grandma's favourite mug off the kitchen table while maintaining eye contact",
    evidence: 'a shattered mug with a single paw print in the spilled coffee',
    witness: { name: 'The Roomba', emoji: '🤖', testimony: 'I SAW EVERYTHING. I CLEANED EVERYTHING. I AM STILL FINDING PIECES.' },
  },
  {
    id: 'zoomies', icon: '🌙', title: '3 AM Zoomies', thing: 'night',
    charge: "sprinting across the bedroom at 3 AM and landing on the owner's face. Twice",
    evidence: 'a sleep tracker graph with two enormous spikes at 3:07 and 3:09',
    witness: { name: 'The Alarm Clock', emoji: '⏰', testimony: 'At 3:07 I heard thunder. It was not thunder. It was paws.' },
  },
  {
    id: 'plant', icon: '🌿', title: 'The Fern Affair', thing: 'fern',
    charge: 'eating exactly half of the prized houseplant and leaving the other half as a warning',
    evidence: 'suspicious leaf fragments discovered next to the litter box',
    witness: { name: 'The Surviving Half of the Fern', emoji: '🪴', testimony: 'He looked me in the leaves… and took a bite. Then another.' },
  },
  {
    id: 'laptop', icon: '💻', title: 'Keyboard Sabotage', thing: 'laptop',
    charge: 'sitting on the laptop during an online exam and submitting "jjjjjjjjjjjjjjjj" as the final answer',
    evidence: 'the exam transcript, which ends in 412 consecutive letter J',
    witness: { name: 'The Webcam', emoji: '📷', testimony: 'I recorded the entire exam. It is ninety minutes of fur.' },
  },
  {
    id: 'sausage', icon: '🌭', title: 'The Great Sausage Heist', thing: 'sausage',
    charge: 'stealing a sausage from the dinner table in broad daylight, in front of the whole family',
    evidence: 'a family photo showing suspicious grease on the defendant’s whiskers',
    witness: { name: 'The Family Dog', emoji: '🐶', testimony: 'I was blamed for this for two weeks. I want justice. And the sausage.' },
  },
  {
    id: 'tree', icon: '🎄', title: 'New Year Tree Collapse', thing: 'tree',
    charge: 'climbing the New Year tree on December 31st and bringing it down with every ornament',
    evidence: 'a glittering trail of tinsel leading directly under the sofa',
    witness: { name: 'The Star on Top', emoji: '⭐', testimony: 'One moment I was on top of the world. The next — under the sofa.' },
  },
  {
    id: 'socks', icon: '🧦', title: 'The Sock Cartel', thing: 'sock',
    charge: 'stealing and hiding 37 single socks over the past year',
    evidence: 'a secret sock stash found behind the washing machine, sorted by smell',
    witness: { name: 'The Lonely Left Sock', emoji: '🧦', testimony: 'My right sock vanished in March. I have been alone ever since.' },
  },
  {
    id: 'box', icon: '📦', title: 'Box Squatting', thing: 'box',
    charge: 'refusing to leave the cardboard box that the brand-new, very expensive cat bed came in',
    evidence: 'a receipt for the cat bed, which remains pristine and completely unused',
    witness: { name: 'The Brand-New Cat Bed', emoji: '🛏️', testimony: 'I cost forty thousand tenge. I have never been sat in. Not once.' },
  },
]

export const twists = [
  { id: 'laser', thing: 'red dot', verb: 'chase', Verb: 'Chase', intro: 'Suddenly, a red laser dot appears on the courtroom wall. It wiggles. It knows.' },
  { id: 'box', thing: 'box', verb: 'sit in', Verb: 'Sit in', intro: 'A delivery pigeon drops an empty cardboard box in the middle of the courtroom.' },
  { id: 'tuna', thing: 'tuna', verb: 'eat', Verb: 'Eat', intro: 'Someone in the gallery opens a can of tuna. The smell fills the entire room.' },
  { id: 'cucumber', thing: 'cucumber', verb: 'leap away from', Verb: 'Leap away from', intro: 'A mysterious cucumber has been silently placed right behind you.' },
  { id: 'bird', thing: 'sparrow', verb: 'stalk', Verb: 'Stalk', intro: 'A sparrow lands on the courtroom windowsill and stares directly at you.' },
]

export const thoughtPools = [
  [
    'What if the judge is secretly a cat person?',
    'What if the {thing} had it coming?',
    'What if they can smell fear? Do I smell like fear? Fear smells like tuna.',
    'What if I blink wrong and they think it is a confession?',
    'What if the prosecutor pigeon is wearing a wire?',
    'What if I am the main character?',
    'What if my tail is testifying against me without permission?',
  ],
  [
    'What if every {thing} in the world is conspiring against cats?',
    'What if this courtroom is just a very large box?',
    'What if I already won and this is a victory lap?',
    'What if all twelve jury pigeons are the same pigeon?',
    'What if gravity is the real criminal here?',
    'What if I was the {thing} all along?',
    'What if the humans are on trial and I am the judge of their snacks?',
  ],
  [
    'What if laws are just strings, and I was born to bat at strings?',
    'What if the universe is a cardboard box and we are all sitting in it?',
    'What if time is a laser dot and no one has ever caught it?',
    'What if guilt is a human invention, like baths?',
    'What if I simply… ascend?',
    'What if {name} is not a name but a feeling?',
    'What if the {thing} was a metaphor for capitalism?',
  ],
]

export const endings = [
  { id: 'contempt', icon: '😤', good: false, title: 'Held in Contempt of Court', sentence: 'Banned from every windowsill in the house for one month.' },
  { id: 'mistrial', icon: '🌪️', good: false, title: 'Mistrial by Zoomies', sentence: 'The courtroom has been evacuated. Nobody knows who won. Everyone has scratches.' },
  { id: 'ascended', icon: '🌌', good: true, title: 'Philosophically Acquitted', sentence: 'The judge needs a nap and a new worldview. Case dismissed on grounds of "what even is a case".' },
  { id: 'majestic', icon: '👑', good: true, title: 'Not Guilty, Extremely Majestic', sentence: 'Leaves the courtroom to a standing ovation from the pigeons. Statue to be erected in the hallway.' },
  { id: 'cuteness', icon: '🥺', good: true, title: 'Acquitted by Pure Cuteness', sentence: 'The jury could not look at that face and say "guilty". Nobody could.' },
  { id: 'technicality', icon: '📎', good: true, title: 'Released on a Technicality', sentence: 'The evidence was ruled "too boring to consider". Free to go, with a slight smirk.' },
  { id: 'legend', icon: '🔥', good: false, title: 'Guilty, but a Legend', sentence: 'Three days without the red dot. The gallery chants the defendant’s name on the way out.' },
  { id: 'service', icon: '🧶', good: false, title: 'Community Service', sentence: '40 hours of purring at the retirement home. Mandatory lap-sitting included.' },
  { id: 'shame', icon: '🙈', good: false, title: 'Guilty and Deeply Embarrassed', sentence: 'Must wear the cone of shame to every family dinner until spring.' },
  { id: 'notuna', icon: '🐟', good: false, title: 'Guilty — No Tuna for a Week', sentence: 'Dry food only for seven days. The horror. The absolute horror.' },
]
