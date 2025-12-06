// 小学五年级 - PEP版教材主题 - 50个关卡
const grade5Levels = [
    // 单元1：人物性格
    {
        id: 1,
        name: "基础问候",
        type: "english",
        difficulty: "grade5",
        content: "Hello! How are you today? I'm fine, thank you. And you?",
        pronunciationGuide: {
            "Hello": "həˈləʊ",
            "How": "haʊ",
            "you": "juː",
            "today": "təˈdeɪ",
            "fine": "faɪn",
            "thank": "θæŋk",
            "And": "ænd"
        }
    },
    {
        id: 2,
        name: "自我介绍",
        type: "english",
        difficulty: "grade5",
        content: "My name is Tom. I'm 11 years old. I'm from Shenzhen.",
        pronunciationGuide: {
            "name": "neɪm",
            "Tom": "tɒm",
            "years": "jɪəz",
            "old": "əʊld",
            "from": "frɒm",
            "Shenzhen": "ˈʃenˈdʒen"
        }
    },
    {
        id: 3,
        name: "人物性格1",
        type: "english",
        difficulty: "grade5",
        content: "Our English teacher is kind and funny. She makes learning fun.",
        pronunciationGuide: {
            "Our": "ˈaʊə",
            "teacher": "ˈtiːtʃə",
            "kind": "kaɪnd",
            "funny": "ˈfʌni",
            "She": "ʃiː",
            "makes": "meɪks",
            "learning": "ˈlɜːnɪŋ",
            "fun": "fʌn"
        }
    },
    {
        id: 4,
        name: "人物性格2",
        type: "english",
        difficulty: "grade5",
        content: "My father is strict but fair. He works hard every day.",
        pronunciationGuide: {
            "father": "ˈfɑːðə",
            "strict": "strɪkt",
            "but": "bʌt",
            "fair": "feə",
            "works": "wɜːks",
            "hard": "hɑːd",
            "every": "ˈevri",
            "day": "deɪ"
        }
    },
    {
        id: 5,
        name: "人物性格3",
        type: "english",
        difficulty: "grade5",
        content: "My best friend is polite and helpful. He always helps me.",
        pronunciationGuide: {
            "best": "best",
            "friend": "frend",
            "polite": "pəˈlaɪt",
            "helpful": "ˈhelpfl",
            "always": "ˈɔːlweɪz",
            "helps": "helps"
        }
    },
    {
        id: 6,
        name: "人物性格4",
        type: "english",
        difficulty: "grade5",
        content: "The new student is shy. She doesn't talk much in class.",
        pronunciationGuide: {
            "new": "njuː",
            "student": "ˈstjuːdənt",
            "shy": "ʃaɪ",
            "doesn't": "ˈdʌznt",
            "talk": "tɔːk",
            "much": "mʌtʃ",
            "class": "klɑːs"
        }
    },
    {
        id: 7,
        name: "人物性格5",
        type: "english",
        difficulty: "grade5",
        content: "Our head teacher is young and energetic. She loves teaching.",
        pronunciationGuide: {
            "head": "hed",
            "young": "jʌŋ",
            "energetic": "ˌenəˈdʒetɪk",
            "loves": "lʌvz",
            "teaching": "ˈtiːtʃɪŋ"
        }
    },
    {
        id: 8,
        name: "人物性格6",
        type: "english",
        difficulty: "grade5",
        content: "My grandma is old but healthy. She likes doing Tai Chi.",
        pronunciationGuide: {
            "grandma": "ˈɡrændmɑː",
            "old": "əʊld",
            "but": "bʌt",
            "healthy": "ˈhelθi",
            "likes": "laɪks",
            "doing": "ˈduːɪŋ",
            "Tai": "taɪ",
            "Chi": "tʃiː"
        }
    },
    {
        id: 9,
        name: "人物性格7",
        type: "english",
        difficulty: "grade5",
        content: "The little girl is cute and clever. Everyone likes her.",
        pronunciationGuide: {
            "little": "ˈlɪtl",
            "girl": "ɡɜːl",
            "cute": "kjuːt",
            "clever": "ˈklevə",
            "Everyone": "ˈevriwʌn",
            "likes": "laɪks"
        }
    },
    {
        id: 10,
        name: "人物性格8",
        type: "english",
        difficulty: "grade5",
        content: "My brother is naughty but lovely. We often play together.",
        pronunciationGuide: {
            "brother": "ˈbrʌðə",
            "naughty": "ˈnɔːti",
            "lovely": "ˈlʌvli",
            "often": "ˈɒfn",
            "play": "pleɪ",
            "together": "təˈɡeðə"
        }
    },
    
    // 单元2：星期与课程
    {
        id: 11,
        name: "星期1",
        type: "english",
        difficulty: "grade5",
        content: "What day is it today? It's Monday. We have math and science today.",
        pronunciationGuide: {
            "What": "wɒt",
            "day": "deɪ",
            "today": "təˈdeɪ",
            "Monday": "ˈmʌndeɪ",
            "have": "hæv",
            "math": "mæθ",
            "science": "ˈsaɪəns"
        }
    },
    {
        id: 12,
        name: "星期2",
        type: "english",
        difficulty: "grade5",
        content: "Today is Tuesday. We have English, Chinese and art.",
        pronunciationGuide: {
            "Today": "təˈdeɪ",
            "Tuesday": "ˈtjuːzdeɪ",
            "English": "ˈɪŋɡlɪʃ",
            "Chinese": "ˌtʃaɪˈniːz",
            "art": "ɑːt"
        }
    },
    {
        id: 13,
        name: "星期3",
        type: "english",
        difficulty: "grade5",
        content: "It's Wednesday. We have music and PE. I love PE class.",
        pronunciationGuide: {
            "Wednesday": "ˈwenzdeɪ",
            "music": "ˈmjuːzɪk",
            "PE": "piːˈiː",
            "love": "lʌv",
            "class": "klɑːs"
        }
    },
    {
        id: 14,
        name: "星期4",
        type: "english",
        difficulty: "grade5",
        content: "Thursday is my favorite day. We have computer class.",
        pronunciationGuide: {
            "Thursday": "ˈθɜːzdeɪ",
            "favorite": "ˈfeɪvərɪt",
            "computer": "kəmˈpjuːtə",
            "class": "klɑːs"
        }
    },
    {
        id: 15,
        name: "星期5",
        type: "english",
        difficulty: "grade5",
        content: "Tomorrow is Friday. We will have a test in English.",
        pronunciationGuide: {
            "Tomorrow": "təˈmɒrəʊ",
            "Friday": "ˈfraɪdeɪ",
            "will": "wɪl",
            "test": "test",
            "English": "ˈɪŋɡlɪʃ"
        }
    },
    {
        id: 16,
        name: "周末1",
        type: "english",
        difficulty: "grade5",
        content: "What do you do on weekends? I often do my homework and read books.",
        pronunciationGuide: {
            "What": "wɒt",
            "do": "duː",
            "weekends": "ˌwiːkˈendz",
            "often": "ˈɒfn",
            "homework": "ˈhəʊmwɜːk",
            "read": "riːd",
            "books": "bʊks"
        }
    },
    {
        id: 17,
        name: "周末2",
        type: "english",
        difficulty: "grade5",
        content: "On Saturdays, I usually play football with my friends.",
        pronunciationGuide: {
            "On": "ɒn",
            "Saturdays": "ˈsætədeɪz",
            "usually": "ˈjuːʒuəli",
            "play": "pleɪ",
            "football": "ˈfʊtbɔːl",
            "friends": "frendz"
        }
    },
    {
        id: 18,
        name: "周末3",
        type: "english",
        difficulty: "grade5",
        content: "On Sundays, my family often goes to the park together.",
        pronunciationGuide: {
            "Sundays": "ˈsʌndeɪz",
            "family": "ˈfæməli",
            "goes": "ɡəʊz",
            "park": "pɑːk",
            "together": "təˈɡeðə"
        }
    },
    {
        id: 19,
        name: "课程1",
        type: "english",
        difficulty: "grade5",
        content: "What's your favorite subject? My favorite subject is English.",
        pronunciationGuide: {
            "favorite": "ˈfeɪvərɪt",
            "subject": "ˈsʌbdʒɪkt",
            "English": "ˈɪŋɡlɪʃ"
        }
    },
    {
        id: 20,
        name: "课程2",
        type: "english",
        difficulty: "grade5",
        content: "Why do you like music? Because it's relaxing and fun.",
        pronunciationGuide: {
            "Why": "waɪ",
            "like": "laɪk",
            "music": "ˈmjuːzɪk",
            "Because": "bɪˈkɒz",
            "relaxing": "rɪˈlæksɪŋ",
            "fun": "fʌn"
        }
    },
    
    // 单元3：食物
    {
        id: 21,
        name: "食物1",
        type: "english",
        difficulty: "grade5",
        content: "What's your favorite food? I like noodles. They're delicious.",
        pronunciationGuide: {
            "favorite": "ˈfeɪvərɪt",
            "food": "fuːd",
            "like": "laɪk",
            "noodles": "ˈnuːdlz",
            "delicious": "dɪˈlɪʃəs"
        }
    },
    {
        id: 22,
        name: "食物2",
        type: "english",
        difficulty: "grade5",
        content: "Do you like vegetables? Yes, I do. I like carrots and tomatoes.",
        pronunciationGuide: {
            "Do": "duː",
            "like": "laɪk",
            "vegetables": "ˈvedʒtəblz",
            "Yes": "jes",
            "carrots": "ˈkærəts",
            "tomatoes": "təˈmɑːtəʊz"
        }
    },
    {
        id: 23,
        name: "食物3",
        type: "english",
        difficulty: "grade5",
        content: "I don't like spicy food. It's too hot for me.",
        pronunciationGuide: {
            "don't": "dəʊnt",
            "spicy": "ˈspaɪsi",
            "food": "fuːd",
            "too": "tuː",
            "hot": "hɒt"
        }
    },
    {
        id: 24,
        name: "食物4",
        type: "english",
        difficulty: "grade5",
        content: "My mother cooks well. She makes delicious dumplings.",
        pronunciationGuide: {
            "mother": "ˈmʌðə",
            "cooks": "kʊks",
            "well": "wel",
            "makes": "meɪks",
            "dumplings": "ˈdʌmplɪŋz"
        }
    },
    {
        id: 25,
        name: "食物5",
        type: "english",
        difficulty: "grade5",
        content: "We have rice, fish and vegetables for lunch every day.",
        pronunciationGuide: {
            "have": "hæv",
            "rice": "raɪs",
            "fish": "fɪʃ",
            "vegetables": "ˈvedʒtəblz",
            "lunch": "lʌntʃ",
            "every": "ˈevri",
            "day": "deɪ"
        }
    },
    {
        id: 26,
        name: "水果1",
        type: "english",
        difficulty: "grade5",
        content: "What's your favorite fruit? I like apples. They're healthy.",
        pronunciationGuide: {
            "favorite": "ˈfeɪvərɪt",
            "fruit": "fruːt",
            "like": "laɪk",
            "apples": "ˈæplz",
            "healthy": "ˈhelθi"
        }
    },
    {
        id: 27,
        name: "水果2",
        type: "english",
        difficulty: "grade5",
        content: "I like eating bananas. They're sweet and good for me.",
        pronunciationGuide: {
            "like": "laɪk",
            "eating": "ˈiːtɪŋ",
            "bananas": "bəˈnɑːnəz",
            "sweet": "swiːt",
            "good": "ɡʊd"
        }
    },
    {
        id: 28,
        name: "饮料1",
        type: "english",
        difficulty: "grade5",
        content: "Would you like some water? Yes, please. I'm thirsty.",
        pronunciationGuide: {
            "Would": "wʊd",
            "like": "laɪk",
            "water": "ˈwɔːtə",
            "Yes": "jes",
            "please": "pliːz",
            "thirsty": "ˈθɜːsti"
        }
    },
    {
        id: 29,
        name: "饮料2",
        type: "english",
        difficulty: "grade5",
        content: "I like milk and juice. They're good for my health.",
        pronunciationGuide: {
            "like": "laɪk",
            "milk": "mɪlk",
            "juice": "dʒuːs",
            "good": "ɡʊd",
            "health": "helθ"
        }
    },
    {
        id: 30,
        name: "零食",
        type: "english",
        difficulty: "grade5",
        content: "I don't eat too much candy. It's bad for my teeth.",
        pronunciationGuide: {
            "don't": "dəʊnt",
            "eat": "iːt",
            "too": "tuː",
            "candy": "ˈkændi",
            "bad": "bæd",
            "teeth": "tiːθ"
        }
    },
    
    // 单元4：房间
    {
        id: 31,
        name: "房间1",
        type: "english",
        difficulty: "grade5",
        content: "This is my bedroom. There is a bed and a desk in it.",
        pronunciationGuide: {
            "This": "ðɪs",
            "bedroom": "ˈbedruːm",
            "There": "ðeə",
            "bed": "bed",
            "desk": "desk"
        }
    },
    {
        id: 32,
        name: "房间2",
        type: "english",
        difficulty: "grade5",
        content: "Where is my pencil? It's on the desk. Look, there it is.",
        pronunciationGuide: {
            "Where": "weə",
            "pencil": "ˈpensl",
            "desk": "desk",
            "Look": "lʊk",
            "there": "ðeə"
        }
    },
    {
        id: 33,
        name: "房间3",
        type: "english",
        difficulty: "grade5",
        content: "My schoolbag is under the chair. Can you help me find it?",
        pronunciationGuide: {
            "schoolbag": "ˈskuːlbæɡ",
            "under": "ˈʌndə",
            "chair": "tʃeə",
            "Can": "kæn",
            "help": "help",
            "find": "faɪnd"
        }
    },
    {
        id: 34,
        name: "房间4",
        type: "english",
        difficulty: "grade5",
        content: "The picture is on the wall. It's a photo of my family.",
        pronunciationGuide: {
            "picture": "ˈpɪktʃə",
            "wall": "wɔːl",
            "photo": "ˈfəʊtəʊ",
            "family": "ˈfæməli"
        }
    },
    {
        id: 35,
        name: "房间5",
        type: "english",
        difficulty: "grade5",
        content: "There are many books in the bookcase. I like reading them.",
        pronunciationGuide: {
            "There": "ðeə",
            "many": "ˈmeni",
            "books": "bʊks",
            "bookcase": "ˈbʊkkeɪs",
            "like": "laɪk",
            "reading": "ˈriːdɪŋ"
        }
    },
    
    // 单元5：动物
    {
        id: 36,
        name: "动物1",
        type: "english",
        difficulty: "grade5",
        content: "I like animals. The cat is cute and the dog is loyal.",
        pronunciationGuide: {
            "like": "laɪk",
            "animals": "ˈænɪmlz",
            "cat": "kæt",
            "cute": "kjuːt",
            "dog": "dɒɡ",
            "loyal": "ˈlɔɪəl"
        }
    },
    {
        id: 37,
        name: "动物2",
        type: "english",
        difficulty: "grade5",
        content: "What's your favorite animal? I like pandas. They're lovely.",
        pronunciationGuide: {
            "favorite": "ˈfeɪvərɪt",
            "animal": "ˈænɪml",
            "like": "laɪk",
            "pandas": "ˈpændəz",
            "lovely": "ˈlʌvli"
        }
    },
    {
        id: 38,
        name: "动物3",
        type: "english",
        difficulty: "grade5",
        content: "Can you see the bird? It's singing in the tree. How beautiful!",
        pronunciationGuide: {
            "Can": "kæn",
            "see": "siː",
            "bird": "bɜːd",
            "singing": "ˈsɪŋɪŋ",
            "tree": "triː",
            "beautiful": "ˈbjuːtɪfl"
        }
    },
    {
        id: 39,
        name: "动物4",
        type: "english",
        difficulty: "grade5",
        content: "The fish is swimming in the river. It looks happy.",
        pronunciationGuide: {
            "fish": "fɪʃ",
            "swimming": "ˈswɪmɪŋ",
            "river": "ˈrɪvə",
            "looks": "lʊks",
            "happy": "ˈhæpi"
        }
    },
    {
        id: 40,
        name: "动物5",
        type: "english",
        difficulty: "grade5",
        content: "The tiger is strong and fierce. It's the king of the forest.",
        pronunciationGuide: {
            "tiger": "ˈtaɪɡə",
            "strong": "strɒŋ",
            "fierce": "fɪəs",
            "king": "kɪŋ",
            "forest": "ˈfɒrɪst"
        }
    },
    
    // 单元6：自然
    {
        id: 41,
        name: "季节1",
        type: "english",
        difficulty: "grade5",
        content: "I like spring best. It's warm and windy. Flowers bloom everywhere.",
        pronunciationGuide: {
            "like": "laɪk",
            "spring": "sprɪŋ",
            "best": "best",
            "warm": "wɔːm",
            "windy": "ˈwɪndi",
            "Flowers": "ˈflaʊəz",
            "bloom": "bluːm",
            "everywhere": "ˈevriweə"
        }
    },
    {
        id: 42,
        name: "季节2",
        type: "english",
        difficulty: "grade5",
        content: "Summer is hot. I can swim in the pool. It's so much fun.",
        pronunciationGuide: {
            "Summer": "ˈsʌmə",
            "hot": "hɒt",
            "can": "kæn",
            "swim": "swɪm",
            "pool": "puːl",
            "fun": "fʌn"
        }
    },
    {
        id: 43,
        name: "季节3",
        type: "english",
        difficulty: "grade5",
        content: "Autumn is cool. The leaves turn yellow. It's a beautiful season.",
        pronunciationGuide: {
            "Autumn": "ˈɔːtəm",
            "cool": "kuːl",
            "leaves": "liːvz",
            "turn": "tɜːn",
            "yellow": "ˈjeləʊ",
            "beautiful": "ˈbjuːtɪfl",
            "season": "ˈsiːzn"
        }
    },
    {
        id: 44,
        name: "季节4",
        type: "english",
        difficulty: "grade5",
        content: "Winter is cold. It sometimes snows. I can make snowmen.",
        pronunciationGuide: {
            "Winter": "ˈwɪntə",
            "cold": "kəʊld",
            "sometimes": "ˈsʌmtaɪmz",
            "snows": "snəʊz",
            "make": "meɪk",
            "snowmen": "ˈsnəʊmən"
        }
    },
    {
        id: 45,
        name: "天气1",
        type: "english",
        difficulty: "grade5",
        content: "What's the weather like today? It's sunny. Let's go outside.",
        pronunciationGuide: {
            "What's": "wɒts",
            "weather": "ˈweðə",
            "today": "təˈdeɪ",
            "sunny": "ˈsʌni",
            "Let's": "lets",
            "go": "ɡəʊ",
            "outside": "ˌaʊtˈsaɪd"
        }
    },
    {
        id: 46,
        name: "天气2",
        type: "english",
        difficulty: "grade5",
        content: "It's rainy today. I need to take an umbrella with me.",
        pronunciationGuide: {
            "rainy": "ˈreɪni",
            "today": "təˈdeɪ",
            "need": "niːd",
            "take": "teɪk",
            "umbrella": "ʌmˈbrelə",
            "with": "wɪð"
        }
    },
    {
        id: 47,
        name: "天气3",
        type: "english",
        difficulty: "grade5",
        content: "It's cloudy. Maybe it will rain later. Let's stay at home.",
        pronunciationGuide: {
            "cloudy": "ˈklaʊdi",
            "Maybe": "ˈmeɪbi",
            "will": "wɪl",
            "rain": "reɪn",
            "later": "ˈleɪtə",
            "stay": "steɪ",
            "home": "həʊm"
        }
    },
    {
        id: 48,
        name: "天气4",
        type: "english",
        difficulty: "grade5",
        content: "The wind is blowing strongly. It's a windy day.",
        pronunciationGuide: {
            "wind": "wɪnd",
            "blowing": "ˈbləʊɪŋ",
            "strongly": "ˈstrɒŋli",
            "windy": "ˈwɪndi",
            "day": "deɪ"
        }
    },
    {
        id: 49,
        name: "自然1",
        type: "english",
        difficulty: "grade5",
        content: "The sky is blue. The sun is shining. What a nice day!",
        pronunciationGuide: {
            "sky": "skaɪ",
            "blue": "bluː",
            "sun": "sʌn",
            "shining": "ˈʃaɪnɪŋ",
            "nice": "naɪs",
            "day": "deɪ"
        }
    },
    {
        id: 50,
        name: "自然2",
        type: "english",
        difficulty: "grade5",
        content: "The moon is round and bright tonight. Let's go for a walk.",
        pronunciationGuide: {
            "moon": "muːn",
            "round": "raʊnd",
            "bright": "braɪt",
            "tonight": "təˈnaɪt",
            "Let's": "lets",
            "walk": "wɔːk"
        }
    }
];

// 小学六年级 - PEP版教材主题 - 50个关卡
const grade6Levels = [
    // 单元1：健康生活
    {
        id: 51,
        name: "起床时间",
        type: "english",
        difficulty: "grade6",
        content: "When do you get up? I usually get up at 7:00 in the morning.",
        pronunciationGuide: {
            "When": "wen",
            "get": "ɡet",
            "up": "ʌp",
            "usually": "ˈjuːʒuəli",
            "morning": "ˈmɔːnɪŋ"
        }
    },
    {
        id: 52,
        name: "日常活动1",
        type: "english",
        difficulty: "grade6",
        content: "I brush my teeth, wash my face, and eat breakfast every day.",
        pronunciationGuide: {
            "brush": "brʌʃ",
            "teeth": "tiːθ",
            "wash": "wɒʃ",
            "face": "feɪs",
            "eat": "iːt",
            "breakfast": "ˈbrekfəst",
            "every": "ˈevri",
            "day": "deɪ"
        }
    },
    {
        id: 53,
        name: "日常活动2",
        type: "english",
        difficulty: "grade6",
        content: "I go to school at 8:00. Classes start at 8:30.",
        pronunciationGuide: {
            "go": "ɡəʊ",
            "school": "skuːl",
            "Classes": "ˈklɑːsɪz",
            "start": "stɑːt"
        }
    },
    {
        id: 54,
        name: "日常活动3",
        type: "english",
        difficulty: "grade6",
        content: "What do you do after school? I do my homework and play sports.",
        pronunciationGuide: {
            "What": "wɒt",
            "do": "duː",
            "after": "ˈɑːftə",
            "school": "skuːl",
            "homework": "ˈhəʊmwɜːk",
            "play": "pleɪ",
            "sports": "spɔːts"
        }
    },
    {
        id: 55,
        name: "日常活动4",
        type: "english",
        difficulty: "grade6",
        content: "I have dinner at 6:30. After dinner, I watch TV or read books.",
        pronunciationGuide: {
            "have": "hæv",
            "dinner": "ˈdɪnə",
            "After": "ˈɑːftə",
            "watch": "wɒtʃ",
            "TV": "ˌtiːˈviː",
            "read": "riːd",
            "books": "bʊks"
        }
    },
    {
        id: 56,
        name: "睡觉时间",
        type: "english",
        difficulty: "grade6",
        content: "When do you go to bed? I usually go to bed at 9:30.",
        pronunciationGuide: {
            "When": "wen",
            "go": "ɡəʊ",
            "bed": "bed",
            "usually": "ˈjuːʒuəli"
        }
    },
    {
        id: 57,
        name: "健康习惯1",
        type: "english",
        difficulty: "grade6",
        content: "It's important to exercise every day. I run for 30 minutes every morning.",
        pronunciationGuide: {
            "important": "ɪmˈpɔːtnt",
            "exercise": "ˈeksəsaɪz",
            "every": "ˈevri",
            "day": "deɪ",
            "run": "rʌn",
            "minutes": "ˈmɪnɪts",
            "morning": "ˈmɔːnɪŋ"
        }
    },
    {
        id: 58,
        name: "健康习惯2",
        type: "english",
        difficulty: "grade6",
        content: "I drink a lot of water every day. It's good for my health.",
        pronunciationGuide: {
            "drink": "drɪŋk",
            "lot": "lɒt",
            "water": "ˈwɔːtə",
            "good": "ɡʊd",
            "health": "helθ"
        }
    },
    {
        id: 59,
        name: "健康习惯3",
        type: "english",
        difficulty: "grade6",
        content: "I don't eat too much junk food. It's bad for my health.",
        pronunciationGuide: {
            "don't": "dəʊnt",
            "eat": "iːt",
            "too": "tuː",
            "junk": "dʒʌŋk",
            "food": "fuːd",
            "bad": "bæd",
            "health": "helθ"
        }
    },
    {
        id: 60,
        name: "健康习惯4",
        type: "english",
        difficulty: "grade6",
        content: "I get enough sleep every night. It helps me stay healthy.",
        pronunciationGuide: {
            "get": "ɡet",
            "enough": "ɪˈnʌf",
            "sleep": "sliːp",
            "every": "ˈevri",
            "night": "naɪt",
            "helps": "helps",
            "stay": "steɪ",
            "healthy": "ˈhelθi"
        }
    },
    
    // 单元2：学校生活
    {
        id: 61,
        name: "学校介绍1",
        type: "english",
        difficulty: "grade6",
        content: "Welcome to our school. It's a big and beautiful school.",
        pronunciationGuide: {
            "Welcome": "ˈwelkəm",
            "school": "skuːl",
            "big": "bɪɡ",
            "beautiful": "ˈbjuːtɪfl"
        }
    },
    {
        id: 62,
        name: "学校介绍2",
        type: "english",
        difficulty: "grade6",
        content: "There are many classrooms, a library, and a playground in our school.",
        pronunciationGuide: {
            "There": "ðeə",
            "many": "ˈmeni",
            "classrooms": "ˈklɑːsruːmz",
            "library": "ˈlaɪbrəri",
            "playground": "ˈpleɪɡraʊnd"
        }
    },
    {
        id: 63,
        name: "班级介绍",
        type: "english",
        difficulty: "grade6",
        content: "I'm in Class 6, Grade 5. There are 45 students in our class.",
        pronunciationGuide: {
            "Class": "klɑːs",
            "Grade": "ɡreɪd",
            "There": "ðeə",
            "students": "ˈstjuːdənts",
            "class": "klɑːs"
        }
    },
    {
        id: 64,
        name: "课程安排1",
        type: "english",
        difficulty: "grade6",
        content: "We have six classes every day. Four in the morning and two in the afternoon.",
        pronunciationGuide: {
            "have": "hæv",
            "six": "sɪks",
            "classes": "ˈklɑːsɪz",
            "every": "ˈevri",
            "day": "deɪ",
            "Four": "fɔː",
            "morning": "ˈmɔːnɪŋ",
            "two": "tuː",
            "afternoon": "ˌɑːftəˈnuːn"
        }
    },
    {
        id: 65,
        name: "课程安排2",
        type: "english",
        difficulty: "grade6",
        content: "Our first class starts at 8:30. Our last class ends at 4:30.",
        pronunciationGuide: {
            "first": "fɜːst",
            "starts": "stɑːts",
            "last": "lɑːst",
            "ends": "endz"
        }
    },
    {
        id: 66,
        name: "最喜欢的科目1",
        type: "english",
        difficulty: "grade6",
        content: "My favorite subject is math. I think it's interesting.",
        pronunciationGuide: {
            "favorite": "ˈfeɪvərɪt",
            "subject": "ˈsʌbdʒɪkt",
            "math": "mæθ",
            "think": "θɪŋk",
            "interesting": "ˈɪntrəstɪŋ"
        }
    },
    {
        id: 67,
        name: "最喜欢的科目2",
        type: "english",
        difficulty: "grade6",
        content: "Why do you like English? Because it's useful and fun.",
        pronunciationGuide: {
            "Why": "waɪ",
            "like": "laɪk",
            "English": "ˈɪŋɡlɪʃ",
            "Because": "bɪˈkɒz",
            "useful": "ˈjuːsfl",
            "fun": "fʌn"
        }
    },
    {
        id: 68,
        name: "学校活动1",
        type: "english",
        difficulty: "grade6",
        content: "We have a sports meeting every year. I like running and jumping.",
        pronunciationGuide: {
            "sports": "spɔːts",
            "meeting": "ˈmiːtɪŋ",
            "every": "ˈevri",
            "year": "jɪə",
            "like": "laɪk",
            "running": "ˈrʌnɪŋ",
            "jumping": "ˈdʒʌmpɪŋ"
        }
    },
    {
        id: 69,
        name: "学校活动2",
        type: "english",
        difficulty: "grade6",
        content: "We have an art festival in May. Students show their talents there.",
        pronunciationGuide: {
            "art": "ɑːt",
            "festival": "ˈfestɪvl",
            "May": "meɪ",
            "Students": "ˈstjuːdənts",
            "show": "ʃəʊ",
            "talents": "ˈtælənts",
            "there": "ðeə"
        }
    },
    {
        id: 70,
        name: "学校规则",
        type: "english",
        difficulty: "grade6",
        content: "We must be quiet in the library. We can't run in the hallways.",
        pronunciationGuide: {
            "must": "mʌst",
            "quiet": "ˈkwaɪət",
            "library": "ˈlaɪbrəri",
            "can't": "kɑːnt",
            "run": "rʌn",
            "hallways": "ˈhɔːlweɪz"
        }
    },
    
    // 单元3：周末活动
    {
        id: 71,
        name: "周末计划1",
        type: "english",
        difficulty: "grade6",
        content: "What are you going to do this weekend? I'm going to visit my grandparents.",
        pronunciationGuide: {
            "What": "wɒt",
            "going": "ˈɡəʊɪŋ",
            "do": "duː",
            "weekend": "ˌwiːkˈend",
            "visit": "ˈvɪzɪt",
            "grandparents": "ˈɡrændpeərənts"
        }
    },
    {
        id: 72,
        name: "周末计划2",
        type: "english",
        difficulty: "grade6",
        content: "We're going to have a picnic in the park. Would you like to join us?",
        pronunciationGuide: {
            "We're": "wɪə",
            "have": "hæv",
            "picnic": "ˈpɪknɪk",
            "park": "pɑːk",
            "Would": "wʊd",
            "like": "laɪk",
            "join": "dʒɔɪn",
            "us": "ʌs"
        }
    },
    {
        id: 73,
        name: "周末计划3",
        type: "english",
        difficulty: "grade6",
        content: "I'm going to do my homework and clean my room this weekend.",
        pronunciationGuide: {
            "I'm": "aɪm",
            "doing": "ˈduːɪŋ",
            "homework": "ˈhəʊmwɜːk",
            "clean": "kliːn",
            "room": "ruːm",
            "weekend": "ˌwiːkˈend"
        }
    },
    {
        id: 74,
        name: "周末活动1",
        type: "english",
        difficulty: "grade6",
        content: "Last weekend, I went to the zoo with my family. We saw many animals.",
        pronunciationGuide: {
            "Last": "lɑːst",
            "weekend": "ˌwiːkˈend",
            "went": "went",
            "zoo": "zuː",
            "family": "ˈfæməli",
            "saw": "sɔː",
            "animals": "ˈænɪmlz"
        }
    },
    {
        id: 75,
        name: "周末活动2",
        type: "english",
        difficulty: "grade6",
        content: "I played football with my friends yesterday. We had a good time.",
        pronunciationGuide: {
            "played": "pleɪd",
            "football": "ˈfʊtbɔːl",
            "friends": "frendz",
            "yesterday": "ˈjestədeɪ",
            "had": "hæd",
            "good": "ɡʊd",
            "time": "taɪm"
        }
    },
    {
        id: 76,
        name: "周末活动3",
        type: "english",
        difficulty: "grade6",
        content: "My family went shopping last Saturday. We bought many things.",
        pronunciationGuide: {
            "family": "ˈfæməli",
            "went": "went",
            "shopping": "ˈʃɒpɪŋ",
            "Saturday": "ˈsætədeɪ",
            "bought": "bɔːt",
            "many": "ˈmeni",
            "things": "θɪŋz"
        }
    },
    {
        id: 77,
        name: "周末活动4",
        type: "english",
        difficulty: "grade6",
        content: "I watched a movie with my sister last night. It was interesting.",
        pronunciationGuide: {
            "watched": "wɒtʃt",
            "movie": "ˈmuːvi",
            "sister": "ˈsɪstə",
            "last": "lɑːst",
            "night": "naɪt",
            "interesting": "ˈɪntrəstɪŋ"
        }
    },
    {
        id: 78,
        name: "周末活动5",
        type: "english",
        difficulty: "grade6",
        content: "I stayed at home and read books yesterday. It was relaxing.",
        pronunciationGuide: {
            "stayed": "steɪd",
            "home": "həʊm",
            "read": "red",
            "books": "bʊks",
            "yesterday": "ˈjestədeɪ",
            "relaxing": "rɪˈlæksɪŋ"
        }
    },
    {
        id: 79,
        name: "周末活动6",
        type: "english",
        difficulty: "grade6",
        content: "We climbed a mountain last Sunday. The view was amazing.",
        pronunciationGuide: {
            "climbed": "klaɪmd",
            "mountain": "ˈmaʊntən",
            "Sunday": "ˈsʌndeɪ",
            "view": "vjuː",
            "amazing": "əˈmeɪzɪŋ"
        }
    },
    {
        id: 80,
        name: "周末活动7",
        type: "english",
        difficulty: "grade6",
        content: "I helped my mom cook dinner yesterday. She was very happy.",
        pronunciationGuide: {
            "helped": "helpt",
            "mom": "mɒm",
            "cook": "kʊk",
            "dinner": "ˈdɪnə",
            "yesterday": "ˈjestədeɪ",
            "happy": "ˈhæpi"
        }
    },
    
    // 单元4：购物
    {
        id: 81,
        name: "购物1",
        type: "english",
        difficulty: "grade6",
        content: "Can I help you? Yes, please. I want a new pair of shoes.",
        pronunciationGuide: {
            "Can": "kæn",
            "help": "help",
            "you": "juː",
            "Yes": "jes",
            "please": "pliːz",
            "want": "wɒnt",
            "new": "njuː",
            "pair": "peə",
            "shoes": "ʃuːz"
        }
    },
    {
        id: 82,
        name: "购物2",
        type: "english",
        difficulty: "grade6",
        content: "What size do you wear? I wear size 36.",
        pronunciationGuide: {
            "What": "wɒt",
            "size": "saɪz",
            "wear": "weə",
            "I": "aɪ",
            "36": "θɜːti sɪks"
        }
    },
    {
        id: 83,
        name: "购物3",
        type: "english",
        difficulty: "grade6",
        content: "How much is this shirt? It's 50 yuan. That's a good price.",
        pronunciationGuide: {
            "How": "haʊ",
            "much": "mʌtʃ",
            "shirt": "ʃɜːt",
            "yuan": "juˈɑːn",
            "That's": "ðæts",
            "good": "ɡʊd",
            "price": "praɪs"
        }
    },
    {
        id: 84,
        name: "购物4",
        type: "english",
        difficulty: "grade6",
        content: "Do you have this dress in blue? Let me check for you.",
        pronunciationGuide: {
            "Do": "duː",
            "have": "hæv",
            "dress": "dres",
            "blue": "bluː",
            "Let": "let",
            "me": "miː",
            "check": "tʃek"
        }
    },
    {
        id: 85,
        name: "购物5",
        type: "english",
        difficulty: "grade6",
        content: "I'll take it. Here's the money. Thank you. You're welcome.",
        pronunciationGuide: {
            "I'll": "aɪl",
            "take": "teɪk",
            "Here's": "hɪəz",
            "money": "ˈmʌni",
            "Thank": "θæŋk",
            "you": "juː",
            "welcome": "ˈwelkəm"
        }
    },
    {
        id: 86,
        name: "购物6",
        type: "english",
        difficulty: "grade6",
        content: "Let's go to the supermarket. We need to buy some food.",
        pronunciationGuide: {
            "Let's": "lets",
            "go": "ɡəʊ",
            "supermarket": "ˈsuːpəmɑːkɪt",
            "need": "niːd",
            "buy": "baɪ",
            "food": "fuːd"
        }
    },
    {
        id: 87,
        name: "购物7",
        type: "english",
        difficulty: "grade6",
        content: "What do we need? We need milk, eggs, and bread.",
        pronunciationGuide: {
            "What": "wɒt",
            "need": "niːd",
            "milk": "mɪlk",
            "eggs": "egz",
            "bread": "bred"
        }
    },
    {
        id: 88,
        name: "购物8",
        type: "english",
        difficulty: "grade6",
        content: "This is too expensive. Can you give me a discount?",
        pronunciationGuide: {
            "This": "ðɪs",
            "too": "tuː",
            "expensive": "ɪkˈspensɪv",
            "Can": "kæn",
            "give": "ɡɪv",
            "me": "miː",
            "discount": "ˈdɪskaʊnt"
        }
    },
    {
        id: 89,
        name: "购物9",
        type: "english",
        difficulty: "grade6",
        content: "I bought a new bag yesterday. It's very beautiful.",
        pronunciationGuide: {
            "bought": "bɔːt",
            "new": "njuː",
            "bag": "bæɡ",
            "yesterday": "ˈjestədeɪ",
            "beautiful": "ˈbjuːtɪfl"
        }
    },
    {
        id: 90,
        name: "购物10",
        type: "english",
        difficulty: "grade6",
        content: "Let's make a shopping list. It can help us save time.",
        pronunciationGuide: {
            "Let's": "lets",
            "make": "meɪk",
            "shopping": "ˈʃɒpɪŋ",
            "list": "lɪst",
            "help": "help",
            "save": "seɪv",
            "time": "taɪm"
        }
    },
    
    // 单元5：旅行
    {
        id: 91,
        name: "旅行计划1",
        type: "english",
        difficulty: "grade6",
        content: "Where are you going for your holiday? I'm going to Beijing.",
        pronunciationGuide: {
            "Where": "weə",
            "going": "ˈɡəʊɪŋ",
            "holiday": "ˈhɒlədeɪ",
            "Beijing": "ˌbeɪˈdʒɪŋ"
        }
    },
    {
        id: 92,
        name: "旅行计划2",
        type: "english",
        difficulty: "grade6",
        content: "When are you going? We're going next week. How long will you stay?",
        pronunciationGuide: {
            "When": "wen",
            "going": "ˈɡəʊɪŋ",
            "We're": "wɪə",
            "next": "nekst",
            "week": "wiːk",
            "How": "haʊ",
            "long": "lɒŋ",
            "stay": "steɪ"
        }
    },
    {
        id: 93,
        name: "旅行计划3",
        type: "english",
        difficulty: "grade6",
        content: "How are you going there? We're going by plane. It's fast.",
        pronunciationGuide: {
            "How": "haʊ",
            "going": "ˈɡəʊɪŋ",
            "there": "ðeə",
            "We're": "wɪə",
            "plane": "pleɪn",
            "fast": "fɑːst"
        }
    },
    {
        id: 94,
        name: "旅行准备",
        type: "english",
        difficulty: "grade6",
        content: "What are you going to take? I need to take some clothes and shoes.",
        pronunciationGuide: {
            "What": "wɒt",
            "going": "ˈɡəʊɪŋ",
            "take": "teɪk",
            "need": "niːd",
            "some": "sʌm",
            "clothes": "kləʊðz",
            "shoes": "ʃuːz"
        }
    },
    {
        id: 95,
        name: "旅行经历1",
        type: "english",
        difficulty: "grade6",
        content: "I went to Shanghai last year. I visited the Bund and Yu Garden.",
        pronunciationGuide: {
            "went": "went",
            "Shanghai": "ˌʃæŋˈhaɪ",
            "last": "lɑːst",
            "year": "jɪə",
            "visited": "ˈvɪzɪtɪd",
            "Bund": "bʌnd",
            "Yu": "juː",
            "Garden": "ˈɡɑːdn"
        }
    },
    {
        id: 96,
        name: "旅行经历2",
        type: "english",
        difficulty: "grade6",
        content: "We took many photos there. The food was very delicious.",
        pronunciationGuide: {
            "took": "tʊk",
            "many": "ˈmeni",
            "photos": "ˈfəʊtəʊz",
            "food": "fuːd",
            "delicious": "dɪˈlɪʃəs"
        }
    },
    {
        id: 97,
        name: "旅行经历3",
        type: "english",
        difficulty: "grade6",
        content: "The weather was sunny and warm. We had a wonderful time.",
        pronunciationGuide: {
            "weather": "ˈweðə",
            "sunny": "ˈsʌni",
            "warm": "wɔːm",
            "wonderful": "ˈwʌndəfl",
            "time": "taɪm"
        }
    },
    {
        id: 98,
        name: "旅行感受1",
        type: "english",
        difficulty: "grade6",
        content: "I love traveling. It helps me learn new things and meet new people.",
        pronunciationGuide: {
            "love": "lʌv",
            "traveling": "ˈtrævlɪŋ",
            "helps": "helps",
            "learn": "lɜːn",
            "new": "njuː",
            "things": "θɪŋz",
            "meet": "miːt",
            "people": "ˈpiːpl"
        }
    },
    {
        id: 99,
        name: "旅行感受2",
        type: "english",
        difficulty: "grade6",
        content: "Beijing is a beautiful city with a long history. I want to go again.",
        pronunciationGuide: {
            "Beijing": "ˌbeɪˈdʒɪŋ",
            "beautiful": "ˈbjuːtɪfl",
            "city": "ˈsɪti",
            "long": "lɒŋ",
            "history": "ˈhɪstri",
            "want": "wɒnt",
            "again": "əˈɡen"
        }
    },
    {
        id: 100,
        name: "旅行分享",
        type: "english",
        difficulty: "grade6",
        content: "Let me show you my travel photos. Look at this beautiful scenery.",
        pronunciationGuide: {
            "Let": "let",
            "me": "miː",
            "show": "ʃəʊ",
            "travel": "ˈtrævl",
            "photos": "ˈfəʊtəʊz",
            "Look": "lʊk",
            "beautiful": "ˈbjuːtɪfl",
            "scenery": "ˈsiːnəri"
        }
    }
];

// 合并所有关卡
const allLevels = [...grade5Levels, ...grade6Levels];