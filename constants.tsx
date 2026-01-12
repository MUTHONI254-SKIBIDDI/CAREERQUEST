
import { Career, CareerLevel, Difficulty, Skill, DailyQuest } from './types';

const generateLevels = (careerId: string, count: number): CareerLevel[] => {
  return Array.from({ length: count }, (_, i) => {
    const levelNum = i + 1;
    let difficulty: Difficulty = 'Beginner';
    if (levelNum > 75) difficulty = 'Legendary';
    else if (levelNum > 50) difficulty = 'Hard';
    else if (levelNum > 25) difficulty = 'Intermediate';

    return {
      id: `${careerId}-${levelNum}`,
      title: `Part ${levelNum}: ${getTopicForLevel(careerId, levelNum)}`,
      isLocked: i > 0,
      type: levelNum % 10 === 0 ? 'exam' : (levelNum % 5 === 0 ? 'challenge' : 'intro'),
      difficulty,
      stars: 0
    };
  });
};

const getTopicForLevel = (id: string, num: number) => {
  const topics: Record<string, string[]> = {
    med: ['Being a Doctor', 'Helping People', 'First Aid', 'The Heart', 'Lungs', 'How we think', 'Fixing bones', 'Small cells', 'Healthy Food', 'Cool tech'],
    cs: ['Making Games', 'Giving commands', 'Loops', 'Websites', 'Robots', 'Smart AI', 'Cloud', 'Safe Web', 'Fast Tech', 'Links'],
    law: ['Being Fair', 'Rights', 'Rules', 'Courts', 'Help people', 'The Judge', 'World Rules', 'Space Rules', 'Digital Rules', 'Big Decisions'],
    geo: ['Map Reading', 'Mountains', 'Oceans', 'Weather', 'Volcanoes', 'City Planning', 'Saving Earth', 'GPS Tech', 'Space Maps', 'Deep Sea'],
    journ: ['News Writing', 'Interviews', 'Photos', 'Fact Checking', 'TV Reports', 'Radio', 'Internet News', 'Truth', 'Big Stories', 'Podcasts'],
    arch: ['Building shapes', 'Drawing plans', 'Strong floors', 'Eco homes', 'Skyscrapers', 'Materials', 'City Layouts', 'History', 'Modern Art', 'Bridges'],
    chef: ['Knife Skills', 'Tastes', 'Baking', 'Healthy meals', 'Kitchen safety', 'World food', 'Plating art', 'Menu making', 'Desserts', 'Spices'],
    astro: ['Space suits', 'The Moon', 'Mars Mission', 'Gravity', 'Rocket Launch', 'Stars', 'Solar System', 'Life in Space', 'Space Junk', 'Black Holes'],
    art: ['Colors', 'Sketching', 'Oil Paint', 'Digital Art', 'Sculpting', 'Galleries', 'Logo Design', 'Comics', 'Animation', '3D Modeling'],
    fire: ['Heat safety', 'Water tools', 'Truck driving', 'Rescue skills', 'First aid', 'Forest fires', 'City safety', 'Equipment', 'Bravery', 'Prevention'],
    pilot: ['Cockpit tools', 'Take off', 'Clouds', 'Navigation', 'Landing', 'Air safety', 'Engine talk', 'Weather patterns', 'Helicopters', 'Long flights'],
    teach: ['Helping kids', 'Classroom fun', 'Lesson plans', 'Reading', 'Math tricks', 'Science fun', 'History tales', 'Writing', 'Kindness', 'Future'],
    music: ['Notes', 'Rhythm', 'Guitar', 'Piano', 'Singing', 'Production', 'Concerts', 'Sound waves', 'Writing songs', 'Music apps'],
    sport: ['Fitness', 'Teamwork', 'Soccer', 'Running', 'Training', 'Health', 'Winning', 'Fair play', 'Olympics', 'Coaching'],
    sci: ['Lab safety', 'Microscopes', 'Chemicals', 'Space science', 'Bugs', 'Plants', 'Energy', 'Experiments', 'The Future', 'Earth Science'],
    game: ['Game ideas', 'Pixel art', 'Levels', 'Character stats', 'Engines', 'Testing', 'Players', 'Storytelling', 'Sound effects', 'Multiplayer'],
    vet: ['Animal health', 'Dog care', 'Cats', 'Farm animals', 'Wild life', 'Surgery', 'Check-ups', 'Paws', 'Feathers', 'Scales'],
    fashion: ['Fabrics', 'Sewing', 'Style', 'Runway', 'Trends', 'Costumes', 'Shoes', 'Accessories', 'Marketing', 'History of Style'],
    eng: ['How things work', 'Machines', 'Bridges', 'Electricity', 'Robotics', 'Solar power', 'Design', 'Math for build', 'Safety', 'Invention'],
    detect: ['Clues', 'Evidence', 'Fingerprints', 'Logic', 'Solving cases', 'Mystery', 'Safe tech', 'Protection', 'Questions', 'Secrets']
  };
  const list = topics[id] || ['Core Basics', 'Advanced Skills', 'Mastery'];
  return list[num % list.length];
};

export const CAREERS: Career[] = [
  { id: 'med', name: 'Doctor', icon: '🏥', color: '#ff4b4b', borderColor: '#d33131', description: 'Heal the world and save lives.', levels: generateLevels('med', 100) },
  { id: 'cs', name: 'Software Dev', icon: '💻', color: '#58cc02', borderColor: '#46a302', description: 'Build the digital future with code.', levels: generateLevels('cs', 100) },
  { id: 'astro', name: 'Astronaut', icon: '🚀', color: '#1cb0f6', borderColor: '#1899d6', description: 'Explore the vast frontiers of space.', levels: generateLevels('astro', 100) },
  { id: 'arch', name: 'Architect', icon: '🏗️', color: '#ff9600', borderColor: '#cc7800', description: 'Design tomorrow\'s cities.', levels: generateLevels('arch', 100) },
  { id: 'chef', name: 'Master Chef', icon: '👨‍🍳', color: '#ce82ff', borderColor: '#af69db', description: 'Create culinary masterpieces.', levels: generateLevels('chef', 100) },
  { id: 'law', name: 'Lawyer', icon: '⚖️', color: '#1cb0f6', borderColor: '#1899d6', description: 'Uphold justice and the law.', levels: generateLevels('law', 100) },
  { id: 'fire', name: 'Firefighter', icon: '👨‍🚒', color: '#ff4b4b', borderColor: '#d33131', description: 'Protect and rescue citizens.', levels: generateLevels('fire', 100) },
  { id: 'art', name: 'Artist', icon: '🎨', color: '#ff9600', borderColor: '#cc7800', description: 'Express vision through creativity.', levels: generateLevels('art', 100) },
  { id: 'pilot', name: 'Pilot', icon: '✈️', color: '#1cb0f6', borderColor: '#1899d6', description: 'Fly across the skies.', levels: generateLevels('pilot', 100) },
  { id: 'sci', name: 'Scientist', icon: '🧪', color: '#58cc02', borderColor: '#46a302', description: 'Discover the secrets of the universe.', levels: generateLevels('sci', 100) },
  { id: 'game', name: 'Game Designer', icon: '🕹️', color: '#ce82ff', borderColor: '#af69db', description: 'Create worlds people love to play.', levels: generateLevels('game', 100) },
  { id: 'vet', name: 'Veterinarian', icon: '🐾', color: '#ff4b4b', borderColor: '#d33131', description: 'Care for our animal friends.', levels: generateLevels('vet', 100) },
  { id: 'fashion', name: 'Fashion Designer', icon: '👗', color: '#ce82ff', borderColor: '#af69db', description: 'Style the next generation.', levels: generateLevels('fashion', 100) },
  { id: 'eng', name: 'Engineer', icon: '⚙️', color: '#58cc02', borderColor: '#46a302', description: 'Build machines and solve problems.', levels: generateLevels('eng', 100) },
  { id: 'detect', name: 'Detective', icon: '🔍', color: '#1cb0f6', borderColor: '#1899d6', description: 'Solve mysteries and find clues.', levels: generateLevels('detect', 100) },
  { id: 'geo', name: 'Explorer', icon: '🌍', color: '#ff9600', borderColor: '#cc7800', description: 'Discover every corner of the planet.', levels: generateLevels('geo', 100) },
  { id: 'journ', name: 'Reporter', icon: '🎤', color: '#ce82ff', borderColor: '#af69db', description: 'Uncover and tell the world\'s stories.', levels: generateLevels('journ', 100) }
];

export const DAILY_QUESTS: DailyQuest[] = [
  { id: 'q-lesson', description: 'Complete 2 full lessons', goal: 2, current: 0, rewardGems: 20, rewardXp: 50, isClaimed: false, type: 'lesson' },
  { id: 'q-xp', description: 'Earn 100 XP from missions', goal: 100, current: 0, rewardGems: 30, rewardXp: 100, isClaimed: false, type: 'xp' },
  { id: 'q-briefing', description: 'Watch a career briefing', goal: 1, current: 0, rewardGems: 10, rewardXp: 20, isClaimed: false, type: 'briefing' }
];

export const INITIAL_USER_STATS = {
  xp: 0,
  streak: 0,
  hearts: 5,
  gems: 100,
  dailyQuests: DAILY_QUESTS,
  lastQuestRefresh: new Date().toISOString(),
  lastLessonDate: undefined
};

export const CAREER_SKILLS: Record<string, Skill[]> = {
  med: [
    { id: 'med-1', name: 'First Aid', description: 'Patch up small cuts fast.', icon: '🩹', rank: 0, maxRank: 5, costPerRank: 20, unlocked: false },
    { id: 'med-2', name: 'Check-up', description: 'Find problems earlier.', icon: '🩺', rank: 0, maxRank: 3, costPerRank: 40, unlocked: false, prerequisiteId: 'med-1' },
    { id: 'med-3', name: 'Surgery', description: 'Handle big operations.', icon: '🔪', rank: 0, maxRank: 5, costPerRank: 100, unlocked: false, prerequisiteId: 'med-2' },
  ],
  cs: [
    { id: 'cs-1', name: 'Typing', description: 'Write code with no mistakes.', icon: '⌨️', rank: 0, maxRank: 5, costPerRank: 20, unlocked: false },
    { id: 'cs-2', name: 'Debugging', description: 'Squash computer bugs.', icon: '🐛', rank: 0, maxRank: 5, costPerRank: 50, unlocked: false, prerequisiteId: 'cs-1' },
    { id: 'cs-3', name: 'AI Mastery', description: 'Train smart computer brains.', icon: '🧠', rank: 0, maxRank: 3, costPerRank: 150, unlocked: false, prerequisiteId: 'cs-2' },
  ],
  astro: [
    { id: 'ast-1', name: 'Space Walk', description: 'Stay safe outside the ship.', icon: '👨‍🚀', rank: 0, maxRank: 5, costPerRank: 30, unlocked: false },
    { id: 'ast-2', name: 'Lunar Landing', description: 'Land perfectly on the moon.', icon: '🌑', rank: 0, maxRank: 3, costPerRank: 80, unlocked: false, prerequisiteId: 'ast-1' },
  ],
  chef: [
    { id: 'chf-1', name: 'Knife Skills', description: 'Chop veggies at light speed.', icon: '🔪', rank: 0, maxRank: 5, costPerRank: 20, unlocked: false },
    { id: 'chf-2', name: 'Plating', description: 'Make food look beautiful.', icon: '🖼️', rank: 0, maxRank: 5, costPerRank: 50, unlocked: false, prerequisiteId: 'chf-1' },
  ],
  law: [
    { id: 'law-1', name: 'Debating', description: 'Speak clearly and win cases.', icon: '🗣️', rank: 0, maxRank: 5, costPerRank: 30, unlocked: false },
    { id: 'law-2', name: 'Speed Reading', description: 'Read big law books fast.', icon: '📖', rank: 0, maxRank: 5, costPerRank: 60, unlocked: false, prerequisiteId: 'law-1' },
  ],
  arch: [
    { id: 'arc-1', name: 'Drafting', description: 'Draw perfect lines.', icon: '📏', rank: 0, maxRank: 5, costPerRank: 25, unlocked: false },
    { id: 'arc-2', name: '3D Mapping', description: 'View buildings in 3D.', icon: '🏢', rank: 0, maxRank: 3, costPerRank: 70, unlocked: false, prerequisiteId: 'arc-1' },
  ],
  game: [
    { id: 'gam-1', name: 'Logic', description: 'Think like a computer.', icon: '🧩', rank: 0, maxRank: 5, costPerRank: 20, unlocked: false },
    { id: 'gam-2', name: 'World Building', description: 'Create massive landscapes.', icon: '🗺️', rank: 0, maxRank: 5, costPerRank: 100, unlocked: false, prerequisiteId: 'gam-1' },
  ],
  vet: [
    { id: 'vet-1', name: 'Basic Check-up', description: 'Learn to handle pets gently.', icon: '🩺', rank: 0, maxRank: 5, costPerRank: 20, unlocked: false },
  ]
};
