// ─────────────────────────────────────────
//  config.js  —  API key & subject prompts
// ─────────────────────────────────────────

const API_KEY = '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';

// Each subject has its own set of 6 quick-start questions
const SUBJECT_PROMPTS = {
  Mathematics: [
    { icon: '📐', label: 'Quadratic formula',   prompt: 'Explain the quadratic formula with a worked example' },
    { icon: '∫',  label: 'Derivatives intro',   prompt: 'How do I find the derivative of x² + 3x?' },
    { icon: '📊', label: 'Linear equations',    prompt: 'How do I solve a system of linear equations?' },
    { icon: '🔺', label: 'Pythagoras theorem',  prompt: 'Explain the Pythagorean theorem with an example' },
    { icon: '🔢', label: 'Fractions & ratios',  prompt: 'How do I add and subtract fractions with different denominators?' },
    { icon: '📈', label: 'Graphs & functions',  prompt: 'How do I sketch the graph of a quadratic function?' },
  ],
  Physics: [
    { icon: '🍎', label: "Newton's 2nd law",    prompt: "What is Newton's second law? Give a real-world example" },
    { icon: '⚡', label: 'Ohm\'s law',          prompt: "Explain Ohm's law and how to use it in circuits" },
    { icon: '🌊', label: 'Waves & frequency',   prompt: 'What is the relationship between wave speed, frequency and wavelength?' },
    { icon: '🚀', label: 'Projectile motion',   prompt: 'How does projectile motion work? Walk me through the equations' },
    { icon: '🔋', label: 'Kinetic energy',      prompt: 'Explain kinetic and potential energy with examples' },
    { icon: '🧲', label: 'Magnetic fields',     prompt: 'How do magnetic fields work and what is electromagnetic induction?' },
  ],
  Chemistry: [
    { icon: '⚗', label: 'Balancing equations', prompt: 'How do I balance a chemical equation? Show me step by step' },
    { icon: '🔬', label: 'Periodic table',      prompt: 'How is the periodic table organised and what are the main groups?' },
    { icon: '💧', label: 'Acids & bases',       prompt: 'Explain acids and bases and what pH means' },
    { icon: '🔥', label: 'Exothermic reactions',prompt: 'What is the difference between exothermic and endothermic reactions?' },
    { icon: '⚛', label: 'Atomic structure',    prompt: 'Explain the structure of an atom — protons, neutrons and electrons' },
    { icon: '🧪', label: 'Moles & molar mass',  prompt: 'What is a mole in chemistry and how do I calculate molar mass?' },
  ],
  Biology: [
    { icon: '🌿', label: 'Photosynthesis',      prompt: 'Explain photosynthesis in simple terms' },
    { icon: '🧬', label: 'DNA & genetics',      prompt: 'How does DNA carry genetic information? Explain genes and chromosomes' },
    { icon: '🔬', label: 'Cell structure',      prompt: 'What are the main parts of a cell and what does each part do?' },
    { icon: '🫀', label: 'Human heart',         prompt: 'How does the human heart work and how does blood circulate?' },
    { icon: '🦠', label: 'Bacteria vs viruses', prompt: 'What is the difference between bacteria and viruses?' },
    { icon: '🧫', label: 'Mitosis & meiosis',   prompt: 'Explain the difference between mitosis and meiosis' },
  ],
  English: [
    { icon: '✍',  label: 'Thesis statements',   prompt: 'How do I write a strong thesis statement?' },
    { icon: '📝', label: 'Essay structure',      prompt: 'What is the correct structure for a 5-paragraph essay?' },
    { icon: '📖', label: 'Literary devices',    prompt: 'What are common literary devices like metaphor, simile and personification?' },
    { icon: '💬', label: 'Direct speech',       prompt: 'How do I punctuate direct speech correctly?' },
    { icon: '🔤', label: 'Parts of speech',     prompt: 'Explain the main parts of speech: nouns, verbs, adjectives and adverbs' },
    { icon: '📚', label: 'Analysing a poem',    prompt: 'How do I analyse a poem for themes, structure and language?' },
  ],
  History: [
    { icon: '🗺', label: 'WWI causes',          prompt: 'What were the main causes of World War 1?' },
    { icon: '💣', label: 'WWII key events',     prompt: 'What were the most important events of World War 2?' },
    { icon: '🏛', label: 'Ancient civilisations',prompt: 'What made ancient Rome such a powerful civilisation?' },
    { icon: '✊', label: 'Cold War',            prompt: 'What was the Cold War and why did it happen?' },
    { icon: '🌍', label: 'Colonialism',         prompt: 'What was colonialism and what impact did it have on the world?' },
    { icon: '🗽', label: 'Industrial Revolution',prompt: 'What caused the Industrial Revolution and why was it important?' },
  ],
  'Computer Science': [
    { icon: '💻', label: 'What is an algorithm',prompt: 'What is an algorithm? Explain with a simple example' },
    { icon: '🔢', label: 'Binary numbers',      prompt: 'How do binary numbers work? How do I convert decimal to binary?' },
    { icon: '🔁', label: 'Loops & conditions',  prompt: 'Explain how for-loops and if-statements work in programming' },
    { icon: '🌐', label: 'How the internet works',prompt: 'How does the internet work? Explain IP addresses and HTTP' },
    { icon: '🗄', label: 'Databases & SQL',     prompt: 'What is a database and how does SQL work?' },
    { icon: '🔐', label: 'Cybersecurity basics',prompt: 'What is encryption and why is it important for cybersecurity?' },
  ],
};
