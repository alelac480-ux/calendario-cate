document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("calendar-grid");
  const modalOverlay = document.getElementById("modal-overlay");
  const closeModalBtn = document.getElementById("close-modal");
  const modalDayBadge = document.getElementById("modal-day-badge");
  const modalTitle = document.getElementById("modal-title");
  const modalPhotoContainer = document.getElementById("modal-photo-container");
  const modalPhoto = document.getElementById("modal-photo");
  const modalStory = document.getElementById("modal-story");
  const quizSection = document.getElementById("quiz-section");
  const quizQuestion = document.getElementById("quiz-question");
  const quizOptions = document.getElementById("quiz-options");
  const quizFeedback = document.getElementById("quiz-feedback");
  const couponSection = document.getElementById("coupon-section");
  const couponTitle = document.getElementById("coupon-title");
  const couponDesc = document.getElementById("coupon-desc");
  const whatsappBtn = document.getElementById("whatsapp-btn");
  const toast = document.getElementById("toast");
  const mainTitle = document.getElementById("main-title");
  const previewBanner = document.getElementById("preview-banner");

  let previewMode = false;
  let titleClickCount = 0;
  let titleClickTimer = null;

  // Recupera caselle già aperte dal browser
  const openedDays = JSON.parse(localStorage.getItem("cate_advent_opened") || "[]");

  function saveOpenedDay(day) {
    if (!openedDays.includes(day)) {
      openedDays.push(day);
      localStorage.setItem("cate_advent_opened", JSON.stringify(openedDays));
    }
  }

  // Modalità anteprima segreta: 5 click sul titolo
  mainTitle.addEventListener("click", () => {
    titleClickCount++;
    clearTimeout(titleClickTimer);
    titleClickTimer = setTimeout(() => {
      titleClickCount = 0;
    }, 1500);

    if (titleClickCount >= 5) {
      previewMode = !previewMode;
      titleClickCount = 0;
      previewBanner.classList.toggle("hidden", !previewMode);
      renderGrid();
    }
  });

  function isDayUnlocked(day) {
    if (previewMode) return true;
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth(); // 11 = Dicembre
    const date = now.getDate();

    if (year > 2026) return true;
    if (year === 2026 && month === 11) {
      return date >= day;
    }
    return false;
  }

  function isToday(day) {
    const now = new Date();
    return now.getFullYear() === 2026 && now.getMonth() === 11 && now.getDate() === day;
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.remove("hidden");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
      toast.classList.add("hidden");
    }, 3200);
  }

  function renderGrid() {
    grid.innerHTML = "";
    CALENDAR_DAYS.forEach((item) => {
      const unlocked = isDayUnlocked(item.day);
      const opened = openedDays.includes(item.day);
      const today = isToday(item.day);

      const door = document.createElement("div");
      door.className = "door";
      if (item.day === 24) door.classList.add("day-24");
      if (unlocked) door.classList.add("unlocked");
      else door.classList.add("locked");
      if (today) door.classList.add("today");
      if (opened) door.classList.add("opened");

      let icon = "🔒";
      if (unlocked) {
        if (item.day === 24) icon = "🎄";
        else if (item.quiz) icon = "✨";
        else if (item.photo) icon = "📸";
        else icon = "💌";
      }

      door.innerHTML = `
        <div class="door-number">${item.day}</div>
        <div class="door-month">Dicembre</div>
        <div class="door-icon">${icon}</div>
      `;

      door.addEventListener("click", () => {
        if (!unlocked) {
          showToast(`Pazienza amore! Questa casella si aprirà il ${item.day} dicembre ✨`);
          return;
        }
        saveOpenedDay(item.day);
        renderGrid();
        openModal(item);
      });

      grid.appendChild(door);
    });
  }

  function showCoupon(coupon) {
    couponTitle.textContent = coupon.title;
    couponDesc.textContent = coupon.description;
    const encodedMsg = encodeURIComponent(coupon.whatsappText);
    whatsappBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMsg}`;
    couponSection.classList.remove("hidden");
  }

  function openModal(item) {
    modalDayBadge.textContent = `${item.day} Dicembre`;
    modalTitle.textContent = item.title;
    modalStory.textContent = item.story;

    // Gestione Foto
    if (item.photo) {
      modalPhoto.src = item.photo;
      modalPhotoContainer.classList.remove("hidden");
    } else {
      modalPhotoContainer.classList.add("hidden");
      modalPhoto.src = "";
    }

    // Reset Quiz e Coupon
    quizSection.classList.add("hidden");
    couponSection.classList.add("hidden");
    quizFeedback.textContent = "";
    quizOptions.innerHTML = "";

    if (item.quiz) {
      quizSection.classList.remove("hidden");
      quizQuestion.textContent = item.quiz.question;

      item.quiz.options.forEach((optText, idx) => {
        const btn = document.createElement("button");
        btn.className = "quiz-option-btn";
        btn.textContent = optText;

        btn.addEventListener("click", () => {
          if (idx === item.quiz.correctIndex) {
            btn.classList.add("correct");
            quizFeedback.style.color = "#4ade80";
            quizFeedback.textContent = item.quiz.successMessage;
            if (typeof confetti === "function") {
              confetti({ particleCount: 70, spread: 65, origin: { y: 0.6 } });
            }
            if (item.coupon) {
              showCoupon(item.coupon);
            }
          } else {
            btn.classList.add("wrong");
            quizFeedback.style.color = "#f87171";
            quizFeedback.textContent = item.quiz.wrongMessage;
          }
        });

        quizOptions.appendChild(btn);
      });
    } else if (item.coupon) {
      showCoupon(item.coupon);
    }

    if (item.day === 24 && typeof confetti === "function") {
      confetti({ particleCount: 100, spread: 80, origin: { y: 0.6 } });
    }

    modalOverlay.classList.remove("hidden");
  }

  closeModalBtn.addEventListener("click", () => {
    modalOverlay.classList.add("hidden");
  });

  modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) {
      modalOverlay.classList.add("hidden");
    }
  });

  // Effetto Neve sullo sfondo
  const canvas = document.getElementById("snow-canvas");
  const ctx = canvas.getContext("2d");
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const flakes = Array.from({ length: 65 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 2.6 + 1,
    d: Math.random() * 1 + 0.4
  }));

  function drawSnow() {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "rgba(255, 248, 238, 0.72)";
    ctx.beginPath();
    flakes.forEach((f) => {
      ctx.moveTo(f.x, f.y);
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2, true);
    });
    ctx.fill();
    flakes.forEach((f) => {
      f.y += f.d;
      f.x += Math.sin(f.y * 0.01) * 0.4;
      if (f.y > height) {
        f.y = -5;
        f.x = Math.random() * width;
      }
    });
    requestAnimationFrame(drawSnow);
  }

  drawSnow();
  renderGrid();
});