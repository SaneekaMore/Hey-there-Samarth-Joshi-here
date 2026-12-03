
const BASE = "/documents/cl-studios";

export const scripts = [
  {
    id: "ek-aur-dhakka",
    number: "01",
    brand: "CL Studios",
    title: "Ek Aur Dhakka",
    format: "SHORT FILM",
    genre: "Motivational Drama",
    tone: "Realistic / Emotional / Hopeful",
    duration: "90–120 seconds",
    pages: 9,

    tagline:
      "Kabhi kabhi haar nahi... sirf thakan hoti hai.",

    concept:
      "An exhausted competitive exam aspirant encounters a stranded rickshaw driver. An ordinary attempt to restart a broken-down vehicle becomes an unexpected lesson in perseverance, exhaustion and starting again.",

    approach:
      "Using an everyday situation as a metaphor for emotional exhaustion, with natural dialogue, subtle humour and a gradual emotional transformation.",

    excerpt: [
      {
        character: "AUTO DRIVER",
        dialogue: "Insaan thak jaaye na bhai...",
      },
      {
        character: "AUTO DRIVER",
        dialogue: "toh thodi der ruk jaana chahiye.",
      },
      {
        character: "AUTO DRIVER",
        dialogue: "Saans le leni chahiye.",
      },
      {
        character: "AUTO DRIVER",
        dialogue: "Phir naye josh se lag jaana chahiye.",
      },
      {
        character: "AUTO DRIVER",
        dialogue: "Ho jaata hai phir.",
      },
    ],

    skills: [
      "Creative Concept",
      "Screenwriting",
      "Dialogue Writing",
      "Emotional Storytelling",
    ],

    pdf: `${BASE}/ek-aur-dhakka.pdf`,
    theme: "film",
  },

  {
    id: "trring",
    number: "02",
    brand: "Trring",
    title: "A Little More Life",
    format: "PRODUCT ADVERTISEMENT",
    genre: "Emotional Advertising",
    tone: "Reflective / Relatable / Human",
    pages: 4,

    tagline:
      "A little less smartphone. A little more life.",

    concept:
      "A curious child repeatedly struggles to get his parents' attention as their smartphones interrupt everyday conversations. A visual twist encourages his mother to recognise what she has been missing.",

    approach:
      "Rather than directly selling a product, the screenplay uses familiar family interactions and a visual metaphor to communicate the importance of consciously choosing meaningful human connections.",

    excerpt: [
      {
        character: "VOICEOVER",
        dialogue: "trring can't make you put your phone away.",
      },
      {
        action: "Beat.",
      },
      {
        character: "VOICEOVER",
        dialogue: "You have to choose to.",
      },
      {
        action: "END FRAME",
      },
      {
        character: "trring",
        dialogue: "A little less smartphone.\nA little more life.",
      },
    ],

    skills: [
      "Advertising Scriptwriting",
      "Visual Storytelling",
      "Product Positioning",
      "Brand Messaging",
    ],

    pdf: `${BASE}/trring.pdf`,
    theme: "minimal",
  },

  {
    id: "janta-jewellers",
    number: "03",
    brand: "Janta Jewellers",
    title: "Raksha Bandhan Film",
    format: "FESTIVE BRAND FILM",
    genre: "Emotional Drama",
    tone: "Warm / Genuine / Heartfelt",
    pages: 6,

    tagline:
      "Kabhi kabhi rishton ko naam nahi dena padta… Ek chhota sa ehsaas hi kaafi hota hai.",

    concept:
      "A woman accidentally leaves her brother's jewellery gift in a rickshaw. When the driver returns it, an unexpected moment of kindness transforms their encounter into a meaningful Raksha Bandhan celebration.",

    approach:
      "Building the festive narrative around human relationships and kindness, allowing the jewellery brand to become a natural part of the story rather than interrupting it.",

    excerpt: [
      {
        action:
          "She takes his hand. The driver is slightly confused. She begins tying the Rakhi.",
      },
      {
        character: "SISTER",
        dialogue:
          "Aaj mere bhai tak meri Rakhi ka pyaar pahuchaane ke liye aap wapas aaye ho…",
      },
      {
        action: "She finishes tying the Rakhi.",
      },
      {
        character: "SISTER",
        dialogue:
          "Toh aaj ek behen aapki kalai khaali kaise jaane de?",
      },
      {
        action: "Beat.",
      },
      {
        character: "SISTER",
        dialogue: "Happy Raksha Bandhan, bhaiya.",
      },
    ],

    skills: [
      "Festive Campaign",
      "Brand Storytelling",
      "Screenwriting",
      "Emotional Advertising",
    ],

    pdf: `${BASE}/janta-jewellers.pdf`,
    theme: "festive",
  },

  {
    id: "aakruti-ai",
    number: "04",
    brand: "Aakruti AI",
    title: "Kalyug Mein Content Creator",
    format: "PRODUCT ADVERTISEMENT",
    genre: "Comedy",
    tone: "Playful / Witty / Contemporary",
    pages: 2,

    tagline: "You create. AI handles the rest.",

    concept:
      "Yam and Chitragupt discover the overwhelming demands of modern content creation. Aakruti AI enters the conversation as a solution to their editing, thumbnail, caption and short-form content requirements.",

    approach:
      "Combining familiar mythological characters with contemporary creator problems to explain product features through humour and conversational storytelling.",

    excerpt: [
      {
        character: "YAM",
        dialogue:
          "Toh… paap-punya ka hisaab bhi ho jayega?",
      },
      {
        character: "CHITRAGUPT",
        dialogue: "Woh toh main karunga na, Yam ji.",
      },
      {
        character: "YAM",
        dialogue: "Chalo… content banate hain.",
      },
      {
        character: "CHITRAGUPT",
        dialogue: "That's my Yam!",
      },
      {
        action: "END FRAME",
      },
      {
        character: "AakrutiAI",
        dialogue: "You create. AI handles the rest.",
      },
    ],

    skills: [
      "Creative Conceptualisation",
      "Comedy Writing",
      "Product Communication",
      "Advertising Copy",
    ],

    pdf: `${BASE}/aakruti-ai.pdf`,
    theme: "technology",
  },
];
