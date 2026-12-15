document.addEventListener("DOMContentLoaded", () => {
  // --- 1. SAFE STORAGE & DATE HELPERS ---
  function safeSetStorage(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (_) {
      // Ignore storage errors in restricted/private contexts
    }
  }

  function safeGetStorage(key) {
    try {
      return localStorage.getItem(key);
    } catch (_) {
      return null;
    }
  }

  function getUpcomingNewYear() {
    const now = new Date();
    return now.getMonth() === 0 && now.getDate() === 1
      ? now.getFullYear()
      : now.getFullYear() + 1;
  }

  function getNextAnnualEvent(monthIndex, day) {
    const now = new Date();
    const year = now.getFullYear();
    const isToday = now.getMonth() === monthIndex && now.getDate() === day;
    if (isToday) return { date: now, isToday: true, year };

    let target = new Date(year, monthIndex, day, 0, 0, 0);
    if (now > target) {
      target = new Date(year + 1, monthIndex, day, 0, 0, 0);
    }
    return { date: target, isToday: false, year: target.getFullYear() };
  }

  function formatCountdown(monthIndex, day) {
    const { date, isToday } = getNextAnnualEvent(monthIndex, day);
    if (isToday) return "🎉 Today is the day!";

    const diff = date - new Date();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);
    return `${days}d ${hours}h ${minutes}m ${seconds}s`;
  }

  function shuffleArray(items) {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  const lastSeenBySeason = {};
  function pickRandomQuestions(seasonId, pool, count = 10) {
    const previousTexts = new Set(lastSeenBySeason[seasonId] || []);
    const unseen = shuffleArray(pool.filter((q) => !previousTexts.has(q.text)));
    const seen = shuffleArray(pool.filter((q) => previousTexts.has(q.text)));
    const selected = [...unseen, ...seen].slice(0, Math.min(count, pool.length));
    lastSeenBySeason[seasonId] = selected.map((q) => q.text);
    return shuffleArray(selected);
  }

  // --- 2. 30-QUESTION POOLS PER SEASON (90 TOTAL) ---
  const upcomingYear = getUpcomingNewYear();

  const SEASONS = {
    christmas: {
      id: "christmas",
      icon: "🎄",
      accent: "#16a34a",
      navLabel: "Christmas",
      title: "Christmas Gift Eligibility",
      cardDescription: "Find out if you actually made the Nice List, or if Santa is leaving you on seen.",
      subtitle: "10 random questions pulled from a 30-question vault. Santa is checking receipts.",
      month: 11,
      day: 25,
      giftStyle: true,
      questions: [
        { text: "Did you actually show up for your day-ones this year, or were you always 'so busy'? 👀", ideal: "yes" },
        { text: "Have you already bought or budgeted for a gift for someone else in this economy? 💸", ideal: "yes" },
        { text: "Did you leave friends on read for 3 weeks and reply with 'omg I just saw this'? 💀", ideal: "no" },
        { text: "Do you have a real wishlist ready instead of saying 'anything works for me'? 🎁", ideal: "yes" },
        { text: "Have you been generous without waiting for someone to bill you first? 🤝", ideal: "yes" },
        { text: "Are you only acting like an angel right now because December is here? 😇", ideal: "no" },
        { text: "Do you bring main-character good vibes to December hangouts and family linkups? ✨", ideal: "yes" },
        { text: "Did you cause avoidable group chat drama or subtweet anybody this year? 🚩", ideal: "no" },
        { text: "Have you survived this year's character development without losing your mind? 🧠", ideal: "yes" },
        { text: "Are you genuinely grateful for making it to the end of the year in one piece? 🙏", ideal: "yes" },
        { text: "Did you remember at least three friends' birthdays without needing a social media reminder? 🎂", ideal: "yes" },
        { text: "Are you planning to show up at someone's house empty-handed and still ask for takeaway plates? 🍗", ideal: "no" },
        { text: "Have you checked in on someone who was going through a quiet tough season this year? 💛", ideal: "yes" },
        { text: "Did you gatekeep a plug, opportunity, or good deal from your circle this year? 🤐", ideal: "no" },
        { text: "Have you forgiven at least one person who tested your patience this year? 🕊️", ideal: "yes" },
        { text: "Did you promise 'let's link up soon' more than 10 times with zero intention of leaving your house? 🛋️", ideal: "no" },
        { text: "Have you tipped a rider, server, or worker generously at least once recently? 💳", ideal: "yes" },
        { text: "Are you expecting luxury gifts while your own gift budget is prayers and good wishes? 🙃", ideal: "no" },
        { text: "Did you celebrate your friends' wins loudly this year without secret envy? 👏", ideal: "yes" },
        { text: "Have you kept at least one major promise you made to yourself back in January? 📌", ideal: "yes" },
        { text: "Did you start an argument on the timeline just because you were bored? 📱", ideal: "no" },
        { text: "Are you actually ready to rest this holiday instead of stressing over things you cannot control? 🌴", ideal: "yes" },
        { text: "Have you cleared any petty debts or 'I will send it tomorrow' balances you owed friends? 🧾", ideal: "yes" },
        { text: "If Santa reviewed your close-friends story and DMs, would your reputation survive? 🔍", ideal: "yes" },
        { text: "Did you send voice notes longer than 3 minutes when a two-line text would have worked? 🎙️", ideal: "no" },
        { text: "Have you helped somebody move, relocate, or sort out a stressful errand this year? 📦", ideal: "yes" },
        { text: "Are you planning to disappear until January 2nd the moment people start asking for holiday treats? 🫥", ideal: "no" },
        { text: "Did you hype up a friend's small business, side hustle, or creative project this year? 📣", ideal: "yes" },
        { text: "Have you resisted the urge to text an ex just because the holiday weather got lonely? ❄️", ideal: "yes" },
        { text: "Would your closest friends vouch for you under oath if gift slots were limited? ⚖️", ideal: "yes" }
      ]
    },
    "new-year": {
      id: "new-year",
      icon: "🎆",
      accent: "#2563eb",
      navLabel: `New Year ${upcomingYear}`,
      title: `${upcomingYear} Readiness Check`,
      cardDescription: `Are you entering ${upcomingYear} with a real blueprint, or just pure vibes?`,
      subtitle: `10 randomized adulting checks from a 30-question bank before ${upcomingYear} pulls up.`,
      month: 0,
      day: 1,
      giftStyle: false,
      questions: [
        { text: "Do you have actual written goals for the new year, not just 'this year is my year' posts? 📝", ideal: "yes" },
        { text: "Did you learn or level up a high-income skill this past year? 💻", ideal: "yes" },
        { text: "Are you carrying impulsive late-night checkout habits into January? 🛒", ideal: "no" },
        { text: "Do you have at least a starter emergency fund so minor bills do not shake you? 💰", ideal: "yes" },
        { text: "Are your IDs, passwords, and important documents actually organized? 📂", ideal: "yes" },
        { text: "Have you dropped at least one toxic habit that drained your energy this year? ✂️", ideal: "yes" },
        { text: "Are you still waiting for 'motivation' instead of locking in with daily discipline? ⏰", ideal: "no" },
        { text: "Did you protect your peace, sleep, and mental health this year? 🧘", ideal: "yes" },
        { text: "Do you know the top 2 moves that will upgrade your life next year? 🎯", ideal: "yes" },
        { text: "If January 1st started tomorrow morning, would you be ready to execute? 🚀", ideal: "yes" },
        { text: "Have you updated your CV, portfolio, or LinkedIn in the last six months? 📄", ideal: "yes" },
        { text: "Are you still paying for three forgotten subscriptions you never open? 💳", ideal: "no" },
        { text: "Do you actually track where your money goes instead of wondering what happened every Friday? 📊", ideal: "yes" },
        { text: "Have you built a circle of friends who talk about growth, opportunities, and ideas? 🌱", ideal: "yes" },
        { text: "Are you bringing unresolved situationships and old baggage into the new year? 🧳", ideal: "no" },
        { text: "Did you read at least two solid books or complete a real course this year? 📚", ideal: "yes" },
        { text: "Do you drink enough water and move your body instead of running purely on caffeine and vibes? 💧", ideal: "yes" },
        { text: "Are you still saying 'I will start on Monday' every single week? 📅", ideal: "no" },
        { text: "Have you backed up your phone photos, files, and contacts properly? ☁️", ideal: "yes" },
        { text: "Can you say no to peer pressure and unplanned outings without feeling guilty? 🛡️", ideal: "yes" },
        { text: "Did you take at least one bold shot this year even when you were scared? 🎲", ideal: "yes" },
        { text: "Are you relying on luck instead of a repeatable daily routine? ⚙️", ideal: "no" },
        { text: "Have you audited your screen time and cut back on doomscrolling? 📵", ideal: "yes" },
        { text: "Do you genuinely respect your future self enough to make hard choices today? 🏆", ideal: "yes" },
        { text: "Have you scheduled a basic health or dental checkup instead of ignoring warning signs? 🩺", ideal: "yes" },
        { text: "Are you still letting people borrow money you know you cannot afford to lose? 💸", ideal: "no" },
        { text: "Do you have a clear system for saving or investing a percentage of whatever hits your account? 📈", ideal: "yes" },
        { text: "Have you cleaned up your digital clutter, inbox, and dead group chats? 🧹", ideal: "yes" },
        { text: "Are you entering the new year blaming everyone else for things within your control? 🪞", ideal: "no" },
        { text: "Can you explain your main career or business focus for next year in one clear sentence? 🎤", ideal: "yes" }
      ]
    },
    valentine: {
      id: "valentine",
      icon: "💘",
      accent: "#e11d48",
      navLabel: "Valentine",
      title: "Valentine's Gift Eligibility",
      cardDescription: "See if Cupid has you on VIP delivery, or if Feb 14 is just another regular day.",
      subtitle: "10 random checks from a 30-question vault. Delulu is not a valid scoring metric.",
      month: 1,
      day: 14,
      giftStyle: true,
      questions: [
        { text: "Do you actually have a special someone, or at least a confirmed talking stage? 👀", ideal: "yes" },
        { text: "Have you been intentionally sweet and thoughtful toward them lately? 💌", ideal: "yes" },
        { text: "Do you reply to messages on time instead of disappearing like a weak Wi-Fi signal? 📶", ideal: "yes" },
        { text: "Are you planning to panic-buy flowers or gifts on February 13th at 11 PM? 🏃", ideal: "no" },
        { text: "Do you remember the random little things they mentioned wanting? 🧠", ideal: "yes" },
        { text: "Have you planned an actual date, outing, or soft-life surprise? 🥂", ideal: "yes" },
        { text: "Are you currently entertaining mixed signals and calling it 'true love'? 🤡", ideal: "no" },
        { text: "Do you appreciate genuine effort just as much as big-budget gifts? 💖", ideal: "yes" },
        { text: "Have you told your person how much you appreciate them out loud recently? 🗣️", ideal: "yes" },
        { text: "If they audited your romantic effort this month, would you pass without excuses? 📋", ideal: "yes" },
        { text: "Do you actually listen when they vent without immediately making it about yourself? 👂", ideal: "yes" },
        { text: "Are you still stalking an ex's page while claiming you are 'ready for love'? 🕵️", ideal: "no" },
        { text: "Have you made time for quality moments even when your schedule got hectic? ⏳", ideal: "yes" },
        { text: "Do you communicate clearly when something bothers you instead of giving silent treatment? 💬", ideal: "yes" },
        { text: "Are you expecting princess or king treatment while giving bare-minimum energy? 👑", ideal: "no" },
        { text: "Have you sent a random 'thinking of you' text or voice note this week? 🎙️", ideal: "yes" },
        { text: "Do you know their favorite snack, meal, or comfort order by heart? 🍫", ideal: "yes" },
        { text: "Are you keeping backup options warm in your DMs just in case? 🚩", ideal: "no" },
        { text: "Have you hyped them up and made them feel genuinely secure lately? 🌟", ideal: "yes" },
        { text: "Can you plan a thoughtful date without copying a generic trend off TikTok? 🎨", ideal: "yes" },
        { text: "Did you forget an important anniversary, milestone, or date recently? 📆", ideal: "no" },
        { text: "Are you emotionally available enough to receive affection without self-sabotaging? 🫶", ideal: "yes" },
        { text: "Have you kept your promises instead of selling sweet audio with zero action? 🎧", ideal: "yes" },
        { text: "If Cupid checked your recent effort receipts, would you get VIP treatment? 💘", ideal: "yes" },
        { text: "Do you actually put your phone away when you two are hanging out in person? 📵", ideal: "yes" },
        { text: "Are you planning to pick a fake fight on February 12th just to dodge buying gifts? 🥊", ideal: "no" },
        { text: "Have you complimented something beyond their looks recently, like their mind or hustle? ✨", ideal: "yes" },
        { text: "Do you split attention fairly between your relationship and your group chat? ⚖️", ideal: "yes" },
        { text: "Are you still calling someone 'my friend' in public while acting like a couple in private? 🙈", ideal: "no" },
        { text: "Would your person brag about how you treat them if someone asked today? 🌹", ideal: "yes" }
      ]
    }
  };

  function getVerdictCopy(season, percentage) {
    if (season.giftStyle) {
      if (percentage >= 90) {
        return {
          tier: "VIP NICE LIST CERTIFIED",
          emoji: "👑",
          verdict: "10/10 Main Character Energy! You are getting spoiled!",
          hype: "Absolute legend status. Expect wrapped boxes, surprise alerts, and zero excuses from everybody around you."
        };
      }
      if (percentage >= 70) {
        return {
          tier: "ELIGIBLE & APPROVED",
          emoji: "🎁",
          verdict: "Yay! You are officially eligible for gifts!",
          hype: "You showed up, kept the vibes clean, and earned your flowers. Keep your wishlist pinned where people can see it."
        };
      }
      if (percentage >= 50) {
        return {
          tier: "BORDERLINE VIBES",
          emoji: "👀",
          verdict: "50/50 territory. You might still get a little something!",
          hype: "You are hanging on by a thread, not gonna lie. Start acting extra nice right now and maybe someone will pity-gift you."
        };
      }
      return {
        tier: "AUDIT FAILED",
        emoji: "😭",
        verdict: "No gift for you enugbe!",
        hype: "The audacity to even click submit! Save your energy, buy yourself a treat, and try acting right next season."
      };
    }

    if (percentage >= 90) {
      return {
        tier: `${upcomingYear} FINAL BOSS`,
        emoji: "🏆",
        verdict: `Unstoppable! ${upcomingYear} is already in your pocket!`,
        hype: "While everyone else is still writing 'New Year, New Me' captions, you are already executing. Soft life and big wins incoming."
      };
    }
    if (percentage >= 70) {
      return {
        tier: "LOCKED IN",
        emoji: "🚀",
        verdict: `Solid! You are officially ${upcomingYear}-ready!`,
        hype: "You have your head screwed on right and real momentum behind you. Tighten one or two loose ends and dominate the year."
      };
    }
    if (percentage >= 50) {
      return {
        tier: "WORK IN PROGRESS",
        emoji: "⚡",
        verdict: "Halfway ready. Good vibes, needs slightly better planning!",
        hype: "You have potential, just stop procrastinating on the boring adulting stuff. Lock in for two weeks and you will be fine."
      };
    }
    return {
      tier: "RUNNING ON PURE VIBES",
      emoji: "😅",
      verdict: `Hold up! ${upcomingYear} is about to catch you off guard!`,
      hype: "No shame, we have all been there. Put the phone down, write down three real goals tonight, and stop winging your life."
    };
  }

  // --- 3. LIGHTWEIGHT SEASONAL PARTICLES ---
  const particlesLayer = document.getElementById("season-particles");

  function renderSeasonParticles(seasonId) {
    if (!particlesLayer) return;
    particlesLayer.innerHTML = "";
    const fragment = document.createDocumentFragment();

    if (seasonId === "christmas") {
      const flakes = ["❄", "❅", "❆"];
      for (let i = 0; i < 16; i++) {
        const flake = document.createElement("span");
        flake.className = "particle-snow";
        flake.textContent = flakes[i % flakes.length];
        flake.style.left = `${Math.random() * 100}%`;
        flake.style.fontSize = `${11 + Math.random() * 10}px`;
        flake.style.setProperty("--dur", `${8 + Math.random() * 6}s`);
        flake.style.setProperty("--drift", `${(Math.random() - 0.5) * 45}px`);
        flake.style.animationDelay = `${-Math.random() * 10}s`;
        fragment.appendChild(flake);
      }
    } else if (seasonId === "valentine") {
      const hearts = ["♥", "💕"];
      for (let i = 0; i < 10; i++) {
        const heart = document.createElement("span");
        heart.className = "particle-heart";
        heart.textContent = hearts[i % hearts.length];
        heart.style.left = `${Math.random() * 100}%`;
        heart.style.fontSize = `${12 + Math.random() * 8}px`;
        heart.style.setProperty("--dur", `${8 + Math.random() * 5}s`);
        heart.style.setProperty("--drift", `${(Math.random() - 0.5) * 35}px`);
        heart.style.animationDelay = `${-Math.random() * 8}s`;
        fragment.appendChild(heart);
      }
    } else if (seasonId === "new-year") {
      const sparkColors = ["#3b82f6", "#f59e0b", "#38bdf8"];
      for (let i = 0; i < 12; i++) {
        const spark = document.createElement("span");
        spark.className = "particle-spark";
        spark.style.left = `${Math.random() * 100}%`;
        spark.style.setProperty("--spark-color", sparkColors[i % sparkColors.length]);
        spark.style.setProperty("--dur", `${5.5 + Math.random() * 4}s`);
        spark.style.setProperty("--drift", `${(Math.random() - 0.5) * 30}px`);
        spark.style.animationDelay = `${-Math.random() * 6}s`;
        fragment.appendChild(spark);
      }
    }

    particlesLayer.appendChild(fragment);
  }

  // --- 4. DOM REFERENCES ---
  const navNewYear = document.getElementById("nav-new-year");
  const seasonCardsEl = document.getElementById("season-cards");
  const views = {
    home: document.getElementById("view-home"),
    quiz: document.getElementById("view-quiz"),
    results: document.getElementById("view-results")
  };
  const countdownEl = document.getElementById("countdown");
  const quizTitleEl = document.getElementById("quiz-title");
  const quizSubtitleEl = document.getElementById("quiz-subtitle");
  const questionsContainer = document.getElementById("questions-container");
  const form = document.getElementById("eligibility-form");

  let activeSeasonId = "home";
  let currentQuizQuestions = [];
  let countdownInterval = null;
  let homeTimersInterval = null;

  if (navNewYear) {
    navNewYear.textContent = SEASONS["new-year"].navLabel;
  }

  // --- 5. INSTANT THEME BUTTON ---
  const themeBtn = document.getElementById("toggle-theme");
  function syncThemeButton(isDark) {
    if (themeBtn) {
      themeBtn.textContent = isDark ? "☀️ Light" : "🌙 Dark";
    }
  }

  const initialDark = safeGetStorage("theme") === "dark-mode";
  if (initialDark) {
    document.body.classList.add("dark-mode");
  }
  syncThemeButton(initialDark);

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const isDark = document.body.classList.toggle("dark-mode");
      safeSetStorage("theme", isDark ? "dark-mode" : "light-mode");
      syncThemeButton(isDark);
    });
  }

  // --- 6. HOME SEASON CARDS ---
  function renderHomeCards() {
    if (!seasonCardsEl) return;
    clearInterval(homeTimersInterval);

    seasonCardsEl.innerHTML = Object.values(SEASONS)
      .map(
        (season) => `
        <article
          class="card"
          data-season-card="${season.id}"
          style="--card-accent: ${season.accent};"
        >
          <div>
            <div class="card-top">
              <div class="card-icon">${season.icon}</div>
              <span class="card-arrow">→</span>
            </div>
            <h2>${season.title}</h2>
            <p>${season.cardDescription}</p>
          </div>
          <span class="card-countdown" data-card-timer="${season.id}">
            ⏳ ${formatCountdown(season.month, season.day)}
          </span>
        </article>
      `
      )
      .join("");

    seasonCardsEl.querySelectorAll("[data-season-card]").forEach((card) => {
      card.addEventListener("click", () => navigateTo(card.dataset.seasonCard));
    });

    homeTimersInterval = setInterval(() => {
      Object.values(SEASONS).forEach((season) => {
        const badge = seasonCardsEl.querySelector(`[data-card-timer="${season.id}"]`);
        if (badge) {
          badge.textContent = `⏳ ${formatCountdown(season.month, season.day)}`;
        }
      });
    }, 1000);
  }

  // --- 7. SHUFFLED QUIZ VIEW & COMPLETION TRACKER ---
  function updateQuizTracker(total) {
    if (!form) return;
    const answered = form.querySelectorAll('input[type="radio"]:checked').length;
    const pct = Math.round((answered / total) * 100);
    const countEl = document.getElementById("answered-count");
    const pctEl = document.getElementById("answered-percent");
    const fillEl = document.getElementById("quiz-tracker-fill");

    if (countEl) countEl.textContent = `${answered} of ${total} answered`;
    if (pctEl) pctEl.textContent = `${pct}%`;
    if (fillEl) fillEl.style.width = `${pct}%`;
  }

  function openSeasonQuiz(seasonId) {
    const season = SEASONS[seasonId];
    if (!season) return navigateTo("home");

    clearInterval(homeTimersInterval);
    activeSeasonId = seasonId;
    document.body.dataset.season = seasonId;
    renderSeasonParticles(seasonId);

    currentQuizQuestions = pickRandomQuestions(seasonId, season.questions, 10);

    if (quizTitleEl) quizTitleEl.textContent = `${season.icon} ${season.title}`;
    if (quizSubtitleEl) quizSubtitleEl.textContent = season.subtitle;

    if (questionsContainer) {
      questionsContainer.innerHTML = currentQuizQuestions
        .map(
          (q, index) => `
          <div class="question" data-q-index="${index}">
            <span class="question-title">${index + 1}. ${q.text}</span>
            <div class="radio-group">
              <label class="radio-pill">
                <input type="radio" name="q_${index}" value="yes" /> Yes
              </label>
              <label class="radio-pill">
                <input type="radio" name="q_${index}" value="no" /> No
              </label>
            </div>
          </div>
        `
        )
        .join("");

      questionsContainer.querySelectorAll('input[type="radio"]').forEach((input) => {
        input.addEventListener("change", () => {
          const card = input.closest(".question");
          if (card) {
            card.classList.add("answered");
            card.style.outline = "";
          }
          updateQuizTracker(currentQuizQuestions.length);
        });
      });
    }

    updateQuizTracker(currentQuizQuestions.length);
    startCountdown(season);
    showView("quiz");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function startCountdown(season) {
    clearInterval(countdownInterval);
    if (!countdownEl) return;
    const tick = () => {
      countdownEl.textContent = `⏳ ${formatCountdown(season.month, season.day)}`;
    };
    tick();
    countdownInterval = setInterval(tick, 1000);
  }

  // --- 8. RESULTS ANIMATIONS & SUBMISSION ---
  function animatePercentage(element, target) {
    if (!element) return;
    const duration = 850;
    const start = performance.now();
    function frame(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = `${Math.round(eased * target)}%`;
      if (progress < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function launchConfetti() {
    const layer = document.getElementById("confetti-layer");
    if (!layer) return;
    layer.innerHTML = "";
    const fragment = document.createDocumentFragment();
    const colors = ["#16a34a", "#2563eb", "#e11d48", "#f59e0b", "#8b5cf6"];

    for (let i = 0; i < 40; i++) {
      const piece = document.createElement("span");
      piece.className = "confetti-piece";
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.backgroundColor = colors[i % colors.length];
      piece.style.setProperty("--dur", `${2 + Math.random() * 1.1}s`);
      piece.style.animationDelay = `${Math.random() * 0.3}s`;
      fragment.appendChild(piece);
    }
    layer.appendChild(fragment);
    setTimeout(() => {
      layer.innerHTML = "";
    }, 3600);
  }

  function handleFormSubmit(event) {
    event.preventDefault();
    const season = SEASONS[activeSeasonId];
    if (!season || !currentQuizQuestions.length || !form) return;

    const formData = new FormData(form);

    // Check if any question was skipped and smoothly scroll to the first unanswered one
    for (let i = 0; i < currentQuizQuestions.length; i++) {
      if (!formData.get(`q_${i}`)) {
        const missingCard = questionsContainer?.querySelector(`[data-q-index="${i}"]`);
        if (missingCard) {
          missingCard.style.outline = "2px solid var(--accent)";
          missingCard.scrollIntoView({ behavior: "smooth", block: "center" });
        }
        return;
      }
    }

    let score = 0;
    currentQuizQuestions.forEach((q, index) => {
      if (formData.get(`q_${index}`) === q.ideal) score++;
    });

    const total = currentQuizQuestions.length;
    const percentage = Math.round((score / total) * 100);
    const copy = getVerdictCopy(season, percentage);

    const resultData = {
      seasonId: season.id,
      seasonTitle: season.title,
      percentage,
      score,
      total,
      tier: copy.tier,
      verdict: copy.verdict,
      hype: copy.hype,
      emoji: copy.emoji
    };

    safeSetStorage("lastEligibilityResult", JSON.stringify(resultData));
    renderResults(resultData);
  }

  if (form) {
    form.addEventListener("submit", handleFormSubmit);
  }

  function renderResults(data) {
    document.body.dataset.season = data.seasonId;
    renderSeasonParticles(data.seasonId);

    const setText = (id, value) => {
      const el = document.getElementById(id);
      if (el) el.textContent = value;
    };

    setText("result-badge", data.seasonTitle);
    setText("result-tier-tag", data.tier);
    setText("result-emoji", data.emoji);
    setText("result-message", data.verdict);
    setText("result-hype", data.hype);
    setText("result-breakdown", `Scorecard: ${data.score} out of ${data.total} criteria passed.`);

    const resultCard = document.getElementById("result-card");
    if (resultCard) {
      resultCard.classList.remove("wobble");
    }

    const ringFill = document.getElementById("score-ring-fill");
    if (ringFill) {
      const circumference = 2 * Math.PI * 68;
      ringFill.style.strokeDashoffset = circumference;
      requestAnimationFrame(() => {
        const offset = circumference - (data.percentage / 100) * circumference;
        ringFill.style.strokeDashoffset = offset;
      });
    }

    animatePercentage(document.getElementById("result-percentage"), data.percentage);

    const progressContainer = document.getElementById("progress-container");
    const progressBar = document.getElementById("progress-bar");
    if (progressContainer) progressContainer.setAttribute("aria-valuenow", data.percentage);
    if (progressBar) {
      progressBar.style.width = "0%";
      requestAnimationFrame(() => {
        progressBar.style.width = `${data.percentage}%`;
      });
    }

    if (data.percentage >= 70) {
      launchConfetti();
    } else if (data.percentage < 50 && resultCard) {
      void resultCard.offsetWidth;
      resultCard.classList.add("wobble");
    }

    const shareUrl = `${window.location.origin}${window.location.pathname}#${data.seasonId}`;
    const shareText = `I scored ${data.percentage}% (${data.tier}) on ${data.seasonTitle}! "${data.verdict}" Check yours:`;

    const waBtn = document.getElementById("share-whatsapp");
    const twBtn = document.getElementById("share-twitter");
    if (waBtn) waBtn.href = `https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`;
    if (twBtn) twBtn.href = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;

    const copyBtn = document.getElementById("copy-result-btn");
    if (copyBtn) {
      copyBtn.onclick = async () => {
        try {
          await navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
          copyBtn.textContent = "✓ Copied!";
          setTimeout(() => {
            copyBtn.textContent = "📋 Copy Result";
          }, 2000);
        } catch (_) {
          copyBtn.textContent = "Copy failed";
        }
      };
    }

    const retakeBtn = document.getElementById("retake-btn");
    if (retakeBtn) {
      retakeBtn.onclick = () => openSeasonQuiz(data.seasonId);
    }

    clearInterval(countdownInterval);
    showView("results");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // --- 9. ROUTING & NAVIGATION ---
  function showView(viewName) {
    Object.entries(views).forEach(([key, el]) => {
      if (!el) return;
      const active = key === viewName;
      el.hidden = !active;
      el.classList.toggle("active", active);
    });

    document.querySelectorAll(".menu-link").forEach((link) => {
      link.classList.toggle("active", link.dataset.route === activeSeasonId);
    });
  }

  function navigateTo(route) {
    const currentHash = window.location.hash.replace("#", "") || "home";
    if (currentHash === route) {
      handleRoute();
    } else {
      window.location.hash = route;
    }
  }

  function handleRoute() {
    const hash = window.location.hash.replace("#", "") || "home";
    if (SEASONS[hash]) {
      openSeasonQuiz(hash);
    } else {
      activeSeasonId = "home";
      document.body.dataset.season = "home";
      renderSeasonParticles("home");
      clearInterval(countdownInterval);
      renderHomeCards();
      showView("home");
    }
  }

  document.querySelectorAll("[data-route]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      navigateTo(el.dataset.route);
    });
  });

  window.addEventListener("hashchange", handleRoute);
  handleRoute();
});
