/* ───
   Project: Secret Birthday Gift
   Author: @saklin_01
─── */

/* ─── CLOCK DIAL TICKS & NUMERALS ─── */
(function initClockFace() {
  const tg = document.getElementById('clock-ticks');
  for (let i = 0; i < 60; i++) {
    const ang = (i * 6) * Math.PI / 180;
    const isMajor = (i % 5 === 0);
    const r1 = 126, r2 = isMajor ? 116 : 121;
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', 140 + r1 * Math.sin(ang));
    line.setAttribute('y1', 140 - r1 * Math.cos(ang));
    line.setAttribute('x2', 140 + r2 * Math.sin(ang));
    line.setAttribute('y2', 140 - r2 * Math.cos(ang));
    line.setAttribute('stroke-width', isMajor ? '1.8' : '0.8');
    line.setAttribute('opacity', isMajor ? '0.9' : '0.45');
    tg.appendChild(line);
  }

  const ng = document.getElementById('clock-numerals');
  const nums = ['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'];
  nums.forEach((num, idx) => {
    const ang = (idx * 30) * Math.PI / 180;
    const r = 100;
    const t = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    t.setAttribute('x', 140 + r * Math.sin(ang));
    t.setAttribute('y', 140 - r * Math.cos(ang));
    t.textContent = num;
    ng.appendChild(t);
  });
})();

/* ─── PAGE 1 GOLD DUST ─── */
(function createGoldDust() {
  const wrap = document.getElementById('gold-dust');
  if (!wrap) return;
  const count = window.innerWidth < 768 ? 18 : 30;
  for (let i = 0; i < count; i++) {
    const d = document.createElement('span');
    d.className = 'gold-dust-dot';
    const sz = Math.random() * 6 + 4;
    d.style.cssText = `width:${sz}px;height:${sz}px;left:${8 + Math.random()*84}%;top:${6 + Math.random()*82}%;--gd-d:${5 + Math.random()*5}s;--gd-delay:-${Math.random()*7}s;`;
    wrap.appendChild(d);
  }
})();

/* ─── AUDIO MUTED (PER USER REQUEST) ─── */
function playTick() {}
function playKeyClick() {}
function playMidnightChime() {}

/* ─── INTIMATE CANDLELIGHT MOTES & ROSE PETALS ─── */
(function createBackground() {
  const bg = document.getElementById('bg-ambient');
  if (!bg) return;
  const small = window.innerWidth < 768;
  const moteCount = small ? 3 : 8;
  const petalCount = small ? 3 : 8;
  for (let i = 0; i < moteCount; i++) {
    const m = document.createElement('div');
    m.className = 'candle-mote';
    const msz = Math.random() * 5 + 3;
    m.style.cssText = `width:${msz}px;height:${msz}px;left:${Math.random()*100}%;bottom:${Math.random()*25}%;--md:${Math.random()*5+6}s;--mdelay:-${Math.random()*6}s;`;
    bg.appendChild(m);
  }
  const colors = ['#8a1528','#6b0f1d','#a82035','#4f0b15'];
  for (let i = 0; i < petalCount; i++) {
    const p = document.createElement('div');
    p.className = 'petal';
    p.style.cssText = `left:${Math.random()*105}%;width:${Math.random()*12+10}px;height:${Math.random()*14+12}px;background:${colors[Math.floor(Math.random()*colors.length)]};--pd:${Math.random()*4+5}s;--pdelay:-${Math.random()*7}s;`;
    bg.appendChild(p);
  }
})();

/* ─── SHINCHAN PASSCODE VERIFICATION (4 DIGITS) ─── */
const TARGET_PASSCODE = "0110"; // 4-digit passcode

const SHINCHAN_GIFS = {
  ask: "assets/shinchan-birthday.webp",
  wrong: "assets/shinchan-wrong.png"
};

let enteredDigits = "";

function updateDateBoxes() {
  for (let i = 0; i < 4; i++) {
    const box = document.getElementById(`b${i}`);
    if (!box) continue;
    box.textContent = enteredDigits[i] || "";
    if (i === enteredDigits.length && enteredDigits.length < 4) {
      box.classList.add('active');
    } else {
      box.classList.remove('active');
    }
  }
}
updateDateBoxes();

function pressKey(num) {
  if (enteredDigits.length < 4) {
    enteredDigits += num;
    updateDateBoxes();
    if (enteredDigits.length === 4) {
      setTimeout(submitBirthdayDate, 220);
    }
  }
}

function deleteDigit() {
  if (enteredDigits.length > 0) {
    enteredDigits = enteredDigits.slice(0, -1);
    updateDateBoxes();
  }
}

function submitBirthdayDate() {
  const img = document.getElementById('shinchan-img');
  const txt = document.getElementById('quiz-text');
  const card = document.getElementById('quiz-card');
  const keypad = document.getElementById('keypad');
  const retryBtn = document.getElementById('retry-btn');

  if (enteredDigits.length < 4) {
    txt.textContent = "Please enter all 4 digits! ✨";
    card.classList.remove('shake');
    void card.offsetWidth;
    card.classList.add('shake');
    return;
  }

  if (enteredDigits === TARGET_PASSCODE) {
    if (navigator.vibrate) navigator.vibrate([40, 40, 90]);
    idlePreload();
    // Correct Passcode (0110) - Directly transition to the Surprise Question Screen
    const danceGif = document.getElementById('dance-gif');
    if (danceGif) {
      danceGif.src = DANCE_GIF_URL;
    }
    const archText = document.getElementById('arch-text-path');
    if (archText) {
      archText.textContent = "I have made something for you";
    }
    const textEl = document.querySelector('.arched-text');
    if (textEl) {
      textEl.classList.remove('excited-mode');
    }
    // Animate curved title with Distinct Page 1 Wave In
    triggerTitleAnim('anim-wave-drop');

    const promptEl = document.getElementById('surprise-prompt');
    if (promptEl) {
      promptEl.style.display = 'block';
      promptEl.innerHTML = "Do you wanna see it ?";
      triggerElementAnim(promptEl, 'prompt-entrance-pop');
    }
    const danceWrap = document.querySelector('.dance-gif-wrap');
    if (danceWrap) {
      triggerElementAnim(danceWrap, 'gif-entrance-pop');
    }
    const btnGroup = document.querySelector('.surprise-btn-group');
    if (btnGroup) {
      btnGroup.innerHTML = `
        <button id="btn-yes" class="pill-btn yes-btn" onclick="handleChoice('yes')">
          <span class="btn-shine-tr"></span>
          <span class="btn-label">YES</span>
          <span class="btn-shine-bl"></span>
        </button>
        <button id="btn-no" class="pill-btn no-btn" onclick="handleChoice('no')">
          <span class="btn-shine-tr"></span>
          <span class="btn-label">NO</span>
          <span class="btn-shine-bl"></span>
        </button>
      `;
      triggerElementAnim(btnGroup, 'btn-entrance-bounce');
    }
    document.getElementById('quiz-screen').classList.remove('show');
    document.getElementById('quiz-screen').classList.add('hidden');
    const surpriseEl = document.getElementById('surprise-screen');
    if (surpriseEl) {
      surpriseEl.classList.remove('hidden-screen');
      surpriseEl.classList.add('show-screen');
    }
    launchConfetti();
  } else {
    if (navigator.vibrate) navigator.vibrate(130);
    // Wrong Passcode
    img.src = SHINCHAN_GIFS.wrong;
    txt.textContent = "Oops! Wrong Passcode! Try again, cutie! 🥺";
    card.classList.remove('shake');
    void card.offsetWidth;
    card.classList.add('shake');
    keypad.classList.add('hidden-btn');
    retryBtn.classList.remove('hidden-btn');
  }
}

function resetQuiz() {
  enteredDigits = "";
  updateDateBoxes();
  const img = document.getElementById('shinchan-img');
  const txt = document.getElementById('quiz-text');
  const keypad = document.getElementById('keypad');
  const retryBtn = document.getElementById('retry-btn');

  img.src = SHINCHAN_GIFS.ask;
  txt.textContent = "Enter the 4-digit secret passcode 💖";
  keypad.classList.remove('hidden-btn');
  retryBtn.classList.add('hidden-btn');
}

function triggerTitleAnim(animClass) {
  const svg = document.querySelector('.curved-title-svg');
  if (!svg) return;
  svg.classList.remove('anim-wave-drop', 'anim-excited-bounce');
  svg.style.animation = 'none';
  void svg.offsetWidth;
  svg.style.animation = '';
  svg.classList.add(animClass);
}

function triggerElementAnim(el, animClass) {
  if (!el) return;
  el.classList.remove(animClass);
  el.style.animation = 'none';
  void el.offsetWidth;
  el.style.animation = '';
  el.classList.add(animClass);
}

/* ─── SURPRISE CHOICE INTERACTION (YES / NO) ─── */
const DANCE_GIF_URL = "assets/shinchan-dance.webp";
const PLEADING_GIF_URL = "assets/shinchan-pleading.gif";
const EXCITED_GIF_URL = "assets/shinchan-excited.webp";

function handleChoice(choice) {
  const danceGif = document.getElementById('dance-gif');

  if (choice === 'no') {
    if (danceGif) {
      danceGif.src = PLEADING_GIF_URL;
    }
    const promptEl = document.getElementById('surprise-prompt');
    if (promptEl) {
      promptEl.innerHTML = "Are you sure? 🥺 Please say YES! 💖";
      triggerElementAnim(promptEl, 'prompt-entrance-pop');
    }
    const noBtn = document.getElementById('btn-no');
    if (noBtn) {
      noBtn.style.animation = 'none';
      void noBtn.offsetWidth;
      noBtn.style.animation = 'cardShake 0.4s ease';
    }
    return;
  }

  // Page 6 (Excited) hidden for now (2026-12-28): YES goes straight to gift boxes.
  // To restore page 6, remove the next two lines.
  handleExcitedChoice();
  return;
  // When choice === 'yes' -> Show "Are you really excited?" screen with distinct animation
  const archText = document.getElementById('arch-text-path');
  if (archText) {
    archText.textContent = "Are you really excited?";
  }
  const textEl = document.querySelector('.arched-text');
  if (textEl) {
    textEl.classList.add('excited-mode');
  }
  // Trigger Distinct Energetic Pop & Spring Bounce for "Are you really excited?"
  triggerTitleAnim('anim-excited-bounce');

  if (danceGif) {
    danceGif.src = EXCITED_GIF_URL;
  }
  const danceWrap = document.querySelector('.dance-gif-wrap');
  if (danceWrap) {
    triggerElementAnim(danceWrap, 'gif-entrance-pop');
  }
  const promptEl = document.getElementById('surprise-prompt');
  if (promptEl) {
    promptEl.style.display = 'none';
  }
  const btnGroup = document.querySelector('.surprise-btn-group');
  if (btnGroup) {
    btnGroup.innerHTML = `
      <button class="pill-btn yes-btn" onclick="handleExcitedChoice()">
        <span class="btn-shine-tr"></span>
        <span class="btn-label">YES</span>
        <span class="btn-shine-bl"></span>
      </button>
      <button class="pill-btn yes-btn" onclick="handleExcitedChoice()">
        <span class="btn-shine-tr"></span>
        <span class="btn-label">YES</span>
        <span class="btn-shine-bl"></span>
      </button>
    `;
    triggerElementAnim(btnGroup, 'btn-entrance-bounce');
  }
}

function handleExcitedChoice() {
  launchConfetti();
  const surpriseEl = document.getElementById('surprise-screen');
  const giftEl = document.getElementById('gift-screen');

  setTimeout(() => {
    if (surpriseEl) {
      surpriseEl.classList.remove('show-screen');
      surpriseEl.classList.add('hidden-screen');
    }
    if (giftEl) {
      giftEl.classList.remove('hidden-screen');
      giftEl.classList.add('show-screen');
      launchConfetti();
    }
  }, 400);
}

/* ─── CLOTHESLINE HANGING MEMORIES GALLERY (MATCHING REFERENCE IMAGE 2) ─── */
function openMemoriesModal() {
  hydrateLazyImages(document.getElementById('memories-modal'));
  launchConfetti();
  const modal = document.getElementById('memories-modal');
  if (modal) {
    modal.classList.remove('hidden');
    const container = document.getElementById('memories-board-container');
    if (container) {
      container.style.animation = 'none';
      void container.offsetWidth;
      container.style.animation = 'clotheslineDropIn 0.55s cubic-bezier(0.34, 1.35, 0.64, 1)';
    }
    const track = document.getElementById('clothesline-photos-track');
    if (track) {
      track.scrollTo({ left: 0, behavior: 'smooth' });
    }
  }
}

function closeMemoriesModal() {
  const modal = document.getElementById('memories-modal');
  if (modal) {
    modal.classList.add('hidden');
  }
}

function scrollClothesline(direction) {
  const track = document.getElementById('clothesline-photos-track');
  if (track) {
    const scrollAmount = 260 * direction;
    track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  }
}

let lightboxIndex = 0;
function memoryItems() {
  return Array.from(document.querySelectorAll('.hanging-polaroid-item'));
}
function showLightboxPhoto() {
  const items = memoryItems();
  if (!items.length) return;
  lightboxIndex = (lightboxIndex + items.length) % items.length;
  const item = items[lightboxIndex];
  const img = item.querySelector('img');
  const cap = item.querySelector('.photo-caption-tag');
  const lbImg = document.getElementById('lightbox-img');
  const lbCap = document.getElementById('lightbox-caption');
  if (lbImg && img) { lbImg.src = img.src; lbImg.alt = img.alt || 'Memory photo'; }
  if (lbCap) lbCap.textContent = cap ? cap.textContent : '';
}
function openPhotoLightbox(index) {
  lightboxIndex = index;
  showLightboxPhoto();
  const lb = document.getElementById('photo-lightbox');
  if (lb) lb.classList.remove('hidden');
  if (navigator.vibrate) navigator.vibrate(25);
}
function closePhotoLightbox() {
  const lb = document.getElementById('photo-lightbox');
  if (lb) lb.classList.add('hidden');
}
function stepPhotoLightbox(dir, e) {
  if (e) e.stopPropagation();
  lightboxIndex += dir;
  showLightboxPhoto();
}
function handleLightboxClick(e) {
  if (e.target.id === 'photo-lightbox') closePhotoLightbox();
}
function focusHangingPhoto(el) {
  if (!el) return;
  el.classList.add('active-sway');
  setTimeout(() => el.classList.remove('active-sway'), 1200);
  openPhotoLightbox(memoryItems().indexOf(el));
}
/* Swipe inside the lightbox */
(function initLightboxSwipe() {
  const lb = document.getElementById('photo-lightbox');
  if (!lb) return;
  let startX = null;
  lb.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 45) stepPhotoLightbox(dx < 0 ? 1 : -1);
    startX = null;
  }, { passive: true });
})();

/* ─── MAKE A WISH: BIRTHDAY CAKE (BOX 2) ─── */
let isWishMade = false;
let blownCandlesCount = 0;

function openCakeModal() {
  launchConfetti();
  resetCake();
  const modal = document.getElementById('cake-modal');
  if (modal) modal.classList.remove('hidden');
}

function closeCakeModal() {
  const modal = document.getElementById('cake-modal');
  if (modal) modal.classList.add('hidden');
}

function blowCandle(num, e) {
  if (e) e.stopPropagation();
  const flame = document.getElementById(`flame-${num}`);
  if (flame && !flame.classList.contains('extinguished')) {
    flame.classList.add('extinguished');
    const smoke = document.getElementById(`smoke-${num}`);
    if (smoke) smoke.classList.add('show');
    blownCandlesCount++;
    if (blownCandlesCount >= 7) setTimeout(makeCakeWish, 300);
  }
}

function makeCakeWish(e) {
  if (isWishMade) return;
  isWishMade = true;

  // Extinguish all 7 candles
  for (let i = 1; i <= 7; i++) {
    const flame = document.getElementById(`flame-${i}`);
    if (flame && !flame.classList.contains('extinguished')) {
      flame.classList.add('extinguished');
      const smoke = document.getElementById(`smoke-${i}`);
      if (smoke) setTimeout(() => smoke.classList.add('show'), i * 90);
    }
  }
  if (navigator.vibrate) navigator.vibrate([50, 50, 110]);

  // Celebratory confetti burst
  launchConfetti();
  setTimeout(launchConfetti, 350);

  // Update top arched text to celebration
  const archText = document.getElementById('cake-arch-text');
  if (archText) archText.textContent = "HAPPY BIRTHDAY ! 🎉";

  // Hide hint and show celebration ribbon
  const hint = document.getElementById('cake-footer-hint');
  if (hint) hint.style.display = 'none';

  setTimeout(() => {
    const banner = document.getElementById('cake-wish-banner');
    if (banner) banner.classList.remove('hidden');
  }, 300);
}

function resetCake() {
  isWishMade = false;
  blownCandlesCount = 0;

  for (let i = 1; i <= 7; i++) {
    const flame = document.getElementById(`flame-${i}`);
    if (flame) flame.classList.remove('extinguished');
    const smoke = document.getElementById(`smoke-${i}`);
    if (smoke) smoke.classList.remove('show');
  }

  const archText = document.getElementById('cake-arch-text');
  if (archText) archText.textContent = "MAKE A WISH";

  const hint = document.getElementById('cake-footer-hint');
  if (hint) hint.style.display = 'block';

  const banner = document.getElementById('cake-wish-banner');
  if (banner) banner.classList.add('hidden');
}

const MYSTERY_GIFTS = {
  1: {
    isMemories: true
  },
  2: {
    isCake: true
  },
  3: {
    icon: "👑",
    title: "Gift #3: Lifetime Happiness Pass",
    desc: "Unlimited hugs, endless laughter, and all your deepest birthday wishes coming true! 🎁💫💖"
  }
};

const openedGifts = new Set();
function markGiftOpened(boxNum) {
  const wasLocked = !filmUnlocked();
  openedGifts.add(boxNum);
  const el = document.getElementById('gift-box-' + boxNum);
  if (el) el.classList.add('opened');
  const prog = document.getElementById('gift-progress');
  if (prog) prog.textContent = openedGifts.size + '/5 opened';
  if (wasLocked && filmUnlocked()) {
    const film = document.getElementById('gift-box-5');
    if (film) film.classList.remove('locked');
    const lock = document.getElementById('film-lock');
    if (lock) lock.textContent = '✨';
    launchConfetti();
    showGiftToast('🎬 Final Surprise Unlocked!');
    if (navigator.vibrate) navigator.vibrate([60, 60, 140]);
  }
}
function filmUnlocked() {
  return window.__bypassUsed || [1, 2, 3, 4].every(n => openedGifts.has(n));
}
let giftToastTimer = null;
function showGiftToast(msg) {
  const toast = document.getElementById('gift-toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.remove('hidden');
  clearTimeout(giftToastTimer);
  giftToastTimer = setTimeout(() => toast.classList.add('hidden'), 2600);
}

function openMysteryBox(boxNum) {
  if (boxNum === 5 && !filmUnlocked()) {
    showGiftToast('🔒 Open the other 4 gifts first!');
    const film = document.getElementById('gift-box-5');
    if (film) { film.classList.remove('shake-box'); void film.offsetWidth; film.classList.add('shake-box'); }
    if (navigator.vibrate) navigator.vibrate(120);
    return;
  }
  markGiftOpened(boxNum);
  if (boxNum === 1) { openMemoriesModal(); return; }
  if (boxNum === 2) { openCakeModal(); return; }
  if (boxNum === 3) { openLetterModal(); return; }
  if (boxNum === 4) { openFlipbookModal(); return; }
  if (boxNum === 5) { openFilmModal(); return; }

  launchConfetti();
  const gift = MYSTERY_GIFTS[boxNum] || MYSTERY_GIFTS[3];
  
  const modal = document.getElementById('gift-modal');
  const iconEl = document.getElementById('gift-modal-icon');
  const titleEl = document.getElementById('gift-modal-title');
  const descEl = document.getElementById('gift-modal-desc');

  if (iconEl) iconEl.textContent = gift.icon;
  if (titleEl) titleEl.textContent = gift.title;
  if (descEl) descEl.textContent = gift.desc;

  if (modal) {
    modal.classList.remove('hidden');
  }
}

function closeGiftModal() {
  const modal = document.getElementById('gift-modal');
  if (modal) {
    modal.classList.add('hidden');
  }
}

/* ─── SPECIAL BOX 3: LOVE & BIRTHDAY LETTER (TYPEWRITER ANIMATION) ─── */
const LETTER_SECTIONS = [
  {
    id: 'letter-headline-el',
    text: "Happy birthday to my favourite\nperson! ❤️"
  },
  {
    id: 'letter-p1-el',
    text: "I hope this year brings you everything you've been wishing for and so much more. Thank you for making my days happier, my bad days easier, and my life a little more beautiful just by being in it. 🥺💖"
  },
  {
    id: 'letter-p2-el',
    text: "I'm so lucky to have you, and I can't wait to make a million more memories with you. May Allah bless you, fulfill all your dreams and give all the happiness you deserve."
  },
  {
    id: 'letter-closing-el',
    text: "Happy birthday, my love. I love you more than you know. 🫶🏻🎂❤️"
  }
];

let letterTypewriterTimer = null;
let isLetterTyping = false;

function renderLetterInstant() {
  if (letterTypewriterTimer) {
    clearTimeout(letterTypewriterTimer);
    letterTypewriterTimer = null;
  }
  isLetterTyping = false;
  LETTER_SECTIONS.forEach(sec => {
    const el = document.getElementById(sec.id);
    if (!el) return;
    el.innerHTML = sec.text.replace(/\n/g, '<br>');
  });
  const existingCursor = document.getElementById('letter-typing-cursor');
  if (existingCursor) existingCursor.remove();
  const sig = document.getElementById('letter-signature-el');
  if (sig) sig.classList.add('show');
}

function skipLetterTypewriter() {
  if (isLetterTyping) {
    renderLetterInstant();
  }
}

function startLetterTypewriter() {
  if (letterTypewriterTimer) {
    clearTimeout(letterTypewriterTimer);
    letterTypewriterTimer = null;
  }
  isLetterTyping = true;

  // Clear target containers
  LETTER_SECTIONS.forEach(sec => {
    const el = document.getElementById(sec.id);
    if (el) el.innerHTML = '';
  });

  // Create or reuse blinking neon cursor
  let cursorEl = document.getElementById('letter-typing-cursor');
  if (!cursorEl) {
    cursorEl = document.createElement('span');
    cursorEl.id = 'letter-typing-cursor';
    cursorEl.className = 'typewriter-cursor';
  }

  let secIndex = 0;
  let charIndex = 0;

  function typeNextChar() {
    if (!isLetterTyping) return;

    if (secIndex >= LETTER_SECTIONS.length) {
      isLetterTyping = false;
      const sig = document.getElementById('letter-signature-el');
      if (sig) sig.classList.add('show');
      setTimeout(() => {
        if (cursorEl && cursorEl.parentNode) {
          cursorEl.style.transition = 'opacity 0.6s ease';
          cursorEl.style.opacity = '0';
          setTimeout(() => cursorEl.remove(), 600);
        }
      }, 1600);
      return;
    }

    const currentSection = LETTER_SECTIONS[secIndex];
    const el = document.getElementById(currentSection.id);
    const chars = Array.from(currentSection.text);

    if (charIndex < chars.length) {
      const ch = chars[charIndex];
      charIndex++;

      if (el) {
        if (ch === '\n') {
          el.appendChild(document.createElement('br'));
        } else {
          el.appendChild(document.createTextNode(ch));
        }
        el.appendChild(cursorEl);
      }

      // Natural emotional cadence (pause at punctuation/emojis)
      const delay = (ch === '.' || ch === '!' || ch === '?' || ch === '💖') ? 110 : (ch === ',' ? 50 : 16);
      letterTypewriterTimer = setTimeout(typeNextChar, delay);
    } else {
      secIndex++;
      charIndex = 0;
      letterTypewriterTimer = setTimeout(typeNextChar, 140);
    }
  }

  // Brief pause after polaroid drop before typing begins
  letterTypewriterTimer = setTimeout(typeNextChar, 380);
}

let envelopeOpened = false;
function openLetterModal() {
  hydrateLazyImages(document.getElementById('letter-modal'));
  launchConfetti();
  const modal = document.getElementById('letter-modal');
  if (modal) {
    modal.classList.remove('hidden');
    // Reset to the sealed envelope every time the letter gift is opened
    envelopeOpened = false;
    const stage = document.getElementById('envelope-stage');
    const env = document.getElementById('envelope');
    const card = document.getElementById('letter-card');
    const sig = document.getElementById('letter-signature-el');
    if (stage) stage.classList.remove('opened', 'gone');
    if (env) env.classList.remove('open');
    if (card) card.classList.add('letter-card-waiting');
    if (sig) sig.classList.remove('show');
  }
}
function openEnvelope() {
  if (envelopeOpened) return;
  envelopeOpened = true;
  const stage = document.getElementById('envelope-stage');
  const env = document.getElementById('envelope');
  const card = document.getElementById('letter-card');
  if (env) env.classList.add('open');
  if (navigator.vibrate) navigator.vibrate([35, 40, 70]);
  launchConfetti();
  setTimeout(() => { if (stage) stage.classList.add('opened'); }, 1050);
  setTimeout(() => {
    if (stage) stage.classList.add('gone');
    if (card) {
      card.classList.remove('letter-card-waiting', 'animate-letter');
      void card.offsetWidth;
      card.classList.add('animate-letter');
    }
    startLetterTypewriter();
  }, 1600);
}

function closeLetterModal() {
  if (letterTypewriterTimer) {
    clearTimeout(letterTypewriterTimer);
    letterTypewriterTimer = null;
  }
  isLetterTyping = false;
  const modal = document.getElementById('letter-modal');
  if (modal) modal.classList.add('hidden');
}

function handleLetterOverlayClick(e) {
  if (e.target.id === 'letter-modal' || e.target.classList.contains('letter-bg-backdrop')) {
    closeLetterModal();
  }
}

// Physical Keyboard Listener
window.addEventListener('keydown', (e) => {
  const letterModal = document.getElementById('letter-modal');
  if (letterModal && !letterModal.classList.contains('hidden')) {
    if (e.key === 'Escape') {
      closeLetterModal();
      return;
    }
  }

  const cakeModal = document.getElementById('cake-modal');
  if (cakeModal && !cakeModal.classList.contains('hidden')) {
    if (e.key === 'Escape') {
      closeCakeModal();
      return;
    } else if (e.key === ' ' || e.key === 'Enter') {
      makeCakeWish();
      return;
    }
  }

  const lightbox = document.getElementById('photo-lightbox');
  if (lightbox && !lightbox.classList.contains('hidden')) {
    if (e.key === 'Escape') closePhotoLightbox();
    else if (e.key === 'ArrowRight') stepPhotoLightbox(1);
    else if (e.key === 'ArrowLeft') stepPhotoLightbox(-1);
    return;
  }

  const memModal = document.getElementById('memories-modal');
  if (memModal && !memModal.classList.contains('hidden')) {
    if (e.key === 'ArrowRight' || e.key === ' ') {
      scrollClothesline(1);
      return;
    } else if (e.key === 'ArrowLeft') {
      scrollClothesline(-1);
      return;
    } else if (e.key === 'Escape') {
      closeMemoriesModal();
      return;
    }
  }

  if (!document.getElementById('quiz-screen').classList.contains('show')) return;
  if (e.key >= '0' && e.key <= '9') {
    pressKey(e.key);
  } else if (e.key === 'Backspace') {
    deleteDigit();
  } else if (e.key === 'Enter') {
    submitBirthdayDate();
  }
});

/* ─── BIRTHDAY COUNTDOWN (LIVE, UNTIL 10 JANUARY 2027) ─── */
const hhEl = document.getElementById('hh');
const mmEl = document.getElementById('mm');
const ssEl = document.getElementById('ss');
const secHand = document.getElementById('second-hand');
const minHand = document.getElementById('minute-hand');
const hrHand = document.getElementById('hour-hand');

const BIRTHDAY_TARGET = new Date(2027, 0, 10, 0, 0, 0).getTime(); // 10 January 2027, viewer's local time
const pad = n => String(n).padStart(2, '0');
let countdownTimer = null;

function updateClock(h, m, s) {
  hhEl.textContent = pad(h);
  mmEl.textContent = pad(m);
  ssEl.textContent = pad(s);

  secHand.style.transform = `rotate(${s * 6}deg)`;
  minHand.style.transform = `rotate(${(m + s / 60) * 6}deg)`;
  hrHand.style.transform  = `rotate(${((h % 12) + m / 60) * 30}deg)`;
}

function renderCountdown() {
  const totalSec = Math.max(0, Math.floor((BIRTHDAY_TARGET - Date.now()) / 1000));
  const d = Math.floor(totalSec / 86400);
  const h = Math.floor((totalSec % 86400) / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;

  // Days placeholder is shown only while days remain
  const ddGroup = document.getElementById('dd-group');
  const ddEl = document.getElementById('dd');
  if (d > 0) {
    ddGroup.style.display = '';
    ddEl.textContent = pad(d);
  } else {
    ddGroup.style.display = 'none';
  }

  updateClock(h, m, s);
}

function startCountdown() {
  // After 10 January 2027: no timer, just the red curtain
  if (Date.now() >= BIRTHDAY_TARGET) {
    showAfterBirthday();
    return;
  }
  renderCountdown();
  countdownTimer = setInterval(() => {
    if (Date.now() >= BIRTHDAY_TARGET) {
      clearInterval(countdownTimer);
      renderCountdown();
      setTimeout(triggerMidnight, 700);
    } else {
      renderCountdown();
    }
  }, 1000);
}

function showAfterBirthday() {
  const wrap = document.getElementById('countdown-wrap');
  if (wrap) wrap.classList.add('hidden');
}


/* ─── TEMPORARY BYPASS (REMOVE LATER) ─── */
function bypassToPasscode() {
  window.__bypassUsed = true; // testing: also unlocks the film box
  if (countdownTimer) clearInterval(countdownTimer);
  const btn = document.getElementById('bypass-btn');
  if (btn) btn.style.display = 'none';
  triggerMidnight();
}

/* ─── MIDNIGHT REVEAL ─── */
function triggerMidnight() {
  document.getElementById('midnight-burst').classList.add('flash');
  setTimeout(() => {
    document.getElementById('curtain-left').classList.add('open');
    document.getElementById('curtain-right').classList.add('open');
    document.getElementById('countdown-wrap').classList.add('hidden');
  }, 400);
  setTimeout(() => {
    document.getElementById('quiz-screen').classList.add('show');
  }, 1000);
}

/* ─── CONFETTI SYSTEM ─── */
function launchConfetti() {
  const colors = ['#ff6b9d','#ffd700','#ff4db8','#00bcd4','#69f0ae','#ff5722'];
  const confettiCount = window.innerWidth < 768 ? 14 : 40;
  for (let i = 0; i < confettiCount; i++) {
    const c = document.createElement('div');
    c.className = 'confetti-piece';
    c.addEventListener('animationend', () => c.remove());
    const sz = Math.random() * 10 + 7;
    c.style.cssText = `left:${Math.random()*100}%;top:-20px;width:${sz}px;height:${sz}px;background:${colors[Math.floor(Math.random()*colors.length)]};border-radius:${Math.random()>.5?'50%':'3px'};--cf-d:${Math.random()*3+2}s;--cf-delay:${Math.random()*2}s;`;
    document.body.appendChild(c);
  }
}

/* ─── MOUSE TRAIL HEARTS ─── */
let lastTrail = 0;
document.addEventListener('mousemove', e => {
  const now = Date.now();
  if (now - lastTrail < 200 || !document.getElementById('curtain-left').classList.contains('open')) return;
  if (document.querySelectorAll('.trail-heart').length >= 12) return; // cap live hearts
  lastTrail = now;
  const em = ['💖','💗','💕','✨','🌸'];
  const h = document.createElement('div');
  h.className = 'trail-heart';
  h.textContent = em[Math.floor(Math.random() * em.length)];
  h.style.left = (e.clientX - 10) + 'px';
  h.style.top = (e.clientY - 10) + 'px';
  document.body.appendChild(h);
  setTimeout(() => h.remove(), 800);
}, { passive: true });

/* ─── PAUSE DECORATIVE ANIMATION IN BACKGROUND TABS ─── */
document.addEventListener('visibilitychange', () => {
  document.body.classList.toggle('is-paused', document.hidden);
});

/* ─── START ON LOAD ─── */
startCountdown();


/* ─── PAGE 12 FLIPBOOK (demo pages — replace FLIPBOOK_PAGES with real Canva export) ─── */
const FLIPBOOK_PAGES = [
  'assets/flip-demo-1.jpg', 'assets/flip-demo-2.jpg', 'assets/flip-demo-3.jpg',
  'assets/flip-demo-4.jpg', 'assets/flip-demo-5.jpg', 'assets/flip-demo-6.jpg'
];
let flipIndex = 0, flipAnimating = false;
function renderFlipPage() {
  const img = document.getElementById('flip-img');
  const count = document.getElementById('flipbook-count');
  if (img) img.src = FLIPBOOK_PAGES[flipIndex];
  if (count) count.textContent = (flipIndex + 1) + ' / ' + FLIPBOOK_PAGES.length;
  const next = FLIPBOOK_PAGES[flipIndex + 1];
  if (next) { const pre = new Image(); pre.src = next; }
}
function openFlipbookModal() {
  const m = document.getElementById('flipbook-modal');
  if (m) m.classList.remove('hidden');
  renderFlipPage();
}
function closeFlipbookModal() {
  const m = document.getElementById('flipbook-modal');
  if (m) m.classList.add('hidden');
}
function flipTurn(dir) {
  const target = flipIndex + dir;
  if (flipAnimating || target < 0 || target >= FLIPBOOK_PAGES.length) return;
  flipAnimating = true;
  const page = document.getElementById('flip-page');
  if (page) {
    page.classList.remove('flip-next-anim', 'flip-prev-anim');
    void page.offsetWidth;
    page.classList.add(dir > 0 ? 'flip-next-anim' : 'flip-prev-anim');
  }
  if (navigator.vibrate) navigator.vibrate(15);
  setTimeout(() => { flipIndex = target; renderFlipPage(); }, 220);
  setTimeout(() => { flipAnimating = false; }, 460);
}
(function initFlipSwipe() {
  const stage = document.getElementById('flipbook-stage');
  if (!stage) return;
  let startX = null;
  stage.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  stage.addEventListener('touchend', e => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) flipTurn(dx < 0 ? 1 : -1);
    startX = null;
  }, { passive: true });
})();

/* ─── PAGE 13 FILM (demo clip — replace assets/film-demo.mp4 with the final film) ─── */
function openFilmModal() {
  const m = document.getElementById('film-modal');
  if (m) m.classList.remove('hidden');
}
function closeFilmModal() {
  const v = document.getElementById('film-video');
  if (v) v.pause();
  const m = document.getElementById('film-modal');
  if (m) m.classList.add('hidden');
}
document.addEventListener('DOMContentLoaded', () => {
  const v = document.getElementById('film-video');
  if (v) v.addEventListener('ended', () => {
    const cap = document.getElementById('film-caption');
    if (cap) cap.textContent = 'Happy Birthday, Somu 💖 — Yours, Sahu';
    launchConfetti();
  });
});

/* ─── SPEED: hydrate lazy images + idle-preload next screens ─── */
function hydrateLazyImages(scope) {
  document.querySelectorAll('img[data-lazy-src]').forEach(img => {
    if (!scope || scope.contains(img)) { img.src = img.dataset.lazySrc; img.removeAttribute('data-lazy-src'); }
  });
}
function idlePreload() {
  const run = () => {
    hydrateLazyImages(document);
    [FLIPBOOK_PAGES[0], 'assets/film-poster.jpg'].forEach(src => { const i = new Image(); i.src = src; });
  };
  if ('requestIdleCallback' in window) requestIdleCallback(run, { timeout: 2500 });
  else setTimeout(run, 1200);
}
