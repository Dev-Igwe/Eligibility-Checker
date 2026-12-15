document.addEventListener("DOMContentLoaded", () => {
  // --- 1. EVERGREEN DATE HELPERS ---
  function getUpcomingNewYear() {
    const now = new Date();
    // On Jan 1, celebrate current year; otherwise target next year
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

  // --- 2. SINGLE SOURCE OF TRUTH FOR ALL SEASONS ---
  const upcomingYear = getUpcomingNewYear();

  const SEASONS = {
    christmas: {
      id: "christmas",
      icon: "🎄",
      navLabel: "Christmas",
      title: "Christmas Gift Eligibility",
      cardDescription: "Check if you made the nice list or if Santa is skipping your house.",
      subtitle: "Answer honestly to see if you qualify for Christmas gifts!",
      month: 11, // December (0-indexed)
      day: 25,
      giftStyle: true,
      questions: [
        { text: "Have you been good this year?", ideal: "yes" },
        { text: "Do you celebrate Christmas?", ideal: "yes" },
        { text: "Do you have a Christmas tree or festive decor?", ideal: "yes" },
        { text: "Do you have a wishlist ready?", ideal: "yes" },
        { text: "Have you been naughty this year?", ideal: "no" },
        { text: "Do you believe in the Christmas spirit?", ideal: "yes" },
        { text: "Do you have a stocking or gift box ready?", ideal: "yes" },
        { text: "Do you enjoy Christmas music?", ideal: "yes" },
        { text: "Are you planning or attending a Christmas feast?", ideal: "yes" },
        { text: "Have you been kind to others this year?", ideal: "yes" },
        { text: "Are you participating in a Secret Santa or gift exchange?", ideal: "yes" },
        { text: "Have you bought or planned a gift for someone else?", ideal: "yes" }
      ]
    },
    "new-year": {
      id: "new-year",
      icon: "🎆",
      navLabel: `New Year ${upcomingYear}`,
      title: `Eligibility Checker for ${upcomingYear}`,
      cardDescription: `Find out how prepared you are to step into ${upcomingYear}.`,
      subtitle: `Check your readiness score for ${upcomingYear}.`,
      month: 0, // January
      day: 1,
      giftStyle: false,
      questions: [
        { text: "Do you have a valid ID or passport?", ideal: "yes" },
        { text: "Do you have clear goals written down for the new year?", ideal: "yes" },
        { text: "Do you have a steady source of income or active skill plan?", ideal: "yes" },
        { text: "Do you have an emergency savings buffer?", ideal: "yes" },
        { text: "Have you learned a new skill or improved yourself this year?", ideal: "yes" },
        { text: "Do you have a criminal record?", ideal: "no" },
        { text: "Are you free of unresolved legal trouble?", ideal: "yes" },
        { text: "Have you prioritized your physical or mental health?", ideal: "yes" },
        { text: "Have you cut off toxic habits holding you back?", ideal: "yes" },
        { text: "Do you have a budget or financial plan for the coming year?", ideal: "yes" }
      ]
    },
    valentine: {
      id: "valentine",
      icon: "💘",
      navLabel: "Valentine",
      title: "Valentine's Day Gift Eligibility",
      cardDescription: "Find out if Cupid is bringing gifts or if you're sitting this one out.",
      subtitle: "Let's see if you're eligible for Valentine's Day treats!",
      month: 1, // February
      day: 14,
      giftStyle: true,
      questions: [
        { text: "Have you been romantic or affectionate recently?", ideal: "yes" },
        { text: "Do you have a special someone (or active talking stage)?", ideal: "yes" },
        { text: "Do you celebrate Valentine's Day?", ideal: "yes" },
        { text: "Have you planned something special for Valentine's Day?", ideal: "yes" },
        { text: "Have you been thoughtful toward the people you care about?", ideal: "yes" },
        { text: "Do you appreciate romantic gestures?", ideal: "yes" },
        { text: "Have you ghosted someone unfairly this year?", ideal: "no" },
        { text: "Are you planning to spend Valentine's Day with someone special?", ideal: "yes" },
        { text: "Do you enjoy chocolates, flowers, or thoughtful surprises?", ideal: "yes" },
        { text: "Have you expressed genuine appreciation to someone recently?", ideal: "yes" }
      ]
    }
  };

  // --- 3. DOM REFERENCES ---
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

  if (navNewYear) {
    navNewYear.textContent = SEASONS["new-year"].navLabel;
  }

  // --- 4. THEME TOGGLE ---
  const themeBtn = document.getElementById("toggle-theme");
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark-mode") {
    document.body.classList.add("dark-mode");
    themeBtn.textContent = "☀️ Light";
  }

  themeBtn.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark-mode");
    localStorage.setItem("theme", isDark ? "dark-mode" : "light-mode");
    themeBtn.textContent = isDark ? "☀️ Light" : "🌙 Dark";
  });

  // --- 5. RENDER HOME CARDS ---
  function renderHomeCards() {
    seasonCardsEl.innerHTML = Object.values(SEASONS)
      .map(
        (season) => `
        <article class="card" data-season-card="${season.id}">
          <div>
            <div class="card-icon">${season.icon}</div>
            <h2>${season.title}</h2>
            <p>${season.cardDescription}</p>
          </div>
          <span class="card-countdown" data-card-timer="${season.id}">
            ${formatCountdown(season.month, season.day)}
          </span>
        </article>
      `
      )
      .join("");

    seasonCardsEl.querySelectorAll("[data-season-card]").forEach((card) => {
      card.addEventListener("click", () => {
        navigateTo(card.dataset.seasonCard);
      });
    });
  }

  // --- 6. RENDER QUIZ FOR A SEASON ---
  function openSeasonQuiz(seasonId) {
    const season = SEASONS[seasonId];
    if (!season) return navigateTo("home");

    activeSeasonId = seasonId;
    document.body.dataset.season = seasonId;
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

  // --- 7. CALCULATE & DISPLAY RESULTS ---
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const season = SEASONS[activeSeasonId];
    if (!season) return;

    const formData = new FormData(form);
    let score = 0;

    season.questions.forEach((q, index) => {
      const userAnswer = formData.get(`q_${index}`);
      if (userAnswer === q.ideal) {
        score++;
      }
    });

    const total = season.questions.length;
    const percentage = Math.round((score / total) * 100);

    let verdict = "";
    if (season.giftStyle) {
      verdict =
        percentage >= 80
          ? "Yay! You're definitely getting gifts! 🎁"
          : percentage >= 50
          ? "You meet some requirements — you might still get something! 👀"
          : "No gift for you enugbe! 😅";
    } else {
      verdict =
        percentage >= 80
          ? `Congratulations! You are ${upcomingYear}-ready! 🚀`
          : percentage >= 50
          ? "Solid start! Tighten up a few areas before the year kicks off."
          : "Not quite ready yet — time to lock in and level up!";
    }

    const resultData = {
      seasonId: season.id,
      seasonTitle: season.title,
      percentage,
      score,
      total,
      verdict
    };

    localStorage.setItem("lastEligibilityResult", JSON.stringify(resultData));
    renderResults(resultData);
  });

  function renderResults(data) {
    document.body.dataset.season = data.seasonId;
    document.getElementById("result-badge").textContent = data.seasonTitle;
    document.getElementById("result-percentage").textContent = `${data.percentage}% Eligible`;
    document.getElementById("result-message").textContent = data.verdict;
    document.getElementById("result-breakdown").textContent =
      `You matched ${data.score} out of ${data.total} criteria.`;

    const progressContainer = document.getElementById("progress-container");
    const progressBar = document.getElementById("progress-bar");
    progressContainer.setAttribute("aria-valuenow", data.percentage);
    progressBar.style.width = "0%";
    requestAnimationFrame(() => {
      progressBar.style.width = `${data.percentage}%`;
    });

    // Update Share Links dynamically AFTER score is computed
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
      copyBtn.textContent = "Copied!";
      setTimeout(() => (copyBtn.textContent = "Copy Result"), 2000);
    };

    document.getElementById("retake-btn").onclick = () => openSeasonQuiz(data.seasonId);

    clearInterval(countdownInterval);
    showView("results");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // --- 8. ROUTING & NAVIGATION ---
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
