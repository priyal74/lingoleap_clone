"use client";

import { useEffect, useMemo, useState } from "react";

const LANGUAGES = [
  { name: "English", flag: "gb" }, { name: "Spanish", flag: "es" }, { name: "French", flag: "fr" },
  { name: "German", flag: "de" }, { name: "Japanese", flag: "jp" }, { name: "Korean", flag: "kr" },
  { name: "Italian", flag: "it" }, { name: "Portuguese", flag: "br" }, { name: "Hindi", flag: "in" },
  { name: "Chinese", flag: "cn" }, { name: "Arabic", flag: "sa" }, { name: "Dutch", flag: "nl" },
  { name: "Turkish", flag: "tr" }, { name: "Greek", flag: "gr" }, { name: "Swedish", flag: "se" },
  { name: "Polish", flag: "pl" }, { name: "Indonesian", flag: "id" }, { name: "Thai", flag: "th" },
  { name: "Russian", flag: "ru" },
] as const;

const COPY: Record<string, Record<string, string>> = {
  "English": {
    "languageName": "English",
    "heroTitle": "The most fun way to learn languages!",
    "heroSub": "Learn a little every day.",
    "getStarted": "GET STARTED",
    "login": "I ALREADY HAVE AN ACCOUNT",
    "stripTitle": "18 LANGUAGES. ONE BIG WORLD.",
    "learningFits": "Learning that fits your life",
    "freeFun": "Free. Fun. Effective.",
    "playTitle": "Learning should feel like play.",
    "scienceTitle": "Backed by learning science",
    "rememberTitle": "A smarter way to remember",
    "motivationTitle": "Stay motivated",
    "motivationBody": "Celebrate every little win",
    "personalTitle": "Personalized learning",
    "personalBody": "A path made for you",
    "anywhereTitle": "Learn anywhere",
    "anywhereBody": "Take your learning with you",
    "finalTitle": "Ready to start your language journey?",
    "startFree": "Start learning for free",
    "courses": "Courses",
    "how": "How it works",
    "about": "About",
    "chooseLanguage": "Choose your site language",
    "curious": "Made for curious minds",
    "explore": "Explore 18 languages",
    "habit": "Build a daily habit",
    "skills": "Practice speaking, listening and reading",
    "closing": "Your next chapter starts with hello.",
    "privacy": "Privacy",
    "terms": "Terms",
    "help": "Help"
  },
  "Spanish": {
    "languageName": "Español",
    "heroTitle": "¡La forma más divertida de aprender idiomas!",
    "heroSub": "Aprende un poquito cada día.",
    "getStarted": "COMENZAR",
    "login": "YA TENGO UNA CUENTA",
    "stripTitle": "18 IDIOMAS. UN MUNDO ENORME.",
    "learningFits": "Aprendizaje que se adapta a tu vida",
    "freeFun": "Gratis. Divertido. Eficaz.",
    "playTitle": "Aprender debería sentirse como jugar.",
    "scienceTitle": "Respaldado por la ciencia del aprendizaje",
    "rememberTitle": "Una forma más inteligente de recordar",
    "motivationTitle": "Mantén la motivación",
    "motivationBody": "Celebra cada pequeño logro",
    "personalTitle": "Aprendizaje personalizado",
    "personalBody": "Un camino hecho para ti",
    "anywhereTitle": "Aprende donde quieras",
    "anywhereBody": "Lleva tu aprendizaje contigo",
    "finalTitle": "¿Listo para comenzar tu aventura lingüística?",
    "startFree": "Empieza a aprender gratis",
    "courses": "Cursos",
    "how": "Cómo funciona",
    "about": "Acerca de",
    "chooseLanguage": "Elige el idioma del sitio",
    "curious": "Hecho para mentes curiosas",
    "explore": "Explora 18 idiomas",
    "habit": "Crea un hábito diario",
    "skills": "Practica hablar, escuchar y leer",
    "closing": "Tu próximo capítulo comienza con hola.",
    "privacy": "Privacidad",
    "terms": "Términos",
    "help": "Ayuda"
  },
  "French": {
    "languageName": "Français",
    "heroTitle": "La façon la plus amusante d’apprendre les langues !",
    "heroSub": "Apprends un peu chaque jour.",
    "getStarted": "COMMENCER",
    "login": "J’AI DÉJÀ UN COMPTE",
    "stripTitle": "18 LANGUES. UN GRAND MONDE.",
    "learningFits": "Un apprentissage adapté à ta vie",
    "freeFun": "Gratuit. Ludique. Efficace.",
    "playTitle": "Apprendre devrait être un jeu.",
    "scienceTitle": "Fondé sur les sciences de l’apprentissage",
    "rememberTitle": "Une façon plus intelligente de mémoriser",
    "motivationTitle": "Garde ta motivation",
    "motivationBody": "Célèbre chaque petite victoire",
    "personalTitle": "Apprentissage personnalisé",
    "personalBody": "Un parcours fait pour toi",
    "anywhereTitle": "Apprends partout",
    "anywhereBody": "Emporte ton apprentissage avec toi",
    "finalTitle": "Prêt à commencer ton aventure linguistique ?",
    "startFree": "Commencer gratuitement",
    "courses": "Cours",
    "how": "Comment ça marche",
    "about": "À propos",
    "chooseLanguage": "Choisis la langue du site",
    "curious": "Pour les esprits curieux",
    "explore": "Explore 18 langues",
    "habit": "Crée une habitude quotidienne",
    "skills": "Entraîne-toi à parler, écouter et lire",
    "closing": "Ton prochain chapitre commence par bonjour.",
    "privacy": "Confidentialité",
    "terms": "Conditions",
    "help": "Aide"
  },
  "German": {
    "languageName": "Deutsch",
    "heroTitle": "Sprachenlernen macht so viel Spaß!",
    "heroSub": "Lerne jeden Tag ein bisschen.",
    "getStarted": "LOSLEGEN",
    "login": "ICH HABE BEREITS EIN KONTO",
    "stripTitle": "18 SPRACHEN. EINE GROSSE WELT.",
    "learningFits": "Lernen, das zu deinem Leben passt",
    "freeFun": "Kostenlos. Spielerisch. Effektiv.",
    "playTitle": "Lernen sollte sich wie Spielen anfühlen.",
    "scienceTitle": "Wissenschaftlich fundiertes Lernen",
    "rememberTitle": "Cleverer merken",
    "motivationTitle": "Bleib motiviert",
    "motivationBody": "Feiere jeden kleinen Erfolg",
    "personalTitle": "Personalisiertes Lernen",
    "personalBody": "Ein Lernweg für dich",
    "anywhereTitle": "Überall lernen",
    "anywhereBody": "Nimm dein Lernen mit",
    "finalTitle": "Bereit für dein Sprachabenteuer?",
    "startFree": "Kostenlos lernen",
    "courses": "Kurse",
    "how": "So funktioniert es",
    "about": "Über uns",
    "chooseLanguage": "Wähle die Seitensprache",
    "curious": "Für neugierige Köpfe",
    "explore": "Entdecke 18 Sprachen",
    "habit": "Baue eine tägliche Gewohnheit auf",
    "skills": "Übe Sprechen, Hören und Lesen",
    "closing": "Dein nächstes Kapitel beginnt mit Hallo.",
    "privacy": "Datenschutz",
    "terms": "Bedingungen",
    "help": "Hilfe"
  },
  "Japanese": {
    "languageName": "日本語",
    "heroTitle": "いちばん楽しい語学学習！",
    "heroSub": "毎日少しずつ学ぼう。",
    "getStarted": "はじめる",
    "login": "アカウントをお持ちですか？",
    "stripTitle": "18の言語。広がる世界。",
    "learningFits": "毎日に合った学び方",
    "freeFun": "無料。楽しい。効果的。",
    "playTitle": "遊ぶように学ぼう。",
    "scienceTitle": "学習科学に基づく",
    "rememberTitle": "もっと賢く覚えよう",
    "motivationTitle": "やる気をキープ",
    "motivationBody": "小さな成功を祝おう",
    "personalTitle": "あなたに合わせた学習",
    "personalBody": "あなたのための学習ルート",
    "anywhereTitle": "どこでも学べる",
    "anywhereBody": "学びを持ち歩こう",
    "finalTitle": "語学の旅を始める準備はできた？",
    "startFree": "無料で学習を始める",
    "courses": "コース",
    "how": "使い方",
    "about": "概要",
    "chooseLanguage": "サイトの言語を選択",
    "curious": "好奇心あふれる人のために",
    "explore": "18言語を見つけよう",
    "habit": "毎日の習慣を作ろう",
    "skills": "話す・聞く・読む練習",
    "closing": "次の物語は「こんにちは」から。",
    "privacy": "プライバシー",
    "terms": "利用規約",
    "help": "ヘルプ"
  },
  "Korean": {
    "languageName": "한국어",
    "heroTitle": "가장 재미있게 언어를 배우는 방법!",
    "heroSub": "매일 조금씩 배워 보세요.",
    "getStarted": "시작하기",
    "login": "이미 계정이 있어요",
    "stripTitle": "18개 언어, 더 넓은 세상",
    "learningFits": "일상에 맞는 학습",
    "freeFun": "무료. 재미있게. 효과적으로.",
    "playTitle": "놀듯이 배우세요.",
    "scienceTitle": "학습 과학을 바탕으로",
    "rememberTitle": "더 똑똑하게 기억하기",
    "motivationTitle": "동기 부여 유지하기",
    "motivationBody": "작은 성취도 축하해요",
    "personalTitle": "맞춤형 학습",
    "personalBody": "나만을 위한 학습 경로",
    "anywhereTitle": "어디서나 학습하기",
    "anywhereBody": "배움을 항상 함께하세요",
    "finalTitle": "언어 학습을 시작할 준비가 됐나요?",
    "startFree": "무료로 학습 시작",
    "courses": "코스",
    "how": "이용 방법",
    "about": "소개",
    "chooseLanguage": "사이트 언어 선택",
    "curious": "호기심 많은 사람들을 위해",
    "explore": "18개 언어 둘러보기",
    "habit": "매일 습관 만들기",
    "skills": "말하기, 듣기, 읽기 연습",
    "closing": "다음 이야기는 안녕하세요에서 시작돼요.",
    "privacy": "개인정보",
    "terms": "약관",
    "help": "도움말"
  },
  "Italian": {
    "languageName": "Italiano",
    "heroTitle": "Il modo più divertente per imparare le lingue!",
    "heroSub": "Impara un po’ ogni giorno.",
    "getStarted": "INIZIA",
    "login": "HO GIÀ UN ACCOUNT",
    "stripTitle": "18 LINGUE. UN MONDO DA SCOPRIRE.",
    "learningFits": "Un apprendimento adatto alla tua vita",
    "freeFun": "Gratis. Divertente. Efficace.",
    "playTitle": "Imparare dovrebbe essere un gioco.",
    "scienceTitle": "Basato sulla scienza dell’apprendimento",
    "rememberTitle": "Un modo più intelligente per ricordare",
    "motivationTitle": "Mantieni la motivazione",
    "motivationBody": "Festeggia ogni piccolo traguardo",
    "personalTitle": "Apprendimento personalizzato",
    "personalBody": "Un percorso fatto per te",
    "anywhereTitle": "Impara ovunque",
    "anywhereBody": "Porta l’apprendimento con te",
    "finalTitle": "Pronto a iniziare la tua avventura linguistica?",
    "startFree": "Inizia gratis",
    "courses": "Corsi",
    "how": "Come funziona",
    "about": "Chi siamo",
    "chooseLanguage": "Scegli la lingua del sito",
    "curious": "Per menti curiose",
    "explore": "Esplora 18 lingue",
    "habit": "Crea un’abitudine quotidiana",
    "skills": "Esercitati a parlare, ascoltare e leggere",
    "closing": "Il tuo prossimo capitolo inizia con ciao.",
    "privacy": "Privacy",
    "terms": "Termini",
    "help": "Aiuto"
  },
  "Portuguese": {
    "languageName": "Português",
    "heroTitle": "A maneira mais divertida de aprender idiomas!",
    "heroSub": "Aprenda um pouquinho todos os dias.",
    "getStarted": "COMEÇAR",
    "login": "JÁ TENHO UMA CONTA",
    "stripTitle": "18 IDIOMAS. UM MUNDO INTEIRO.",
    "learningFits": "Aprendizado que combina com sua vida",
    "freeFun": "Grátis. Divertido. Eficaz.",
    "playTitle": "Aprender deve parecer uma brincadeira.",
    "scienceTitle": "Com base na ciência da aprendizagem",
    "rememberTitle": "Uma forma mais inteligente de memorizar",
    "motivationTitle": "Mantenha a motivação",
    "motivationBody": "Comemore cada pequena conquista",
    "personalTitle": "Aprendizado personalizado",
    "personalBody": "Um caminho feito para você",
    "anywhereTitle": "Aprenda em qualquer lugar",
    "anywhereBody": "Leve seu aprendizado com você",
    "finalTitle": "Pronto para começar sua aventura com idiomas?",
    "startFree": "Comece a aprender grátis",
    "courses": "Cursos",
    "how": "Como funciona",
    "about": "Sobre",
    "chooseLanguage": "Escolha o idioma do site",
    "curious": "Feito para mentes curiosas",
    "explore": "Explore 18 idiomas",
    "habit": "Crie um hábito diário",
    "skills": "Pratique fala, escuta e leitura",
    "closing": "Seu próximo capítulo começa com olá.",
    "privacy": "Privacidade",
    "terms": "Termos",
    "help": "Ajuda"
  },
  "Hindi": {
    "languageName": "हिन्दी",
    "heroTitle": "भाषाएँ सीखने का सबसे मज़ेदार तरीका!",
    "heroSub": "हर दिन थोड़ा-थोड़ा सीखें।",
    "getStarted": "शुरू करें",
    "login": "मेरा पहले से खाता है",
    "stripTitle": "18 भाषाएँ। एक बड़ी दुनिया।",
    "learningFits": "आपकी ज़िंदगी के अनुसार सीखना",
    "freeFun": "मुफ़्त। मज़ेदार। असरदार।",
    "playTitle": "सीखना खेल जैसा होना चाहिए।",
    "scienceTitle": "सीखने के विज्ञान पर आधारित",
    "rememberTitle": "याद रखने का बेहतर तरीका",
    "motivationTitle": "प्रेरित रहें",
    "motivationBody": "हर छोटी जीत का जश्न मनाएँ",
    "personalTitle": "आपके लिए व्यक्तिगत सीखना",
    "personalBody": "आपके लिए सीखने का रास्ता",
    "anywhereTitle": "कहीं भी सीखें",
    "anywhereBody": "सीखने को अपने साथ रखें",
    "finalTitle": "क्या आप भाषा सीखने की यात्रा शुरू करने के लिए तैयार हैं?",
    "startFree": "मुफ़्त सीखना शुरू करें",
    "courses": "कोर्स",
    "how": "यह कैसे काम करता है",
    "about": "हमारे बारे में",
    "chooseLanguage": "साइट की भाषा चुनें",
    "curious": "जिज्ञासु लोगों के लिए",
    "explore": "18 भाषाएँ देखें",
    "habit": "रोज़ की आदत बनाएँ",
    "skills": "बोलने, सुनने और पढ़ने का अभ्यास करें",
    "closing": "आपका अगला अध्याय नमस्ते से शुरू होता है।",
    "privacy": "गोपनीयता",
    "terms": "नियम",
    "help": "मदद"
  },
  "Chinese": {
    "languageName": "中文",
    "heroTitle": "学习语言最有趣的方式！",
    "heroSub": "每天学一点。",
    "getStarted": "开始学习",
    "login": "我已经有账户",
    "stripTitle": "18种语言，一个广阔世界。",
    "learningFits": "适合你生活的学习方式",
    "freeFun": "免费、有趣、有效。",
    "playTitle": "学习也可以像玩耍一样。",
    "scienceTitle": "以学习科学为基础",
    "rememberTitle": "更聪明地记忆",
    "motivationTitle": "保持学习动力",
    "motivationBody": "庆祝每一个小进步",
    "personalTitle": "个性化学习",
    "personalBody": "为你打造的学习路径",
    "anywhereTitle": "随时随地学习",
    "anywhereBody": "随身开启学习之旅",
    "finalTitle": "准备好开启你的语言之旅了吗？",
    "startFree": "免费开始学习",
    "courses": "课程",
    "how": "使用方式",
    "about": "关于我们",
    "chooseLanguage": "选择网站语言",
    "curious": "为好奇的你打造",
    "explore": "探索18种语言",
    "habit": "养成每日学习习惯",
    "skills": "练习口语、听力和阅读",
    "closing": "你的下一篇章，从你好开始。",
    "privacy": "隐私",
    "terms": "条款",
    "help": "帮助"
  },
  "Arabic": {
    "languageName": "العربية",
    "heroTitle": "أمتع طريقة لتعلّم اللغات!",
    "heroSub": "تعلّم قليلاً كل يوم.",
    "getStarted": "ابدأ الآن",
    "login": "لدي حساب بالفعل",
    "stripTitle": "18 لغة. عالم واحد واسع.",
    "learningFits": "تعلّم يناسب حياتك",
    "freeFun": "مجاني. ممتع. فعّال.",
    "playTitle": "يجب أن يكون التعلّم ممتعاً كاللعب.",
    "scienceTitle": "مدعوم بعلم التعلّم",
    "rememberTitle": "طريقة أذكى للتذكّر",
    "motivationTitle": "حافظ على حماسك",
    "motivationBody": "احتفل بكل إنجاز صغير",
    "personalTitle": "تعلّم مخصص لك",
    "personalBody": "مسار تعلّم صُمم لك",
    "anywhereTitle": "تعلّم في أي مكان",
    "anywhereBody": "اصطحب تعلّمك معك",
    "finalTitle": "هل أنت مستعد لبدء رحلتك اللغوية؟",
    "startFree": "ابدأ التعلّم مجاناً",
    "courses": "الدورات",
    "how": "كيف يعمل",
    "about": "حول",
    "chooseLanguage": "اختر لغة الموقع",
    "curious": "للعقول الفضولية",
    "explore": "استكشف 18 لغة",
    "habit": "كوّن عادة يومية",
    "skills": "تدرّب على التحدث والاستماع والقراءة",
    "closing": "فصلك القادم يبدأ بكلمة مرحباً.",
    "privacy": "الخصوصية",
    "terms": "الشروط",
    "help": "المساعدة"
  },
  "Dutch": {
    "languageName": "Nederlands",
    "heroTitle": "De leukste manier om talen te leren!",
    "heroSub": "Leer elke dag een beetje.",
    "getStarted": "BEGINNEN",
    "login": "IK HEB AL EEN ACCOUNT",
    "stripTitle": "18 TALEN. ÉÉN GROTE WERELD.",
    "learningFits": "Leren dat bij je leven past",
    "freeFun": "Gratis. Leuk. Effectief.",
    "playTitle": "Leren moet voelen als spelen.",
    "scienceTitle": "Gebaseerd op leerwetenschap",
    "rememberTitle": "Slimmer onthouden",
    "motivationTitle": "Blijf gemotiveerd",
    "motivationBody": "Vier elke kleine overwinning",
    "personalTitle": "Leren op maat",
    "personalBody": "Een leerpad voor jou",
    "anywhereTitle": "Leer overal",
    "anywhereBody": "Neem je leren overal mee",
    "finalTitle": "Klaar voor je taalavontuur?",
    "startFree": "Begin gratis met leren",
    "courses": "Cursussen",
    "how": "Zo werkt het",
    "about": "Over ons",
    "chooseLanguage": "Kies de sitetaal",
    "curious": "Voor nieuwsgierige geesten",
    "explore": "Ontdek 18 talen",
    "habit": "Bouw een dagelijkse gewoonte op",
    "skills": "Oefen spreken, luisteren en lezen",
    "closing": "Je volgende hoofdstuk begint met hallo.",
    "privacy": "Privacy",
    "terms": "Voorwaarden",
    "help": "Help"
  },
  "Turkish": {
    "languageName": "Türkçe",
    "heroTitle": "Dil öğrenmenin en eğlenceli yolu!",
    "heroSub": "Her gün biraz öğren.",
    "getStarted": "BAŞLA",
    "login": "ZATEN HESABIM VAR",
    "stripTitle": "18 DİL. KOCAMAN BİR DÜNYA.",
    "learningFits": "Hayatına uyan öğrenme",
    "freeFun": "Ücretsiz. Eğlenceli. Etkili.",
    "playTitle": "Öğrenmek oyun gibi hissettirmeli.",
    "scienceTitle": "Öğrenme bilimine dayalı",
    "rememberTitle": "Daha akıllıca hatırla",
    "motivationTitle": "Motivasyonunu koru",
    "motivationBody": "Her küçük başarıyı kutla",
    "personalTitle": "Kişiselleştirilmiş öğrenme",
    "personalBody": "Sana özel bir yol",
    "anywhereTitle": "Her yerde öğren",
    "anywhereBody": "Öğrenmeyi yanında taşı",
    "finalTitle": "Dil yolculuğuna başlamaya hazır mısın?",
    "startFree": "Ücretsiz öğrenmeye başla",
    "courses": "Kurslar",
    "how": "Nasıl çalışır",
    "about": "Hakkında",
    "chooseLanguage": "Site dilini seç",
    "curious": "Meraklı zihinler için",
    "explore": "18 dili keşfet",
    "habit": "Günlük alışkanlık oluştur",
    "skills": "Konuşma, dinleme ve okuma pratiği yap",
    "closing": "Yeni bölümün merhaba ile başlıyor.",
    "privacy": "Gizlilik",
    "terms": "Koşullar",
    "help": "Yardım"
  },
  "Greek": {
    "languageName": "Ελληνικά",
    "heroTitle": "Ο πιο διασκεδαστικός τρόπος εκμάθησης γλωσσών!",
    "heroSub": "Μάθε λίγο κάθε μέρα.",
    "getStarted": "ΞΕΚΙΝΑ",
    "login": "ΕΧΩ ΗΔΗ ΛΟΓΑΡΙΑΣΜΟ",
    "stripTitle": "18 ΓΛΩΣΣΕΣ. ΕΝΑΣ ΜΕΓΑΛΟΣ ΚΟΣΜΟΣ.",
    "learningFits": "Μάθηση που ταιριάζει στη ζωή σου",
    "freeFun": "Δωρεάν. Διασκεδαστικό. Αποτελεσματικό.",
    "playTitle": "Η μάθηση πρέπει να μοιάζει με παιχνίδι.",
    "scienceTitle": "Με βάση την επιστήμη της μάθησης",
    "rememberTitle": "Θυμήσου πιο έξυπνα",
    "motivationTitle": "Μείνε παρακινημένος",
    "motivationBody": "Γιόρτασε κάθε μικρή νίκη",
    "personalTitle": "Εξατομικευμένη μάθηση",
    "personalBody": "Μια διαδρομή για σένα",
    "anywhereTitle": "Μάθε παντού",
    "anywhereBody": "Πάρε τη μάθηση μαζί σου",
    "finalTitle": "Έτοιμος για τη γλωσσική σου περιπέτεια;",
    "startFree": "Ξεκίνα δωρεάν",
    "courses": "Μαθήματα",
    "how": "Πώς λειτουργεί",
    "about": "Σχετικά",
    "chooseLanguage": "Επίλεξε τη γλώσσα του ιστότοπου",
    "curious": "Για περίεργα μυαλά",
    "explore": "Εξερεύνησε 18 γλώσσες",
    "habit": "Δημιούργησε καθημερινή συνήθεια",
    "skills": "Εξασκήσου στην ομιλία, ακρόαση και ανάγνωση",
    "closing": "Το επόμενο κεφάλαιό σου αρχίζει με ένα γεια.",
    "privacy": "Απόρρητο",
    "terms": "Όροι",
    "help": "Βοήθεια"
  },
  "Swedish": {
    "languageName": "Svenska",
    "heroTitle": "Det roligaste sättet att lära sig språk!",
    "heroSub": "Lär dig lite varje dag.",
    "getStarted": "KOM IGÅNG",
    "login": "JAG HAR REDAN ETT KONTO",
    "stripTitle": "18 SPRÅK. EN STOR VÄRLD.",
    "learningFits": "Lärande som passar ditt liv",
    "freeFun": "Gratis. Roligt. Effektivt.",
    "playTitle": "Att lära sig ska kännas som att leka.",
    "scienceTitle": "Bygger på forskning om lärande",
    "rememberTitle": "Kom ihåg på ett smartare sätt",
    "motivationTitle": "Håll motivationen uppe",
    "motivationBody": "Fira varje liten framgång",
    "personalTitle": "Personligt lärande",
    "personalBody": "En väg skapad för dig",
    "anywhereTitle": "Lär dig var som helst",
    "anywhereBody": "Ta med dig lärandet",
    "finalTitle": "Redo att börja ditt språk äventyr?",
    "startFree": "Börja lära dig gratis",
    "courses": "Kurser",
    "how": "Så fungerar det",
    "about": "Om oss",
    "chooseLanguage": "Välj webbplatsens språk",
    "curious": "För nyfikna sinnen",
    "explore": "Utforska 18 språk",
    "habit": "Skapa en daglig vana",
    "skills": "Öva på att tala, lyssna och läsa",
    "closing": "Ditt nästa kapitel börjar med hej.",
    "privacy": "Integritet",
    "terms": "Villkor",
    "help": "Hjälp"
  },
  "Polish": {
    "languageName": "Polski",
    "heroTitle": "Najprzyjemniejszy sposób nauki języków!",
    "heroSub": "Ucz się trochę każdego dnia.",
    "getStarted": "ZACZNIJ",
    "login": "MAM JUŻ KONTO",
    "stripTitle": "18 JĘZYKÓW. WIELKI ŚWIAT.",
    "learningFits": "Nauka dopasowana do twojego życia",
    "freeFun": "Za darmo. Przyjemnie. Skutecznie.",
    "playTitle": "Nauka powinna przypominać zabawę.",
    "scienceTitle": "Oparte na nauce o uczeniu się",
    "rememberTitle": "Zapamiętuj skuteczniej",
    "motivationTitle": "Nie trać motywacji",
    "motivationBody": "Świętuj każdy mały sukces",
    "personalTitle": "Nauka dopasowana do ciebie",
    "personalBody": "Ścieżka stworzona dla ciebie",
    "anywhereTitle": "Ucz się wszędzie",
    "anywhereBody": "Zabierz naukę ze sobą",
    "finalTitle": "Gotowy na językową przygodę?",
    "startFree": "Zacznij naukę za darmo",
    "courses": "Kursy",
    "how": "Jak to działa",
    "about": "O nas",
    "chooseLanguage": "Wybierz język strony",
    "curious": "Dla ciekawych świata",
    "explore": "Odkryj 18 języków",
    "habit": "Zbuduj codzienny nawyk",
    "skills": "Ćwicz mówienie, słuchanie i czytanie",
    "closing": "Twój kolejny rozdział zaczyna się od cześć.",
    "privacy": "Prywatność",
    "terms": "Warunki",
    "help": "Pomoc"
  },
  "Indonesian": {
    "languageName": "Bahasa Indonesia",
    "heroTitle": "Cara paling seru untuk belajar bahasa!",
    "heroSub": "Belajar sedikit setiap hari.",
    "getStarted": "MULAI",
    "login": "SAYA SUDAH PUNYA AKUN",
    "stripTitle": "18 BAHASA. SATU DUNIA BESAR.",
    "learningFits": "Belajar yang cocok dengan hidupmu",
    "freeFun": "Gratis. Seru. Efektif.",
    "playTitle": "Belajar harus terasa seperti bermain.",
    "scienceTitle": "Didukung ilmu pembelajaran",
    "rememberTitle": "Ingat dengan lebih cerdas",
    "motivationTitle": "Tetap termotivasi",
    "motivationBody": "Rayakan setiap kemajuan kecil",
    "personalTitle": "Belajar yang dipersonalisasi",
    "personalBody": "Jalur belajar untukmu",
    "anywhereTitle": "Belajar di mana saja",
    "anywhereBody": "Bawa pengalaman belajar ke mana pun",
    "finalTitle": "Siap memulai petualangan bahasamu?",
    "startFree": "Mulai belajar gratis",
    "courses": "Kursus",
    "how": "Cara kerja",
    "about": "Tentang",
    "chooseLanguage": "Pilih bahasa situs",
    "curious": "Untuk pikiran yang ingin tahu",
    "explore": "Jelajahi 18 bahasa",
    "habit": "Bangun kebiasaan harian",
    "skills": "Latih berbicara, mendengarkan, dan membaca",
    "closing": "Bab berikutnya dimulai dengan halo.",
    "privacy": "Privasi",
    "terms": "Ketentuan",
    "help": "Bantuan"
  },
  "Thai": {
    "languageName": "ภาษาไทย",
    "heroTitle": "วิธีเรียนภาษาที่สนุกที่สุด!",
    "heroSub": "เรียนรู้วันละนิด",
    "getStarted": "เริ่มต้น",
    "login": "ฉันมีบัญชีแล้ว",
    "stripTitle": "18 ภาษา โลกใบใหญ่",
    "learningFits": "การเรียนรู้ที่เข้ากับชีวิตคุณ",
    "freeFun": "ฟรี สนุก ได้ผล",
    "playTitle": "การเรียนรู้ควรสนุกเหมือนการเล่น",
    "scienceTitle": "อิงหลักวิทยาศาสตร์การเรียนรู้",
    "rememberTitle": "จดจำได้อย่างชาญฉลาด",
    "motivationTitle": "รักษาแรงจูงใจ",
    "motivationBody": "ฉลองทุกความสำเร็จเล็ก ๆ",
    "personalTitle": "การเรียนรู้เฉพาะบุคคล",
    "personalBody": "เส้นทางที่ออกแบบเพื่อคุณ",
    "anywhereTitle": "เรียนรู้ได้ทุกที่",
    "anywhereBody": "พกการเรียนรู้ไปกับคุณ",
    "finalTitle": "พร้อมเริ่มการเดินทางทางภาษาแล้วหรือยัง?",
    "startFree": "เริ่มเรียนฟรี",
    "courses": "คอร์ส",
    "how": "วิธีการทำงาน",
    "about": "เกี่ยวกับเรา",
    "chooseLanguage": "เลือกภาษาของเว็บไซต์",
    "curious": "สำหรับคนช่างสงสัย",
    "explore": "สำรวจ 18 ภาษา",
    "habit": "สร้างนิสัยประจำวัน",
    "skills": "ฝึกพูด ฟัง และอ่าน",
    "closing": "บทต่อไปของคุณเริ่มต้นด้วยคำว่าสวัสดี",
    "privacy": "ความเป็นส่วนตัว",
    "terms": "ข้อกำหนด",
    "help": "ช่วยเหลือ"
  },
  "Russian": {
    "languageName": "Русский",
    "heroTitle": "Самый увлекательный способ изучать языки!",
    "heroSub": "Учись понемногу каждый день.",
    "getStarted": "НАЧАТЬ",
    "login": "У МЕНЯ УЖЕ ЕСТЬ АККАУНТ",
    "stripTitle": "18 ЯЗЫКОВ. ОДИН БОЛЬШОЙ МИР.",
    "learningFits": "Обучение в твоём ритме",
    "freeFun": "Бесплатно. Весело. Эффективно.",
    "playTitle": "Учёба должна быть похожа на игру.",
    "scienceTitle": "На основе науки об обучении",
    "rememberTitle": "Запоминай эффективнее",
    "motivationTitle": "Не теряй мотивацию",
    "motivationBody": "Отмечай каждую маленькую победу",
    "personalTitle": "Персональное обучение",
    "personalBody": "Путь, созданный для тебя",
    "anywhereTitle": "Учись где угодно",
    "anywhereBody": "Учись в любом месте",
    "finalTitle": "Готов начать своё языковое приключение?",
    "startFree": "Начать бесплатно",
    "courses": "Курсы",
    "how": "Как это работает",
    "about": "О нас",
    "chooseLanguage": "Выбери язык сайта",
    "curious": "Для любознательных",
    "explore": "Открой 18 языков",
    "habit": "Создай ежедневную привычку",
    "skills": "Практикуй речь, аудирование и чтение",
    "closing": "Твоя следующая глава начинается со слова «привет».",
    "privacy": "Конфиденциальность",
    "terms": "Условия",
    "help": "Помощь"
  }
};
const FEATURES = [
  { icon: "🎮", key: "play", image: "🦉" },
  { icon: "🧠", key: "science", image: "📚" },
  { icon: "🔥", key: "motivation", image: "🏆" },
  { icon: "✨", key: "personal", image: "🧭" },
];

export default function Home() {
  const [siteLanguage, setSiteLanguage] = useState("English");
  const [menuOpen, setMenuOpen] = useState(false);
  const [offset, setOffset] = useState(0);
  const [mobileMenu, setMobileMenu] = useState(false);
  const t = (key: string) => COPY[siteLanguage]?.[key] || COPY.English[key] || key;
  const isRtl = siteLanguage === "Arabic";

  useEffect(() => {
    const saved = localStorage.getItem("ll-ui-language");
    if (saved && COPY[saved]) setSiteLanguage(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("ll-ui-language", siteLanguage);
    document.documentElement.lang = siteLanguage === "Chinese" ? "zh" : siteLanguage === "Japanese" ? "ja" : siteLanguage === "Korean" ? "ko" : siteLanguage === "Arabic" ? "ar" : siteLanguage === "Hindi" ? "hi" : siteLanguage.slice(0,2).toLowerCase();
    document.documentElement.dir = isRtl ? "rtl" : "ltr";
  }, [siteLanguage, isRtl]);

  const visibleLanguages = useMemo(() => LANGUAGES.slice(offset, offset + 9), [offset]);
  const selectLanguage = (name: string) => { setSiteLanguage(name); setMenuOpen(false); };

  return (
    <main className={`ll-page ${isRtl ? "rtl" : ""}`}>
      <header className="ll-header">
        <a className="ll-brand" href="#top" aria-label="LingoLeap home"><span className="ll-brand-mark">L</span><span>LingoLeap</span></a>
        <nav className={`ll-nav ${mobileMenu ? "open" : ""}`}>
          <a href="#courses">{t("courses")}</a><a href="#how">{t("how")}</a><a href="#about">{t("about")}</a>
        </nav>
        <div className="ll-header-actions">
          <div className="ll-language-control" onMouseEnter={() => setMenuOpen(true)} onMouseLeave={() => setMenuOpen(false)}>
            <button className="ll-language-trigger" onClick={() => setMenuOpen(v => !v)} aria-expanded={menuOpen}>
              <img src={`https://flagcdn.com/w40/${LANGUAGES.find(x => x.name === siteLanguage)?.flag}.png`} alt="" />
              <span>{t("chooseLanguage")}</span><span className="ll-chevron">⌄</span>
            </button>
            {menuOpen && <div className="ll-language-menu">
              <div className="ll-menu-title">{t("chooseLanguage")}</div>
              <div className="ll-menu-grid">{LANGUAGES.map(item => <button key={item.name} className={siteLanguage === item.name ? "selected" : ""} onClick={() => selectLanguage(item.name)}><img src={`https://flagcdn.com/w40/${item.flag}.png`} alt=""/><span>{COPY[item.name].languageName}</span>{siteLanguage === item.name && <b>✓</b>}</button>)}</div>
            </div>}
          </div>
          <button className="ll-login" onClick={() => document.getElementById("start")?.scrollIntoView({behavior:"smooth"})}>{t("login")}</button>
          <button className="ll-mobile-toggle" onClick={() => setMobileMenu(v => !v)} aria-label="Toggle navigation">☰</button>
        </div>
      </header>

      <div className="ll-language-strip" id="courses">
        <button className="ll-strip-arrow" onClick={() => setOffset(v => Math.max(0, v - 4))} disabled={offset === 0}>‹</button>
        {visibleLanguages.map(item => <button key={item.name} className={`ll-strip-language ${siteLanguage === item.name ? "active" : ""}`} onClick={() => selectLanguage(item.name)}><img src={`https://flagcdn.com/w80/${item.flag}.png`} alt=""/><span>{COPY[item.name].languageName}</span></button>)}
        <button className="ll-strip-arrow" onClick={() => setOffset(v => Math.min(LANGUAGES.length - 9, v + 4))} disabled={offset >= LANGUAGES.length - 9}>›</button>
      </div>

      <section className="ll-hero" id="top">
        
<div className="ll-hero-art" aria-hidden="true">
  <img
    src="/lingoleap-hero.png"
    alt="LingoLeap characters learning together"
    className="ll-hero-image"
  />
</div>

        <div className="ll-hero-copy"><p className="ll-kicker">{t("stripTitle")}</p><h1>{t("heroTitle")}</h1><p className="ll-hero-sub">{t("heroSub")}</p>
          <button className="ll-primary" onClick={() => document.getElementById("start")?.scrollIntoView({behavior:"smooth"})}>{t("getStarted")} <span>→</span></button>
          <button className="ll-secondary" onClick={() => document.getElementById("start")?.scrollIntoView({behavior:"smooth"})}>{t("login")}</button>
          <p className="ll-note">{t("explore")}</p>
        </div>
      </section>

      <section className="ll-proof"><div><strong>18</strong><span>{t("curious")}</span></div><div><strong>5 min</strong><span>{t("habit")}</span></div><div><strong>∞</strong><span>{t("skills")}</span></div></section>

      <section className="ll-section ll-feature-intro" id="how"><div className="ll-section-copy"><p className="ll-kicker">{t("learningFits")}</p><h2>{t("freeFun")}</h2><p>{t("playTitle")}</p><p className="ll-body">{t("motivationBody")}</p></div><div className="ll-visual-panel green-panel">
<div className="ll-phone-image">
  <img
    src="/lingoleap-app.png"
    alt="LingoLeap mobile app preview"
  />
</div>
<span className="visual-spark spark-one">✦</span>
<span className="visual-spark spark-two">✧</span>
</div>
</section>


      
<section className="ll-section ll-science">
  <div className="ll-illustration science-illustration">
    <img
      src="/lingoleap-learning.png"
      alt="LingoLeap interactive language learning"
      className="ll-learning-image"
    />
  </div>

  <div className="ll-section-copy">
    <p className="ll-kicker">{t("scienceTitle")}</p>
    <h2>{t("rememberTitle")}</h2>
    <p className="ll-body">{t("skills")}. {t("habit")}.</p>
  </div>
</section>


      <section className="ll-section ll-motivation"><div className="ll-section-copy"><p className="ll-kicker">{t("motivationTitle")}</p><h2>{t("motivationBody")}</h2><p className="ll-body">{t("closing")}</p></div><div className="ll-illustration trophy-illustration">
  <img src="/lingoleap-fitness.png" alt="Learning through daily practice" className="ll-section-image" />
</div></section>

      <section className="ll-section ll-personal"><div className="ll-illustration path-illustration">
  <img src="/lingoleap-competition.png" alt="Language learning challenge" className="ll-section-image" />
</div></section>
      <section className="ll-anywhere"><div className="ll-anywhere-copy"><p className="ll-kicker">{t("anywhereTitle")}</p><h2>{t("anywhereBody")}</h2><p>{t("closing")}</p><div className="ll-store-pills"><span>▶ Google Play</span><span>● App Store</span></div></div><div className="ll-device-art">
  <img src="/lingoleap-achievement.png" alt="LingoLeap learning achievement" className="ll-section-image" />
</div></section>
      <section className="ll-final-cta" id="start"><div className="cta-mascot">
  <img src="/lingoleap-rewards.png" alt="LingoLeap rewards and achievements" className="ll-section-image" />
</div><p className="ll-kicker">LingoLeap</p>
<h2>{t("finalTitle")}</h2><button className="ll-primary" onClick={() => window.scrollTo({top:0,behavior:"smooth"})}>{t("startFree")} <span>→</span></button></section>

      
    
<footer className="ll-footer" id="about">
  <div className="ll-footer-header">
    <a className="ll-footer-logo" href="#top">
      <span className="ll-footer-owl">●</span>
      LingoLeap
    </a>
    <a className="ll-footer-start" href="#top">
      GET STARTED
    </a>
  </div>

  <div className="ll-footer-main">
    <div className="ll-footer-columns">
      <div>
        <b>About us</b>
        <a href="#courses">Courses</a>
        <a href="#how">Mission</a>
        <a href="#how">Approach</a>
        <a href="#how">Efficacy</a>
        <a href="#about">Research</a>
        <a href="#about">Careers</a>
        <a href="#about">Contact us</a>
      </div>

      <div>
        <b>Products</b>
        <a href="#top">LingoLeap</a>
        <a href="#courses">Language courses</a>
        <a href="#about">LingoLeap Plus</a>
        <a href="#about">Gift LingoLeap</a>
      </div>

      <div>
        <b>Apps</b>
        <a href="#about">LingoLeap for Android</a>
        <a href="#about">LingoLeap for iOS</a>
      </div>

      <div>
        <b>Help and support</b>
        <a href="#about">FAQs</a>
        <a href="#about">Contact support</a>
        <a href="#about">Status</a>
      </div>

      <div>
        <b>Privacy and terms</b>
        <a href="#about">Community guidelines</a>
        <a href="#about">Terms</a>
        <a href="#about">Privacy</a>
      </div>
    </div>

    <div className="ll-footer-social">
      <b>Social</b>
      <a href="#about">Instagram</a>
      <a href="#about">TikTok</a>
      <a href="#about">YouTube</a>
      <a href="#about">LinkedIn</a>
    </div>
  </div>

  <div className="ll-footer-languages">
    <b>Site language:</b>
    <div>
      {LANGUAGES.map(item => (
        <button key={item.name} onClick={() => selectLanguage(item.name)}>
          {COPY[item.name].languageName}
        </button>
      ))}
    </div>
  </div>
</footer>
</main>
  );
}

