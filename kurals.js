/* Thirukural data grouped by emotion.
   Each kural: no, line1, line2 (Tamil original), meaning {en, ta}.
   NOTE: verify numbers/text against an official edition before final submission. */
window.EMOTIONS = [
  {
    id: 'happy', emoji: '😊',
    label: { en: 'Happy', ta: 'மகிழ்ச்சி' },
    intro: {
      en: "That's wonderful! Happiness grows when it is shared. Here is a kural for your joy:",
      ta: 'அருமை! மகிழ்ச்சி பகிரும்போது பெருகும். உங்களுக்கான குறள் இதோ:'
    },
    keywords: ['happy', 'joy', 'glad', 'excited', 'great', 'wonderful', 'santhosham', 'sandhosam', 'magizhchi', 'mahizhchi', 'மகிழ்ச்சி', 'சந்தோஷம்', 'சந்தோசம்'],
    kurals: [
      { no: 66, line1: 'குழல்இனிது யாழ்இனிது என்பதம் மக்கள்', line2: 'மழலைச்சொல் கேளா தவர்',
        meaning: { en: "'The flute is sweet, the lute is sweet,' say only those who have not heard the lisping speech of their own children.",
                   ta: 'குழலும் யாழும் இனிமை என்பவர்கள், தம் பிள்ளைகளின் மழலைச் சொல்லைக் கேட்காதவர்களே.' } },
      { no: 322, line1: 'பகுத்துண்டு பல்லுயிர் ஓம்புதல் நூலோர்', line2: 'தொகுத்தவற்றுள் எல்லாம் தலை',
        meaning: { en: 'Sharing what you have and caring for all living beings is the foremost of all virtues the wise have compiled. Share your joy too!',
                   ta: 'பகிர்ந்துண்டு எல்லா உயிர்களையும் காப்பதே அறநூலோர் கூறியவற்றுள் தலைசிறந்தது. உங்கள் மகிழ்ச்சியையும் பகிருங்கள்!' } }
    ]
  },
  {
    id: 'reunion', emoji: '🤝',
    label: { en: 'Met a friend after long', ta: 'நண்பரை சந்தித்த மகிழ்ச்சி' },
    intro: {
      en: 'Meeting a dear friend after a long time is a special joy! Here is what Valluvar says about true friendship:',
      ta: 'நீண்ட நாட்களுக்குப் பின் நண்பரைச் சந்திப்பது தனி மகிழ்ச்சி! உண்மையான நட்பு பற்றி வள்ளுவர் கூறுவது:'
    },
    keywords: ['friend', 'met', 'meet', 'meeting', 'reunion', 'long time', 'after long', 'nanban', 'nanbar', 'நண்பன்', 'நண்பர்', 'நண்பனை', 'சந்தித்த', 'சந்திப்பு'],
    kurals: [
      { no: 786, line1: 'முகநக நட்பது நட்பன்று நெஞ்சத்து', line2: 'அகநக நட்பது நட்பு',
        meaning: { en: 'Friendship is not just smiling faces; true friendship is when the heart itself smiles.',
                   ta: 'முகம் மட்டும் மலர்வது நட்பல்ல; உள்ளம் மலர்ந்து பழகுவதே உண்மையான நட்பு.' } },
      { no: 783, line1: 'நவில்தொறும் நூல்நயம் போலும் பயில்தொறும்', line2: 'பண்புடை யாளர் தொடர்பு',
        meaning: { en: 'Like a good book that gives more delight each time you read it, friendship with good people grows sweeter with closeness.',
                   ta: 'படிக்கப் படிக்க நூல் இன்பம் தருவது போல, பழகப் பழக நல்ல நண்பர்களின் நட்பும் இனிக்கும்.' } }
    ]
  },
  {
    id: 'sad', emoji: '😢',
    label: { en: 'Sad', ta: 'சோகம்' },
    intro: {
      en: "I'm sorry you are feeling low. This too will pass. Here is a kural for you:",
      ta: 'நீங்கள் வருத்தத்தில் இருப்பது கவலை அளிக்கிறது. இதுவும் கடந்து போகும். உங்களுக்கான குறள்:'
    },
    keywords: ['sad', 'cry', 'crying', 'upset', 'unhappy', 'feel bad', 'hurt', 'varutham', 'varuththam', 'azhugai', 'sogam', 'சோகம்', 'வருத்தம்', 'அழுகை', 'அழுகிறேன்'],
    kurals: [
      { no: 621, line1: 'இடுக்கண் வருங்கால் நகுக அதனை', line2: 'அடுத்தூர்வது அஃதொப்ப தில்',
        meaning: { en: 'When trouble comes, smile through it; nothing conquers trouble like that.',
                   ta: 'துன்பம் வரும்போது கலங்காமல் சிரியுங்கள்; அதை வெல்ல அதைவிடச் சிறந்த வழி இல்லை.' } },
      { no: 623, line1: 'இடும்பைக்கு இடும்பை படுப்பர் இடும்பைக்கு', line2: 'இடும்பை படாஅ தவர்',
        meaning: { en: 'Those who do not grieve over their sorrows make sorrow itself grieve.',
                   ta: 'துன்பத்துக்காக வருந்தாதவர்கள், அந்தத் துன்பத்தையே வருந்தச் செய்துவிடுவார்கள்.' } }
    ]
  },
  {
    id: 'stressed', emoji: '😰',
    label: { en: 'Stressed / Worried', ta: 'மன அழுத்தம் / கவலை' },
    intro: {
      en: 'Take a deep breath. A calm mind finds a way. Here is a kural for you:',
      ta: 'ஆழ்ந்து மூச்சு விடுங்கள். அமைதியான மனம் வழி காணும். உங்களுக்கான குறள்:'
    },
    keywords: ['stress', 'stressed', 'anxious', 'anxiety', 'worried', 'worry', 'tension', 'scared', 'afraid', 'fear', 'kavalai', 'bayam', 'payam', 'கவலை', 'பயம்', 'மன அழுத்தம்', 'டென்ஷன்'],
    kurals: [
      { no: 622, line1: 'வெள்ளத் தனைய இடும்பை அறிவுடையான்', line2: 'உள்ளத்தின் உள்ளக் கெடும்',
        meaning: { en: 'A flood of sorrow vanishes the moment a wise person sets their mind to face it.',
                   ta: 'வெள்ளம் போல் பெருகிய துன்பமும், அறிவுடையவன் மனத்தில் அதை எதிர்கொள்ள நினைத்தவுடன் விலகிவிடும்.' } },
      { no: 429, line1: 'எதிரதாக் காக்கும் அறிவினார்க்கு இல்லை', line2: 'அதிர வருவதோர் நோய்',
        meaning: { en: 'Those wise enough to foresee and guard against what is coming have no sudden calamity to fear.',
                   ta: 'வரப்போவதை முன்கூட்டியே அறிந்து காக்கும் அறிவுடையவர்க்கு, திடீரென வரும் துன்பம் இல்லை.' } }
    ]
  },
  {
    id: 'angry', emoji: '😠',
    label: { en: 'Angry', ta: 'கோபம்' },
    intro: {
      en: 'Anger is natural, but let it pass before you act. Valluvar advises:',
      ta: 'கோபம் இயல்புதான்; ஆனால் செயல்படும் முன் அது தணியட்டும். வள்ளுவர் கூறுவது:'
    },
    keywords: ['angry', 'anger', 'mad', 'furious', 'irritated', 'annoyed', 'kobam', 'kovam', 'கோபம்', 'கோவம்', 'எரிச்சல்'],
    kurals: [
      { no: 301, line1: 'செல்லிடத்துக் காப்பான் சினம்காப்பான் அல்லிடத்துக்', line2: 'காக்கின்என் காவாக்கால் என்',
        meaning: { en: 'Control your anger where it can be put to use (before those you can affect); where it cannot, controlling it or not makes no difference.',
                   ta: 'பலிக்கும் இடத்தில் கோபத்தை அடக்குபவனே உண்மையில் அடக்குபவன்; பலிக்காத இடத்தில் அடக்கினால் என்ன, அடக்காவிட்டால் என்ன?' } },
      { no: 314, line1: 'இன்னா செய்தாரை ஒறுத்தல் அவர்நாண', line2: 'நன்னயம் செய்து விடல்',
        meaning: { en: 'The best punishment for one who wronged you is to do them a kindness so that they feel ashamed.',
                   ta: 'தீமை செய்தவருக்குத் திருப்பி நன்மை செய்தால், அவரே வெட்கப்படுவார்; அதுவே அவருக்கான தண்டனை.' } },
      { no: 303, line1: 'மறத்தல் வெகுளியை யார்மாட்டும் தீய', line2: 'பிறத்தல் அதனான் வரும்',
        meaning: { en: 'Forget anger toward everyone, for evil things are born from it.',
                   ta: 'யாரிடமும் கோபத்தை மறந்துவிடுங்கள்; கோபத்தால் தீமைகளே பிறக்கும்.' } }
    ]
  },
  {
    id: 'lonely', emoji: '🫂',
    label: { en: 'Lonely / Missing someone', ta: 'தனிமை / யாரையோ நினைத்தல்' },
    intro: {
      en: "You are not alone. Thinking of someone dear is itself a kind of warmth. Here is a kural:",
      ta: 'நீங்கள் தனியாக இல்லை. அன்பானவரை நினைப்பதே ஒரு வகை அரவணைப்புதான். உங்களுக்கான குறள்:'
    },
    keywords: ['lonely', 'alone', 'miss', 'missing', 'missed', 'thaniya', 'thanimai', 'தனிமை', 'தனியா', 'மிஸ்'],
    kurals: [
      { no: 788, line1: 'உடுக்கை இழந்தவன் கைபோல ஆங்கே', line2: 'இடுக்கண் களைவதாம் நட்பு',
        meaning: { en: 'Like the hand that rushes to hold up a slipping garment, true friendship rushes to remove a friend\'s distress. Reach out to someone you trust.',
                   ta: 'ஆடை நழுவும்போது கை உடனே பிடிப்பது போல, நண்பனின் துன்பத்தை உடனே போக்குவதே நட்பு. நம்பிக்கையானவரிடம் பேசுங்கள்.' } },
      { no: 1201, line1: 'உள்ளினும் தீராப் பெருமகிழ் செய்தலால்', line2: 'கள்ளினும் காமம் இனிது',
        meaning: { en: 'Love is sweeter than wine, for even the memory of it gives a joy that never fades.',
                   ta: 'நினைத்தாலும் தீராத பெருமகிழ்ச்சியைத் தருவதால், காதல் கள்ளைவிட இனிமையானது.' } }
    ]
  },
  {
    id: 'grateful', emoji: '🙏',
    label: { en: 'Grateful', ta: 'நன்றி உணர்வு' },
    intro: {
      en: 'Gratitude is a beautiful feeling. Valluvar honours it too:',
      ta: 'நன்றி உணர்வு அழகானது. வள்ளுவரும் அதைப் போற்றுகிறார்:'
    },
    keywords: ['thanks', 'thank', 'grateful', 'thankful', 'blessed', 'nandri', 'நன்றி'],
    kurals: [
      { no: 101, line1: 'செய்யாமல் செய்த உதவிக்கு வையகமும்', line2: 'வானகமும் ஆற்றல் அரிது',
        meaning: { en: 'A favour done without being asked cannot be repaid even by earth and heaven together.',
                   ta: 'உதவி பெறாமலே செய்த உதவிக்கு, மண்ணுலகும் விண்ணுலகும் ஈடாகாது.' } },
      { no: 103, line1: 'தினைத்துணை நன்றி செயினும் பனைத்துணையாக்', line2: 'கொள்வர் பயன்தெரி வார்',
        meaning: { en: 'Even a help as small as a millet seed is seen as big as a palm tree by those who know its worth.',
                   ta: 'தினையளவு உதவி செய்தாலும், அதன் பயனை அறிந்தவர் அதைப் பனையளவாகக் கருதுவர்.' } }
    ]
  },
  {
    id: 'motivated', emoji: '🔥',
    label: { en: 'Need motivation', ta: 'ஊக்கம் வேண்டும்' },
    intro: {
      en: "Let's fuel that fire! Here is a kural to push you forward:",
      ta: 'உங்கள் உத்வேகத்தை உயர்த்துவோம்! முன்னேற உதவும் குறள்:'
    },
    keywords: ['motivate', 'motivated', 'motivation', 'inspire', 'inspired', 'goal', 'ready', 'determined', 'uthsaham', 'ஊக்கம்', 'உற்சாகம்', 'முயற்சி'],
    kurals: [
      { no: 595, line1: 'வெள்ளத் தனைய மலர்நீட்டம் மாந்தர்தம்', line2: 'உள்ளத் தனையது உயர்வு',
        meaning: { en: 'A lotus stalk grows as tall as the water is deep; a person rises as high as their will.',
                   ta: 'நீரின் அளவே தாமரைத் தண்டின் நீளம்; அதுபோல உள்ளத்தின் அளவே மனிதனின் உயர்வு.' } },
      { no: 596, line1: 'உள்ளுவது எல்லாம் உயர்வுள்ளல் மற்றது', line2: 'தள்ளினும் தள்ளாமை நீர்த்து',
        meaning: { en: 'Always think of rising high; even if it does not come true, the thought itself is worthy.',
                   ta: 'எப்போதும் உயர்வையே எண்ணுங்கள்; அது கைகூடாவிட்டாலும் அந்த எண்ணமே சிறப்பு.' } },
      { no: 396, line1: 'தொட்டனைத் தூறும் மணற்கேணி மாந்தர்க்குக்', line2: 'கற்றனைத் தூறும் அறிவு',
        meaning: { en: 'The deeper you dig a sand well, the more water springs; the more you learn, the more wisdom flows.',
                   ta: 'தோண்டத் தோண்ட மணற்கேணியில் நீர் ஊறுவது போல, கற்கக் கற்க அறிவு பெருகும்.' } }
    ]
  },
  {
    id: 'failure', emoji: '💔',
    label: { en: 'Failed / Hopeless', ta: 'தோல்வி / நம்பிக்கையின்மை' },
    intro: {
      en: 'Failure is a step, not the end. Do not give up. Here is a kural for you:',
      ta: 'தோல்வி ஒரு படி, முடிவல்ல. விட்டுவிடாதீர்கள். உங்களுக்கான குறள்:'
    },
    keywords: ['fail', 'failed', 'failure', 'lost', 'hopeless', 'give up', 'giving up', 'worthless', 'defeated', 'tholvi', 'தோல்வி', 'தோற்று'],
    kurals: [
      { no: 620, line1: 'ஊழையும் உப்பக்கம் காண்பர் உலைவின்றித்', line2: 'தாழாது உஞற்று பவர்',
        meaning: { en: 'Those who strive without tiring or slackening will see even fate turn its back.',
                   ta: 'சோர்வின்றித் தளராது முயல்பவர்கள் விதியையும் வென்றுவிடுவார்கள்.' } },
      { no: 611, line1: 'அருமை உடைத்தென்று அசாவாமை வேண்டும்', line2: 'பெருமை முயற்சி தரும்',
        meaning: { en: "Do not lose heart saying 'this is too hard'; effort itself brings greatness.",
                   ta: "‘இது கடினம்’ என்று தளராதீர்கள்; முயற்சியே பெருமையைத் தரும்." } },
      { no: 625, line1: 'அடுக்கி வரினும் அழிவிலான் உற்ற', line2: 'இடுக்கண் இடுக்கட் படும்',
        meaning: { en: 'Troubles themselves are troubled when they meet one who does not break down even when they pile up.',
                   ta: 'துன்பங்கள் அடுக்கடுக்காக வந்தாலும் தளராதவனிடம் துன்பமே துன்பப்படும்.' } }
    ]
  },
  {
    id: 'love', emoji: '❤️',
    label: { en: 'In love', ta: 'காதல்' },
    intro: {
      en: 'Ah, love is in the air! Valluvar wrote beautifully about it too:',
      ta: 'ஆஹா, காதல்! வள்ளுவரும் அழகாக எழுதியுள்ளார்:'
    },
    keywords: ['love', 'crush', 'romantic', 'romance', 'in love', 'kadhal', 'kaadhal', 'காதல்', 'காதலி', 'காதலன்'],
    kurals: [
      { no: 1327, line1: 'ஊடலில் தோற்றவர் வென்றார் அதுமன்னும்', line2: 'கூடலிற் காணப் படும்',
        meaning: { en: 'In a lovers\' quarrel, the one who yields is the real winner; it shows in the union that follows.',
                   ta: 'காதலர் ஊடலில் விட்டுக்கொடுத்தவரே வெற்றி பெற்றவர்; அது கூடலில் தெரியும்.' } },
      { no: 1330, line1: 'ஊடுதல் காமத்திற்கு இன்பம் அதற்கின்பம்', line2: 'கூடி முயங்கப் பெறின்',
        meaning: { en: 'A little sulking adds sweetness to love, and that sweetness is complete when the lovers unite again.',
                   ta: 'ஊடல் காதலுக்கு இன்பம்; அந்த இன்பம் கூடி இணைவதிலேயே முழுமை பெறும்.' } }
    ]
  },
  {
    id: 'lazy', emoji: '😴',
    label: { en: 'Lazy / Tired', ta: 'சோம்பல்' },
    intro: {
      en: 'Rest is fine, but do not let laziness settle in. Here is a nudge from Valluvar:',
      ta: 'ஓய்வு தேவைதான்; ஆனால் சோம்பல் குடிகொள்ள விடாதீர்கள். வள்ளுவரின் தூண்டுதல்:'
    },
    keywords: ['lazy', 'tired', 'bored', 'boring', 'sleepy', 'no energy', 'sombal', 'சோம்பல்', 'சோர்வு', 'போர்'],
    kurals: [
      { no: 602, line1: 'மடியை மடியா ஒழுகல்', line2: 'குடியைக் குடியாக வேண்டு பவர்',
        meaning: { en: 'Those who wish their family to flourish must banish laziness from their lives.',
                   ta: 'தம் குடும்பம் உயர வேண்டும் என்று நினைப்பவர் சோம்பலை ஒழிக்க வேண்டும்.' } }
    ]
  },
  {
    id: 'jealous', emoji: '😒',
    label: { en: 'Jealous', ta: 'பொறாமை' },
    intro: {
      en: 'Everyone feels it sometimes. Let it go; here is a kural:',
      ta: 'எல்லோருக்கும் சில நேரம் வருவதுதான். விட்டுவிடுங்கள்; இதோ ஒரு குறள்:'
    },
    keywords: ['jealous', 'jealousy', 'envy', 'envious', 'poramai', 'பொறாமை'],
    kurals: [
      { no: 161, line1: 'ஒழுக்காறாக் கொள்க ஒருவன் தன்நெஞ்சத்து', line2: 'அழுக்காறு இன்மை பெறின்',
        meaning: { en: 'Make it your way of life to keep your heart free of envy.',
                   ta: 'மனத்தில் பொறாமை இல்லாமல் வாழ்வதையே ஒழுக்கமாகக் கொள்ளுங்கள்.' } }
    ]
  }
];
