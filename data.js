// Medicurest Structured Data Store
// Note: Medicine prices are illustrative Indian market reference figures for comparison & educational demonstration.

window.MEDICUREST_DATA = {
  moodQuestions: [
    {
      id: "energy",
      category: "Physical Vitality",
      question: "How is your physical energy feeling right now?",
      subtitle: "Think about how your body feels at this exact moment.",
      options: [
        { label: "Fresh, light, and ready to move", emoji: "⚡", scores: { energized: 3, calm: 1 } },
        { label: "Steady and comfortable", emoji: "🌿", scores: { calm: 3, energized: 1 } },
        { label: "Heavy, sluggish, or drained", emoji: "🪫", scores: { fatigued: 3, low: 1 } },
        { label: "Jittery, tense, or restless", emoji: "🌪️", scores: { anxious: 3, stressed: 2 } }
      ]
    },
    {
      id: "mind",
      category: "Mental Clarity",
      question: "What does your mind feel like today?",
      subtitle: "Notice the pace and clarity of your thoughts.",
      options: [
        { label: "Clear, focused, and sharp", emoji: "🎯", scores: { energized: 3, calm: 2 } },
        { label: "Peaceful and unhurried", emoji: "☁️", scores: { calm: 3 } },
        { label: "Foggy, slow, or hard to concentrate", emoji: "🌫️", scores: { fatigued: 3, low: 2 } },
        { label: "Racing with too many tabs open", emoji: "🔥", scores: { stressed: 3, anxious: 2 } }
      ]
    },
    {
      id: "sleep",
      category: "Rest & Recovery",
      question: "How well did you sleep last night?",
      subtitle: "Quality of sleep strongly shapes both mood and hormones.",
      options: [
        { label: "Deep and refreshing (7–8+ hours)", emoji: "😴", scores: { energized: 2, calm: 3 } },
        { label: "Decent, though I woke up briefly", emoji: "🌙", scores: { calm: 2, fatigued: 1 } },
        { label: "Restless, tossing and turning", emoji: "😵‍💫", scores: { anxious: 2, stressed: 2, fatigued: 1 } },
        { label: "Too short or still exhausted on waking", emoji: "🥱", scores: { fatigued: 3, low: 2 } }
      ]
    },
    {
      id: "emotion",
      category: "Emotional Weather",
      question: "Which feeling describes your emotional state best?",
      subtitle: "There is no right or wrong answer—just check in honestly.",
      options: [
        { label: "Optimistic, upbeat, and motivated", emoji: "☀️", scores: { energized: 3 } },
        { label: "Content, grounded, and patient", emoji: "🪷", scores: { calm: 3 } },
        { label: "Low, disconnected, or unmotivated", emoji: "🌧️", scores: { low: 3, fatigued: 1 } },
        { label: "Worried, irritable, or overwhelmed", emoji: "⛈️", scores: { anxious: 3, stressed: 2 } }
      ]
    },
    {
      id: "body",
      category: "Body Signals",
      question: "Are you noticing any physical tension right now?",
      subtitle: "Often our shoulders, jaw, or stomach hold unspoken stress.",
      options: [
        { label: "Relaxed posture, easy breathing", emoji: "🌬️", scores: { calm: 3, energized: 1 } },
        { label: "Slight stiffness from sitting or screens", emoji: "💻", scores: { fatigued: 2, stressed: 1 } },
        { label: "Tight shoulders, clenched jaw, or fast heartbeat", emoji: "💓", scores: { anxious: 3, stressed: 3 } },
        { label: "Body aches or wanting to lie down", emoji: "🛋️", scores: { low: 2, fatigued: 3 } }
      ]
    },
    {
      id: "social",
      category: "Social Battery",
      question: "How does interacting with people feel today?",
      subtitle: "Gauge how much bandwidth you have for conversations.",
      options: [
        { label: "Excited to connect and collaborate", emoji: "🤝", scores: { energized: 3 } },
        { label: "Happy with quiet, meaningful company", emoji: "☕", scores: { calm: 3 } },
        { label: "Prefer silence and zero notifications", emoji: "🔕", scores: { low: 2, fatigued: 2, stressed: 1 } },
        { label: "Easily annoyed or pressured by demands", emoji: "⚡", scores: { stressed: 3, anxious: 2 } }
      ]
    },
    {
      id: "craving",
      category: "Appetite & Rhythm",
      question: "What does your body seem to be asking for right now?",
      subtitle: "Cravings and rhythm often mirror nervous system balance.",
      options: [
        { label: "A nourishing meal and movement", emoji: "🥗", scores: { energized: 2, calm: 2 } },
        { label: "Warm herbal tea and a slow pace", emoji: "🍵", scores: { calm: 3 } },
        { label: "Sugar, caffeine, or comfort food just to push through", emoji: "🍫", scores: { fatigued: 2, stressed: 2 } },
        { label: "No appetite or nervous stomach", emoji: "🫥", scores: { anxious: 3, low: 2 } }
      ]
    }
  ],

  moodProfiles: {
    energized: {
      title: "Energized & Balanced",
      badge: "High Vitality State",
      color: "#0F766E",
      bgTint: "#ECFDF5",
      emoji: "☀️",
      summary: "Your body and mind are aligned with steady energy, clear focus, and positive emotional momentum. This is a great window for deep work, physical exercise, and proactive health habits.",
      metrics: { Energy: 88, Calm: 78, Focus: 90, Recovery: 82 },
      actions: [
        "Channel your clarity into one high-priority task before noon.",
        "Keep blood sugar steady with protein + fiber instead of skipping meals.",
        "Take a brisk 20-minute walk or strength session to lock in endorphins."
      ],
      foods: ["Sprouted Moong Chilla", "Greek Yogurt / Curd with Berries", "Roasted Pumpkin Seeds", "Coconut Water"],
      breathPattern: { name: "Balanced 4-4-4 Focus Breath", inhale: 4, hold: 4, exhale: 4 }
    },
    calm: {
      title: "Calm & Grounded",
      badge: "Restorative State",
      color: "#047857",
      bgTint: "#F0FDF4",
      emoji: "🪷",
      summary: "You are in a steady, composed nervous-system state. Your breathing and mental pace are unhurried—ideal for reflection, gentle movement, and consistent wellness routines.",
      metrics: { Energy: 72, Calm: 92, Focus: 80, Recovery: 88 },
      actions: [
        "Protect this calm by keeping phone notifications muted for the next hour.",
        "Hydrate with warm water or tulsi/chamomile infusion.",
        "Write down 3 small things going well today to reinforce emotional resilience."
      ],
      foods: ["Warm Vegetable Khichdi", "Steamed Apple & Cinnamon", "Soaked Almonds (5)", "Tulsi Ginger Tea"],
      breathPattern: { name: "Coherent 5-2-5 Relaxation Breath", inhale: 5, hold: 2, exhale: 5 }
    },
    fatigued: {
      title: "Mentally & Physically Fatigued",
      badge: "Recharge Needed",
      color: "#0369A1",
      bgTint: "#F0F9FF",
      emoji: "🪫",
      summary: "You are showing signs of energy depletion and brain fog. Pushing harder with excess caffeine can worsen the crash—prioritize gentle hydration, iron/B-vitamin rich nutrition, and short rest.",
      metrics: { Energy: 34, Calm: 52, Focus: 38, Recovery: 35 },
      actions: [
        "Drink 1 full glass of water with a pinch of rock salt or lemon right now.",
        "Step into natural daylight for 10 minutes to reset circadian alertness.",
        "Consider checking Vitamin D, Vitamin B12, Iron, and Thyroid (TSH) if fatigue persists >2 weeks."
      ],
      foods: ["Banana with Peanut Butter", "Spinach & Moong Dal Soup", "Soaked Dates & Walnuts", "Buttermilk (Chaas)"],
      breathPattern: { name: "Energizing 4-2-4 Gentle Reset", inhale: 4, hold: 2, exhale: 4 }
    },
    anxious: {
      title: "Anxious & Restless",
      badge: "Nervous System Overdrive",
      color: "#B45309",
      bgTint: "#FFFBEB",
      emoji: "🌪️",
      summary: "Your thoughts and body are signaling heightened alertness. Longer exhales signal your vagus nerve to downshift heart rate and quiet racing thoughts within 60–90 seconds.",
      metrics: { Energy: 58, Calm: 26, Focus: 42, Recovery: 40 },
      actions: [
        "Pause and complete 4 cycles of the 4-7-8 calming breath below.",
        "Swap coffee or energy drinks for warm water or magnesium-rich snacks today.",
        "Use the 5-4-3-2-1 grounding check: name 5 things you see and 4 you can feel."
      ],
      foods: ["Chamomile Tea", "Oats with Chia Seeds", "Banana & Pumpkin Seeds", "Warm Turmeric Milk"],
      breathPattern: { name: "4-7-8 Vagus Nerve Calming Breath", inhale: 4, hold: 7, exhale: 8 }
    },
    stressed: {
      title: "Overstimulated & Stressed",
      badge: "High Load State",
      color: "#C2410C",
      bgTint: "#FFF7ED",
      emoji: "🔥",
      summary: "You are carrying high mental load and physical tension. When cortisol stays elevated, digestion, sleep, and hormone balance suffer—micro-breaks right now will restore control.",
      metrics: { Energy: 50, Calm: 30, Focus: 48, Recovery: 36 },
      actions: [
        "Drop your shoulders away from your ears and unclench your jaw right now.",
        "Pick just ONE essential task for the next 45 minutes and park everything else.",
        "Take a screen-free 10-minute stretch or walk before your next meal."
      ],
      foods: ["Dark Chocolate (70%+ small square)", "Cucumber Mint Raita", "Roasted Makhana", "Walnuts & Berries"],
      breathPattern: { name: "Box Breathing (4-4-4-4) De-Stress", inhale: 4, hold: 4, exhale: 4 }
    },
    low: {
      title: "Low Mood & Disconnected",
      badge: "Gentle Care State",
      color: "#6D28D9",
      bgTint: "#F5F3FF",
      emoji: "🌧️",
      summary: "Everything may feel heavier or slower than usual today. Be gentle with yourself—tiny, low-effort steps like sunlight, warm food, and talking to someone you trust help lift the fog.",
      metrics: { Energy: 32, Calm: 46, Focus: 40, Recovery: 44 },
      actions: [
        "Don't isolate completely—send one short message to a friend or family member.",
        "Choose a warm, nourishing meal rather than skipping food.",
        "If low mood lasts more than 2 weeks, speak with a doctor or call Tele-MANAS (14416)."
      ],
      foods: ["Warm Moong Dal Khichdi", "Omega-3 Rich Walnuts / Flaxseeds", "Fresh Orange or Pomegranate", "Egg / Paneer Bhurji"],
      breathPattern: { name: "Soothing 4-2-6 Comfort Breath", inhale: 4, hold: 2, exhale: 6 }
    }
  },

  healthCheckupSymptoms: [
    { id: "fatigue", label: "Persistent Fatigue / Brain Fog" },
    { id: "weight", label: "Unexplained Weight Gain or Loss" },
    { id: "hair", label: "Hair Fall / Dry Skin" },
    { id: "acidity", label: "Bloating / Acidity / Slow Digestion" },
    { id: "sugar", label: "Afternoon Energy Crash / Sugar Cravings" },
    { id: "sleep_issue", label: "Trouble Falling or Staying Asleep" },
    { id: "bp_headache", label: "Morning Headaches / Tension" },
    { id: "joint", label: "Joint Stiffness or Muscle Cramps" }
  ],

  medicines: [
    {
      id: "thyronorm-50",
      name: "Thyronorm 50mcg Tablet",
      brand: "Abbott",
      salt: "Levothyroxine Sodium (50 mcg)",
      saltKey: "levothyroxine-50",
      category: "Thyroid",
      form: "Tablet",
      packSize: "120 Tablets",
      mrp: 208,
      prices: { "Tata 1mg": 185, "PharmEasy": 188, "Netmeds": 191, "Generic / Jan Aushadhi": 72 },
      rxRequired: true,
      use: "Hypothyroidism (underactive thyroid hormone replacement).",
      timing: "Empty stomach, 30–60 mins before breakfast.",
      precautions: "Keep 4 hours gap from calcium, iron, or antacids."
    },
    {
      id: "eltroxin-50",
      name: "Eltroxin 50mcg Tablet",
      brand: "GSK",
      salt: "Levothyroxine Sodium (50 mcg)",
      saltKey: "levothyroxine-50",
      category: "Thyroid",
      form: "Tablet",
      packSize: "120 Tablets",
      mrp: 196,
      prices: { "Tata 1mg": 174, "PharmEasy": 176, "Netmeds": 179, "Generic / Jan Aushadhi": 72 },
      rxRequired: true,
      use: "Hypothyroidism and thyroid hormone balance.",
      timing: "Empty stomach early morning with plain water.",
      precautions: "Do not switch brands without doctor review & TSH recheck."
    },
    {
      id: "thyrox-50",
      name: "Thyrox 50mcg Tablet",
      brand: "Macleods",
      salt: "Levothyroxine Sodium (50 mcg)",
      saltKey: "levothyroxine-50",
      category: "Thyroid",
      form: "Tablet",
      packSize: "100 Tablets",
      mrp: 138,
      prices: { "Tata 1mg": 122, "PharmEasy": 125, "Netmeds": 124, "Generic / Jan Aushadhi": 60 },
      rxRequired: true,
      use: "Underactive thyroid management.",
      timing: "Empty stomach 45 mins before meal.",
      precautions: "Store away from moisture and heat."
    },
    {
      id: "dolo-650",
      name: "Dolo 650 Tablet",
      brand: "Micro Labs",
      salt: "Paracetamol / Acetaminophen (650 mg)",
      saltKey: "paracetamol-650",
      category: "Fever & Pain",
      form: "Tablet",
      packSize: "15 Tablets",
      mrp: 33.75,
      prices: { "Tata 1mg": 29, "PharmEasy": 30, "Netmeds": 30.5, "Generic / Jan Aushadhi": 14 },
      rxRequired: false,
      use: "Fever reduction and mild-to-moderate pain relief.",
      timing: "After food or as directed; min 4–6 hours gap.",
      precautions: "Avoid exceeding 4g/day; caution in liver conditions."
    },
    {
      id: "crocin-650",
      name: "Crocin 650 Advance",
      brand: "Haleon / GSK",
      salt: "Paracetamol / Acetaminophen (650 mg)",
      saltKey: "paracetamol-650",
      category: "Fever & Pain",
      form: "Tablet",
      packSize: "15 Tablets",
      mrp: 35.5,
      prices: { "Tata 1mg": 31, "PharmEasy": 31.5, "Netmeds": 32, "Generic / Jan Aushadhi": 14 },
      rxRequired: false,
      use: "Fast-release relief for fever, headache, and body ache.",
      timing: "With water; safer on stomach after light snack.",
      precautions: "Check other cold meds so paracetamol isn't doubled."
    },
    {
      id: "combiflam",
      name: "Combiflam Tablet",
      brand: "Sanofi",
      salt: "Ibuprofen (400 mg) + Paracetamol (325 mg)",
      saltKey: "ibuprofen-paracetamol",
      category: "Fever & Pain",
      form: "Tablet",
      packSize: "20 Tablets",
      mrp: 48,
      prices: { "Tata 1mg": 41, "PharmEasy": 42, "Netmeds": 43, "Generic / Jan Aushadhi": 20 },
      rxRequired: false,
      use: "Inflammatory pain, dental pain, muscle sprain, high fever.",
      timing: "Strictly after food to prevent stomach irritation.",
      precautions: "Avoid in active ulcers, kidney disease, or late pregnancy."
    },
    {
      id: "pan-d",
      name: "Pan-D Capsule PR",
      brand: "Alkem",
      salt: "Pantoprazole (40 mg) + Domperidone (30 mg SR)",
      saltKey: "panto-domperidone",
      category: "Acidity & Gut",
      form: "Capsule PR",
      packSize: "15 Capsules",
      mrp: 215,
      prices: { "Tata 1mg": 176, "PharmEasy": 180, "Netmeds": 182, "Generic / Jan Aushadhi": 48 },
      rxRequired: true,
      use: "Acid reflux (GERD), heartburn, nausea, and gastritis.",
      timing: "30–45 minutes before breakfast on empty stomach.",
      precautions: "Long-term use may lower B12/magnesium; consult doctor."
    },
    {
      id: "omez-d",
      name: "Omez-D Capsule",
      brand: "Dr. Reddy's",
      salt: "Omeprazole (20 mg) + Domperidone (10 mg)",
      saltKey: "omeprazole-domperidone",
      category: "Acidity & Gut",
      form: "Capsule",
      packSize: "15 Capsules",
      mrp: 198,
      prices: { "Tata 1mg": 162, "PharmEasy": 165, "Netmeds": 168, "Generic / Jan Aushadhi": 39 },
      rxRequired: true,
      use: "Acidity, bloating, and indigestion with nausea.",
      timing: "Empty stomach before first meal.",
      precautions: "Swallow whole; do not crush or chew capsule."
    },
    {
      id: "pantocid-d-sr",
      name: "Pantocid D SR Capsule",
      brand: "Sun Pharma",
      salt: "Pantoprazole (40 mg) + Domperidone (30 mg SR)",
      saltKey: "panto-domperidone",
      category: "Acidity & Gut",
      form: "Capsule SR",
      packSize: "15 Capsules",
      mrp: 234,
      prices: { "Tata 1mg": 192, "PharmEasy": 196, "Netmeds": 199, "Generic / Jan Aushadhi": 48 },
      rxRequired: true,
      use: "Sustained relief from acid reflux and fullness.",
      timing: "Morning empty stomach.",
      precautions: "Do not combine with other PPI acidity pills."
    },
    {
      id: "glycomet-500-sr",
      name: "Glycomet 500 SR Tablet",
      brand: "USV",
      salt: "Metformin (500 mg Sustained Release)",
      saltKey: "metformin-500-sr",
      category: "Diabetes",
      form: "Tablet SR",
      packSize: "20 Tablets",
      mrp: 49,
      prices: { "Tata 1mg": 42, "PharmEasy": 43, "Netmeds": 44, "Generic / Jan Aushadhi": 18 },
      rxRequired: true,
      use: "Type 2 diabetes blood sugar control & PCOS insulin resistance.",
      timing: "With or immediately after dinner/meal.",
      precautions: "Monitor Vitamin B12 periodically on long-term therapy."
    },
    {
      id: "glucophage-500-xr",
      name: "Glucophage 500 XR Tablet",
      brand: "Merck",
      salt: "Metformin (500 mg Extended Release)",
      saltKey: "metformin-500-sr",
      category: "Diabetes",
      form: "Tablet XR",
      packSize: "15 Tablets",
      mrp: 78,
      prices: { "Tata 1mg": 68, "PharmEasy": 69, "Netmeds": 71, "Generic / Jan Aushadhi": 14 },
      rxRequired: true,
      use: "First-line glycemic control in Type 2 diabetes.",
      timing: "With evening meal; swallow whole.",
      precautions: "Inform doctor before contrast imaging scans."
    },
    {
      id: "telma-40",
      name: "Telma 40 Tablet",
      brand: "Glenmark",
      salt: "Telmisartan (40 mg)",
      saltKey: "telmisartan-40",
      category: "Blood Pressure",
      form: "Tablet",
      packSize: "30 Tablets",
      mrp: 365,
      prices: { "Tata 1mg": 298, "PharmEasy": 304, "Netmeds": 310, "Generic / Jan Aushadhi": 46 },
      rxRequired: true,
      use: "Hypertension (high blood pressure) & cardiovascular protection.",
      timing: "Same time daily, with or without food.",
      precautions: "Avoid during pregnancy; monitor potassium & kidney function."
    },
    {
      id: "telmikind-40",
      name: "Telmikind 40 Tablet",
      brand: "Mankind",
      salt: "Telmisartan (40 mg)",
      saltKey: "telmisartan-40",
      category: "Blood Pressure",
      form: "Tablet",
      packSize: "10 Tablets",
      mrp: 58,
      prices: { "Tata 1mg": 48, "PharmEasy": 49, "Netmeds": 50, "Generic / Jan Aushadhi": 16 },
      rxRequired: true,
      use: "Blood pressure control (budget brand equivalent).",
      timing: "Consistent daily morning or evening schedule.",
      precautions: "Rise slowly from bed to avoid dizziness initially."
    },
    {
      id: "shelcal-500",
      name: "Shelcal 500 Tablet",
      brand: "Torrent Pharma",
      salt: "Elemental Calcium (500 mg) + Vitamin D3 (250 IU)",
      saltKey: "calcium-d3-500",
      category: "Vitamins & Bone",
      form: "Tablet",
      packSize: "15 Tablets",
      mrp: 144,
      prices: { "Tata 1mg": 122, "PharmEasy": 125, "Netmeds": 126, "Generic / Jan Aushadhi": 38 },
      rxRequired: false,
      use: "Bone density, calcium deficiency, and joint support.",
      timing: "After lunch or dinner (4+ hrs away from thyroid pill!).",
      precautions: "Keep well separated from levothyroxine & iron pills."
    },
    {
      id: "cipcal-500",
      name: "Cipcal 500 Tablet",
      brand: "Cipla",
      salt: "Elemental Calcium (500 mg) + Vitamin D3 (250 IU)",
      saltKey: "calcium-d3-500",
      category: "Vitamins & Bone",
      form: "Tablet",
      packSize: "15 Tablets",
      mrp: 98,
      prices: { "Tata 1mg": 82, "PharmEasy": 84, "Netmeds": 85, "Generic / Jan Aushadhi": 38 },
      rxRequired: false,
      use: "Daily calcium & Vitamin D3 supplementation.",
      timing: "After meals for better absorption.",
      precautions: "Maintain good water intake if prone to kidney stones."
    },
    {
      id: "neurobion-forte",
      name: "Neurobion Forte Tablet",
      brand: "Procter & Gamble",
      salt: "Vitamin B1 + B6 + B12 + B-Complex",
      saltKey: "b-complex-forte",
      category: "Vitamins & Bone",
      form: "Tablet",
      packSize: "30 Tablets",
      mrp: 45,
      prices: { "Tata 1mg": 39, "PharmEasy": 40, "Netmeds": 40, "Generic / Jan Aushadhi": 22 },
      rxRequired: false,
      use: "Nerve health, fatigue recovery, and B-vitamin deficiency.",
      timing: "Once daily after breakfast.",
      precautions: "Harmless bright yellow urine is normal from Vitamin B2."
    },
    {
      id: "becosules-z",
      name: "Becosules-Z Capsule",
      brand: "Pfizer",
      salt: "Vitamin B-Complex + Vitamin C + Zinc",
      saltKey: "b-complex-c-zinc",
      category: "Vitamins & Bone",
      form: "Capsule",
      packSize: "20 Capsules",
      mrp: 56,
      prices: { "Tata 1mg": 49, "PharmEasy": 50, "Netmeds": 51, "Generic / Jan Aushadhi": 26 },
      rxRequired: false,
      use: "Immunity, mouth ulcers, tissue recovery, energy support.",
      timing: "After breakfast or lunch.",
      precautions: "Do not take on an empty stomach (zinc can cause nausea)."
    },
    {
      id: "montair-lc",
      name: "Montair LC Tablet",
      brand: "Cipla",
      salt: "Montelukast (10 mg) + Levocetirizine (5 mg)",
      saltKey: "montelukast-levo",
      category: "Allergy & Sinus",
      form: "Tablet",
      packSize: "15 Tablets",
      mrp: 332,
      prices: { "Tata 1mg": 272, "PharmEasy": 278, "Netmeds": 280, "Generic / Jan Aushadhi": 45 },
      rxRequired: true,
      use: "Allergic rhinitis, sneezing, seasonal allergies, mild asthma.",
      timing: "Once daily in the evening / bedtime.",
      precautions: "May cause mild drowsiness; avoid driving if sleepy."
    },
    {
      id: "telekast-l",
      name: "Telekast-L Tablet",
      brand: "Lupin",
      salt: "Montelukast (10 mg) + Levocetirizine (5 mg)",
      saltKey: "montelukast-levo",
      category: "Allergy & Sinus",
      form: "Tablet",
      packSize: "15 Tablets",
      mrp: 295,
      prices: { "Tata 1mg": 241, "PharmEasy": 246, "Netmeds": 249, "Generic / Jan Aushadhi": 45 },
      rxRequired: true,
      use: "Allergy symptom control and nasal congestion relief.",
      timing: "Nighttime dose preferred.",
      precautions: "Report mood or sleep changes to physician."
    },
    {
      id: "atorva-10",
      name: "Atorva 10 Tablet",
      brand: "Zydus",
      salt: "Atorvastatin (10 mg)",
      saltKey: "atorvastatin-10",
      category: "Cholesterol",
      form: "Tablet",
      packSize: "15 Tablets",
      mrp: 94,
      prices: { "Tata 1mg": 78, "PharmEasy": 80, "Netmeds": 81, "Generic / Jan Aushadhi": 18 },
      rxRequired: true,
      use: "Lowers LDL cholesterol & triglycerides.",
      timing: "At bedtime for optimal lipid synthesis control.",
      precautions: "Report unexplained muscle pain; limit grapefruit juice."
    },
    {
      id: "tonact-10",
      name: "Tonact 10 Tablet",
      brand: "Lupin",
      salt: "Atorvastatin (10 mg)",
      saltKey: "atorvastatin-10",
      category: "Cholesterol",
      form: "Tablet",
      packSize: "15 Tablets",
      mrp: 112,
      prices: { "Tata 1mg": 93, "PharmEasy": 95, "Netmeds": 96, "Generic / Jan Aushadhi": 18 },
      rxRequired: true,
      use: "Cholesterol management & heart risk reduction.",
      timing: "Evening or bedtime.",
      precautions: "Periodic liver & lipid profile checks advised."
    }
  ],

  popularComparisons: [
    { label: "Thyronorm 50 vs Eltroxin 50", a: "thyronorm-50", b: "eltroxin-50" },
    { label: "Pan-D vs Omez-D", a: "pan-d", b: "omez-d" },
    { label: "Dolo 650 vs Crocin 650", a: "dolo-650", b: "crocin-650" },
    { label: "Telma 40 vs Telmikind 40", a: "telma-40", b: "telmikind-40" },
    { label: "Shelcal 500 vs Cipcal 500", a: "shelcal-500", b: "cipcal-500" },
    { label: "Glycomet 500 vs Glucophage 500", a: "glycomet-500-sr", b: "glucophage-500-xr" }
  ],

  dietPlans: {
    thyroid: {
      name: "Thyroid Wellness",
      subtitle: "Hypothyroidism & Hashimoto's Support",
      badge: "Selenium, Zinc & Thyroid-Safe Nutrition",
      overview: "Focused on steady metabolism, gut health, iodine/selenium balance, and anti-inflammatory whole foods without energy crashes.",
      medTimingTip: "Important Medication Rule: Take thyroid medicine (e.g., Levothyroxine) with plain water on an empty stomach and wait 30–60 minutes before breakfast, tea/coffee, calcium, or iron supplements.",
      foodsToLimit: [
        "Raw cruciferous veggies (cabbage, cauliflower, broccoli, kale) — enjoy them thoroughly cooked instead to deactivate goitrogens.",
        "Excess unfermented soy products right near your morning thyroid pill window.",
        "Ultra-processed sugar, deep-fried snacks, and refined flour that worsen fatigue and weight retention.",
        "Excessive coffee or calcium-fortified drinks within 1 hour of morning medication."
      ],
      categories: {
        breakfast: [
          { name: "Vegetable Poha with Roasted Peanuts", tag: "Iron & Light Energy", type: "veg", benefit: "Easy to digest, steady complex carbs, and healthy fats for morning brain fog." },
          { name: "Moong Dal Chilla with Mint Chutney", tag: "High Plant Protein", type: "veg", benefit: "Rich in protein and B-vitamins to support sluggish metabolism without heaviness." },
          { name: "Spinach & Mushroom Egg-White / Whole Egg Omelet", tag: "Selenium & Choline", type: "nonveg", benefit: "Eggs deliver bioavailable selenium and iodine needed for T4-to-T3 hormone conversion." },
          { name: "Steel-Cut Oats with Chia & Pumpkin Seeds", tag: "Zinc & Soluble Fiber", type: "veg", benefit: "Supports thyroid-related constipation and provides zinc for hormone signaling." },
          { name: "Ragi (Finger Millet) Idli with Sambar", tag: "Gluten-Free & Calcium", type: "veg", benefit: "Naturally gluten-free fermented batter supports gut absorption." }
        ],
        lunch: [
          { name: "Jowar Roti + Yellow Moong Dal + Cooked Lauki Sabzi", tag: "Gut-Friendly", type: "veg", benefit: "Light, fiber-rich, and keeps afternoon fatigue away." },
          { name: "Grilled Salmon / Rohu Fish with Brown Rice & Steamed Beans", tag: "Omega-3 + Selenium", type: "nonveg", benefit: "Reduces thyroid inflammation and supplies iodine + vitamin D." },
          { name: "Quinoa & Chickpea Bowl with Cooked Bell Peppers", tag: "Complete Plant Protein", type: "veg", benefit: "High tyrosine & zinc support steady metabolic rate." },
          { name: "Herb-Grilled Chicken Breast with Mashed Sweet Potato", tag: "Lean Protein + Vit A", type: "nonveg", benefit: "Supports lean muscle mass and provides vitamin A for thyroid receptor health." },
          { name: "Curd Rice with Tadka & Steamed Carrot Poriyal", tag: "Probiotic Balance", type: "veg", benefit: "Healthy gut bacteria assist active thyroid hormone conversion." }
        ],
        dinner: [
          { name: "Moong Dal & Vegetable Khichdi with 1 tsp Ghee", tag: "Light & Restorative", type: "veg", benefit: "Gentle on slower thyroid digestion before sleep." },
          { name: "Clear Chicken & Vegetable Bone/Herbal Broth Soup", tag: "Gut Lining Repair", type: "nonveg", benefit: "Warm, protein-rich, and supports restful sleep and gut integrity." },
          { name: "Paneer Bhurji with Sauteed Capsicum & 1 Multigrain Phulka", tag: "Casein + Tyrosine", type: "veg", benefit: "Provides tyrosine amino acid used to synthesize thyroid hormones." },
          { name: "Baked / Pan-Seared Fish Fillet with Cooked Zucchini & Spinach", tag: "Anti-Inflammatory", type: "nonveg", benefit: "Low-carb, high-protein evening meal that prevents water retention." },
          { name: "Steamed Broccoli-Almond Soup with Roasted Makhana", tag: "Cooked Crucifer Safe", type: "veg", benefit: "Fully cooked broccoli keeps antioxidants without raw goitrogen burden." }
        ],
        fruits: [
          { name: "Blueberries & Strawberries", tag: "Antioxidant Shield", type: "veg", benefit: "Combat oxidative stress in thyroid tissue with low glycemic impact." },
          { name: "Pomegranate (Anar)", tag: "Blood Flow & Iron", type: "veg", benefit: "Polyphenols fight fatigue and support healthy circulation." },
          { name: "Ripe Papaya", tag: "Digestive Enzymes", type: "veg", benefit: "Papain enzyme relieves constipation common in hypothyroidism." },
          { name: "Kiwi", tag: "Vitamin C + Gut Motility", type: "veg", benefit: "Boosts iron absorption and supports immune regulation." },
          { name: "Guava (Amrood)", tag: "Fiber & Potassium", type: "veg", benefit: "High fiber keeps blood sugar steady and supports weight management." }
        ],
        veg: [
          { name: "Brazil Nuts (Just 1–2 per day)", tag: "#1 Selenium Source", type: "veg", benefit: "Meets daily selenium needs critical for T4-to-T3 thyroid activation." },
          { name: "Pumpkin Seeds (Kaddu Beej)", tag: "Zinc Powerhouse", type: "veg", benefit: "Zinc helps TSH signaling and reduces thyroid-related hair fall." },
          { name: "Well-Cooked Spinach & Drumstick Leaves (Moringa)", tag: "Iron & Magnesium", type: "veg", benefit: "Replenishes low ferritin/iron stores common in thyroid patients." },
          { name: "Homemade Curd / Yogurt", tag: "Probiotics + Iodine", type: "veg", benefit: "Strengthens microbiome and supplies natural iodine." },
          { name: "Yellow Moong Dal & Masoor Dal", tag: "Clean Plant Protein", type: "veg", benefit: "Easy-to-digest protein and B vitamins without bloating." }
        ],
        nonVeg: [
          { name: "Whole Boiled or Poached Eggs", tag: "Iodine + Selenium + B12", type: "nonveg", benefit: "Yolk contains iodine & selenium; white delivers clean amino acids." },
          { name: "Fatty Fish (Salmon, Mackerel / Bangda, Sardines)", tag: "Omega-3 + Vit D", type: "nonveg", benefit: "Calms autoimmune thyroid inflammation and supports mood." },
          { name: "Skinless Chicken Breast / Lean Cuts", tag: "Tyrosine & Lean Protein", type: "nonveg", benefit: "Maintains muscle metabolism without excess saturated fat." },
          { name: "Rohu / Katla Freshwater Fish Curry (Light Spices)", tag: "Bioavailable Protein", type: "nonveg", benefit: "Lighter than red meat and rich in phosphorus and B12." },
          { name: "Prawns / Shrimp (Occasional, Well-Cooked)", tag: "Natural Marine Iodine", type: "nonveg", benefit: "Provides natural trace iodine, zinc, and selenium." }
        ]
      }
    },

    diabetes: {
      name: "Diabetes & Sugar Care",
      subtitle: "Low-GI & Insulin Sensitivity Support",
      badge: "High Fiber & Glucose-Steady Meals",
      overview: "Designed to flatten post-meal glucose spikes using fiber-first plating, complex millets, lean proteins, and low-glycemic fruits.",
      medTimingTip: "Medication Tip: Pair blood sugar medications (such as Metformin) with meals as prescribed, and start lunch/dinner with a small bowl of fiber-rich salad before carbs.",
      foodsToLimit: [
        "Sugary beverages, packaged fruit juices, and sweet tea/coffee.",
        "Refined white maida, white bread, and large portions of polished white rice.",
        "Deep-fried snacks (samosa, chips) that trigger delayed insulin resistance.",
        "Skipping meals followed by heavy late-night dinners."
      ],
      categories: {
        breakfast: [
          { name: "Besan (Gram Flour) & Methi Chilla", tag: "Low-GI Protein", type: "veg", benefit: "Chickpea flour and fenugreek blunt morning glucose spikes." },
          { name: "2 Boiled Eggs with Sautéed Spinach & 1 Besan Toast", tag: "Zero Sugar Spike", type: "nonveg", benefit: "High protein keeps fasting-to-lunch glucose remarkably flat." },
          { name: "Vegetable Dalia (Broken Wheat) with Flaxseeds", tag: "Slow Release Fiber", type: "veg", benefit: "Rich insoluble fiber slows carbohydrate absorption." },
          { name: "Moong Sprouts Salad with Lemon & Paneer Cubes", tag: "High Satiety", type: "veg", benefit: "Combines plant + dairy protein for 4+ hours of energy." },
          { name: "Masala Egg Bhurji with Cucumber & Tomato Slices", tag: "Keto-Friendly Start", type: "nonveg", benefit: "Minimal carbs and rich micronutrients." }
        ],
        lunch: [
          { name: "2 Bajra / Jowar Rotis + Palak Dal + Cucumber Salad", tag: "Millet Fiber", type: "veg", benefit: "Millets have lower glycemic load than refined wheat." },
          { name: "Grilled Fish / Chicken Tikka + Quinoa + Stir-Fried Beans", tag: "Lean Glycemic Control", type: "nonveg", benefit: "High protein improves post-prandial insulin response." },
          { name: "Rajma / Kala Chana Bowl with Brown Rice (Controlled Portion)", tag: "Resistant Starch", type: "veg", benefit: "Legumes feed gut bacteria and stabilize afternoon sugar." },
          { name: "Egg Curry (Light Gravy) with 2 Multigrain Phulkas & Bhindi", tag: "Okra + Protein", type: "nonveg", benefit: "Okra (bhindi) mucilage slows intestinal glucose uptake." },
          { name: "Tofu / Paneer Stir-Fry with Broccoli & Cauliflower", tag: "Low-Carb Plate", type: "veg", benefit: "Keeps net carbs low while keeping fullness high." }
        ],
        dinner: [
          { name: "Light Lauki / Ridge Gourd Sabzi + 1 Jowar Roti + Dal", tag: "Early Light Dinner", type: "veg", benefit: "Prevents overnight fasting sugar elevation." },
          { name: "Herb-Roasted Chicken with Steamed Cauliflower & Greens", tag: "Clean Protein", type: "nonveg", benefit: "Zero simple carbs before bedtime." },
          { name: "Clear Moong & Vegetable Soup + Sautéed Paneer", tag: "Low Calorie", type: "veg", benefit: "Warm, light, and prevents midnight hunger." },
          { name: "Pan-Grilled Pomfret / Fish with Lemon & Broccoli", tag: "Omega-3 Dinner", type: "nonveg", benefit: "Supports heart health alongside blood sugar control." },
          { name: "Soya Chunk & Bell Pepper Stir-Fry with Mint Raita", tag: "High Protein Veg", type: "veg", benefit: "Protein-dense dinner helps steady morning fasting readings." }
        ],
        fruits: [
          { name: "Guava (Amrood)", tag: "GI ~12–24", type: "veg", benefit: "Very high soluble fiber and Vitamin C with minimal sugar impact." },
          { name: "Jamun (Indian Blackberry)", tag: "Jamboline Bioactive", type: "veg", benefit: "Traditionally prized for supporting healthy glucose metabolism." },
          { name: "Green or Red Apple (with Skin)", tag: "Pectin Fiber", type: "veg", benefit: "Whole apple polyphenols improve insulin sensitivity." },
          { name: "Berries (Strawberries / Blackberries)", tag: "Low Net Carbs", type: "veg", benefit: "Rich in anthocyanins with very low glycemic load." },
          { name: "Pear (Nashpati)", tag: "Slow-Digesting Fiber", type: "veg", benefit: "Satisfies sweet cravings gently when eaten mid-morning." }
        ],
        veg: [
          { name: "Soaked Methi (Fenugreek) Seeds & Leaves", tag: "Glucose Regulator", type: "veg", benefit: "Galactomannan fiber slows sugar absorption in the gut." },
          { name: "Bitter Gourd (Karela)", tag: "Polypeptide-p", type: "veg", benefit: "Supports cellular glucose uptake naturally." },
          { name: "Bhindi (Okra / Ladyfinger)", tag: "Mucilage Fiber", type: "veg", benefit: "Helps blunt post-meal sugar spikes." },
          { name: "Flaxseeds & Chia Seeds", tag: "ALA Omega-3 + Fiber", type: "veg", benefit: "Slows gastric emptying and protects blood vessels." },
          { name: "Almonds & Walnuts (Unsalted Handful)", tag: "Healthy Fats", type: "veg", benefit: "Pairing nuts with fruit prevents sharp glucose rises." }
        ],
        nonVeg: [
          { name: "Boiled or Poached Eggs", tag: "Zero Glycemic Impact", type: "nonveg", benefit: "High satiety and improves fasting lipid-glucose balance." },
          { name: "Fatty Fish (Sardines, Mackerel, Salmon)", tag: "Heart + Insulin", type: "nonveg", benefit: "Protects cardiovascular system in diabetics." },
          { name: "Grilled Skinless Chicken Breast", tag: "Lean Amino Acids", type: "nonveg", benefit: "Maintains muscle mass which acts as a glucose sink." },
          { name: "Clear Bone / Chicken Broth with Veggies", tag: "Hydrating Protein", type: "nonveg", benefit: "Calming, zero-sugar snack or light meal." },
          { name: "Lean Turkey / Boiled Egg White Salad", tag: "Low-Fat Protein", type: "nonveg", benefit: "Ideal for weight-focused glycemic control." }
        ]
      }
    },

    hypertension: {
      name: "High Blood Pressure",
      subtitle: "DASH-Inspired Heart & Vessel Care",
      badge: "Potassium, Magnesium & Low-Sodium",
      overview: "Rich in potassium, magnesium, nitrates, and soluble fiber to naturally relax blood vessels and balance sodium levels.",
      medTimingTip: "Heart Tip: Take BP medicines at the same time daily, keep added table salt under 1 tsp/day, and flavor meals with lemon, garlic, herbs, and roasted cumin instead.",
      foodsToLimit: [
        "Pickles (achaar), papad, salted namkeen, and packaged instant soups.",
        "Processed meats, cheese spreads, and soy/chili sauces.",
        "Excessive alcohol and energy drinks.",
        "Frequent deep-fried street foods with hidden trans fats."
      ],
      categories: {
        breakfast: [
          { name: "Oats Porridge with Banana & Walnuts", tag: "Potassium + Beta-Glucan", type: "veg", benefit: "Helps lower systolic BP and LDL cholesterol together." },
          { name: "Low-Salt Vegetable Upma with Roasted Peanuts", tag: "Magnesium Rich", type: "veg", benefit: "Balanced morning energy without sodium overload." },
          { name: "2 Boiled Egg Whites with Avocado / Tomato Toast", tag: "Heart-Light Protein", type: "nonveg", benefit: "Protein without heavy saturated fat or cured salt." },
          { name: "Poha with Lemon, Curry Leaves & Pomegranate", tag: "Low Sodium", type: "veg", benefit: "Lemon brightens flavor so you need half the salt." },
          { name: "Fresh Fruit & Chia Seed Yogurt Bowl", tag: "DASH Classic", type: "veg", benefit: "Calcium + potassium + magnesium triad for vascular tone." }
        ],
        lunch: [
          { name: "2 Whole Wheat Phulkas + Lauki Chana Dal + Beetroot Salad", tag: "Dietary Nitrates", type: "veg", benefit: "Beetroot nitrates dilate blood vessels smoothly." },
          { name: "Baked / Steamed Mackerel or Salmon with Steamed Greens", tag: "Omega-3 Vasodilator", type: "nonveg", benefit: "Reduces arterial stiffness and triglycerides." },
          { name: "Rajma & Brown Rice with Fresh Kachumber Salad", tag: "Soluble Fiber", type: "veg", benefit: "High potassium-to-sodium ratio supports lower BP." },
          { name: "Herb-Marinated Grilled Chicken with Quinoa & Broccoli", tag: "Zero Processed Salt", type: "nonveg", benefit: "Seasoned with garlic and oregano instead of heavy salt." },
          { name: "Palak Moong Dal Khichdi with Fresh Curd", tag: "Magnesium & Folate", type: "veg", benefit: "Spinach and lentils relax vascular smooth muscle." }
        ],
        dinner: [
          { name: "Light Garlic-Spinach Soup + 1 Multigrain Roti + Paneer", tag: "Allicin + Calcium", type: "veg", benefit: "Garlic compounds support mild natural vasodilation." },
          { name: "Steamed Fish with Lemon, Ginger & Sautéed Vegetables", tag: "Light Heart Dinner", type: "nonveg", benefit: "Easy overnight digestion with zero heavy grease." },
          { name: "Steamed Idli (Low Salt) with Vegetable Sambar", tag: "Fermented & Light", type: "veg", benefit: "Plant protein and drumstick veggies without heavy oil." },
          { name: "Clear Chicken & Carrot Vegetable Stew", tag: "Potassium Rich", type: "nonveg", benefit: "Hydrating, low-sodium evening warmth." },
          { name: "Quinoa & Roasted Sweet Potato Warm Salad", tag: "Potassium Power", type: "veg", benefit: "Sweet potato delivers potent potassium for sodium balance." }
        ],
        fruits: [
          { name: "Banana", tag: "Potassium Classic", type: "veg", benefit: "Helps kidneys flush excess sodium and ease vessel tension." },
          { name: "Pomegranate (Anar)", tag: "ACE-Inhibiting Polyphenols", type: "veg", benefit: "Supports healthy endothelial nitric oxide." },
          { name: "Watermelon", tag: "L-Citrulline", type: "veg", benefit: "Aids natural blood vessel relaxation and hydration." },
          { name: "Oranges & Sweet Lime (Mosambi)", tag: "Hesperidin + Vit C", type: "veg", benefit: "Flavonoids support healthy arterial elasticity." },
          { name: "Kiwi", tag: "Bioactive Antioxidants", type: "veg", benefit: "Studies associate daily kiwi with modest BP support." }
        ],
        veg: [
          { name: "Beetroot (Chukandar)", tag: "Natural Nitric Oxide", type: "veg", benefit: "Relaxes blood vessels within hours of eating." },
          { name: "Fresh Garlic Cloves", tag: "Allicin Support", type: "veg", benefit: "Supports circulation and flavor without extra salt." },
          { name: "Spinach & Swiss Chard", tag: "Potassium + Magnesium", type: "veg", benefit: "Essential minerals for heart rhythm and BP." },
          { name: "Unsalted Pistachios & Walnuts", tag: "Vascular Fats", type: "veg", benefit: "Improve blood vessel flexibility." },
          { name: "Flaxseeds (Alsi)", tag: "Lignans + Omega-3", type: "veg", benefit: "Supports healthy systolic and diastolic tone." }
        ],
        nonVeg: [
          { name: "Salmon / Indian Mackerel (Bangda)", tag: "EPA + DHA Omega-3", type: "nonveg", benefit: "Lowers vascular inflammation and blood pressure." },
          { name: "Sardines (Fresh, Not Heavily Salted Canned)", tag: "Calcium + Omega-3", type: "nonveg", benefit: "Concentrated heart-protective fatty acids." },
          { name: "Skinless Grilled Chicken Breast", tag: "Lean Protein", type: "nonveg", benefit: "Replaces high-sodium, high-fat red meats." },
          { name: "Poached Egg Whites / Whole Eggs (Moderate)", tag: "Low-Sodium Protein", type: "nonveg", benefit: "Prepare without salted butter or processed cheese." },
          { name: "Fresh Rohu / Trout Steamed Curry", tag: "Light Marine Protein", type: "nonveg", benefit: "Easy-to-digest protein without cholesterol overload." }
        ]
      }
    },

    pcos: {
      name: "PCOS & Hormonal Balance",
      subtitle: "Insulin-Sensitizing & Anti-Inflammatory",
      badge: "Hormone Harmony & Cycle Support",
      overview: "Combines slow-digesting protein, omega-3s, zinc, and spearmint/seed-cycling nutrients to balance androgens and insulin.",
      medTimingTip: "Routine Tip: Never skip breakfast—having 20g+ protein within 90 minutes of waking helps stabilize cortisol, cravings, and ovulatory hormones.",
      foodsToLimit: [
        "Sugary coffee drinks, pastries, and refined white-flour snacks.",
        "Deep-fried seed-oil snacks that amplify low-grade inflammation.",
        "Late-night heavy desserts that spike overnight insulin.",
        "Excessive caffeine if experiencing anxiety or irregular sleep."
      ],
      categories: {
        breakfast: [
          { name: "2 Moong Dal & Spinach Chillas with Flaxseed Chutney", tag: "Plant Protein + Lignans", type: "veg", benefit: "Supports estrogen metabolism and blood sugar balance." },
          { name: "2 Whole Eggs with Avocado & Sautéed Tomatoes", tag: "Choline + Healthy Fat", type: "nonveg", benefit: "Keeps cravings away and fuels hormone synthesis." },
          { name: "Overnight Oats with Chia, Pumpkin Seeds & Berries", tag: "Seed-Cycling Friendly", type: "veg", benefit: "Zinc & omega-3s help reduce androgen-driven acne." },
          { name: "Paneer & Veggie Besan Toast", tag: "20g+ Protein", type: "veg", benefit: "Blunts morning insulin surge." },
          { name: "Shakshuka (Eggs in Spiced Tomato-Bell Pepper Sauce)", tag: "Lycopene + Protein", type: "nonveg", benefit: "Antioxidant-rich and deeply satisfying." }
        ],
        lunch: [
          { name: "Quinoa / Millet Pulao with Chickpeas & Curd", tag: "Low-GI Combo", type: "veg", benefit: "Prevents post-lunch energy crash." },
          { name: "Grilled Fish / Chicken Bowl with Greens & Sweet Potato", tag: "Omega-3 + Lean", type: "nonveg", benefit: "Reduces PCOS pelvic & systemic inflammation." },
          { name: "2 Jowar Rotis + Methi Paneer + Cucumber Salad", tag: "Fenugreek Support", type: "veg", benefit: "Methi supports insulin receptor sensitivity." },
          { name: "Chicken & Lentil Soup with Whole Grain Toast", tag: "Dual Protein", type: "nonveg", benefit: "High satiety with gentle glycemic curve." },
          { name: "Tofu & Broccoli Stir-Fry over Cauliflower-Brown Rice", tag: "Phyto-Balance", type: "veg", benefit: "Supports liver hormone detoxification." }
        ],
        dinner: [
          { name: "Moong Dal Soup + Sautéed Paneer & Bell Peppers", tag: "Light Hormone Dinner", type: "veg", benefit: "High tryptophan and protein for deep sleep." },
          { name: "Baked Salmon / Chicken with Roasted Asparagus & Zucchini", tag: "Anti-Inflammatory", type: "nonveg", benefit: "Supports overnight hormonal repair." },
          { name: "Vegetable Khichdi (More Dal, Less Rice) + Mint Raita", tag: "Gut Calm", type: "veg", benefit: "Easy digestion lowers nighttime cortisol." },
          { name: "Egg Drop Vegetable Soup with Steamed Greens", tag: "Low-Carb Evening", type: "nonveg", benefit: "Light yet prevents midnight sugar cravings." },
          { name: "Roasted Chickpea & Spinach Warm Bowl", tag: "Iron + Fiber", type: "veg", benefit: "Replenishes iron and supports gut estrogen clearance." }
        ],
        fruits: [
          { name: "Berries (Strawberries, Blueberries)", tag: "Anti-Inflammatory", type: "veg", benefit: "Low sugar and rich in ovarian-protective antioxidants." },
          { name: "Pomegranate", tag: "Hormone Blood Flow", type: "veg", benefit: "Rich in antioxidants and supports uterine circulation." },
          { name: "Avocado", tag: "Monounsaturated Fats", type: "veg", benefit: "Essential building block for balanced steroid hormones." },
          { name: "Guava", tag: "High Fiber + Vit C", type: "veg", benefit: "Supports progesterone production and steady sugar." },
          { name: "Papaya", tag: "Digestive & Cycle Support", type: "veg", benefit: "Aids bloating relief and gentle digestion." }
        ],
        veg: [
          { name: "Pumpkin Seeds & Sesame Seeds (Seed Cycling)", tag: "Zinc + Lignans", type: "veg", benefit: "Supports follicular and luteal hormone balance." },
          { name: "Flaxseeds & Sunflower Seeds", tag: "SHBG Support", type: "veg", benefit: "Helps bind excess free testosterone naturally." },
          { name: "Spearmint Herbal Tea (1–2 Cups/Day)", tag: "Anti-Androgen Herb", type: "veg", benefit: "Widely studied for calming excess androgen symptoms." },
          { name: "Broccoli & Kale (Lightly Steamed)", tag: "DIM Compounds", type: "veg", benefit: "Helps healthy liver estrogen metabolism." },
          { name: "Cinnamon (Dalchini) in Oats/Tea", tag: "Insulin Sensitizer", type: "veg", benefit: "Helps regularize glucose signaling." }
        ],
        nonVeg: [
          { name: "Wild / Fatty Fish (Salmon, Mackerel, Sardines)", tag: "Omega-3 + Vit D", type: "nonveg", benefit: "Improves insulin sensitivity and lowers inflammation." },
          { name: "Pasture / Whole Eggs", tag: "Inositol + Choline", type: "nonveg", benefit: "Supports egg quality and cellular hormone signaling." },
          { name: "Lean Chicken Breast", tag: "Clean Protein", type: "nonveg", benefit: "Helps build lean mass without excess insulin." },
          { name: "Bone Broth", tag: "Collagen + Glycine", type: "nonveg", benefit: "Soothes gut inflammation linked with PCOS." },
          { name: "Freshwater Fish Curry (Turmeric-Ginger Base)", tag: "Curcumin + Protein", type: "nonveg", benefit: "Combines lean protein with anti-inflammatory spices." }
        ]
      }
    },

    stress: {
      name: "Stress, Mood & Fatigue",
      subtitle: "Nervous System & Cortisol Recovery",
      badge: "Magnesium, Tryptophan & B-Vitamins",
      overview: "Targets the gut-brain axis with magnesium, omega-3 fats, tryptophan-rich proteins, and adaptogenic herbs to lift mood and energy.",
      medTimingTip: "Mood Tip: Pair caffeine with breakfast rather than an empty stomach to prevent mid-morning cortisol jitters, and hydrate before your first cup.",
      foodsToLimit: [
        "Excessive coffee/energy drinks after 2 PM (disrupts deep REM sleep).",
        "Refined sugar crashes that trigger irritability and anxiety.",
        "Ultra-processed salty snacks and alcohol before bed.",
        "Skipping lunch during busy workdays."
      ],
      categories: {
        breakfast: [
          { name: "Warm Oats with Banana, Walnuts & Cinnamon", tag: "Tryptophan + B6", type: "veg", benefit: "Supports natural serotonin synthesis in the brain." },
          { name: "2 Eggs with Whole-Grain Toast & Spinach", tag: "Choline + B12", type: "nonveg", benefit: "Feeds neurotransmitters for calm focus." },
          { name: "Curd / Yogurt Parfait with Pumpkin Seeds & Berries", tag: "Gut-Brain Axis", type: "veg", benefit: "Probiotics lower stress-induced gut reactivity." },
          { name: "Ragi Malt / Porridge with Soaked Almonds", tag: "Calcium + Magnesium", type: "veg", benefit: "Calms tense muscles and nervous fatigue." },
          { name: "Smoked / Grilled Fish or Egg Sandwich on Multigrain", tag: "Mood Omega-3", type: "nonveg", benefit: "Delivers steady brain fuel for stressful mornings." }
        ],
        lunch: [
          { name: "Moong Dal, Brown Rice, Spinach & 1 tsp Ghee", tag: "Comfort + Folate", type: "veg", benefit: "Steady glucose keeps mood stable all afternoon." },
          { name: "Grilled Salmon / Tuna Salad with Olive Oil & Greens", tag: "EPA Mood Shield", type: "nonveg", benefit: "EPA omega-3s are linked to calmer mood resilience." },
          { name: "Chickpea & Avocado Whole-Wheat Wrap", tag: "B6 + Magnesium", type: "veg", benefit: "Supports dopamine & serotonin pathways." },
          { name: "Lemon-Herb Chicken with Roasted Sweet Potato", tag: "Cortisol Balance", type: "nonveg", benefit: "Complex carbs + protein ease stress cravings gently." },
          { name: "Curd Rice with Pomegranate & Curry Leaves", tag: "Cooling & Probiotic", type: "veg", benefit: "Soothes nervous heat and afternoon restlessness." }
        ],
        dinner: [
          { name: "Warm Turmeric Milk (Haldi Doodh) + Light Khichdi", tag: "Sleep Support", type: "veg", benefit: "Curcumin + warm dairy tryptophan prepare body for rest." },
          { name: "Warm Chicken & Sweet Corn / Vegetable Soup", tag: "Soothing Amino Acids", type: "nonveg", benefit: "Glycine in warm broth lowers core stress tension." },
          { name: "Paneer & Steamed Broccoli Stir-Fry", tag: "Calcium + Magnesium", type: "veg", benefit: "Relaxing minerals for peaceful sleep." },
          { name: "Baked Fish with Garlic Herbs & Mashed Cauliflower", tag: "Light Recovery", type: "nonveg", benefit: "Nourishing without heavy digestion burden." },
          { name: "Chamomile Tea + Steamed Oats / Vegetable Dalia", tag: "Apigenin Calm", type: "veg", benefit: "Gently signals sleep onset." }
        ],
        fruits: [
          { name: "Banana", tag: "Vitamin B6 + Magnesium", type: "veg", benefit: "Helps convert tryptophan into feel-good serotonin." },
          { name: "Oranges & Kiwi", tag: "Cortisol-Lowering Vit C", type: "veg", benefit: "Vitamin C helps blunt physical cortisol spikes." },
          { name: "Blueberries", tag: "Brain Antioxidants", type: "veg", benefit: "Protects neurons under chronic mental load." },
          { name: "Cherries / Tart Berries", tag: "Natural Melatonin", type: "veg", benefit: "Supports deeper nighttime sleep recovery." },
          { name: "Avocado", tag: "B-Vitamins + Healthy Fat", type: "veg", benefit: "Nourishes nerve myelin and steady mood." }
        ],
        veg: [
          { name: "Dark Chocolate (70%+ Cocoa, 1–2 Squares)", tag: "Magnesium + Flavanols", type: "veg", benefit: "Boosts endorphins and calms stress hormones." },
          { name: "Walnuts & Pumpkin Seeds", tag: "Brain Fats + Zinc", type: "veg", benefit: "Linked with improved mood and mental clarity." },
          { name: "Chamomile & Tulsi (Holy Basil) Tea", tag: "Natural Adaptogen", type: "veg", benefit: "Lowers nervous tension without drowsiness." },
          { name: "Spinach & Swiss Chard", tag: "Folate + Magnesium", type: "veg", benefit: "Low magnesium worsens anxiety; greens replenish it." },
          { name: "Fermented Curd / Kefir / Buttermilk", tag: "Psychobiotic Gut", type: "veg", benefit: "90% of serotonin is made in a healthy gut." }
        ],
        nonVeg: [
          { name: "Fatty Fish (Salmon, Mackerel, Sardines)", tag: "Brain Omega-3", type: "nonveg", benefit: "Supports neurotransmitter fluidity and calmer mood." },
          { name: "Whole Eggs", tag: "B12 + Choline + Vit D", type: "nonveg", benefit: "Corrects common fatigue & low-mood nutrient gaps." },
          { name: "Chicken Breast / Lean Turkey", tag: "Tryptophan Rich", type: "nonveg", benefit: "Supplies amino acids for serotonin & melatonin." },
          { name: "Warm Chicken Bone Broth", tag: "Glycine Calm", type: "nonveg", benefit: "Calms gut lining and nervous system." },
          { name: "Lean Fish Tikka / Steamed Fish", tag: "Light B-Vitamin Fuel", type: "nonveg", benefit: "Easy energy without heavy post-meal slump." }
        ]
      }
    },

    acidity: {
      name: "Acidity & Gut Health",
      subtitle: "Soothing, Alkaline & Probiotic Care",
      badge: "GERD Relief & Microbiome Repair",
      overview: "Gentle, low-acid, non-spicy meals that calm stomach lining irritation, prevent reflux, and rebuild healthy gut bacteria.",
      medTimingTip: "Gut Tip: Eat dinner at least 2.5–3 hours before lying down, avoid tight waistbands after meals, and take prescribed PPI capsules (like Pan-D) 30–45 mins before breakfast.",
      foodsToLimit: [
        "Deep-fried pakoras, heavy red chili tadka, and sour pickles.",
        "Carbonated sodas, excess black coffee, and mint/chocolate right before bed.",
        "Raw onions/garlic late at night if prone to heartburn.",
        "Drinking large amounts of ice-cold water during meals."
      ],
      categories: {
        breakfast: [
          { name: "Oatmeal Cooked with Almond/Low-Fat Milk & Banana", tag: "Acid Buffer", type: "veg", benefit: "Oats absorb excess stomach acid gently." },
          { name: "Steamed Idli with Mild Coconut Chutney", tag: "Fermented & Mild", type: "veg", benefit: "Light, probiotic, and non-irritating." },
          { name: "Poached or Soft-Boiled Egg Whites with Plain Toast", tag: "Gentle Lean Protein", type: "nonveg", benefit: "Avoids heavy frying oil that relaxes the esophageal valve." },
          { name: "Vegetable Poha (Mild Spices, No Chili)", tag: "Easy Morning Fuel", type: "veg", benefit: "Soothes early morning acid build-up." },
          { name: "Scrambled Egg Whites with Steamed Zucchini", tag: "Low-Fat Protein", type: "nonveg", benefit: "Protein without grease-triggered reflux." }
        ],
        lunch: [
          { name: "Bottle Gourd (Lauki) Sabzi + Soft Phulka + Yellow Dal", tag: "Alkaline Cooling", type: "veg", benefit: "Lauki is naturally cooling and soothing on gastritis." },
          { name: "Steamed / Poached White Fish with Jeera Rice", tag: "Zero Heavy Masala", type: "nonveg", benefit: "Easy to digest within 2 hours without reflux." },
          { name: "Curd Rice with Grated Cucumber & Mild Tadka", tag: "Probiotic Cool", type: "veg", benefit: "Coats the stomach lining and restores flora." },
          { name: "Mild Boiled/Grilled Chicken with Mashed Carrot & Rice", tag: "Lean Non-Spicy", type: "nonveg", benefit: "Clean protein without acidic tomato-chili gravy." },
          { name: "Moong Dal Khichdi with Roasted Cumin & Buttermilk", tag: "Gut Classic", type: "veg", benefit: "Gold standard meal for sensitive digestion." }
        ],
        dinner: [
          { name: "Clear Vegetable & Moong Broth Soup", tag: "Early Light Meal", type: "veg", benefit: "Empties from stomach quickly before bedtime." },
          { name: "Clear Ginger-Chicken Soup (Mild Pepper)", tag: "Warm Soothing", type: "nonveg", benefit: "Ginger accelerates gastric emptying gently." },
          { name: "Steamed Sweet Potato & Mild Spinach Sabzi", tag: "Alkaline Fiber", type: "veg", benefit: "Naturally sweet, non-acidic evening carbs." },
          { name: "Baked Fish Fillet with Steamed Green Beans", tag: "Reflux-Safe", type: "nonveg", benefit: "Low-fat cooking prevents nighttime heartburn." },
          { name: "Soft Sabudana / Dalia Porridge with Fennel", tag: "Coating & Calm", type: "veg", benefit: "Fennel (saunf) relaxes gastric spasms." }
        ],
        fruits: [
          { name: "Ripe Banana", tag: "Natural Antacid", type: "veg", benefit: "Low acid and coats irritated stomach lining." },
          { name: "Melon / Muskmelon (Kharbuja)", tag: "pH ~6.1 Alkaline", type: "veg", benefit: "Hydrating and neutralizes stomach acidity." },
          { name: "Ripe Papaya", tag: "Papain Enzyme", type: "veg", benefit: "Aids protein breakdown and prevents bloating." },
          { name: "Steamed or Sweet Red Apple", tag: "Pectin Soother", type: "veg", benefit: "Pectin supports healthy bowel regularity." },
          { name: "Fresh Coconut Water & Tender Coconut", tag: "Instant Cooler", type: "veg", benefit: "Balances electrolytes and cools heartburn." }
        ],
        veg: [
          { name: "Fennel Seeds (Saunf) After Meals", tag: "Carminative Herb", type: "veg", benefit: "Eases gas, bloating, and acid burps." },
          { name: "Fresh Ginger (Small Amount)", tag: "Motility Booster", type: "veg", benefit: "Helps food move smoothly down the digestive tract." },
          { name: "Bottle Gourd (Lauki) & Ash Gourd (Petha)", tag: "Cooling Veggies", type: "veg", benefit: "High water + low acid soothe gastritis." },
          { name: "Fresh Homemade Buttermilk (Chaas) with Jeera", tag: "Natural Probiotic", type: "veg", benefit: "Lactic acid bacteria balance stomach comfort." },
          { name: "Aloe Vera Juice (Pure Food-Grade, Small Dose)", tag: "Mucosal Soother", type: "veg", benefit: "Calms mild esophageal irritation." }
        ],
        nonVeg: [
          { name: "Steamed / Poached White Fish (Rohu, Sole)", tag: "Ultra-Light Protein", type: "nonveg", benefit: "Low fat means minimal acid secretion." },
          { name: "Boiled or Poached Egg Whites", tag: "Gentle Amino Acids", type: "nonveg", benefit: "Easier on reflux than fried whole eggs." },
          { name: "Skinless Boiled / Herb-Baked Chicken Breast", tag: "Mild Lean Meat", type: "nonveg", benefit: "Prepare without heavy cream or chili." },
          { name: "Mild Chicken & Carrot Clear Broth", tag: "Gut Healing", type: "nonveg", benefit: "Provides soothing gelatin and hydration." },
          { name: "Lightly Grilled Fish with Fennel & Turmeric", tag: "Anti-Inflammatory", type: "nonveg", benefit: "Turmeric supports mucosal defense." }
        ]
      }
    }
  }
};
