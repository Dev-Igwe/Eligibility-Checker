document.addEventListener("DOMContentLoaded", () => {
  // --- 1. EVERGREEN DATE HELPERS ---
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

  // --- 2. GEN Z & MILLENNIAL RELATABLE QUESTIONS + HYPE TIERS ---
  const upcomingYear = getUpcomingNewYear();

  const SEASONS = {
    christmas: {
      id: "christmas",
      icon: "🎄",
      accent: "#16a34a",
      navLabel: "Christmas",
      title: "Christmas Gift Eligibility",
      cardDescription: "Find out if you actually made the Nice List, or if Santa is leaving you on seen.",
      subtitle: "Answer honestly. Santa is checking receipts.",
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
        { text: "Are you genuinely grateful for making it to the end of the year in one piece? 🙏", ideal: "yes" }
      ]
    },
    "new-year": {
      id: "new-year",
      icon: "🎆",
      accent: "#2563eb",
      navLabel: `New Year ${upcomingYear}`,
      title: `${upcomingYear} Readiness Check`,
      cardDescription: `Are you entering ${upcomingYear} with a real blueprint, or just pure vibes?`,
      subtitle: `Let's check your adulting stats before ${upcomingYear} pulls up.`,
      month: 0,
      day: 1,
      giftStyle: false,
      questions: [
        { text: "Do you have actual written goals for the new year, not just 'this year is my year' tweets? 📝", ideal: "yes" },
        { text: "Did you learn or level up a high-income skill this past year? 💻", ideal: "yes" },
        { text: "Are you carrying impulsive late-night checkout habits into January? 🛒", ideal: "no" },
        { text: "Do you have at least a starter emergency fund so minor bills do not shake you? 💰", ideal: "yes" },
        { text: "Are your IDs, passwords, and important documents actually organized? 📂", ideal: "yes" },
        { text: "Have you dropped at least one toxic habit that drained your energy this year? ✂️", ideal: "yes" },
        { text: "Are you still waiting for 'motivation' instead of locking in with daily discipline? ⏰", ideal: "no" },
        { text: "Did you protect your peace, sleep, and mental health this year? 🧘", ideal: "yes" },
        { text: "Do you know the top 2 moves that will upgrade your life next year? 🎯", ideal: "yes" },
        { text: "If January 1st started tomorrow morning, would you be ready to execute? 🚀", ideal: "yes" }
      ]
    },
    valentine: {
      id: "valentine",
      icon: "💘",
      accent: "#e11d48",
      navLabel: "Valentine",
      title: "Valentine's Gift Eligibility",
      cardDescription: "See if Cupid has you on VIP delivery, or if Feb 14 is just another regular day.",
      subtitle: "Be honest. Delulu is not a valid scoring metric.",
      month: 1,
      day: 14,
      giftStyle: true,
      questions: [
        { text: "Do you actually have a special someone, or at least a confirmed talking stage? 👀", ideal: "yes" },
        { text: "Have you been intentionally sweet and thoughtful toward them lately? 💌", ideal: "yes" },
        { text: "Do you reply to messages on time instead of disappearing like a Wi-Fi signal? 📶", ideal: "yes" },
        { text: "Are you planning to panic-buy flowers or gifts on February 13th at 11 PM? 🏃", ideal: "no" },
        { text: "Do you remember the random little things they mentioned wanting? 🧠", ideal: "yes" },
        { text: "Have you planned an actual date, outing, or soft-life surprise? 🥂", ideal: "yes" },
        { text: "Are you currently entertaining mixed signals and calling it 'true love'? 🤡", ideal: "no" },
        { text: "Do you appreciate genuine effort just as much as big-budget gifts? 💖", ideal: "yes" },
        { text: "Have you told your person how much you appreciate them out loud recently? 🗣️", ideal: "yes" },
        { text: "If they audited your romantic effort this month, would you pass without excuses? 📋", ideal: "yes" }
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

    // New Year Readiness Tiers
    if (percentage >= 90) {
      return {
        tier: `${upcomingYear} FINAL BOSS`,
        emoji: "🏆",
        verdict: `Unstoppable! ${upcomingYear} is already in your pocket!`,
        hype: `While everyone else is still writing 'New Year, New Me' captions, you are already executing. Soft life and big wins incoming.`
      };
    }
    if (percentage >= 70) {
      return {
        tier: "LOCKED IN",
        emoji: "🚀",
        verdict: `Solid! You are officially ${upcomingYear}-ready!`,
        hype: `You have your head screwed on right and real momentum behind you. Tighten one or two loose ends and dominate the year.`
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
    particlesLayer.innerHTML = "";
    const fragment = document.createDocumentFragment();

    if (seasonId === "christmas") {
      const flakes = ["❄", "❅", "❆"];
      for (let i = 0; i < 20; i++) {
        const flake = document.createElement("span");
        flake.className = "particle-snow";
        flake.textContent = flakes[i % flakes.length];
        flake.style.left = `${Math.random() * 100}%`;
        flake.style.fontSize = `${11 + Math.random() * 11}px`;
        flake.style.setProperty("--dur", `${7 + Math.random() * 6}s`);
        flake.style.setProperty("--drift", `${(Math.random() - 0.5) * 50}px`);
        flake.style.animationDelay = `${-Math.random() * 10}s`;
        fragment.appendChild(flake);
      }
    } else if (seasonId === "valentine") {
      const hearts = ["♥", "💕"];
      for (let i = 0; i < 12; i++) {
        const heart = document.createElement("span");
        heart.className = "particle-heart";
        heart.textContent = hearts[i % hearts.length];
        heart.style.left = `${Math.random() * 100}%`;
        heart.style.fontSize = `${12 + Math.random() * 8}px`;
        heart.style.setProperty("--dur", `${8 + Math.random() * 5}s`);
        heart.style.setProperty("--drift", `${(Math.random() - 0.5) * 40}px`);
        heart.style.animationDelay = `${-Math.random() * 8}s`;
        fragment.appendChild(heart);
      }
    } else if (seasonId === "new-year") {
      const sparkColors = ["#3b82f6", "#f59e0b", "#38bdf8"];
      for (let i = 0; i < 14; i++) {
        const spark = document.createElement("span");
        spark.className = "particle-spark";
        spark.style.left = `${Math.random() * 100}%`;
        spark.style.setProperty("--spark-color", sparkColors[i % sparkColors.length]);
        spark.style.setProperty("--dur", `${5 + Math.random() * 4}s`);
        spark.style.setProperty("--drift", `${(Math.random() - 0.5) * 35}px`);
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
  let countdownInterval = null;
  let homeTimersInterval = null;

  if (navNewYear) {
    navNewYear.textContent = SEASONS["new-year"].navLabel;
  }

  // --- 5. THEME TOGGLE ---
  const themeBtn = document.getElementById("toggle-theme");
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark-mode") {
    document.body.classList.add("dark-mode");
    themeBtn.setAttribute("aria-checked", "true");
  }

  themeBtn.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark-mode");
    localStorage.setItem("theme", isDark ? "dark-mode" : "light-mode");
    themeBtn.setAttribute("aria-checked", String(isDark));
  });

  // --- 6. HOME SEASON CARDS ---
  function renderHomeCards() {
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

  // --- 7. QUIZ VIEW & COMPLETION TRACKER ---
  function updateQuizTracker(total) {
    const answered = form.querySelectorAll('input[type="radio"]:checked').length;
    const pct = Math.round((answered / total) * 100);
    document.getElementById("answered-count").textContent = `${answered} of ${total} answered`;
    document.getElementById("answered-percent").textContent = `${pct}%`;
    document.getElementById("quiz-tracker-fill").style.width = `${pct}%`;
  }

  function openSeasonQuiz(seasonId) {
    const season = SEASONS[seasonId];
    if (!season) return navigateTo("home");

    clearInterval(homeTimersInterval);
    activeSeasonId = seasonId;
    document.body.dataset.season = seasonId;
    renderSeasonParticles(seasonId);

    quizTitleEl.textContent = `${season.icon} ${season.title}`;
    quizSubtitleEl.textContent = season.subtitle;

    questionsContainer.innerHTML = season.questions
      .map(
        (q, index) => `
        <div class="question">
          <span class="question-title">${index + 1}. ${q.text}</span>
          <div class="radio-group">
            <label class="radio-pill">
              <input type="radio" name="q_${index}" value="yes" required /> Yes
            </label>
            <label class="radio-pill">
              <input type="radio" name="q_${index}" value="no" required /> No
            </label>
          </div>
        </div>
      `
      )
      .join("");

    updateQuizTracker(season.questions.length);

    questionsContainer.querySelectorAll('input[type="radio"]').forEach((input) => {
      input.addEventListener("change", () => {
        input.closest(".question")?.classList.add("answered");
        updateQuizTracker(season.questions.length);
      });
    });

    startCountdown(season);
    showView("quiz");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function startCountdown(season) {
    clearInterval(countdownInterval);
    const tick = () => {
      countdownEl.textContent = `⏳ ${formatCountdown(season.month, season.day)}`;
    };
    tick();
    countdownInterval = setInterval(tick, 1000);
  }

  // --- 8. RESULTS ANIMATIONS (RING + COUNTER + CONFETTI) ---
  function animatePercentage(element, target) {
    const duration = 900;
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
    layer.innerHTML = "";
    const fragment = document.createDocumentFragment();
    const colors = ["#16a34a", "#2563eb", "#e11d48", "#f59e0b", "#8b5cf6"];

    for (let i = 0; i < 45; i++) {
      const piece = document.createElement("span");
      piece.className = "confetti-piece";
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.backgroundColor = colors[i % colors.length];
      piece.style.setProperty("--dur", `${2 + Math.random() * 1.2}s`);
      piece.style.animationDelay = `${Math.random() * 0.35}s`;
      fragment.appendChild(piece);
    }
    layer.appendChild(fragment);
    setTimeout(() => (layer.innerHTML = ""), 3800);
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const season = SEASONS[activeSeasonId];
    if (!season) return;

    const formData = new FormData(form);
    let score = 0;

    season.questions.forEach((q, index) => {
      if (formData.get(`q_${index}`) === q.ideal) score++;
    });

    const total = season.questions.length;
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

    localStorage.setItem("lastEligibilityResult", JSON.stringify(resultData));
    renderResults(resultData);
  });

  function renderResults(data) {
    document.body.dataset.season = data.seasonId;
    renderSeasonParticles(data.seasonId);

    document.getElementById("result-badge").textContent = data.seasonTitle;
    document.getElementById("result-tier-tag").textContent = data.tier;
    document.getElementById("result-emoji").textContent = data.emoji;
    document.getElementById("result-message").textContent = data.verdict;
    document.getElementById("result-hype").textContent = data.hype;
    document.getElementById("result-breakdown").textContent =
      `Scorecard: ${data.score} out of ${data.total} criteria passed.`;

    const resultCard = document.getElementById("result-card");
    resultCard.classList.remove("wobble");

    // Animate Radial Ring
    const ringFill = document.getElementById("score-ring-fill");
    const circumference = 2 * Math.PI * 68;
    ringFill.style.strokeDashoffset = circumference;
    requestAnimationFrame(() => {
      const offset = circumference - (data.percentage / 100) * circumference;
      ringFill.style.strokeDashoffset = offset;
    });

    animatePercentage(document.getElementById("result-percentage"), data.percentage);

    const progressContainer = document.getElementById("progress-container");
    const progressBar = document.getElementById("progress-bar");
    progressContainer.setAttribute("aria-valuenow", data.percentage);
    progressBar.style.width = "0%";
    requestAnimationFrame(() => {
      progressBar.style.width = `${data.percentage}%`;
    });

    if (data.percentage >= 70) {
      launchConfetti();
    } else if (data.percentage < 50) {
      void resultCard.offsetWidth;
      resultCard.classList.add("wobble");
    }

    // Dynamic Share Links
    const shareUrl = `${window.location.origin}${window.location.pathname}#${data.seasonId}`;
    const shareText = `I scored ${data.percentage}% (${data.tier}) on ${data.seasonTitle}! "${data.verdict}" Check yours:`;

    document.getElementById("share-whatsapp").href =
      `https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`;
    document.getElementById("share-twitter").href =
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;
    document.getElementById("share-linkedin").href =
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;

    const copyBtn = document.getElementById("copy-result-btn");
    copyBtn.onclick = async () => {
      await navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
      copyBtn.textContent = "✓ Copied!";
      setTimeout(() => (copyBtn.textContent = "📋 Copy Result"), 2000);
    };

    document.getElementById("retake-btn").onclick = () => openSeasonQuiz(data.seasonId);

    clearInterval(countdownInterval);
    showView("results");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // --- 9. ROUTING & NAVIGATION ---
  function showView(viewName) {
    Object.entries(views).forEach(([key, el]) => {
      const active = key === viewName;
      el.hidden = !active;
      el.classList.toggle("active", active);
    });

    document.querySelectorAll(".menu-link").forEach((link) => {
      link.classList.toggle("active", link.dataset.route === activeSeasonId);
    });
  }

  function navigateTo(route) {
    window.location.hash = route;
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
