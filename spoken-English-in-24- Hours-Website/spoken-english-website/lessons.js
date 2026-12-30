/* The lessons. Change text only inside the "quotes". See READ-ME-FIRST.txt. */
const LESSONS = [

/* ===== HOUR 1 ===== */
{
  "lvl": "Beginner",
  "title": "Greetings and Introducing Yourself",
  "te": "పలకరింపులు, మిమ్మల్ని మీరు పరిచయం చేసుకోవడం",
  "can": ["I can greet people and introduce myself.", "నేను ఇతరులను పలకరించి, నన్ను నేను పరిచయం చేసుకోగలను."],
  "learn": [
    "Start with a greeting. Then give your name and your place. Three short sentences are enough.",
    "ముందు పలకరించండి. తర్వాత మీ పేరు, మీ ఊరు చెప్పండి. మొదట్లో మూడు చిన్న వాక్యాలు చాలు."
  ],
  "formula": [
    ["Name", ["My name is", "+ name"], "My name is Ravi."],
    ["Place", ["I am from", "+ place"], "I am from Guntur."]
  ],
  "rows": [
    ["Good morning, sir.", "గుడ్ మార్నింగ్, సర్.", "శుభోదయం, సార్."],
    ["My name is Ravi.", "మై నేమ్ ఈజ్ రవి.", "నా పేరు రవి."],
    ["I am from Guntur.", "ఐ యామ్ ఫ్రమ్ గుంటూర్.", "మాది గుంటూరు."],
    ["How are you?", "హౌ ఆర్ యూ?", "మీరు ఎలా ఉన్నారు?"],
    ["I am fine, thank you.", "ఐ యామ్ ఫైన్, థ్యాంక్ యూ.", "నేను బాగున్నాను, థ్యాంక్స్."],
    ["Nice to meet you.", "నైస్ టు మీట్ యూ.", "మిమ్మల్ని కలవడం సంతోషంగా ఉంది."],
    ["See you tomorrow.", "సీ యూ టుమారో.", "రేపు కలుద్దాం."]
  ],
  "build": [
    ["Hello,", "Good morning,", "Good evening,"],
    ["I am"],
    ["Ravi.", "a student.", "from Guntur.", "happy to meet you."]
  ],
  "dlg": {"voices": {"Ravi": "male", "Sana": "female"}, 
    "scene": ["Two people meet in a training class.", "ఇద్దరు వ్యక్తులు ట్రైనింగ్ క్లాస్‌లో కలుస్తారు."],
    "turns": [
      ["Ravi", "Good morning! My name is Ravi.", "శుభోదయం! నా పేరు రవి."],
      [
        "Sana",
        "Hello, Ravi. I am Sana. Nice to meet you.",
        "హలో రవి గారు. నేను సనా. మిమ్మల్ని కలవడం సంతోషంగా ఉంది."
      ],
      ["Ravi", "Nice to meet you too. Where are you from?", "మిమ్మల్ని కలవడం నాకూ సంతోషంగా ఉంది. మీది ఏ ఊరు?"],
      ["Sana", "I am from Kurnool.", "మాది కర్నూలు."]
    ]
  },
  "mist": [
    [
      "Myself Ravi.",
      "I am Ravi. / My name is Ravi.",
      "Do not use ‘myself’ to give your name.",
      "పేరు చెప్పేటప్పుడు ‘Myself’ వాడకూడదు."
    ],
    [
      "What is your good name?",
      "What is your name?",
      "‘Good name’ is a direct translation from Indian languages.",
      "‘Good name’ అనేది మన భాషల నుంచి నేరుగా చేసిన అనువాదం."
    ]
  ],
  "quiz": [
    ["My name ___ Ravi.", ["am", "is", "are"], "is"],
    ["I ___ from Guntur.", ["are", "is", "am"], "am"],
    ["Someone says “Nice to meet you.” You say:", ["Good name.", "I am from Guntur.", "Nice to meet you too."], "Nice to meet you too."],
    ["Say in English: మీరు ఎలా ఉన్నారు?", null, "How are you?"],
    ["Say in English: రేపు కలుద్దాం.", null, "See you tomorrow."]
  ],
  "speak": [
    "Introduce yourself in 30 seconds.",
    "30 సెకన్లలో మిమ్మల్ని మీరు పరిచయం చేసుకోండి.",
    ["Good morning. My name is", "I am from", "I am a"]
  ]
},

/* ===== HOUR 2 ===== */
{
  "lvl": "Beginner",
  "title": "Am, Is, Are: Saying Who and How",
  "te": "Am, Is, Are తో వ్యక్తుల గురించి చెప్పడం",
  "can": ["I can describe people, jobs and feelings.", "వ్యక్తులు, వృత్తులు, భావాల గురించి చెప్పగలను."],
  "learn": [
    "In Telugu we can say ‘నేను టీచర్’ with no verb. In English the sentence needs am, is or are.",
    "తెలుగులో ‘నేను టీచర్’ అంటే సరిపోతుంది, క్రియ అవసరం లేదు. ఇంగ్లీష్‌లో మాత్రం am, is లేదా are తప్పనిసరి."
  ],
  "formula": [
    ["Positive", ["I am", "He / She / It is", "You / We / They are"], "She is a nurse."],
    ["Negative", ["am / is / are", "+ not"], "I am not tired."],
    ["Question", ["Am / Is / Are", "+ subject", "+ ... ?"], "Are you ready?"]
  ],
  "rows": [
    ["I am a teacher.", "ఐ యామ్ ఎ టీచర్.", "నేను టీచర్‌ని."],
    ["She is my sister.", "షీ ఈజ్ మై సిస్టర్.", "ఆమె మా అక్క / చెల్లెలు."],
    ["He is very busy today.", "హీ ఈజ్ వెరీ బిజీ టుడే.", "అతను ఈ రోజు చాలా బిజీగా ఉన్నాడు."],
    ["They are at home.", "దే ఆర్ ఎట్ హోమ్.", "వాళ్ళు ఇంట్లో ఉన్నారు."],
    ["I am not tired.", "ఐ యామ్ నాట్ టైర్డ్.", "నేను అలసిపోలేదు."],
    ["Are you ready?", "ఆర్ యూ రెడీ?", "మీరు సిద్ధంగా ఉన్నారా?"],
    ["It is very hot today.", "ఇట్ ఈజ్ వెరీ హాట్ టుడే.", "ఈ రోజు చాలా ఎండగా ఉంది."]
  ],
  "build": [["He is", "She is", "Ravi is"], ["at home", "very busy", "not well", "happy"], ["today.", "now."]],
  "dlg": {"voices": {"Kiran": "male", "Latha": "female"}, 
    "scene": ["Two friends talk on the phone.", "ఇద్దరు స్నేహితులు ఫోన్‌లో మాట్లాడుకుంటున్నారు."],
    "turns": [
      ["Kiran", "Hi, Latha. Are you at home?", "హాయ్ లతా. ఇంట్లో ఉన్నావా?"],
      ["Latha", "No, I am at the office. I am very busy.", "లేదు, ఆఫీసులో ఉన్నాను. చాలా బిజీగా ఉన్నాను."],
      ["Kiran", "Is your brother at home?", "మీ అన్నయ్య ఇంట్లో ఉన్నాడా?"],
      ["Latha", "Yes, he is.", "అవును, ఉన్నాడు."]
    ]
  },
  "mist": [
    ["He very busy.", "He is very busy.", "Do not drop ‘is’.", "‘is’ వదిలేయకూడదు."],
    [
      "They is at home.",
      "They are at home.",
      "Use ‘are’ with we, you and they.",
      "we, you, they తో ‘are’ వాడాలి."
    ]
  ],
  "quiz": [
    ["They ___ at home.", ["are", "is", "am"], "are"],
    ["She ___ my sister.", ["am", "is", "are"], "is"],
    ["___ you ready?", ["Are", "Is", "Am"], "Are"],
    ["Make it negative: I am tired.", null, "I am not tired."],
    ["Say in English: నేను టీచర్‌ని.", null, "I am a teacher."]
  ],
  "speak": [
    "Describe one family member.",
    "మీ కుటుంబంలో ఒకరి గురించి చెప్పండి.",
    ["This is my", "He / She is a", "He / She is very"]
  ]
},

/* ===== HOUR 3 ===== */
{
  "lvl": "Beginner",
  "title": "Have, Has, There Is, There Are",
  "te": "‘ఉంది / ఉన్నాయి’ని ఇంగ్లీష్‌లో చెప్పడం",
  "can": ["I can say what I have and what is around me.", "నా దగ్గర ఏముందో, నా చుట్టూ ఏముందో చెప్పగలను."],
  "learn": [
    "Telugu uses ‘ఉంది’ for both ideas. English uses have or has for what belongs to a person, and there is or there are for what is in a place.",
    "తెలుగులో రెండు సందర్భాలకూ ‘ఉంది’ అంటాం. ఇంగ్లీష్‌లో మన దగ్గర ఉన్నవాటికి have / has, ఒక చోట ఉన్నవాటికి there is / there are వాడతాం."
  ],
  "formula": [
    ["Belongs", ["I / You / We / They have", "He / She has"], "She has a car."],
    ["Place: one", ["There is", "+ one thing"], "There is a bank here."],
    ["Place: many", ["There are", "+ many things"], "There are ten rooms."]
  ],
  "rows": [
    ["I have two brothers.", "ఐ హ్యావ్ టూ బ్రదర్స్.", "నాకు ఇద్దరు అన్నదమ్ములు ఉన్నారు."],
    ["She has a new phone.", "షీ హ్యాజ్ ఎ న్యూ ఫోన్.", "ఆమె దగ్గర కొత్త ఫోన్ ఉంది."],
    ["I have a headache.", "ఐ హ్యావ్ ఎ హెడేక్.", "నాకు తలనొప్పిగా ఉంది."],
    ["I don't have time now.", "ఐ డోంట్ హ్యావ్ టైమ్ నౌ.", "నాకు ఇప్పుడు టైమ్ లేదు."],
    ["There is a bank near my house.", "దేర్ ఈజ్ ఎ బ్యాంక్ నియర్ మై హౌస్.", "మా ఇంటి దగ్గర ఒక బ్యాంకు ఉంది."],
    [
      "There are thirty students in the class.",
      "దేర్ ఆర్ థర్టీ స్టూడెంట్స్ ఇన్ ద క్లాస్.",
      "క్లాసులో ముప్పై మంది విద్యార్థులు ఉన్నారు."
    ],
    ["Is there a hotel here?", "ఈజ్ దేర్ ఎ హోటెల్ హియర్?", "ఇక్కడ హోటల్ ఏదైనా ఉందా?"]
  ],
  "build": [
    ["There is"],
    ["a bank", "a school", "a bus stop", "a hospital"],
    ["near my house.", "on this road.", "in our village."]
  ],
  "dlg": {"voices": {"Visitor": "male", "Ramya": "female"}, 
    "scene": ["A visitor asks about the area.", "ఒక కొత్త వ్యక్తి ఆ ప్రాంతం గురించి అడుగుతున్నారు."],
    "turns": [
      ["Visitor", "Excuse me. Is there an ATM near here?", "ఎక్స్‌క్యూజ్ మీ. ఇక్కడ దగ్గరలో ఏటీఎం ఉందా?"],
      ["Ramya", "Yes, there is one near the bus stop.", "ఉందండి, బస్ స్టాప్ దగ్గర ఒకటి ఉంది."],
      ["Visitor", "Are there any good hotels here?", "ఇక్కడ మంచి హోటళ్ళు ఏమైనా ఉన్నాయా?"],
      ["Ramya", "Yes, there are two on this road.", "ఉన్నాయండి, ఈ రోడ్డులో రెండు ఉన్నాయి."]
    ]
  },
  "mist": [
    [
      "I am having two brothers.",
      "I have two brothers.",
      "Use ‘have’, not ‘am having’, for family and belongings.",
      "బంధువులు, సొంత వస్తువుల గురించి ‘am having’ కాదు, ‘have’ వాడాలి."
    ],
    ["She have a car.", "She has a car.", "He, she and it take ‘has’.", "he, she, it తో ‘has’ వాడాలి."]
  ],
  "quiz": [
    ["He ___ a new bike.", ["have", "has", "is"], "has"],
    ["There ___ ten chairs in the room.", ["are", "is", "has"], "are"],
    ["I ___ a headache.", ["am", "has", "have"], "have"],
    ["Correct it: I am having one sister.", null, "I have one sister."],
    ["Say in English: ఇక్కడ హోటల్ ఏదైనా ఉందా?", null, "Is there a hotel here?"]
  ],
  "speak": [
    "Describe your room or your street.",
    "మీ గది లేదా మీ వీధి గురించి చెప్పండి.",
    ["In my street, there is", "There are", "I have"]
  ]
},

/* ===== HOUR 4 ===== */
{
  "lvl": "Beginner",
  "title": "My Daily Routine",
  "te": "నా దినచర్య (Simple Present)",
  "extra": "bridge",
  "can": ["I can talk about what I do every day.", "నేను రోజూ చేసే పనుల గురించి చెప్పగలను."],
  "learn": [
    "Use the simple present for habits. With he, she and it, add -s or -es to the verb.",
    "రోజూ చేసే పనులకు simple present వాడతాం. he, she, it తో క్రియకు -s లేదా -es చేర్చాలి."
  ],
  "formula": [
    ["I / You / We / They", ["subject", "+ verb"], "I drink tea."],
    ["He / She / It", ["subject", "+ verb + s / es"], "She drinks tea."]
  ],
  "rows": [
    ["I get up at six o'clock.", "ఐ గెట్ అప్ ఎట్ సిక్స్ ఓ క్లాక్.", "నేను ఆరు గంటలకు నిద్ర లేస్తాను."],
    ["I drink coffee in the morning.", "ఐ డ్రింక్ కాఫీ ఇన్ ద మార్నింగ్.", "నేను ఉదయం కాఫీ తాగుతాను."],
    ["She goes to the office by bus.", "షీ గోజ్ టు ది ఆఫీస్ బై బస్.", "ఆమె బస్సులో ఆఫీసుకు వెళ్తుంది."],
    [
      "My father reads the newspaper every day.",
      "మై ఫాదర్ రీడ్స్ ద న్యూస్‌పేపర్ ఎవ్రీ డే.",
      "మా నాన్న రోజూ పేపర్ చదువుతారు."
    ],
    ["We have dinner together.", "వీ హ్యావ్ డిన్నర్ టుగెదర్.", "మేము అందరం కలిసి రాత్రి భోజనం చేస్తాం."],
    ["I usually walk in the evening.", "ఐ యూజువల్లీ వాక్ ఇన్ ది ఈవినింగ్.", "నేను సాధారణంగా సాయంత్రం నడుస్తాను."],
    ["He works in a bank.", "హీ వర్క్స్ ఇన్ ఎ బ్యాంక్.", "అతను బ్యాంకులో పని చేస్తాడు."]
  ],
  "build": [
    ["I", "We", "They"],
    ["get up early", "speak English", "walk", "drink milk"],
    ["every day.", "in the morning.", "on Sundays."]
  ],
  "dlg": {"voices": {"Arun": "male", "Divya": "female"}, 
    "scene": ["Two new colleagues talk during a break.", "ఇద్దరు కొత్త సహోద్యోగులు విరామంలో మాట్లాడుకుంటున్నారు."],
    "turns": [
      ["Arun", "I get up at five every day.", "నేను రోజూ ఐదింటికి నిద్ర లేస్తాను."],
      ["Divya", "So early! What do you do in the morning?", "అంత తొందరగానా! ఉదయం ఏం చేస్తారు?"],
      ["Arun", "I walk for an hour. Then I have breakfast.", "గంటసేపు నడుస్తాను. తర్వాత టిఫిన్ చేస్తాను."],
      ["Divya", "My brother walks every day too.", "మా తమ్ముడు కూడా రోజూ నడుస్తాడు."]
    ]
  },
  "mist": [
    [
      "She go to the office.",
      "She goes to the office.",
      "He, she and it need -s or -es.",
      "he, she, it తో క్రియకు -s / -es చేర్చాలి."
    ],
    [
      "I am getting up at six daily.",
      "I get up at six every day.",
      "Use the simple present for habits.",
      "రోజూ చేసే పనులకు ‘am + -ing’ కాదు, simple present వాడాలి."
    ]
  ],
  "quiz": [
    ["My mother ___ coffee every morning.", ["drink", "drinking", "drinks"], "drinks"],
    ["We ___ dinner at nine.", ["have", "has", "having"], "have"],
    ["He ___ to college by bus.", ["go", "goes", "going"], "goes"],
    ["Put in order: early / I / up / get", null, "I get up early."],
    ["Say in English: అతను బ్యాంకులో పని చేస్తాడు.", null, "He works in a bank."]
  ],
  "speak": [
    "Describe your morning in five sentences.",
    "మీ ఉదయం ఎలా గడుస్తుందో ఐదు వాక్యాల్లో చెప్పండి.",
    ["I get up at", "Then I", "After that, I"]
  ]
},

/* ===== HOUR 5 ===== */
{
  "lvl": "Beginner",
  "title": "Saying No: Don't and Doesn't",
  "te": "Don't, Doesn't తో ‘కాదు / లేదు / చేయను’ చెప్పడం",
  "can": ["I can say what I do not do, like or know.", "నేను చేయనివి, నాకు నచ్చనివి, తెలియనివి చెప్పగలను."],
  "learn": [
    "Put don't or doesn't before the main verb. After doesn't, the verb has no -s.",
    "ప్రధాన క్రియకు ముందు don't లేదా doesn't పెట్టాలి. doesn't తర్వాత క్రియకు -s ఉండదు."
  ],
  "formula": [
    ["I / You / We / They", ["don't", "+ verb"], "I don't know."],
    ["He / She / It", ["doesn't", "+ verb"], "He doesn't know."]
  ],
  "rows": [
    ["I don't know.", "ఐ డోంట్ నో.", "నాకు తెలియదు."],
    ["I don't understand.", "ఐ డోంట్ అండర్‌స్టాండ్.", "నాకు అర్థం కావడం లేదు."],
    ["He doesn't eat meat.", "హీ డజంట్ ఈట్ మీట్.", "అతను మాంసం తినడు."],
    ["She doesn't like coffee.", "షీ డజంట్ లైక్ కాఫీ.", "ఆమెకు కాఫీ నచ్చదు."],
    ["We don't work on Sundays.", "వీ డోంట్ వర్క్ ఆన్ సండేస్.", "మేము ఆదివారాలు పని చేయం."],
    ["They don't live here.", "దే డోంట్ లివ్ హియర్.", "వాళ్ళు ఇక్కడ ఉండరు."],
    ["My phone doesn't work.", "మై ఫోన్ డజంట్ వర్క్.", "నా ఫోన్ పని చేయడం లేదు."]
  ],
  "build": [
    ["He doesn't", "She doesn't", "My brother doesn't"],
    ["like", "want", "need"],
    ["coffee.", "help.", "a new phone."]
  ],
  "dlg": {"voices": {"Host": "male", "Guest": "female"}, 
    "scene": ["At a friend's house.", "స్నేహితురాలి ఇంట్లో."],
    "turns": [
      ["Host", "Would you like some coffee?", "కాఫీ తాగుతావా?"],
      ["Guest", "No, thanks. I don't drink coffee.", "వద్దు, థ్యాంక్స్. నేను కాఫీ తాగను."],
      ["Host", "Does your husband drink coffee?", "మీ ఆయన కాఫీ తాగుతారా?"],
      ["Guest", "No, he doesn't. He likes tea.", "లేదు, తాగరు. ఆయనకు టీ ఇష్టం."]
    ]
  },
  "mist": [
    [
      "He doesn't goes.",
      "He doesn't go.",
      "The -s is already in ‘does’.",
      "does లోనే -s ఉంది కాబట్టి క్రియకు మళ్ళీ -s చేర్చకూడదు."
    ],
    ["I am not knowing.", "I don't know.", "‘Know’ is not used with -ing.", "know అనే క్రియను -ing తో వాడరు."]
  ],
  "quiz": [
    ["She ___ like tea.", ["doesn't", "don't", "isn't"], "doesn't"],
    ["They ___ live here.", ["doesn't", "don't", "aren't"], "don't"],
    ["He doesn't ___ English.", ["speaks", "speaking", "speak"], "speak"],
    ["Make it negative: I work on Sundays.", null, "I don't work on Sundays."],
    ["Say in English: నాకు అర్థం కావడం లేదు.", null, "I don't understand."]
  ],
  "speak": [
    "Say three things you don't do or don't like.",
    "మీరు చేయని లేదా మీకు నచ్చని మూడు విషయాలు చెప్పండి.",
    ["I don't like", "I don't", "My friend doesn't"]
  ]
},

/* ===== HOUR 6 ===== */
{
  "lvl": "Beginner",
  "title": "Asking Questions",
  "te": "ప్రశ్నలు అడగడం",
  "can": [
    "I can ask yes/no questions and wh- questions.",
    "అవును/కాదు ప్రశ్నలు, what, where, when లాంటి ప్రశ్నలు అడగగలను."
  ],
  "learn": ["Put the helping verb (do, does, am, is, are) before the subject. If am, is or are is the only verb, do not add do.", "ప్రశ్నలో కర్తకు ముందు సహాయక క్రియ (do, does, am, is, are) రావాలి. am, is, are తప్ప వేరే క్రియ లేకపోతే do చేర్చకూడదు."],
  "formula": [
    ["Yes / No", ["Do / Does", "+ subject", "+ verb ?"], "Do you speak Telugu?"],
    ["Wh-", ["What / Where / When ...", "+ do / does", "+ subject", "+ verb ?"], "Where do you live?"],
    ["Wh- with am / is / are", ["Why / Who / How ...", "+ am / is / are", "+ subject ?"], "Why are you late?"]
  ],
  "rows": [
    ["Do you speak Telugu?", "డూ యూ స్పీక్ తెలుగు?", "మీరు తెలుగు మాట్లాడతారా?"],
    ["Where do you live?", "వేర్ డూ యూ లివ్?", "మీరు ఎక్కడ ఉంటారు?"],
    ["What do you do?", "వాట్ డూ యూ డూ?", "మీరు ఏం చేస్తుంటారు? (ఉద్యోగం)"],
    ["When does the bus come?", "వెన్ డజ్ ద బస్ కమ్?", "బస్సు ఎప్పుడు వస్తుంది?"],
    ["Why are you late?", "వై ఆర్ యూ లేట్?", "మీరు ఎందుకు ఆలస్యంగా వచ్చారు?"],
    ["Who is that man?", "హూ ఈజ్ దట్ మ్యాన్?", "ఆ వ్యక్తి ఎవరు?"],
    ["How do you go to work?", "హౌ డూ యూ గో టు వర్క్?", "మీరు పనికి ఎలా వెళ్తారు?"]
  ],
  "build": [["When", "Where", "Why"], ["do you", "do they"], ["work?", "study?", "eat?"]],
  "dlg": {"voices": {"Imran": "male", "Padma": "female"}, 
    "scene": ["Two people talk on a train.", "రైలులో ఇద్దరు ప్రయాణికులు మాట్లాడుకుంటున్నారు."],
    "turns": [
      ["Imran", "Where do you live?", "మీరు ఎక్కడ ఉంటారు?"],
      ["Padma", "I live in Warangal. What do you do?", "నేను వరంగల్‌లో ఉంటాను. మీరు ఏం చేస్తుంటారు?"],
      [
        "Imran",
        "I work in a school. Do you have children?",
        "నేను ఒక స్కూల్లో పని చేస్తున్నాను. మీకు పిల్లలు ఉన్నారా?"
      ],
      ["Padma", "Yes, I have one daughter.", "ఉన్నారు, నాకు ఒక కూతురు."]
    ]
  },
  "mist": [
    ["Where you live?", "Where do you live?", "Do not drop ‘do’.", "‘do’ వదిలేయకూడదు."],
    [
      "What he wants?",
      "What does he want?",
      "Use ‘does’ and then the verb without -s.",
      "‘does’ వాడాలి, తర్వాత క్రియకు -s ఉండదు."
    ]
  ],
  "quiz": [
    ["Where ___ she work?", ["does", "do", "is"], "does"],
    ["What ___ you want?", ["do", "does", "are"], "do"],
    ["“___ does the bus come?” “At six.”", ["When", "Who", "Where"], "When"],
    ["Put in order: live / do / where / you", null, "Where do you live?"],
    ["Say in English: ఆ వ్యక్తి ఎవరు?", null, "Who is that man?"]
  ],
  "speak": [
    "Ask a partner or the mirror four questions.",
    "మీ పార్ట్‌నర్‌ను గానీ, అద్దంలో చూస్తూ గానీ నాలుగు ప్రశ్నలు అడగండి.",
    ["Where do you", "What do you", "Do you", "When do you"]
  ]
},

/* ===== HOUR 7 ===== */
{
  "lvl": "Beginner",
  "title": "What Is Happening Now?",
  "te": "ఇప్పుడు జరుగుతున్న పనులు (Present Continuous)",
  "can": ["I can say what people are doing now.", "ఇప్పుడు ఎవరు ఏం చేస్తున్నారో చెప్పగలను."],
  "learn": [
    "For an action happening now, use am, is or are with verb + ing. ‘నేను తింటున్నాను’ is ‘I am eating’.",
    "ఇప్పుడు జరుగుతున్న పనికి am / is / are + క్రియ + ing వాడతాం. ‘నేను తింటున్నాను’ అంటే ‘I am eating’."
  ],
  "formula": [
    ["Positive", ["am / is / are", "+ verb-ing"], "She is cooking."],
    ["Negative", ["am / is / are not", "+ verb-ing"], "I am not sleeping."],
    ["Question", ["Am / Is / Are", "+ subject", "+ verb-ing ?"], "Are you coming?"]
  ],
  "rows": [
    ["I am eating now.", "ఐ యామ్ ఈటింగ్ నౌ.", "నేను ఇప్పుడు తింటున్నాను."],
    ["She is talking on the phone.", "షీ ఈజ్ టాకింగ్ ఆన్ ద ఫోన్.", "ఆమె ఫోన్‌లో మాట్లాడుతోంది."],
    ["What are you doing?", "వాట్ ఆర్ యూ డూయింగ్?", "మీరు ఏం చేస్తున్నారు?"],
    ["I am waiting for you.", "ఐ యామ్ వెయిటింగ్ ఫర్ యూ.", "నేను మీ కోసం ఎదురు చూస్తున్నాను."],
    ["The children are playing outside.", "ద చిల్డ్రన్ ఆర్ ప్లేయింగ్ అవుట్‌సైడ్.", "పిల్లలు బయట ఆడుకుంటున్నారు."],
    ["It is raining.", "ఇట్ ఈజ్ రెయినింగ్.", "వాన పడుతోంది."],
    ["He is not listening.", "హీ ఈజ్ నాట్ లిజనింగ్.", "అతను వినడం లేదు."]
  ],
  "build": [["I am", "I am not"], ["working", "studying", "waiting"], ["now.", "at home.", "with my friends."]],
  "dlg": {"voices": {"Mother": "female", "Son": "male"}, 
    "scene": ["A mother calls her son.", "తల్లి కొడుక్కి ఫోన్ చేసింది."],
    "turns": [
      ["Mother", "What are you doing?", "ఏం చేస్తున్నావు?"],
      ["Son", "I am waiting for the bus.", "బస్సు కోసం ఎదురు చూస్తున్నాను."],
      ["Mother", "Is it raining there?", "అక్కడ వాన పడుతోందా?"],
      ["Son", "No, it isn't. I am coming home.", "లేదు. ఇంటికి వస్తున్నాను."]
    ]
  },
  "mist": [
    [
      "I eating now.",
      "I am eating now.",
      "The -ing form needs am, is or are.",
      "-ing రూపానికి ముందు am / is / are తప్పనిసరి."
    ],
    [
      "I am wanting tea.",
      "I want tea.",
      "Want, know, like and need usually do not take -ing.",
      "want, know, like, need లాంటి క్రియలకు సాధారణంగా -ing రాదు."
    ]
  ],
  "quiz": [
    ["She ___ cooking now.", ["am", "are", "is"], "is"],
    ["Look! The children are ___.", ["play", "plays", "playing"], "playing"],
    ["Which one is about now?", ["I am eating rice.", "I eat rice.", "I ate rice."], "I am eating rice."],
    ["Make a question: You are coming.", null, "Are you coming?"],
    ["Say in English: వాన పడుతోంది.", null, "It is raining."]
  ],
  "speak": [
    "Look around you. Say what is happening.",
    "మీ చుట్టూ చూడండి. ఏం జరుగుతోందో చెప్పండి.",
    ["I am", "My", "Outside, people are"]
  ]
},

/* ===== HOUR 8 ===== */
{
  "lvl": "Beginner",
  "title": "Yesterday: Talking About the Past",
  "te": "నిన్న జరిగిన విషయాలు (Simple Past)",
  "can": ["I can say what happened yesterday.", "నిన్న ఏం జరిగిందో చెప్పగలను."],
  "learn": [
    "Use the past form (V2) for a finished action: go becomes went, eat becomes ate. It is the same for every subject.",
    "ముగిసిన పనికి క్రియ యొక్క past రూపం (V2) వాడతాం: go – went, eat – ate. కర్త ఎవరైనా ఈ రూపం మారదు."
  ],
  "formula": [
    ["Action", ["subject", "+ V2"], "I went to the market."],
    ["State", ["I / He / She / It was", "You / We / They were"], "We were late."]
  ],
  "rows": [
    ["I went to Hyderabad yesterday.", "ఐ వెంట్ టు హైదరాబాద్ యెస్టర్‌డే.", "నేను నిన్న హైదరాబాద్ వెళ్ళాను."],
    ["She called me last night.", "షీ కాల్డ్ మీ లాస్ట్ నైట్.", "ఆమె నిన్న రాత్రి నాకు ఫోన్ చేసింది."],
    ["We ate biryani for lunch.", "వీ ఏట్ బిర్యానీ ఫర్ లంచ్.", "మేము మధ్యాహ్నం బిర్యానీ తిన్నాం."],
    [
      "He bought a new bike last week.",
      "హీ బాట్ ఎ న్యూ బైక్ లాస్ట్ వీక్.",
      "అతను పోయిన వారం కొత్త బైక్ కొన్నాడు."
    ],
    ["I was at home on Sunday.", "ఐ వాజ్ ఎట్ హోమ్ ఆన్ సండే.", "ఆదివారం నేను ఇంట్లోనే ఉన్నాను."],
    ["They were very happy.", "దే వర్ వెరీ హ్యాపీ.", "వాళ్ళు చాలా సంతోషంగా ఉన్నారు. (అప్పుడు)"],
    ["I met my teacher two days ago.", "ఐ మెట్ మై టీచర్ టూ డేస్ అగో.", "రెండు రోజుల క్రితం మా టీచర్‌ని కలిశాను."]
  ],
  "build": [
    ["I", "We", "My friends"],
    ["went to the temple", "watched a film", "played cricket"],
    ["yesterday.", "last week.", "on Sunday."]
  ],
  "dlg": {"voices": {"Neha": "female", "Vijay": "male"}, 
    "scene": ["Monday morning at the office.", "సోమవారం ఉదయం ఆఫీసులో."],
    "turns": [
      ["Neha", "How was your Sunday?", "ఆదివారం ఎలా గడిచింది?"],
      ["Vijay", "It was great. We went to Vizag.", "చాలా బాగా గడిచింది. మేము వైజాగ్ వెళ్ళాం."],
      ["Neha", "Nice! I was at home. I watched a film.", "బాగుంది! నేను ఇంట్లోనే ఉన్నాను. ఒక సినిమా చూశాను."],
      ["Vijay", "Was it good?", "అది బాగుందా?"]
    ]
  },
  "mist": [
    [
      "I goed to market.",
      "I went to the market.",
      "Some verbs have a special past form.",
      "కొన్ని క్రియలకు ప్రత్యేక past రూపం ఉంటుంది: go – went."
    ],
    [
      "Yesterday I go to Vizag.",
      "Yesterday I went to Vizag.",
      "‘Yesterday’ needs the past form.",
      "yesterday ఉంటే past రూపమే వాడాలి."
    ]
  ],
  "quiz": [
    ["I ___ to Vizag last week.", ["went", "go", "gone"], "went"],
    ["They ___ at home yesterday.", ["was", "were", "are"], "were"],
    ["She ___ a new phone last month.", ["buys", "buy", "bought"], "bought"],
    ["Change to yesterday: I eat rice.", null, "I ate rice yesterday."],
    ["Say in English: ఆదివారం నేను ఇంట్లోనే ఉన్నాను.", null, "I was at home on Sunday."]
  ],
  "speak": [
    "Tell the story of your yesterday.",
    "నిన్న మీ రోజు ఎలా గడిచిందో చెప్పండి.",
    ["Yesterday, I got up at", "I went to", "In the evening, I"]
  ]
},

/* ===== HOUR 9 ===== */
{
  "lvl": "Beginner",
  "title": "Did and Didn't",
  "te": "Did, Didn't తో గతం గురించి అడగడం, ‘చేయలేదు’ అని చెప్పడం",
  "can": ["I can ask about the past and say what did not happen.", "గతం గురించి అడగగలను, జరగని విషయాలు చెప్పగలను."],
  "learn": [
    "Did carries the past meaning. So the main verb goes back to its base form: did you go, not did you went.",
    "గతం అనే అర్థం did లోనే ఉంది. అందుకే తర్వాత వచ్చే క్రియ మూల రూపం (V1) లో ఉండాలి: did you go సరైనది, did you went తప్పు."
  ],
  "formula": [
    ["Negative", ["subject", "+ didn't", "+ V1"], "I didn't go."],
    ["Question", ["Did", "+ subject", "+ V1 ?"], "Did you eat?"],
    ["Wh-", ["What / Where ...", "+ did", "+ subject", "+ V1 ?"], "Where did you go?"]
  ],
  "rows": [
    ["Did you have lunch?", "డిడ్ యూ హ్యావ్ లంచ్?", "మీరు భోజనం చేశారా?"],
    ["I didn't see him.", "ఐ డిడంట్ సీ హిమ్.", "నేను అతన్ని చూడలేదు."],
    ["Where did you go yesterday?", "వేర్ డిడ్ యూ గో యెస్టర్‌డే?", "మీరు నిన్న ఎక్కడికి వెళ్ళారు?"],
    ["She didn't call me.", "షీ డిడంట్ కాల్ మీ.", "ఆమె నాకు ఫోన్ చేయలేదు."],
    ["What did he say?", "వాట్ డిడ్ హీ సే?", "అతను ఏం చెప్పాడు?"],
    ["When did they come?", "వెన్ డిడ్ దే కమ్?", "వాళ్ళు ఎప్పుడు వచ్చారు?"],
    ["I didn't sleep well.", "ఐ డిడంట్ స్లీప్ వెల్.", "నాకు సరిగ్గా నిద్ర పట్టలేదు."]
  ],
  "build": [
    ["Did you", "Did she", "Did they"],
    ["go to school", "call Ravi", "finish the work"],
    ["yesterday?", "on Monday?"]
  ],
  "dlg": {"voices": {"Anil": "male", "Farah": "female"}, 
    "scene": [
      "Two friends talk about a missed wedding.",
      "ఒక పెళ్ళికి రాకపోవడం గురించి ఇద్దరు స్నేహితులు మాట్లాడుకుంటున్నారు."
    ],
    "turns": [
      ["Anil", "Did you go to the wedding?", "పెళ్ళికి వెళ్ళావా?"],
      ["Farah", "No, I didn't. I was ill.", "లేదు, వెళ్ళలేదు. నాకు ఒంట్లో బాగాలేదు."],
      ["Anil", "Oh! Did you see a doctor?", "అయ్యో! డాక్టర్‌కి చూపించుకున్నావా?"],
      ["Farah", "Yes, I did. I am fine now.", "చూపించుకున్నాను. ఇప్పుడు బాగానే ఉన్నాను."]
    ]
  },
  "mist": [
    ["Did you went?", "Did you go?", "After ‘did’, use V1.", "did తర్వాత V1 మాత్రమే వాడాలి."],
    ["I didn't saw him.", "I didn't see him.", "After ‘didn't’, use V1.", "didn't తర్వాత కూడా V1 వాడాలి."]
  ],
  "quiz": [
    ["Did you ___ the film?", ["watching", "watched", "watch"], "watch"],
    ["She didn't ___ me.", ["called", "calls", "call"], "call"],
    ["Where ___ you go yesterday?", ["did", "do", "were"], "did"],
    ["Make it negative: I saw him.", null, "I didn't see him."],
    ["Say in English: అతను ఏం చెప్పాడు?", null, "What did he say?"]
  ],
  "speak": [
    "Ask five questions about someone's yesterday.",
    "ఒకరి నిన్నటి రోజు గురించి ఐదు ప్రశ్నలు అడగండి.",
    ["Did you", "Where did you", "What did you", "When did you", "Who did you"]
  ]
},

/* ===== HOUR 10 ===== */
{
  "lvl": "Beginner",
  "title": "Tomorrow: Plans and Promises",
  "te": "రేపటి ప్రణాళికలు, మాట ఇవ్వడం (Future)",
  "extra": "timeline",
  "can": ["I can talk about plans and make promises.", "నా ప్రణాళికలు చెప్పగలను, మాట ఇవ్వగలను."],
  "learn": [
    "Use going to for a plan you already have. Use will for a decision or promise you make now.",
    "ముందే అనుకున్న ప్రణాళికకు going to వాడండి. ఇప్పుడే తీసుకున్న నిర్ణయానికి, ఇచ్చే మాటకు will వాడండి."
  ],
  "formula": [
    ["Plan", ["am / is / are", "+ going to", "+ V1"], "I am going to buy a car."],
    ["Promise", ["will", "+ V1"], "I will call you."],
    ["Negative", ["won't", "+ V1"], "I won't forget."]
  ],
  "rows": [
    ["I will call you later.", "ఐ విల్ కాల్ యూ లేటర్.", "నేను మీకు తర్వాత ఫోన్ చేస్తాను."],
    [
      "I am going to start a new job.",
      "ఐ యామ్ గోయింగ్ టు స్టార్ట్ ఎ న్యూ జాబ్.",
      "నేను కొత్త ఉద్యోగంలో చేరబోతున్నాను."
    ],
    ["We are going to visit Tirupati.", "వీ ఆర్ గోయింగ్ టు విజిట్ తిరుపతి.", "మేము తిరుపతి వెళ్ళబోతున్నాం."],
    ["I won't be late.", "ఐ వోంట్ బీ లేట్.", "నేను ఆలస్యం చేయను."],
    ["What are you going to do?", "వాట్ ఆర్ యూ గోయింగ్ టు డూ?", "మీరు ఏం చేయబోతున్నారు?"],
    ["Will you help me?", "విల్ యూ హెల్ప్ మీ?", "నాకు సహాయం చేస్తారా?"],
    ["Don't worry. I will do it.", "డోంట్ వరీ. ఐ విల్ డూ ఇట్.", "కంగారు పడకండి. నేను చేస్తాను."]
  ],
  "build": [
    ["I will", "I won't", "I am going to"],
    ["call you", "meet Ravi", "start the work"],
    ["tomorrow.", "next week."]
  ],
  "dlg": {"voices": {"Teja": "male", "Swathi": "female"}, 
    "scene": ["Two friends plan the weekend.", "ఇద్దరు స్నేహితులు వారాంతం గురించి ప్లాన్ చేసుకుంటున్నారు."],
    "turns": [
      ["Teja", "What are you going to do on Sunday?", "ఆదివారం ఏం చేయబోతున్నావు?"],
      ["Swathi", "I am going to visit my aunt.", "మా అత్తయ్య వాళ్ళ ఇంటికి వెళ్ళబోతున్నాను."],
      ["Teja", "Will you come to my house in the evening?", "సాయంత్రం మా ఇంటికి వస్తావా?"],
      ["Swathi", "Yes, I will. I'll come at six.", "వస్తాను. ఆరింటికి వస్తాను."]
    ]
  },
  "mist": [
    ["I will going tomorrow.", "I will go tomorrow.", "After ‘will’, use V1.", "will తర్వాత V1 వాడాలి."],
    [
      "I going to buy a car.",
      "I am going to buy a car.",
      "‘Going to’ needs am, is or are.",
      "going to కు ముందు am / is / are తప్పనిసరి."
    ]
  ],
  "quiz": [
    ["I will ___ you tomorrow.", ["call", "calling", "called"], "call"],
    ["She ___ going to buy a house.", ["is", "will", "are"], "is"],
    ["Your friend's bag is heavy. You offer help:", ["I help you.", "I helped you.", "I will help you."], "I will help you."],
    ["Make it negative: I will be late.", null, "I won't be late."],
    ["Say in English: మీరు ఏం చేయబోతున్నారు?", null, "What are you going to do?"]
  ],
  "speak": [
    "Share your plan for next week.",
    "వచ్చే వారం మీ ప్లాన్ ఏమిటో చెప్పండి.",
    ["Next week, I am going to", "On Sunday, I will", "I won't"]
  ]
},

/* ===== HOUR 11 ===== */
{
  "lvl": "Beginner",
  "title": "Can, Could, May: Asking Politely",
  "te": "మర్యాదగా అడగడం, అనుమతి కోరడం",
  "extra": "ladder",
  "can": [
    "I can talk about ability, ask for help and ask permission.",
    "నాకు వచ్చిన పనులు చెప్పగలను, సహాయం, అనుమతి అడగగలను."
  ],
  "learn": [
    "Use can for ability. For requests, can is friendly and could is more polite. May I is good for formal permission.",
    "చేయగలను అని చెప్పడానికి can వాడతాం. ఏదైనా అడిగేటప్పుడు can స్నేహపూర్వకంగా, could మరింత మర్యాదగా ఉంటుంది. అధికారికంగా అనుమతి అడగడానికి May I బాగుంటుంది."
  ],
  "formula": [
    ["Ability", ["can / can't", "+ V1"], "I can swim."],
    ["Request", ["Could you", "+ V1", "+ please ?"], "Could you help me, please?"],
    ["Permission", ["May I / Can I", "+ V1 ?"], "May I come in?"]
  ],
  "rows": [
    ["I can drive a car.", "ఐ కెన్ డ్రైవ్ ఎ కార్.", "నేను కారు నడపగలను."],
    ["I can't hear you.", "ఐ కాంట్ హియర్ యూ.", "మీ మాట నాకు వినిపించడం లేదు."],
    ["Could you help me, please?", "కుడ్ యూ హెల్ప్ మీ, ప్లీజ్?", "దయచేసి నాకు కొంచెం సహాయం చేస్తారా?"],
    ["May I come in?", "మే ఐ కమ్ ఇన్?", "నేను లోపలికి రావచ్చా?"],
    ["Can I use your phone?", "కెన్ ఐ యూజ్ యువర్ ఫోన్?", "నేను మీ ఫోన్ వాడుకోవచ్చా?"],
    ["Could you say that again?", "కుడ్ యూ సే దట్ అగెన్?", "అది మళ్ళీ ఒకసారి చెప్తారా?"],
    ["You can sit here.", "యూ కెన్ సిట్ హియర్.", "మీరు ఇక్కడ కూర్చోవచ్చు."]
  ],
  "build": [["Can you", "Could you"], ["help me", "call me", "wait for me"], ["now, please?", "tomorrow, please?"]],
  "dlg": {"voices": {"Customer": "male", "Officer": "female"}, 
    "scene": ["At a bank counter.", "బ్యాంకు కౌంటర్ దగ్గర."],
    "turns": [
      ["Customer", "Excuse me. Could you help me, please?", "ఎక్స్‌క్యూజ్ మీ. కొంచెం సహాయం చేస్తారా?"],
      ["Officer", "Of course. What do you need?", "తప్పకుండా. మీకు ఏం కావాలి?"],
      ["Customer", "I want to open an account. Can I do it today?", "నేను ఖాతా తెరవాలి. ఈ రోజు తెరవొచ్చా?"],
      ["Officer", "Yes, you can. Please fill in this form.", "తెరవొచ్చండి. దయచేసి ఈ ఫారం నింపండి."]
    ]
  },
  "mist": [
    ["I can to swim.", "I can swim.", "There is no ‘to’ after can.", "can తర్వాత ‘to’ రాదు."],
    ["She cans drive.", "She can drive.", "‘Can’ never takes -s.", "can కు ఎప్పుడూ -s చేర్చకూడదు."]
  ],
  "quiz": [
    ["She can ___ English.", ["speak", "speaks", "to speak"], "speak"],
    ["Which is most polite?", ["Could you help me, please?", "Can you help me?", "Help me."], "Could you help me, please?"],
    ["___ I come in, sir?", ["Do", "Will", "May"], "May"],
    ["Correct it: I can to drive.", null, "I can drive."],
    ["Say in English: మీ మాట నాకు వినిపించడం లేదు.", null, "I can't hear you."]
  ],
  "speak": [
    "Say two things you can do. Make two polite requests.",
    "మీరు చేయగల రెండు పనులు చెప్పండి. మర్యాదగా రెండు విషయాలు అడగండి.",
    ["I can", "I can also", "Could you", "May I"]
  ]
},

/* ===== HOUR 12 ===== */
{
  "lvl": "Beginner",
  "title": "Checkpoint 1: Sounds and Revision",
  "te": "చెక్‌పాయింట్ 1: ఉచ్చారణ, పునశ్చరణ",
  "extra": "sounds",
  "can": [
    "I can say tricky sounds and use Hours 1 to 11 together.",
    "కష్టమైన శబ్దాలు పలకగలను, 1 నుంచి 11 గంటల పాఠాలను కలిపి వాడగలను."
  ],
  "learn": [
    "One wrong sound can change a word. Say each pair slowly, then faster. Record yourself and listen.",
    "ఒక్క శబ్దం మారినా పదం అర్థం మారిపోవచ్చు. ప్రతి జంటను ముందు నెమ్మదిగా, తర్వాత వేగంగా పలకండి. మీ గొంతు రికార్డ్ చేసి వినండి."
  ],
  "formula": [
    ["Now", ["am / is / are", "+ verb-ing"], "I am working."],
    ["Every day", ["V1 / V1 + s"], "She works."],
    ["Yesterday", ["V2 / didn't + V1"], "I worked. I didn't rest."],
    ["Tomorrow", ["will / going to", "+ V1"], "I will work."]
  ],
  "rows": [
    [
      "I live here. I will leave tomorrow.",
      "ఐ లివ్ హియర్. ఐ విల్ లీవ్ టుమారో.",
      "నేను ఇక్కడ ఉంటాను. రేపు వెళ్ళిపోతాను."
    ],
    ["She sells seven shirts.", "షీ సెల్స్ సెవెన్ షర్ట్స్.", "ఆమె ఏడు చొక్కాలు అమ్ముతుంది."],
    ["The zoo is very small.", "ద జూ ఈజ్ వెరీ స్మాల్.", "ఆ జూ చాలా చిన్నది."],
    ["Please sit in this seat.", "ప్లీజ్ సిట్ ఇన్ దిస్ సీట్.", "దయచేసి ఈ సీట్లో కూర్చోండి."],
    ["The school starts at eight.", "ద స్కూల్ స్టార్ట్స్ ఎట్ ఎయిట్.", "స్కూలు ఎనిమిదింటికి మొదలవుతుంది."],
    [
      "I walked and talked with my friend.",
      "ఐ వాక్ట్ అండ్ టాక్ట్ విత్ మై ఫ్రెండ్.",
      "నేను నా స్నేహితుడితో కలిసి నడుస్తూ మాట్లాడాను."
    ]
  ],
  "build": [
    ["I will", "I didn't", "I can"],
    ["call Ravi", "meet the manager", "go to the office"],
    ["on Monday.", "on Friday."]
  ],
  "dlg": {"voices": {"Mohan": "male", "Sunil": "male"}, 
    "scene": ["Meeting an old friend. Notice all four times.", "పాత స్నేహితుణ్ణి కలవడం. నాలుగు కాలాలనూ గమనించండి."],
    "turns": [
      ["Mohan", "Hi! What are you doing here?", "హాయ్! ఇక్కడ ఏం చేస్తున్నావు?"],
      ["Sunil", "I work here. I joined last month.", "నేను ఇక్కడే పని చేస్తున్నాను. పోయిన నెల చేరాను."],
      ["Mohan", "Great! Can we meet on Sunday?", "చాలా బాగుంది! ఆదివారం కలుద్దామా?"],
      ["Sunil", "Sure. I will call you.", "తప్పకుండా. నేను ఫోన్ చేస్తాను."]
    ]
  },
  "mist": [
    [
      "ఇస్కూల్ (is-school)",
      "school (స్కూల్)",
      "Do not add a vowel before ‘s’.",
      "‘s’ కు ముందు ‘ఇ’ శబ్దం చేర్చకూడదు."
    ],
    [
      "బస్సు, బుక్కు (bus-su, book-ku)",
      "bus, book (బస్, బుక్)",
      "Stop at the last consonant.",
      "చివరి హల్లు దగ్గరే ఆపాలి, ‘ఉ’ చేర్చకూడదు."
    ]
  ],
  "quiz": [
    ["Every day she ___ to work.", ["went", "goes", "is going"], "goes"],
    ["Yesterday I ___ TV.", ["watch", "will watch", "watched"], "watched"],
    ["Be quiet! The baby ___.", ["sleeps", "is sleeping", "slept"], "is sleeping"],
    ["Make a question: She lives in Nellore.", null, "Does she live in Nellore?"],
    ["Say in English: దయచేసి ఈ సీట్లో కూర్చోండి.", null, "Please sit in this seat."]
  ],
  "speak": [
    "Speak for one minute about yourself. Use now, every day, yesterday and tomorrow.",
    "మీ గురించి ఒక నిమిషం మాట్లాడండి. ఇప్పుడు, రోజూ, నిన్న, రేపు అనే నాలుగు కాలాలూ వాడండి.",
    ["I am", "Every day, I", "Yesterday, I", "Tomorrow, I will"]
  ]
},

/* ===== HOUR 13 ===== */
{
  "lvl": "Intermediate",
  "title": "At the Shop",
  "te": "షాపులో మాట్లాడటం",
  "can": ["I can ask prices, choose things and pay.", "ధర అడిగి, వస్తువులు ఎంచుకుని, డబ్బు చెల్లించగలను."],
  "learn": [
    "Use how much for a price or for things you cannot count. Use how many for things you can count. I'd like is a polite way to say I want.",
    "ధరకు, లెక్కపెట్టలేని వాటికి how much వాడతాం. లెక్కపెట్టగలిగే వాటికి how many వాడతాం. I want కంటే I'd like మర్యాదగా ఉంటుంది."
  ],
  "formula": [
    ["Price", ["How much", "+ is / are", "+ thing ?"], "How much is this shirt?"],
    ["Number", ["How many", "+ plural noun", "+ ... ?"], "How many bags do you need?"],
    ["Polite want", ["I'd like", "+ thing"], "I'd like a kilo of rice."]
  ],
  "rows": [
    ["How much is this?", "హౌ మచ్ ఈజ్ దిస్?", "ఇది ఎంత?"],
    ["I'd like two kilos of sugar.", "ఐడ్ లైక్ టూ కిలోస్ ఆఫ్ షుగర్.", "నాకు రెండు కిలోల పంచదార కావాలి."],
    ["Do you have a bigger size?", "డూ యూ హ్యావ్ ఎ బిగర్ సైజ్?", "ఇంకొంచెం పెద్ద సైజు ఉందా?"],
    ["It's too expensive.", "ఇట్స్ టూ ఎక్స్‌పెన్సివ్.", "ఇది మరీ ఖరీదుగా ఉంది."],
    ["Can you give me a discount?", "కెన్ యూ గివ్ మీ ఎ డిస్కౌంట్?", "కొంచెం తగ్గిస్తారా?"],
    ["Can I pay by UPI?", "కెన్ ఐ పే బై యూపీఐ?", "యూపీఐ ద్వారా చెల్లించవచ్చా?"],
    ["I'll take this one.", "ఐల్ టేక్ దిస్ వన్.", "నేను ఇది తీసుకుంటాను."]
  ],
  "build": [["I'd like", "I need"], ["a kilo of", "two kilos of", "some"], ["rice,", "sugar,", "tomatoes,"], ["please."]],
  "dlg": {"voices": {"Customer": "female", "Shopkeeper": "male"}, 
    "scene": ["In a clothes shop.", "బట్టల షాపులో."],
    "turns": [
      ["Customer", "How much is this shirt?", "ఈ చొక్కా ఎంత?"],
      ["Shopkeeper", "It's eight hundred rupees.", "ఎనిమిది వందల రూపాయలండి."],
      ["Customer", "It's a little expensive. Can you give me a discount?", "కొంచెం ఎక్కువగా ఉంది. తగ్గిస్తారా?"],
      ["Shopkeeper", "You can have it for seven hundred.", "ఏడు వందలకు తీసుకోండి."],
      ["Customer", "All right. I'll take it.", "సరే. తీసుకుంటాను."]
    ]
  },
  "mist": [
    ["How much bags?", "How many bags?", "We can count bags.", "సంచులను లెక్కపెట్టవచ్చు కాబట్టి how many వాడాలి."],
    ["How much cost is this?", "How much is this?", "Do not add ‘cost’ after ‘how much’.", "‘how much’ తర్వాత ‘cost’ చేర్చకూడదు."]
  ],
  "quiz": [
    ["How ___ is this bag?", ["many", "much", "more"], "much"],
    ["How ___ eggs do you need?", ["much", "many", "more"], "many"],
    ["Which is most polite?", ["I'd like some water, please.", "I want water.", "Give me water."], "I'd like some water, please."],
    ["You decide to buy it. Say: I'll ___ this one.", null, "take"],
    ["Say in English: ఇంకొంచెం పెద్ద సైజు ఉందా?", null, "Do you have a bigger size?"]
  ],
  "speak": [
    "Act out a shop. Play both people.",
    "షాపు సన్నివేశాన్ని నటించండి. ఇద్దరి పాత్రలూ మీరే చేయండి.",
    ["Excuse me, how much is", "Do you have", "I'll take"]
  ]
},

/* ===== HOUR 14 ===== */
{
  "lvl": "Intermediate",
  "title": "Travel and Directions",
  "te": "ప్రయాణం, దారి అడగడం",
  "can": ["I can ask the way and give simple directions.", "దారి అడగగలను, సులభంగా దారి చెప్పగలను."],
  "learn": [
    "For directions, start with the verb: go, turn, take, cross. Use in, on and at for places: in a city, on a road, at a bus stop.",
    "దారి చెప్పేటప్పుడు వాక్యాన్ని క్రియతోనే మొదలుపెట్టండి: go, turn, take, cross. స్థలాలకు in, on, at వాడతాం: in a city, on a road, at a bus stop."
  ],
  "formula": [
    ["Ask", ["How do I get to", "+ place ?"], "How do I get to the station?"],
    ["Tell", ["Go / Turn / Take / Cross", "+ ..."], "Turn left at the signal."]
  ],
  "rows": [
    [
      "How do I get to the railway station?",
      "హౌ డూ ఐ గెట్ టు ద రైల్వే స్టేషన్?",
      "రైల్వే స్టేషన్‌కి ఎలా వెళ్ళాలి?"
    ],
    ["Go straight and turn left.", "గో స్ట్రెయిట్ అండ్ టర్న్ లెఫ్ట్.", "నేరుగా వెళ్ళి ఎడమ వైపు తిరగండి."],
    ["It's opposite the bank.", "ఇట్స్ ఆపొజిట్ ద బ్యాంక్.", "అది బ్యాంకుకు ఎదురుగా ఉంది."],
    ["How far is it?", "హౌ ఫార్ ఈజ్ ఇట్?", "ఎంత దూరం ఉంటుంది?"],
    ["It takes ten minutes on foot.", "ఇట్ టేక్స్ టెన్ మినిట్స్ ఆన్ ఫుట్.", "నడిచి వెళ్తే పది నిమిషాలు పడుతుంది."],
    ["Does this bus go to Vijayawada?", "డజ్ దిస్ బస్ గో టు విజయవాడ?", "ఈ బస్సు విజయవాడ వెళ్తుందా?"],
    ["One ticket to Nellore, please.", "వన్ టికెట్ టు నెల్లూర్, ప్లీజ్.", "నెల్లూరుకు ఒక టికెట్ ఇవ్వండి."]
  ],
  "build": [["How do I get to", "How far is"], ["the bus stand?", "the station?", "the hospital?", "the airport?"]],
  "dlg": {"voices": {"Traveller": "female", "Local": "male"}, 
    "scene": ["On the street.", "రోడ్డు మీద."],
    "turns": [
      ["Traveller", "Excuse me. How do I get to the bus stand?", "ఎక్స్‌క్యూజ్ మీ. బస్టాండ్‌కి ఎలా వెళ్ళాలి?"],
      ["Local", "Go straight and turn right at the signal.", "నేరుగా వెళ్ళి సిగ్నల్ దగ్గర కుడి వైపు తిరగండి."],
      ["Traveller", "Is it far?", "దూరమా?"],
      ["Local", "No, it's a five-minute walk.", "కాదు, ఐదు నిమిషాల నడక అంతే."],
      ["Traveller", "Thank you so much.", "చాలా థ్యాంక్స్ అండి."]
    ]
  },
  "mist": [
    [
      "I am in the bus stop.",
      "I am at the bus stop.",
      "Use ‘at’ for a point.",
      "ఒక నిర్దిష్ట చోటుకు ‘at’ వాడాలి."
    ],
    [
      "I went by walk.",
      "I walked. / I went on foot.",
      "We do not say ‘by walk’.",
      "‘by walk’ అనరు. walked లేదా on foot అనాలి."
    ]
  ],
  "quiz": [
    ["I am waiting ___ the bus stop.", ["in", "on", "at"], "at"],
    ["She lives ___ Hyderabad.", ["on", "at", "in"], "in"],
    ["Turn left ___ the signal.", ["at", "in", "to"], "at"],
    ["Correct it: I go to college by walk.", null, "I walk to college. / I go to college on foot."],
    ["Say in English: ఎంత దూరం ఉంటుంది?", null, "How far is it?"]
  ],
  "speak": [
    "Give directions from your house to the nearest bus stop.",
    "మీ ఇంటి నుంచి దగ్గరలోని బస్ స్టాప్‌కు దారి చెప్పండి.",
    ["Go straight and", "Turn left / right at", "It's near / opposite"]
  ]
},

/* ===== HOUR 15 ===== */
{
  "lvl": "Intermediate",
  "title": "Speaking on the Phone",
  "te": "ఫోన్‌లో మాట్లాడటం",
  "can": [
    "I can make a call, take a message and end politely.",
    "ఫోన్ చేసి మాట్లాడగలను, సందేశం తీసుకోగలను, మర్యాదగా ముగించగలను."
  ],
  "learn": [
    "On the phone we say This is Ravi, not I am Ravi. Learn the phrases as ready-made blocks.",
    "ఫోన్‌లో సాధారణంగా I am Ravi అనరు, This is Ravi అంటారు. ఈ వాక్యాలను యథాతథంగా గుర్తుపెట్టుకోండి."
  ],
  "formula": [
    ["Open", ["Hello, this is", "+ name"], "Hello, this is Ravi."],
    ["Ask", ["May I speak to", "+ name ?"], "May I speak to Ms Rao?"],
    ["Close", ["Thank you for", "+ verb-ing"], "Thank you for calling."]
  ],
  "rows": [
    ["Hello, this is Ravi speaking.", "హలో, దిస్ ఈజ్ రవి స్పీకింగ్.", "హలో, నేను రవిని మాట్లాడుతున్నాను."],
    ["May I speak to Mr Rao?", "మే ఐ స్పీక్ టు మిస్టర్ రావు?", "రావు గారితో మాట్లాడవచ్చా?"],
    ["Who's calling, please?", "హూజ్ కాలింగ్, ప్లీజ్?", "ఎవరు మాట్లాడుతున్నారండి?"],
    ["Please hold on for a moment.", "ప్లీజ్ హోల్డ్ ఆన్ ఫర్ ఎ మోమెంట్.", "దయచేసి ఒక్క క్షణం లైన్‌లో ఉండండి."],
    ["The line is not clear.", "ద లైన్ ఈజ్ నాట్ క్లియర్.", "మాట స్పష్టంగా వినిపించడం లేదు."],
    ["Can I take a message?", "కెన్ ఐ టేక్ ఎ మెసేజ్?", "ఏమైనా చెప్పమంటారా?"],
    [
      "I'll call you back in ten minutes.",
      "ఐల్ కాల్ యూ బ్యాక్ ఇన్ టెన్ మినిట్స్.",
      "పది నిమిషాల్లో నేనే మళ్ళీ ఫోన్ చేస్తాను."
    ]
  ],
  "build": [["May I speak to", "Can I speak to"], ["Mr Rao,", "Ms Lakshmi,", "the manager,"], ["please?"]],
  "dlg": {"voices": {"Receptionist": "female", "Ravi": "male"}, 
    "scene": ["Calling an office.", "ఒక ఆఫీసుకు ఫోన్ చేయడం."],
    "turns": [
      ["Receptionist", "Good morning. How can I help you?", "శుభోదయం. మీకు ఎలా సహాయపడగలను?"],
      ["Ravi", "This is Ravi. May I speak to Ms Lakshmi?", "నేను రవిని. లక్ష్మి గారితో మాట్లాడవచ్చా?"],
      ["Receptionist", "She is in a meeting. Can I take a message?", "ఆవిడ మీటింగ్‌లో ఉన్నారు. ఏమైనా చెప్పమంటారా?"],
      ["Ravi", "Please ask her to call me back.", "నాకు తిరిగి ఫోన్ చేయమని చెప్పండి."],
      ["Receptionist", "Sure. Thank you for calling.", "తప్పకుండా. ఫోన్ చేసినందుకు థ్యాంక్స్."]
    ]
  },
  "mist": [
    ["I will call to you.", "I will call you.", "There is no ‘to’ after call.", "call తర్వాత ‘to’ రాదు."],
    [
      "Tell me, who are you?",
      "Who's calling, please?",
      "The first sounds rude on the phone.",
      "ఫోన్‌లో మొదటి వాక్యం అమర్యాదగా వినిపిస్తుంది."
    ]
  ],
  "quiz": [
    ["On the phone: “Hello, ___ is Ravi.”", ["I", "this", "he"], "this"],
    ["Please ___ on for a moment.", ["call", "take", "hold"], "hold"],
    ["Can I ___ a message?", ["take", "say", "make"], "take"],
    ["Correct it: I will call to you tomorrow.", null, "I will call you tomorrow."],
    ["Say in English: మాట స్పష్టంగా వినిపించడం లేదు.", null, "The line is not clear."]
  ],
  "speak": [
    "Practise a full call. Say hello, ask, leave a message and close.",
    "పూర్తి ఫోన్ కాల్ సాధన చేయండి: పలకరించండి, అడగండి, సందేశం చెప్పండి, ముగించండి.",
    ["Hello, this is", "May I speak to", "Please ask him / her to", "Thank you"]
  ]
},

/* ===== HOUR 16 ===== */
{
  "lvl": "Intermediate",
  "title": "Have You Ever? Present Perfect",
  "te": "ఇప్పటికే చేసిన పనులు, అనుభవాలు (Present Perfect)",
  "can": [
    "I can talk about finished work, experience and how long.",
    "పూర్తయిన పనులు, అనుభవాలు, ఎంతకాలంగా అనేది చెప్పగలను."
  ],
  "learn": [
    "Use have or has with V3 when the result matters now and you do not say exactly when. With yesterday or last week, use the simple past.",
    "పని ఎప్పుడు జరిగిందో కచ్చితంగా చెప్పకుండా, దాని ఫలితం ఇప్పుడు ముఖ్యమైనప్పుడు have / has + V3 వాడతాం. yesterday, last week లాంటివి ఉంటే simple past వాడాలి."
  ],
  "formula": [
    ["Positive", ["have / has", "+ V3"], "I have finished."],
    ["Question", ["Have you ever", "+ V3 ?"], "Have you ever seen the sea?"],
    ["How long", ["since + starting point", "for + length of time"], "since 2020, for five years"]
  ],
  "rows": [
    ["I have finished my work.", "ఐ హ్యావ్ ఫినిష్డ్ మై వర్క్.", "నేను నా పని పూర్తి చేశాను."],
    ["She has already left.", "షీ హ్యాజ్ ఆల్రెడీ లెఫ్ట్.", "ఆమె ఇప్పటికే వెళ్ళిపోయింది."],
    ["Have you ever been to Delhi?", "హ్యావ్ యూ ఎవర్ బీన్ టు ఢిల్లీ?", "మీరు ఎప్పుడైనా ఢిల్లీ వెళ్ళారా?"],
    ["I have never eaten sushi.", "ఐ హ్యావ్ నెవర్ ఈటెన్ సుషీ.", "నేను ఎప్పుడూ సుషీ తినలేదు."],
    [
      "I have lived here for ten years.",
      "ఐ హ్యావ్ లివ్డ్ హియర్ ఫర్ టెన్ ఇయర్స్.",
      "నేను పదేళ్ళుగా ఇక్కడే ఉంటున్నాను."
    ],
    [
      "He has worked here since 2020.",
      "హీ హ్యాజ్ వర్క్ట్ హియర్ సిన్స్ ట్వెంటీ ట్వెంటీ.",
      "అతను 2020 నుంచి ఇక్కడ పని చేస్తున్నాడు."
    ],
    ["They haven't come yet.", "దే హ్యావంట్ కమ్ యెట్.", "వాళ్ళు ఇంకా రాలేదు."]
  ],
  "build": [
    ["I have", "We have", "They have"],
    ["already", "just"],
    ["finished the work.", "had lunch.", "paid the bill."]
  ],
  "dlg": {"voices": {"Manager": "male", "Priya": "female"}, 
    "scene": ["A manager checks the work.", "మేనేజర్ పని ఎంతవరకు వచ్చిందో చూస్తున్నారు."],
    "turns": [
      ["Manager", "Have you finished the report?", "రిపోర్ట్ పూర్తి చేశారా?"],
      ["Priya", "Yes, I have. I finished it this morning.", "పూర్తి చేశానండి. ఈ రోజు ఉదయమే ముగించాను."],
      ["Manager", "Has Suresh sent the email?", "సురేష్ ఈమెయిల్ పంపారా?"],
      ["Priya", "No, he hasn't sent it yet.", "లేదండి, ఇంకా పంపలేదు."]
    ]
  },
  "mist": [
    [
      "I have seen him yesterday.",
      "I saw him yesterday.",
      "With ‘yesterday’, use the simple past.",
      "yesterday ఉంటే have + V3 కాదు, V2 వాడాలి."
    ],
    [
      "I am working here since 2020.",
      "I have worked here since 2020. / I have been working here since 2020.",
      "Use have + V3 or have been + -ing with ‘since’.",
      "since ఉంటే ‘am working’ కాదు, have worked లేదా have been working వాడాలి."
    ]
  ],
  "quiz": [
    ["I have ___ my lunch.", ["finish", "finished", "finishing"], "finished"],
    ["She has lived here ___ five years.", ["since", "for", "from"], "for"],
    ["He has worked here ___ 2019.", ["for", "since", "from"], "since"],
    ["Correct it: I have met him yesterday.", null, "I met him yesterday."],
    ["Say in English: వాళ్ళు ఇంకా రాలేదు.", null, "They haven't come yet."]
  ],
  "speak": [
    "Talk about your experiences.",
    "మీ అనుభవాల గురించి చెప్పండి.",
    ["I have been to", "I have never", "I have lived in ... for"]
  ]
},

/* ===== HOUR 17 ===== */
{
  "lvl": "Intermediate",
  "title": "Health and Advice",
  "te": "ఆరోగ్యం, సలహాలు (should, must, have to)",
  "can": ["I can explain a health problem and give advice.", "ఆరోగ్య సమస్య చెప్పగలను, సలహా ఇవ్వగలను."],
  "learn": [
    "Use should for advice, must for strong need, and have to for something you are required to do. Don't have to means it is not necessary.",
    "సలహాకు should, తప్పనిసరి అని గట్టిగా చెప్పడానికి must, చేయాల్సిన బాధ్యతకు have to వాడతాం. don't have to అంటే ‘అవసరం లేదు’ అని."
  ],
  "formula": [
    ["Advice", ["should / shouldn't", "+ V1"], "You should rest."],
    ["Strong need", ["must", "+ V1"], "You must take this."],
    ["Duty", ["have to / has to", "+ V1"], "I have to go."]
  ],
  "rows": [
    [
      "I have had a fever since yesterday.",
      "ఐ హ్యావ్ హ్యాడ్ ఎ ఫీవర్ సిన్స్ యెస్టర్‌డే.",
      "నాకు నిన్నటి నుంచి జ్వరంగా ఉంది."
    ],
    ["My stomach hurts.", "మై స్టమక్ హర్ట్స్.", "నాకు కడుపు నొప్పిగా ఉంది."],
    ["You should see a doctor.", "యూ షుడ్ సీ ఎ డాక్టర్.", "మీరు డాక్టర్‌కి చూపించుకోవాలి."],
    ["You must get some rest.", "యూ మస్ట్ గెట్ సమ్ రెస్ట్.", "మీరు తప్పకుండా విశ్రాంతి తీసుకోవాలి."],
    ["You shouldn't skip breakfast.", "యూ షుడంట్ స్కిప్ బ్రేక్‌ఫాస్ట్.", "మీరు ఉదయం టిఫిన్ మానేయకూడదు."],
    ["I have to go now.", "ఐ హ్యావ్ టు గో నౌ.", "నేను ఇప్పుడు వెళ్ళాలి."],
    ["You don't have to worry.", "యూ డోంట్ హ్యావ్ టు వరీ.", "మీరు కంగారు పడాల్సిన అవసరం లేదు."]
  ],
  "build": [
    ["You should", "You must", "You have to"],
    ["get some rest", "drink water", "see a doctor"],
    ["today.", "now."]
  ],
  "dlg": {"voices": {"Doctor": "female", "Patient": "male"}, 
    "scene": ["At a clinic.", "క్లినిక్‌లో."],
    "turns": [
      ["Doctor", "What's the problem?", "ఏమిటి సమస్య?"],
      ["Patient", "I have a fever and a headache.", "జ్వరం, తలనొప్పి ఉన్నాయండి."],
      ["Doctor", "How long have you had the fever?", "జ్వరం ఎప్పటి నుంచి ఉంది?"],
      ["Patient", "For two days.", "రెండు రోజుల నుంచి."],
      ["Doctor", "You should rest and drink plenty of water.", "విశ్రాంతి తీసుకోవాలి, నీళ్ళు బాగా తాగాలి."]
    ]
  },
  "mist": [
    ["You should to rest.", "You should rest.", "There is no ‘to’ after should.", "should తర్వాత ‘to’ రాదు."],
    [
      "I am suffering with fever.",
      "I have a fever.",
      "‘I have a fever’ is simple and natural.",
      "‘I have a fever’ అనడం సులభం, సహజం."
    ]
  ],
  "quiz": [
    ["You ___ see a doctor. (advice)", ["don't have to", "shouldn't", "should"], "should"],
    ["Tomorrow is a holiday. You ___ go to school.", ["must", "don't have to", "have to"], "don't have to"],
    ["She ___ to go now.", ["have", "has", "must"], "has"],
    ["Correct it: You should to drink water.", null, "You should drink water."],
    ["Say in English: నాకు కడుపు నొప్పిగా ఉంది.", null, "My stomach hurts."]
  ],
  "speak": [
    "A friend cannot sleep well. Give advice.",
    "మీ స్నేహితుడికి సరిగ్గా నిద్ర పట్టడం లేదు. సలహా ఇవ్వండి.",
    ["You should", "You shouldn't", "You don't have to"]
  ]
},

/* ===== HOUR 18 ===== */
{
  "lvl": "Intermediate",
  "title": "English at Work",
  "te": "ఆఫీసులో ఇంగ్లీష్",
  "can": ["I can speak politely with managers and colleagues.", "మేనేజర్లతో, సహోద్యోగులతో మర్యాదగా మాట్లాడగలను."],
  "learn": [
    "At work, soft words help. Say I'm afraid before bad news and Could we before a suggestion.",
    "ఆఫీసులో మృదువైన మాటలు ఉపయోగపడతాయి. ఇబ్బందికరమైన విషయం చెప్పే ముందు I'm afraid, సూచన చేసేటప్పుడు Could we అనండి."
  ],
  "formula": [
    ["Bad news", ["I'm afraid", "+ sentence"], "I'm afraid I'll be late."],
    ["Suggest", ["Could we", "+ V1 ?"], "Could we meet at four?"],
    ["Ask", ["Would you mind", "+ verb-ing ?"], "Would you mind waiting?"]
  ],
  "rows": [
    ["Could we meet at four o'clock?", "కుడ్ వీ మీట్ ఎట్ ఫోర్ ఓ క్లాక్?", "మనం నాలుగు గంటలకు కలుద్దామా?"],
    ["I'm afraid I'll be late.", "ఐమ్ అఫ్రెయిడ్ ఐల్ బీ లేట్.", "క్షమించండి, నాకు ఆలస్యం అయ్యేలా ఉంది."],
    ["Could I take leave tomorrow?", "కుడ్ ఐ టేక్ లీవ్ టుమారో?", "రేపు నేను సెలవు తీసుకోవచ్చా?"],
    ["I'll send it by this evening.", "ఐల్ సెండ్ ఇట్ బై దిస్ ఈవినింగ్.", "సాయంత్రం లోపు పంపిస్తాను."],
    ["Would you mind checking this?", "వుడ్ యూ మైండ్ చెకింగ్ దిస్?", "మీకు ఇబ్బంది లేకపోతే ఇది ఒకసారి చూస్తారా?"],
    ["I need two more days.", "ఐ నీడ్ టూ మోర్ డేస్.", "నాకు ఇంకో రెండు రోజులు కావాలి."],
    ["Thank you for your help.", "థ్యాంక్ యూ ఫర్ యువర్ హెల్ప్.", "మీ సహాయానికి ధన్యవాదాలు."]
  ],
  "build": [
    ["Could you", "Can you"],
    ["send the file", "check the report", "call the client"],
    ["by this evening?", "before lunch?", "today?"]
  ],
  "dlg": {"voices": {"Employee": "male", "Manager": "female"}, 
    "scene": ["Asking for leave.", "సెలవు అడగడం."],
    "turns": [
      ["Employee", "Good morning, ma'am. Do you have a minute?", "శుభోదయం మేడమ్. ఒక్క నిమిషం మాట్లాడవచ్చా?"],
      ["Manager", "Yes, please come in.", "రండి, లోపలికి రండి."],
      [
        "Employee",
        "Could I take leave on Friday? I have a family function.",
        "శుక్రవారం సెలవు తీసుకోవచ్చా? మా ఇంట్లో ఫంక్షన్ ఉంది."
      ],
      ["Manager", "All right. Please finish the report before that.", "సరే. అంతకు ముందే రిపోర్ట్ పూర్తి చేయండి."],
      ["Employee", "Sure, ma'am. Thank you.", "తప్పకుండా మేడమ్. థ్యాంక్యూ."]
    ]
  },
  "mist": [
    [
      "Please revert back.",
      "Please reply.",
      "‘Reply’ is clear to everyone.",
      "‘జవాబు ఇవ్వండి’ అనడానికి reply అంటే అందరికీ అర్థమవుతుంది."
    ],
    [
      "Let us discuss about the plan.",
      "Let us discuss the plan.",
      "There is no ‘about’ after discuss.",
      "discuss తర్వాత ‘about’ రాదు."
    ]
  ],
  "quiz": [
    ["Would you mind ___ the door?", ["opening", "open", "to open"], "opening"],
    ["Which is best for bad news?", ["File not ready.", "I'm afraid the file isn't ready.", "No file."], "I'm afraid the file isn't ready."],
    ["I'll finish it ___ this evening.", ["since", "by", "for"], "by"],
    ["Correct it: We discussed about the problem.", null, "We discussed the problem."],
    ["Say in English: మీ సహాయానికి ధన్యవాదాలు.", null, "Thank you for your help."]
  ],
  "speak": [
    "Ask your manager for leave politely.",
    "మీ మేనేజర్‌ను మర్యాదగా సెలవు అడగండి.",
    ["Good morning. Do you have", "Could I take leave on", "I have", "Thank you"]
  ]
},

/* ===== HOUR 19 ===== */
{
  "lvl": "Intermediate",
  "title": "Joining Ideas: Because, So, But, If",
  "te": "వాక్యాలను కలపడం",
  "can": ["I can join short sentences and give reasons.", "చిన్న వాక్యాలను కలిపి, కారణాలు చెప్పగలను."],
  "learn": ["Short sentences are fine at first. Now join two of them: because gives a reason, so gives a result, but shows a contrast, and if gives a condition.", "మొదట్లో చిన్న వాక్యాలు చాలు. ఇప్పుడు రెండింటిని కలపండి: కారణానికి because, ఫలితానికి so, భిన్నమైన విషయానికి but, షరతుకు if."],
  "formula": [
    ["Reason", ["result", "+ because", "+ reason"], "I stayed home because I was ill."],
    ["Result", ["reason", "+ so", "+ result"], "I was ill, so I stayed home."],
    ["Condition", ["If + present", "+ will + V1"], "If it rains, I will stay home."]
  ],
  "rows": [
    [
      "I am late because I missed the bus.",
      "ఐ యామ్ లేట్ బికాజ్ ఐ మిస్డ్ ద బస్.",
      "బస్సు తప్పిపోవడం వల్ల నాకు ఆలస్యమైంది."
    ],
    [
      "It was raining, so I took an auto.",
      "ఇట్ వాజ్ రెయినింగ్, సో ఐ టుక్ ఎన్ ఆటో.",
      "వాన పడుతూ ఉంది, అందుకే ఆటోలో వెళ్ళాను."
    ],
    [
      "I like the house, but it is expensive.",
      "ఐ లైక్ ద హౌస్, బట్ ఇట్ ఈజ్ ఎక్స్‌పెన్సివ్.",
      "ఇల్లు నాకు నచ్చింది, కానీ ఖరీదు ఎక్కువ."
    ],
    [
      "If it rains, we will stay at home.",
      "ఇఫ్ ఇట్ రెయిన్స్, వీ విల్ స్టే ఎట్ హోమ్.",
      "వాన పడితే మేము ఇంట్లోనే ఉంటాం."
    ],
    ["Call me when you reach home.", "కాల్ మీ వెన్ యూ రీచ్ హోమ్.", "ఇంటికి చేరుకున్నాక నాకు ఫోన్ చేయండి."],
    [
      "I am tired, but I will finish it.",
      "ఐ యామ్ టైర్డ్, బట్ ఐ విల్ ఫినిష్ ఇట్.",
      "అలసిపోయాను, కానీ పని పూర్తి చేస్తాను."
    ],
    ["If you practise, you will improve.", "ఇఫ్ యూ ప్రాక్టిస్, యూ విల్ ఇంప్రూవ్.", "సాధన చేస్తే మెరుగవుతారు."]
  ],
  "build": [["I stayed at home", "I didn't go to work"], ["because"], ["I was ill.", "it was raining.", "I was tired."]],
  "dlg": {"voices": {"Hari": "male", "Meena": "female"}, 
    "scene": ["Two friends choose a plan.", "ఇద్దరు స్నేహితులు ఏం చేయాలో నిర్ణయించుకుంటున్నారు."],
    "turns": [
      ["Hari", "Shall we go to the beach?", "బీచ్‌కి వెళ్దామా?"],
      ["Meena", "I'd like to, but it's too hot now.", "వెళ్ళాలనే ఉంది, కానీ ఇప్పుడు ఎండ మరీ ఎక్కువగా ఉంది."],
      ["Hari", "If we go at five, it will be cooler.", "ఐదింటికి వెళ్తే కాస్త చల్లగా ఉంటుంది."],
      ["Meena", "Good idea, because I have work until four.", "మంచి ఆలోచన, ఎందుకంటే నాకు నాలుగింటి వరకు పని ఉంది."]
    ]
  },
  "mist": [
    [
      "If it will rain, I will stay.",
      "If it rains, I will stay.",
      "Use the present after ‘if’ here.",
      "ఇక్కడ if తర్వాత ‘will’ వాడకూడదు, present రూపం వాడాలి."
    ],
    ["Because I was ill, so I stayed home.", "Because I was ill, I stayed home.", "Use ‘because’ or ‘so’, not both.", "because, so రెండింట్లో ఒక్కటే వాడాలి."]
  ],
  "quiz": [
    ["I took an umbrella ___ it was raining.", ["so", "because", "but"], "because"],
    ["I was hungry, ___ I ate early.", ["if", "because", "so"], "so"],
    ["If she ___, I will tell her.", ["will call", "calls", "called"], "calls"],
    ["Join with ‘but’: I like coffee. I don't like tea.", null, "I like coffee, but I don't like tea."],
    ["Say in English: సాధన చేస్తే మెరుగవుతారు.", null, "If you practise, you will improve."]
  ],
  "speak": [
    "Why are you learning English? Give reasons.",
    "మీరు ఇంగ్లీష్ ఎందుకు నేర్చుకుంటున్నారు? కారణాలు చెప్పండి.",
    ["I am learning English because", "It is difficult, but", "If I practise every day, I will"]
  ]
},

/* ===== HOUR 20 ===== */
{
  "lvl": "Intermediate",
  "title": "Giving Opinions",
  "te": "అభిప్రాయం చెప్పడం, ఒప్పుకోవడం, విభేదించడం",
  "can": [
    "I can give an opinion, agree and politely disagree.",
    "నా అభిప్రాయం చెప్పగలను, ఒప్పుకోగలను, మర్యాదగా విభేదించగలను."
  ],
  "learn": [
    "Give your opinion, then one reason. To disagree politely, first accept one point, then say but.",
    "ముందు మీ అభిప్రాయం, తర్వాత ఒక కారణం చెప్పండి. మర్యాదగా విభేదించాలంటే ముందు ఒక విషయాన్ని ఒప్పుకుని, తర్వాత but అనండి."
  ],
  "formula": [
    ["Opinion", ["I think", "+ sentence", "+ because ..."], "I think trains are better."],
    ["Agree", ["I agree", "+ with you"], "I agree with you."],
    ["Disagree", ["That's true, but", "+ sentence"], "That's true, but it costs more."]
  ],
  "rows": [
    ["I think it's a good idea.", "ఐ థింక్ ఇట్స్ ఎ గుడ్ ఐడియా.", "ఇది మంచి ఆలోచన అని నా అభిప్రాయం."],
    ["What do you think?", "వాట్ డూ యూ థింక్?", "మీరేమంటారు?"],
    ["I agree with you.", "ఐ అగ్రీ విత్ యూ.", "మీతో ఏకీభవిస్తున్నాను."],
    ["I'm not sure about that.", "ఐమ్ నాట్ షూర్ అబౌట్ దట్.", "దాని గురించి నాకు కచ్చితంగా తెలియదు."],
    [
      "That's true, but it takes time.",
      "దట్స్ ట్రూ, బట్ ఇట్ టేక్స్ టైమ్.",
      "అది నిజమే, కానీ దానికి టైమ్ పడుతుంది."
    ],
    ["I prefer tea to coffee.", "ఐ ప్రిఫర్ టీ టు కాఫీ.", "నాకు కాఫీ కంటే టీ ఎక్కువ ఇష్టం."],
    ["This phone is better than that one.", "దిస్ ఫోన్ ఈజ్ బెటర్ దాన్ దట్ వన్.", "ఆ ఫోన్ కంటే ఈ ఫోన్ బాగుంటుంది."]
  ],
  "build": [
    ["I think", "I don't think"],
    ["the train is", "online study is", "this plan is"],
    ["cheaper.", "better.", "easier."]
  ],
  "dlg": {"voices": {"Naveen": "male", "Asha": "female"}, 
    "scene": ["Bus or train?", "బస్సా, రైలా?"],
    "turns": [
      ["Naveen", "I think we should go by bus.", "మనం బస్సులో వెళ్తే మంచిదనుకుంటున్నాను."],
      ["Asha", "I'm not sure. The train is cheaper.", "ఏమో. రైలు టికెట్ తక్కువ కదా."],
      ["Naveen", "That's true, but the bus is faster.", "అది నిజమే, కానీ బస్సులో త్వరగా వెళ్ళొచ్చు."],
      ["Asha", "You're right. Let's take the bus.", "నువ్వన్నది నిజమే. బస్సులోనే వెళ్దాం."]
    ]
  },
  "mist": [
    [
      "I am agree with you.",
      "I agree with you.",
      "‘Agree’ is a verb. Do not add ‘am’.",
      "agree అనేది క్రియ, దాని ముందు ‘am’ అవసరం లేదు."
    ],
    [
      "This is more better.",
      "This is better.",
      "‘Better’ already means ‘more good’.",
      "better లోనే ‘ఇంకా మంచి’ అనే అర్థం ఉంది, more అవసరం లేదు."
    ]
  ],
  "quiz": [
    ["I ___ with you.", ["am agree", "agreeing", "agree"], "agree"],
    ["This road is ___ than that one.", ["more better", "better", "good"], "better"],
    ["Which is polite disagreement?", ["That's true, but I prefer the train.", "You are wrong.", "No, no."], "That's true, but I prefer the train."],
    ["Fill in: I prefer tea ___ coffee.", null, "to"],
    ["Say in English: మీరేమంటారు?", null, "What do you think?"]
  ],
  "speak": [
    "Village life or city life? Give your opinion.",
    "పల్లె జీవితమా, నగర జీవితమా? మీ అభిప్రాయం చెప్పండి.",
    ["I think", "The first reason is", "That's true, but"]
  ]
},

/* ===== HOUR 21 ===== */
{
  "lvl": "Advanced",
  "title": "Telling a Story",
  "te": "కథ చెప్పడం, సంఘటన వివరించడం",
  "can": [
    "I can tell a clear story with a beginning, middle and end.",
    "మొదలు, మధ్య, ముగింపుతో ఒక సంఘటనను స్పష్టంగా చెప్పగలను."
  ],
  "learn": [
    "Set the scene with was or were + ing. Then use the simple past for what happened. Link the steps with first, then, suddenly and finally.",
    "ముందు was / were + ing తో సందర్భం చెప్పండి. తర్వాత జరిగిన వాటికి simple past వాడండి. first, then, suddenly, finally తో సంఘటనలను కలపండి."
  ],
  "formula": [
    ["Scene", ["was / were", "+ verb-ing"], "I was waiting for the bus."],
    ["Event", ["Suddenly,", "+ V2 sentence"], "Suddenly, it started to rain."],
    ["Both", ["While + was / were -ing,", "+ V2 sentence"], "While I was walking, I fell."]
  ],
  "rows": [
    ["Let me tell you what happened.", "లెట్ మీ టెల్ యూ వాట్ హ్యాపెండ్.", "ఏం జరిగిందో చెప్తాను వినండి."],
    [
      "I was going home when it started to rain.",
      "ఐ వాజ్ గోయింగ్ హోమ్ వెన్ ఇట్ స్టార్టెడ్ టు రెయిన్.",
      "నేను ఇంటికి వెళ్తుండగా వాన మొదలైంది."
    ],
    ["Suddenly, my phone rang.", "సడన్లీ, మై ఫోన్ ర్యాంగ్.", "ఉన్నట్టుండి నా ఫోన్ మోగింది."],
    ["At first, I was scared.", "ఎట్ ఫస్ట్, ఐ వాజ్ స్కేర్డ్.", "మొదట నాకు భయమేసింది."],
    ["Then an old man helped me.", "దెన్ ఎన్ ఓల్డ్ మ్యాన్ హెల్ప్ట్ మీ.", "అప్పుడు ఒక పెద్దాయన నాకు సహాయం చేశారు."],
    ["Finally, I found my bag.", "ఫైనలీ, ఐ ఫౌండ్ మై బ్యాగ్.", "చివరికి నా బ్యాగ్ దొరికింది."],
    ["I will never forget that day.", "ఐ విల్ నెవర్ ఫర్గెట్ దట్ డే.", "ఆ రోజును నేను ఎప్పటికీ మర్చిపోను."]
  ],
  "build": [
    ["I was cooking", "I was sleeping", "We were eating"],
    ["when"],
    ["the phone rang.", "the lights went off.", "he came home."]
  ],
  "dlg": {"voices": {"Rekha": "female", "Sameer": "male"}, 
    "scene": ["A lost bag.", "పోయిన బ్యాగ్."],
    "turns": [
      ["Rekha", "You look tired. What happened?", "అలసిపోయినట్టు కనిపిస్తున్నావు. ఏమైంది?"],
      [
        "Sameer",
        "I was getting off the bus when I left my bag behind.",
        "బస్సు దిగుతూ బ్యాగ్ అందులోనే మర్చిపోయాను."
      ],
      ["Rekha", "Oh no! What did you do then?", "అయ్యో! అప్పుడు ఏం చేశావు?"],
      [
        "Sameer",
        "First, I called the bus office. Then I went there.",
        "ముందు బస్ ఆఫీసుకు ఫోన్ చేశాను. తర్వాత అక్కడికి వెళ్ళాను."
      ],
      ["Rekha", "Did you get it back?", "బ్యాగ్ తిరిగి దొరికిందా?"],
      ["Sameer", "Yes. Finally, the driver gave it to me.", "దొరికింది. చివరికి డ్రైవర్ ఇచ్చాడు."]
    ]
  },
  "mist": [
    [
      "While I was walk, I fell.",
      "While I was walking, I fell.",
      "Use -ing after was in this pattern.",
      "ఈ వాక్యంలో was తర్వాత -ing రూపం రావాలి."
    ],
    ["He told that he is coming.", "He told me that he was coming.", "Tell needs a person: told me, told her. After ‘told’, ‘is’ usually becomes ‘was’.", "tell తర్వాత ఎవరికి చెప్పారో చెప్పాలి: told me, told her. told తర్వాత సాధారణంగా ‘is’ బదులు ‘was’ వాడతాం."]
  ],
  "quiz": [
    ["I ___ TV when he called.", ["watch", "am watching", "was watching"], "was watching"],
    ["Suddenly, the lights ___ off.", ["go", "going", "went"], "went"],
    ["Which word ends a story?", ["First", "Finally", "Then"], "Finally"],
    ["Fill in: While we ___ (eat), the guests arrived.", null, "were eating"],
    ["Say in English: చివరికి నా బ్యాగ్ దొరికింది.", null, "Finally, I found my bag."]
  ],
  "speak": [
    "Tell a true story in one minute.",
    "మీ జీవితంలో జరిగిన ఒక సంఘటనను ఒక నిమిషంలో చెప్పండి.",
    ["One day, I was", "Suddenly,", "Then I", "Finally,"]
  ]
},

/* ===== HOUR 22 ===== */
{
  "lvl": "Advanced",
  "title": "Interview English",
  "te": "ఇంటర్వ్యూ ఇంగ్లీష్",
  "can": [
    "I can answer common interview questions clearly.",
    "తరచుగా అడిగే ఇంటర్వ్యూ ప్రశ్నలకు స్పష్టంగా జవాబు చెప్పగలను."
  ],
  "learn": [
    "Keep each answer to three parts: a direct answer, one example, and how it helps the job. Do not learn long answers by heart.",
    "ప్రతి జవాబును మూడు భాగాలుగా చెప్పండి: సూటిగా జవాబు, ఒక ఉదాహరణ, అది ఉద్యోగానికి ఎలా ఉపయోగపడుతుందో. పొడవైన జవాబులు బట్టీ పట్టకండి."
  ],
  "formula": [
    ["Answer", ["I am good at", "+ verb-ing / noun"], "I am good at solving problems."],
    ["Example", ["In my last job / college,", "+ V2 sentence"], "In college, I led a team of five."],
    ["Link", ["This will help me to", "+ V1"], "This will help me to serve customers."]
  ],
  "rows": [
    [
      "I completed my degree in 2024.",
      "ఐ కంప్లీటెడ్ మై డిగ్రీ ఇన్ ట్వెంటీ ట్వెంటీ ఫోర్.",
      "నేను 2024లో డిగ్రీ పూర్తి చేశాను."
    ],
    [
      "I have two years of experience in sales.",
      "ఐ హ్యావ్ టూ ఇయర్స్ ఆఫ్ ఎక్స్‌పీరియన్స్ ఇన్ సేల్స్.",
      "నాకు సేల్స్‌లో రెండేళ్ళ అనుభవం ఉంది."
    ],
    [
      "I am good at working in a team.",
      "ఐ యామ్ గుడ్ ఎట్ వర్కింగ్ ఇన్ ఎ టీమ్.",
      "నేను టీమ్‌తో కలిసి బాగా పని చేయగలను."
    ],
    ["I learn new things quickly.", "ఐ లర్న్ న్యూ థింగ్స్ క్విక్లీ.", "నేను కొత్త విషయాలు త్వరగా నేర్చుకుంటాను."],
    [
      "I am working on my public speaking.",
      "ఐ యామ్ వర్కింగ్ ఆన్ మై పబ్లిక్ స్పీకింగ్.",
      "నలుగురిలో మాట్లాడే నైపుణ్యాన్ని మెరుగుపరుచుకుంటున్నాను."
    ],
    [
      "When can I expect to hear from you?",
      "వెన్ కెన్ ఐ ఎక్స్‌పెక్ట్ టు హియర్ ఫ్రమ్ యూ?",
      "మీ నుంచి సమాచారం ఎప్పుడు వస్తుందని ఆశించవచ్చు?"
    ],
    ["Thank you for your time.", "థ్యాంక్ యూ ఫర్ యువర్ టైమ్.", "మీ సమయం కేటాయించినందుకు ధన్యవాదాలు."]
  ],
  "build": [
    ["I am good at", "I have experience in", "I enjoy"],
    ["teaching.", "selling.", "managing people.", "solving problems."]
  ],
  "dlg": {"voices": {"Interviewer": "male", "Anjali": "female"}, 
    "scene": ["A job interview.", "ఉద్యోగ ఇంటర్వ్యూ."],
    "turns": [
      ["Interviewer", "Tell me about yourself.", "మీ గురించి చెప్పండి."],
      [
        "Anjali",
        "I am Anjali from Khammam. I completed my B.Com in 2024.",
        "నేను అంజలి, మాది ఖమ్మం. 2024లో బీకామ్ పూర్తి చేశాను."
      ],
      ["Interviewer", "What are your strengths?", "మీ బలాలు ఏమిటి?"],
      [
        "Anjali",
        "I am organised. In college, I managed the accounts for our annual event.",
        "నేను పనులు పద్ధతిగా చేస్తాను. కాలేజీలో మా వార్షికోత్సవం లెక్కలన్నీ నేనే చూసుకున్నాను."
      ],
      ["Interviewer", "Why do you want this job?", "ఈ ఉద్యోగం మీకు ఎందుకు కావాలి?"],
      [
        "Anjali",
        "I enjoy working with numbers, and I want to grow in this field.",
        "నాకు లెక్కలతో పని చేయడం ఇష్టం. ఈ రంగంలో ఎదగాలనుకుంటున్నాను."
      ]
    ]
  },
  "mist": [
    [
      "I am having two years experience.",
      "I have two years of experience.",
      "Use ‘have’ and ‘years of’.",
      "have వాడాలి, ‘years of experience’ అనాలి."
    ],
    [
      "I have completed my degree in 2024.",
      "I completed my degree in 2024.",
      "A past year needs the simple past.",
      "గతంలోని సంవత్సరం చెప్పినప్పుడు simple past వాడాలి."
    ]
  ],
  "quiz": [
    ["I am good at ___ problems.", ["solving", "solve", "solved"], "solving"],
    ["I ___ my degree in 2023.", ["complete", "completed", "have completed"], "completed"],
    ["Best answer to “Tell me about yourself”:", ["Myself Ravi.", "What do you want to know?", "I am Ravi. I completed my B.Tech last year."], "I am Ravi. I completed my B.Tech last year."],
    ["Correct it: I am having five years experience.", null, "I have five years of experience."],
    ["Say in English: నేను కొత్త విషయాలు త్వరగా నేర్చుకుంటాను.", null, "I learn new things quickly."]
  ],
  "speak": [
    "Answer: Tell me about yourself. Aim for 60 seconds.",
    "‘Tell me about yourself’ అనే ప్రశ్నకు 60 సెకన్లలో జవాబు చెప్పండి.",
    ["I am ... from", "I completed", "I am good at", "I want this job because"]
  ]
},

/* ===== HOUR 23 ===== */
{
  "lvl": "Advanced",
  "title": "Keep Talking: Fluency Phrases",
  "te": "ఆగిపోకుండా మాట్లాడటం",
  "can": [
    "I can buy time, check meaning and keep a conversation going.",
    "ఆలోచించడానికి సమయం తీసుకుంటూ, అర్థాన్ని సరిచూసుకుంటూ సంభాషణ కొనసాగించగలను."
  ],
  "learn": [
    "Fluent speakers also forget words. They do not stop. They use a phrase to gain time, or they explain the idea in other words.",
    "బాగా మాట్లాడేవాళ్ళు కూడా పదాలు మర్చిపోతారు. కానీ ఆగిపోరు. కాస్త సమయం తీసుకునే మాట వాడతారు, లేదా అదే విషయాన్ని వేరే మాటల్లో చెప్తారు."
  ],
  "formula": [
    ["Gain time", ["Let me think.", "/ That's a good question."], "Let me think. I'd say yes."],
    ["Check", ["Do you mean", "+ idea ?"], "Do you mean tomorrow?"],
    ["Explain", ["It's a thing", "+ you use to + V1"], "It's a thing you use to open bottles."]
  ],
  "rows": [
    ["Let me think for a second.", "లెట్ మీ థింక్ ఫర్ ఎ సెకండ్.", "ఒక్క క్షణం ఆలోచించనివ్వండి."],
    ["Sorry, I didn't catch that.", "సారీ, ఐ డిడంట్ క్యాచ్ దట్.", "సారీ, మీరు అన్నది సరిగ్గా వినబడలేదు."],
    [
      "Could you speak a little more slowly?",
      "కుడ్ యూ స్పీక్ ఎ లిటిల్ మోర్ స్లోలీ?",
      "కొంచెం నెమ్మదిగా మాట్లాడతారా?"
    ],
    ["What does this word mean?", "వాట్ డజ్ దిస్ వర్డ్ మీన్?", "ఈ పదానికి అర్థం ఏమిటి?"],
    ["How do you say this in English?", "హౌ డూ యూ సే దిస్ ఇన్ ఇంగ్లీష్?", "దీన్ని ఇంగ్లీష్‌లో ఎలా అంటారు?"],
    [
      "What I mean is, I need more time.",
      "వాట్ ఐ మీన్ ఈజ్, ఐ నీడ్ మోర్ టైమ్.",
      "నేను చెప్పేదేమిటంటే, నాకు ఇంకా టైమ్ కావాలి."
    ],
    ["By the way, how is your family?", "బై ద వే, హౌ ఈజ్ యువర్ ఫ్యామిలీ?", "అన్నట్టు, మీ కుటుంబం ఎలా ఉంది?"]
  ],
  "build": [
    ["Sorry, could you", "Could you please"],
    ["repeat that?", "speak more slowly?", "explain that?", "spell that?"]
  ],
  "dlg": {"voices": {"Geeta": "female", "Tom": "male"}, 
    "scene": ["A speaker forgets a word.", "మాట్లాడుతూ ఒక పదం మర్చిపోవడం."],
    "turns": [
      [
        "Geeta",
        "I need a... let me think... a thing you use to cut paper.",
        "నాకు ఒకటి కావాలి... ఏమంటారబ్బా... పేపర్ కత్తిరించడానికి వాడేది."
      ],
      ["Tom", "Do you mean scissors?", "అంటే కత్తెరా?"],
      ["Geeta", "Yes, scissors! Thank you.", "అవును, కత్తెరే! థ్యాంక్యూ."],
      ["Tom", "They're in the second drawer.", "రెండో డ్రాయర్‌లో ఉంది."],
      ["Geeta", "Sorry, I didn't catch that. Which drawer?", "సారీ, సరిగ్గా వినబడలేదు. ఏ డ్రాయర్?"]
    ]
  },
  "mist": [
    [
      "What? What?",
      "Sorry, could you repeat that?",
      "A full sentence is more polite.",
      "పూర్తి వాక్యంలో అడిగితే మర్యాదగా ఉంటుంది."
    ],
    [
      "What is the meaning for this?",
      "What does this mean?",
      "This is the natural question.",
      "సహజంగా ఇలాగే అడుగుతారు."
    ]
  ],
  "quiz": [
    ["You did not hear. You say:", ["I agree.", "By the way.", "Sorry, I didn't catch that."], "Sorry, I didn't catch that."],
    ["You need time. You say:", ["Let me think for a second.", "Goodbye.", "I don't have."], "Let me think for a second."],
    ["What ___ this word mean?", ["does", "do", "is"], "does"],
    ["Name it: It's a thing you use to open a lock.", null, "a key"],
    ["Say in English: కొంచెం నెమ్మదిగా మాట్లాడతారా?", null, "Could you speak a little more slowly?"]
  ],
  "speak": [
    "Explain three objects without saying their names.",
    "మూడు వస్తువుల పేర్లు చెప్పకుండా వాటిని వివరించండి.",
    ["It's a thing you use to", "You can find it in", "It looks like"]
  ]
},

/* ===== HOUR 24 ===== */
{
  "lvl": "Advanced",
  "title": "Checkpoint 2: Your Two-Minute Talk",
  "te": "చెక్‌పాయింట్ 2: రెండు నిమిషాల ప్రసంగం",
  "can": ["I can speak for two minutes on a simple topic.", "ఒక సులభమైన అంశంపై రెండు నిమిషాలు మాట్లాడగలను."],
  "learn": [
    "Plan with key words, not full sentences. Open, give two points with an example each, and close. Speak three times. Each time will be easier.",
    "పూర్తి వాక్యాలు కాదు, ముఖ్యమైన పదాలు మాత్రమే రాసుకోండి. ప్రారంభం, రెండు విషయాలు, ఒక్కో ఉదాహరణ, ముగింపు చెప్పండి. మూడుసార్లు మాట్లాడండి. ప్రతిసారీ ఇంకా సులభమవుతుంది."
  ],
  "formula": [
    ["Open", ["Today I'd like to talk about", "+ topic"], "Today I'd like to talk about my village."],
    ["Points", ["First, ...", "+ For example, ...", "+ Also, ..."], "First, it is peaceful."],
    ["Close", ["To sum up,", "+ main idea"], "To sum up, I love my village."]
  ],
  "rows": [
    [
      "Today I'd like to talk about my village.",
      "టుడే ఐడ్ లైక్ టు టాక్ అబౌట్ మై విలేజ్.",
      "ఈ రోజు నేను మా ఊరి గురించి మాట్లాడాలనుకుంటున్నాను."
    ],
    ["First, it is a peaceful place.", "ఫస్ట్, ఇట్ ఈజ్ ఎ పీస్‌ఫుల్ ప్లేస్.", "మొదటిది, అది ప్రశాంతమైన ప్రదేశం."],
    [
      "For example, there is very little traffic.",
      "ఫర్ ఎగ్జాంపుల్, దేర్ ఈజ్ వెరీ లిటిల్ ట్రాఫిక్.",
      "ఉదాహరణకు, అక్కడ ట్రాఫిక్ చాలా తక్కువ."
    ],
    [
      "Also, people help each other.",
      "ఆల్సో, పీపుల్ హెల్ప్ ఈచ్ అదర్.",
      "అంతేకాదు, అక్కడి వాళ్ళు ఒకరికొకరు సాయం చేసుకుంటారు."
    ],
    [
      "To sum up, I am proud of my village.",
      "టు సమ్ అప్, ఐ యామ్ ప్రౌడ్ ఆఫ్ మై విలేజ్.",
      "మొత్తం మీద, మా ఊరంటే నాకు గర్వం."
    ],
    ["Thank you for listening.", "థ్యాంక్ యూ ఫర్ లిజనింగ్.", "విన్నందుకు ధన్యవాదాలు."],
    ["Do you have any questions?", "డూ యూ హ్యావ్ ఎనీ క్వశ్చన్స్?", "మీకు ఏమైనా ప్రశ్నలు ఉన్నాయా?"]
  ],
  "build": [
    ["Today I'd like to talk about", "Let me tell you about"],
    ["my village.", "my job.", "my family.", "my favourite film."]
  ],
  "dlg": {"voices": {"Listener": "female", "Speaker": "male"}, 
    "scene": ["After the talk. Notice the follow-up questions.", "ప్రసంగం తర్వాత. తర్వాత అడిగే ప్రశ్నలను గమనించండి."],
    "turns": [
      [
        "Listener",
        "That was very interesting. Have you always lived there?",
        "చాలా ఆసక్తికరంగా ఉంది. మీరు మొదటి నుంచీ అక్కడే ఉన్నారా?"
      ],
      [
        "Speaker",
        "No, I moved to the city when I was eighteen.",
        "లేదండి, నాకు పద్దెనిమిదేళ్ళప్పుడు సిటీకి వచ్చాను."
      ],
      ["Listener", "Do you miss your village?", "మీ ఊరు గుర్తొస్తుందా?"],
      [
        "Speaker",
        "Let me think. Yes, I do, especially at festival time.",
        "ఆలోచించనివ్వండి. గుర్తొస్తుంది, ముఖ్యంగా పండగలప్పుడు."
      ],
      ["Listener", "If I visit, will you show me around?", "నేను వస్తే మీ ఊరు చూపిస్తారా?"],
      ["Speaker", "Of course I will!", "తప్పకుండా చూపిస్తాను!"]
    ]
  },
  "mist": [
    [
      "Myself Ravi and I will tell about village.",
      "I am Ravi, and I'd like to talk about my village.",
      "Start with one complete, clear sentence.",
      "ఒక పూర్తి, స్పష్టమైన వాక్యంతో మొదలుపెట్టండి."
    ],
    [
      "That's all.",
      "To sum up, ... Thank you for listening.",
      "A clear ending sounds confident.",
      "స్పష్టంగా ముగిస్తే ఆత్మవిశ్వాసం కనిపిస్తుంది."
    ]
  ],
  "quiz": [
    ["If I ___ time, I will visit you.", ["have", "will have", "had"], "have"],
    ["I ___ here since 2021.", ["am living", "live", "have lived"], "have lived"],
    ["You want to end your talk. You say:", ["For example", "To sum up", "At first"], "To sum up"],
    ["Correct it: He didn't went because he was ill.", null, "He didn't go because he was ill."],
    ["Say in English: మీకు ఏమైనా ప్రశ్నలు ఉన్నాయా?", null, "Do you have any questions?"]
  ],
  "speak": [
    "Give your two-minute talk. Record it and compare it with your Hour 1 recording.",
    "రెండు నిమిషాలు మాట్లాడండి. రికార్డ్ చేసి, 1వ గంటలోని మీ రికార్డింగ్‌తో పోల్చండి.",
    ["Today I'd like to talk about", "First,", "For example,", "To sum up,"]
  ]
}
];
