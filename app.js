(function () {
  'use strict';

  /* ------------------------------------------------------------------
     Only the language choice is remembered in the browser;
     users and mood history live in the Flask + SQLite backend.
  ------------------------------------------------------------------ */
  var LS_LANG = 'kural_lang';

  /* ------------------------------------------------------------------
     UI text in two languages
  ------------------------------------------------------------------ */
  var I18N = {
    en: {
      appName: 'Kural Companion',
      tagline: 'A Thirukural for exactly how you feel today',
      register: 'Register', login: 'Login',
      name: 'Full name', email: 'Email', password: 'Password (min 6 characters)',
      prefLang: 'Preferred language',
      createAccount: 'Create account', loginBtn: 'Login', logout: 'Logout',
      hello: 'Hello, {name}!',
      howFeel: 'How are you feeling today? Pick a feeling, or just chat with the bot.',
      anotherKural: 'Another kural',
      meaningLabel: 'Meaning',
      kuralNo: 'Thirukural #{n}',
      chatTitle: 'Chat with Kural Bot',
      chatPlaceholder: 'Tell me how you feel…',
      send: 'Send',
      recent: 'Recent moods',
      noHistory: 'No moods yet',
      errFill: 'Please fill in all fields.',
      errShort: 'Password must be at least 6 characters.',
      errExists: 'This email is already registered. Please login.',
      errBad: 'Wrong email or password.',
      errNet: 'Cannot reach the server. Is app.py running?',
      unauthorized: 'Please login again.',
      botWelcome: 'Vanakkam {name}! 🙏 Tell me how you are feeling (for example: happy, sad, angry, stressed, lonely) and I will share a Thirukural for you.',
      botFallback: "I couldn't understand your feeling yet. Try words like happy, sad, angry, stressed, lonely, or tap a feeling card.",
      botHello: 'Hello! How are you feeling today?',
      botBye: "Take care! Come back anytime. 🙏",
      botThanks: "You're welcome! 😊 Tell me if you feel anything else."
    },
    ta: {
      appName: 'குறள் துணை',
      tagline: 'இன்றைய உங்கள் உணர்விற்கேற்ற திருக்குறள்',
      register: 'பதிவு செய்', login: 'உள்நுழை',
      name: 'முழு பெயர்', email: 'மின்னஞ்சல்', password: 'கடவுச்சொல் (குறைந்தது 6 எழுத்துகள்)',
      prefLang: 'விருப்ப மொழி',
      createAccount: 'கணக்கை உருவாக்கு', loginBtn: 'உள்நுழை', logout: 'வெளியேறு',
      hello: 'வணக்கம், {name}!',
      howFeel: 'இன்று எப்படி உணர்கிறீர்கள்? ஒரு உணர்வைத் தேர்ந்தெடுங்கள் அல்லது சாட் செய்யுங்கள்.',
      anotherKural: 'மற்றொரு குறள்',
      meaningLabel: 'பொருள்',
      kuralNo: 'திருக்குறள் #{n}',
      chatTitle: 'குறள் பாட்டுடன் பேசுங்கள்',
      chatPlaceholder: 'உங்கள் உணர்வைச் சொல்லுங்கள்…',
      send: 'அனுப்பு',
      recent: 'சமீபத்திய உணர்வுகள்',
      noHistory: 'இன்னும் எதுவும் இல்லை',
      errFill: 'அனைத்து புலங்களையும் நிரப்பவும்.',
      errShort: 'கடவுச்சொல் குறைந்தது 6 எழுத்துகள் இருக்க வேண்டும்.',
      errExists: 'இந்த மின்னஞ்சல் ஏற்கனவே பதிவு செய்யப்பட்டுள்ளது. உள்நுழையவும்.',
      errBad: 'மின்னஞ்சல் அல்லது கடவுச்சொல் தவறு.',
      errNet: 'சர்வரை அடைய முடியவில்லை. app.py இயங்குகிறதா?',
      unauthorized: 'மீண்டும் உள்நுழையவும்.',
      botWelcome: 'வணக்கம் {name}! 🙏 நீங்கள் எப்படி உணர்கிறீர்கள் என்று சொல்லுங்கள் (எ.கா: மகிழ்ச்சி, சோகம், கோபம், கவலை, தனிமை). உங்களுக்கான திருக்குறளைப் பகிர்கிறேன்.',
      botFallback: 'உங்கள் உணர்வை என்னால் புரிந்துகொள்ள முடியவில்லை. மகிழ்ச்சி, சோகம், கோபம், கவலை, தனிமை போன்ற சொற்களைப் பயன்படுத்துங்கள் அல்லது உணர்வு அட்டையைத் தொடுங்கள்.',
      botHello: 'வணக்கம்! இன்று எப்படி உணர்கிறீர்கள்?',
      botBye: 'பத்திரமாக இருங்கள்! எப்போது வேண்டுமானாலும் வாருங்கள். 🙏',
      botThanks: 'மகிழ்ச்சி! 😊 வேறு ஏதாவது உணர்ந்தால் சொல்லுங்கள்.'
    }
  };

  /* ------------------------------------------------------------------
     State
  ------------------------------------------------------------------ */
  var lang = localStorage.getItem(LS_LANG) || 'en';
  var currentUser = null;
  var currentEmotion = null;
  var kuralIndex = {};   // remembers which kural was shown last per emotion

  /* ------------------------------------------------------------------
     Helpers
  ------------------------------------------------------------------ */
  function $(id) { return document.getElementById(id); }
  function t(key, vars) {
    var s = (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
    if (vars) Object.keys(vars).forEach(function (k) { s = s.replace('{' + k + '}', vars[k]); });
    return s;
  }
  function api(path, method, body) {
    return fetch(path, {
      method: method || 'GET',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: body ? JSON.stringify(body) : undefined
    }).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (data) {
        if (!res.ok) { var err = new Error(data.error || 'errNet'); err.key = data.error || 'errNet'; throw err; }
        return data;
      });
    }, function () { var err = new Error('errNet'); err.key = 'errNet'; throw err; });
  }

  function findEmotion(id) {
    return window.EMOTIONS.filter(function (e) { return e.id === id; })[0];
  }

  /* ------------------------------------------------------------------
     Language handling
  ------------------------------------------------------------------ */
  function applyLanguage() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
      el.placeholder = t(el.getAttribute('data-i18n-ph'));
    });
    document.querySelectorAll('.lang-btn').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-lang') === lang);
    });
    if (currentUser) {
      $('greeting').textContent = t('hello', { name: currentUser.name });
      renderEmotionGrid();
      renderHistory();
      if (currentEmotion) showKural(currentEmotion, kuralIndex[currentEmotion], true);
    }
  }

  function setLang(l) {
    lang = l;
    localStorage.setItem(LS_LANG, l);
    applyLanguage();
    if (currentUser) { api('/api/lang', 'POST', { lang: l }).catch(function () {}); }
  }

  /* ------------------------------------------------------------------
     Auth
  ------------------------------------------------------------------ */
  function showAuthTab(which) {
    var reg = which === 'register';
    $('register-form').hidden = !reg;
    $('login-form').hidden = reg;
    $('tab-register').classList.toggle('active', reg);
    $('tab-login').classList.toggle('active', !reg);
    $('auth-error').textContent = '';
  }

  function onRegister(e) {
    e.preventDefault();
    var name = $('reg-name').value.trim();
    var email = $('reg-email').value.trim();
    var pw = $('reg-password').value;
    var pref = $('reg-lang').value;
    if (!name || !email || !pw) { $('auth-error').textContent = t('errFill'); return; }
    if (pw.length < 6) { $('auth-error').textContent = t('errShort'); return; }
    api('/api/register', 'POST', { name: name, email: email, password: pw, lang: pref })
      .then(startSession)
      .catch(function (err) { $('auth-error').textContent = t(err.key); });
  }

  function onLogin(e) {
    e.preventDefault();
    api('/api/login', 'POST', { email: $('log-email').value.trim(), password: $('log-password').value })
      .then(startSession)
      .catch(function (err) { $('auth-error').textContent = t(err.key); });
  }

  function startSession(user) {
    currentUser = user;
    lang = user.lang || lang;
    localStorage.setItem(LS_LANG, lang);
    $('auth').hidden = true;
    $('app').hidden = false;
    $('chat-log').innerHTML = '';
    $('kural-card').hidden = true;
    currentEmotion = null;
    applyLanguage();
    addBotMessage(t('botWelcome', { name: user.name }));
  }

  function logout() {
    api('/api/logout', 'POST').catch(function () {});
    currentUser = null;
    currentEmotion = null;
    $('app').hidden = true;
    $('auth').hidden = false;
    $('login-form').reset();
    $('register-form').reset();
    showAuthTab('login');
    applyLanguage();
  }

  /* ------------------------------------------------------------------
     Emotions and Kural display
  ------------------------------------------------------------------ */
  function renderEmotionGrid() {
    var grid = $('emotion-grid');
    grid.innerHTML = '';
    window.EMOTIONS.forEach(function (em) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'emotion-btn' + (em.id === currentEmotion ? ' active' : '');
      var e = document.createElement('span'); e.className = 'e'; e.textContent = em.emoji;
      var l = document.createElement('span'); l.textContent = em.label[lang];
      b.appendChild(e); b.appendChild(l);
      b.addEventListener('click', function () { chooseEmotion(em.id, 'card'); });
      grid.appendChild(b);
    });
  }

  function pickKuralIndex(em, keepSame) {
    var n = em.kurals.length;
    var last = kuralIndex[em.id];
    if (keepSame && typeof last === 'number') return last;
    if (typeof last !== 'number') return 0;
    return (last + 1) % n;
  }

  function showKural(emotionId, forcedIdx, keepSame) {
    var em = findEmotion(emotionId);
    if (!em) return;
    var idx = (typeof forcedIdx === 'number') ? forcedIdx : pickKuralIndex(em, keepSame);
    kuralIndex[em.id] = idx;
    var k = em.kurals[idx];
    $('kural-card').hidden = false;
    $('kural-emoji').textContent = em.emoji;
    $('kural-intro').textContent = em.intro[lang];
    $('kural-no').textContent = t('kuralNo', { n: k.no });
    $('kural-l1').textContent = k.line1;
    $('kural-l2').textContent = k.line2;
    $('kural-meaning').textContent = k.meaning[lang];
    $('another').hidden = em.kurals.length < 2;
  }

  function chooseEmotion(emotionId, source) {
    currentEmotion = emotionId;
    var em = findEmotion(emotionId);
    kuralIndex[emotionId] = undefined;
    showKural(emotionId, 0);
    renderEmotionGrid();
    saveMood(emotionId);
    if (source === 'card') {
      addBotMessage(em.intro[lang], em.kurals[0]);
    }
  }

  /* ------------------------------------------------------------------
     Mood history
  ------------------------------------------------------------------ */
  function saveMood(emotionId) {
    api('/api/mood', 'POST', { emotion: emotionId }).then(function (u) {
      currentUser = u;
      renderHistory();
    }).catch(function () {});
  }

  function renderHistory() {
    var box = $('history-list');
    box.innerHTML = '';
    var h = (currentUser && currentUser.history) || [];
    if (!h.length) {
      var s = document.createElement('span');
      s.className = 'chip'; s.textContent = t('noHistory');
      box.appendChild(s);
      return;
    }
    h.slice(0, 6).forEach(function (item) {
      var em = findEmotion(item.id);
      if (!em) return;
      var d = new Date(String(item.ts).replace(' ', 'T') + 'Z');
      var chip = document.createElement('span');
      chip.className = 'chip';
      chip.textContent = em.emoji + ' ' + em.label[lang] + ' · ' +
        d.toLocaleDateString(lang === 'ta' ? 'ta-IN' : 'en-IN', { day: 'numeric', month: 'short' });
      box.appendChild(chip);
    });
  }

  /* ------------------------------------------------------------------
     Chatbot (rule-based keyword matching: English, Tamil, Tanglish)
  ------------------------------------------------------------------ */
  function addMessage(who, text, kural) {
    var log = $('chat-log');
    var m = document.createElement('div');
    m.className = 'msg ' + who;
    var p = document.createElement('div');
    p.textContent = text;
    m.appendChild(p);
    if (kural) {
      var box = document.createElement('div');
      box.className = 'mini-kural';
      var no = document.createElement('div');
      no.className = 'mini-no';
      no.textContent = t('kuralNo', { n: kural.no });
      var l1 = document.createElement('div'); l1.textContent = kural.line1;
      var l2 = document.createElement('div'); l2.textContent = kural.line2;
      var mean = document.createElement('div');
      mean.className = 'mini-meaning';
      mean.textContent = kural.meaning[lang];
      box.appendChild(no); box.appendChild(l1); box.appendChild(l2); box.appendChild(mean);
      m.appendChild(box);
    }
    log.appendChild(m);
    log.scrollTop = log.scrollHeight;
  }

  function addBotMessage(text, kural) { addMessage('bot', text, kural); }

  function onChat(e) {
    e.preventDefault();
    var input = $('chat-input');
    var text = input.value.trim();
    if (!text) return;
    input.value = '';
    addMessage('user', text);

    api('/api/chat', 'POST', { message: text }).then(function (res) {
      if (res.emotion) {
        currentEmotion = res.emotion;
        kuralIndex[res.emotion] = undefined;
        showKural(res.emotion, 0);
        renderEmotionGrid();
        currentUser.history = res.history;
        renderHistory();
        var em = findEmotion(res.emotion);
        addBotMessage(em.intro[lang], em.kurals[0]);
      } else {
        addBotMessage(t('botFallback'));
      }
    }).catch(function (err) {
      addBotMessage(t(err.key === 'unauthorized' ? 'unauthorized' : 'errNet'));
    });
  }

  /* ------------------------------------------------------------------
     Init
  ------------------------------------------------------------------ */
  function init() {
    document.querySelectorAll('.lang-btn').forEach(function (b) {
      b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
    });
    $('tab-register').addEventListener('click', function () { showAuthTab('register'); });
    $('tab-login').addEventListener('click', function () { showAuthTab('login'); });
    $('register-form').addEventListener('submit', onRegister);
    $('login-form').addEventListener('submit', onLogin);
    $('logout').addEventListener('click', logout);
    $('chat-form').addEventListener('submit', onChat);
    $('another').addEventListener('click', function () {
      if (currentEmotion) showKural(currentEmotion);
    });

    applyLanguage();

    api('/api/me').then(startSession).catch(function () {});
  }

  init();
})();
