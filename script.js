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

  // --- 2. SEASON CONFIG & QUESTIONS ---
  const upcomingYear = getUpcomingNewYear();

  const SEASONS = {
    christmas: {
      id: "christmas",
      icon: "🎄",
      accent: "#16a34a",
      navLabel: "Christmas",
      title: "Christmas Gift Eligibility",
      cardDescription: "Find out if you actually made the Nice List—or if you're getting empty boxes.",
      subtitle: "Answer honestly. Santa's audit team is watching.",
      month: 11,
      day: 25,
      giftStyle: true,
      questions: [
        { text: "Did you genuinely show up for the people you care about this year?", ideal: "yes" },
        { text: "Have you already bought—or budgeted for—a gift for someone else?", ideal: "yes" },
        { text: "Did you spend half the year ghosting messages and promising 'I'll call you back'?", ideal: "no" },
        { text: "Do you have a realistic wishlist ready instead of saying 'anything is fine'?", ideal: "yes" },
        { text: "Have you forgiven at least one person who annoyed you this year?", ideal: "yes" },
        { text: "Are you only acting nice this month because December arrived?", ideal: "no" },
        { text: "Do you actually bring good energy to holiday hangouts and family dinners?", ideal: "yes" },
        { text: "Have you been generous even when nobody was watching?", ideal: "yes" },
        { text: "Did you cause unnecessary drama in a group chat this year?", ideal: "no" },
        { text: "Are you grateful for how far you've made it this year?", ideal: "yes" }
      ]
    },
    "new-year": {
      id: "new-year",
      icon: "🎆",
      accent: "#2563eb",
      navLabel: `New Year ${upcomingYear}`,
      title: `${upcomingYear} Readiness Check`,
      cardDescription: `Are you stepping into ${upcomingYear} with a real plan—or just vibes?`,
      subtitle: `Let's measure your real readiness for ${upcomingYear}.`,
      month: 0,
      day: 1,
      giftStyle: false,
      questions: [
        { text: "Do you have written goals for the new year—not just mental wishes?", ideal: "yes" },
        { text: "Did you build or sharpen a high-value skill this past year?", ideal: "yes" },
        { text: "Are you carrying avoidable debt or reckless spending habits into January?", ideal: "no" },
        { text: "Do you have at least a starter emergency fund saved up?", ideal: "yes" },
        { text: "Are your important IDs, documents, and accounts organized and up to date?", ideal: "yes" },
        { text: "Have you cut off at least one habit that wasted your time this year?", ideal: "yes" },
        { text: "Are you still waiting for 'motivation' instead of building daily discipline?", ideal: "no" },
        { text: "Have you taken care of your physical and mental health consistently?", ideal: "yes" },
        { text: "Do you know the exact 1–2 priorities that will move your life forward next year?", ideal: "yes" },
        { text: "If January 1st started tomorrow, could you execute your plan right away?", ideal: "yes" }
      ]
    },
    valentine: {
      id: "valentine",
      icon: "💘",
      accent: "#e11d48",
      navLabel: "Valentine",
      title: "Valentine's Gift Eligibility",
      cardDescription: "See if Cupid has you on priority delivery or if Feb 14 is just another day.",
      subtitle: "Be honest—romantic delusion won't boost your score.",
      month: 1,
      day: 14,
      giftStyle: true,
      questions: [
        { text: "Do you actually have a special someone (or a confirmed talking stage)?", ideal: "yes" },
        { text: "Have you been intentionally thoughtful toward them recently?", ideal: "yes" },
        { text: "Do you reply to texts within a reasonable time instead of disappearing for days?", ideal: "yes" },
        { text: "Are you planning to wait until February 13th at 11 PM to figure out a gift?", ideal: "no" },
        { text: "Do you remember the little things they mentioned liking?", ideal: "yes" },
        { text: "Have you planned an actual date, gesture, or surprise?", ideal: "yes" },
        { text: "Are you currently juggling mixed signals and calling it 'romance'?", ideal: "no" },
        { text: "Do you appreciate effort just as much as expensive gifts?", ideal: "yes" },
        { text: "Have you expressed genuine affection or appreciation out loud lately?", ideal: "yes" },
        { text: "If they checked your effort level this month, would you pass?", ideal: "yes" }
      ]
    }
  };

  // --- 3. SEASONAL PARTICLE EFFECTS (SNOW, HEARTS, SPARKS) ---
  const particlesLayer = document.getElementById("season-particles");

  function renderSeasonParticles(seasonId) {
    particlesLayer.innerHTML = "";

    if (seasonId === "christmas") {
      const flakes = ["❄", "❅", "❆", "•"];
      for (let i = 0; i < 36; i++) {
        const flake = document.createElement("span");
        flake.className = "particle-snow";
        flake.textContent = flakes[i % flakes.length];
        flake.style.left = `${Math.random() * 100}%`;
        flake.style.fontSize = `${10 + Math.random() * 14}px`;
        flake.style.setProperty("--dur", `${6 + Math.random() * 7}s`);
        flake.style.setProperty("--drift", `${(Math.random() - 0.5) * 60}px`);
        flake.style.animationDelay = `${-Math.random() * 10}s`;
        particlesLayer.appendChild(flake);
      }
    } else if (seasonId === "valentine") {
      const hearts = ["♥", "♡", "💕"];
      for (let i = 0; i < 16; i++) {
        const heart = document.createElement("span");
        heart.className = "particle-heart";
        heart.textContent = hearts[i % hearts.length];
        heart.style.left = `${Math.random() * 100}%`;
        heart.style.fontSize = `${12 + Math.random() * 10}px`;
        heart.style.setProperty("--dur", `${7 + Math.random() * 6}s`);
        heart.style.setProperty("--drift", `${(Math.random() - 0.5) * 50}px`);
        heart.style.animationDelay = `${-Math.random() * 8}s`;
        particlesLayer.appendChild(heart);
      }
    } else if (seasonId === "new-year") {
      const sparkColors = ["#3b82f6", "#f59e0b", "#38bdf8", "#a855f7"];
      for (let i = 0; i < 22; i++) {
        const spark = document.createElement("span");
        spark.className = "particle-spark";
        spark.style.left = `${Math.random() * 100}%`;
        spark.style.setProperty("--spark-color", sparkColors[i % sparkColors.length]);
        spark.style.setProperty("--dur", `${4 + Math.random() * 4.5}s`);
        spark.style.setProperty("--drift", `${(Math.random() - 0.5) * 40}px`);
        spark.style.animationDelay = `${-Math.random() * 6}s`;
        particlesLayer.appendChild(spark);
      }
    }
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

  // --- 5. THEME TOGGLE (BALANCED LIGHT/DARK NEOMORPHIC SWITCH) ---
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
        (season, idx) => `
        <article
          class="card"
          data-season-card="${season.id}"
          style="--i: ${idx}; --card-accent: ${season.accent};"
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
        <div class="question" style="--i: ${index}">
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
    const duration = 950;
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
    const colors = ["#16a34a", "#2563eb", "#e11d48", "#f59e0b", "#8b5cf6"];

    for (let i = 0; i < 60; i++) {
      const piece = document.createElement("span");
      piece.className = "confetti-piece";
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.backgroundColor = colors[i % colors.length];
      piece.style.setProperty("--dur", `${2.1 + Math.random() * 1.4}s`);
      piece.style.animationDelay = `${Math.random() * 0.45}s`;
      layer.appendChild(piece);
    }
    setTimeout(() => (layer.innerHTML = ""), 4200);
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

    let verdict = "";
    let emoji = "🎯";
    if (season.giftStyle) {
      if (percentage >= 80) {
        verdict = "Yay! You're definitely getting gifts! 🎁";
        emoji = "🥳";
      } else if (percentage >= 50) {
        verdict = "Borderline eligible — you might still get something small!";
        emoji = "👀";
      } else {
        verdict = "No gift for you enugbe!";
        emoji = "😭";
      }
    } else {
      if (percentage >= 80) {
        verdict = `Locked in! You are officially ${upcomingYear}-ready.`;
        emoji = "🚀";
      } else if (percentage >= 50) {
        verdict = "Decent foundation—tighten up a few habits before January.";
        emoji = "⚡";
      } else {
        verdict = "Not ready yet—time to lock in before the new year catches you!";
        emoji = "😅";
      }
    }

    const resultData = {
      seasonId: season.id,
      seasonTitle: season.title,
      percentage,
      score,
      total,
      verdict,
      emoji
    };

    localStorage.setItem("lastEligibilityResult", JSON.stringify(resultData));
    renderResults(resultData);
  });

  function renderResults(data) {
    document.body.dataset.season = data.seasonId;
    renderSeasonParticles(data.seasonId);

    document.getElementById("result-badge").textContent = data.seasonTitle;
    document.getElementById("result-emoji").textContent = data.emoji;
    document.getElementById("result-message").textContent = data.verdict;
    document.getElementById("result-breakdown").textContent =
      `You matched ${data.score} out of ${data.total} criteria.`;

    const resultCard = document.getElementById("result-card");
    resultCard.classList.remove("wobble", "celebrate");

    // Animate Radial Ring
    const ringFill = document.getElementById("score-ring-fill");
    const circumference = 2 * Math.PI * 68; // ~427.26
    ringFill.style.strokeDashoffset = circumference;
    requestAnimationFrame(() => {
      const offset = circumference - (data.percentage / 100) * circumference;
      ringFill.style.strokeDashoffset = offset;
    });

    // Animate Counter & Horizontal Bar
    animatePercentage(document.getElementById("result-percentage"), data.percentage);

    const progressContainer = document.getElementById("progress-container");
    const progressBar = document.getElementById("progress-bar");
    progressContainer.setAttribute("aria-valuenow", data.percentage);
    progressBar.style.width = "0%";
    requestAnimationFrame(() => {
      progressBar.style.width = `${data.percentage}%`;
    });

    if (data.percentage >= 80) {
      resultCard.classList.add("celebrate");
      launchConfetti();
    } else if (data.percentage < 50) {
      void resultCard.offsetWidth;
      resultCard.classList.add("wobble");
    }

    // Dynamic Share Links
    const shareUrl = `${window.location.origin}${window.location.pathname}#${data.seasonId}`;
    const shareText = `I scored ${data.percentage}% on ${data.seasonTitle}! "${data.verdict}" Check yours:`;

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
