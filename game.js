// 🧠 لعبة الذاكرة البصرية الجغرافية - النسخة المبسطة
// ===================================================

// حالة اللعبة
const gameState = {
  score: 0,
  timeLeft: 60,
  currentStreak: 0,
  maxStreak: 0,
  gameActive: false,
  gamePaused: false,
  currentCountry: null,
  selectedCountries: new Set(),
  difficulty: "easy",
  timerInterval: null,
  phaseTimer: null,
  totalQuestions: 0,
  correctAnswers: 0,
  hintsUsed: 0,
  currentPhase: null, // 'view', 'remember', 'answer'
  showMap: false,
};

// بيانات الدول (50 دولة متنوعة)
const countriesData = [
  {
    name: "المملكة العربية السعودية",
    coordinates: [45, 25],
    continent: "آسيا",
  },
  { name: "مصر", coordinates: [30, 27], continent: "أفريقيا" },
  {
    name: "الولايات المتحدة الأمريكية",
    coordinates: [-95, 38],
    continent: "أمريكا الشمالية",
  },
  { name: "كندا", coordinates: [-106, 56], continent: "أمريكا الشمالية" },
  { name: "البرازيل", coordinates: [-53, -10], continent: "أمريكا الجنوبية" },
  { name: "الأرجنتين", coordinates: [-64, -34], continent: "أمريكا الجنوبية" },
  { name: "فرنسا", coordinates: [2, 46], continent: "أوروبا" },
  { name: "ألمانيا", coordinates: [10, 51], continent: "أوروبا" },
  { name: "بريطانيا", coordinates: [-2, 54], continent: "أوروبا" },
  { name: "روسيا", coordinates: [100, 60], continent: "أوروبا/آسيا" },
  { name: "الصين", coordinates: [105, 35], continent: "آسيا" },
  { name: "الهند", coordinates: [77, 20], continent: "آسيا" },
  { name: "اليابان", coordinates: [138, 36], continent: "آسيا" },
  { name: "أستراليا", coordinates: [133, -27], continent: "أوقيانوسيا" },
  { name: "نيوزيلندا", coordinates: [174, -41], continent: "أوقيانوسيا" },
  { name: "جنوب أفريقيا", coordinates: [24, -29], continent: "أفريقيا" },
  { name: "نيجيريا", coordinates: [8, 10], continent: "أفريقيا" },
  { name: "كينيا", coordinates: [38, 1], continent: "أفريقيا" },
  { name: "المغرب", coordinates: [-7, 32], continent: "أفريقيا" },
  { name: "تركيا", coordinates: [35, 39], continent: "آسيا/أوروبا" },
  { name: "إيران", coordinates: [53, 32], continent: "آسيا" },
  { name: "باكستان", coordinates: [70, 30], continent: "آسيا" },
  { name: "إندونيسيا", coordinates: [120, -5], continent: "آسيا" },
  { name: "المكسيك", coordinates: [-102, 23], continent: "أمريكا الشمالية" },
  { name: "كولومبيا", coordinates: [-74, 4], continent: "أمريكا الجنوبية" },
  { name: "بيرو", coordinates: [-75, -10], continent: "أمريكا الجنوبية" },
  { name: "إيطاليا", coordinates: [12, 43], continent: "أوروبا" },
  { name: "إسبانيا", coordinates: [-4, 40], continent: "أوروبا" },
  { name: "أوكرانيا", coordinates: [31, 49], continent: "أوروبا" },
  { name: "بولندا", coordinates: [20, 52], continent: "أوروبا" },
  { name: "السويد", coordinates: [18, 62], continent: "أوروبا" },
  { name: "النرويج", coordinates: [8, 62], continent: "أوروبا" },
  { name: "فنلندا", coordinates: [26, 64], continent: "أوروبا" },
  { name: "الدنمارك", coordinates: [10, 56], continent: "أوروبا" },
  { name: "هولندا", coordinates: [5, 52], continent: "أوروبا" },
  { name: "بلجيكا", coordinates: [4, 51], continent: "أوروبا" },
  { name: "سويسرا", coordinates: [8, 47], continent: "أوروبا" },
  { name: "النمسا", coordinates: [14, 47], continent: "أوروبا" },
  { name: "اليونان", coordinates: [22, 39], continent: "أوروبا" },
  { name: "البرتغال", coordinates: [-8, 39], continent: "أوروبا" },
  { name: "أيرلندا", coordinates: [-8, 53], continent: "أوروبا" },
  { name: "كوريا الجنوبية", coordinates: [128, 37], continent: "آسيا" },
  { name: "كوريا الشمالية", coordinates: [127, 40], continent: "آسيا" },
  { name: "فيتنام", coordinates: [106, 16], continent: "آسيا" },
  { name: "تايلاند", coordinates: [101, 15], continent: "آسيا" },
  { name: "ماليزيا", coordinates: [112, 3], continent: "آسيا" },
  { name: "سنغافورة", coordinates: [104, 1], continent: "آسيا" },
  { name: "الفلبين", coordinates: [122, 13], continent: "آسيا" },
  { name: "بنغلاديش", coordinates: [90, 24], continent: "آسيا" },
  { name: "سريلانكا", coordinates: [81, 7], continent: "آسيا" },
];

// إعدادات الصعوبة
const difficultySettings = {
  easy: {
    countries: countriesData.slice(0, 15),
    viewTime: 5, // ثواني للمشاهدة
    rememberTime: 6, // ثواني للتذكر
    answerTime: 8, // ثواني للإجابة
  },
  medium: {
    countries: countriesData.slice(0, 25),
    viewTime: 4,
    rememberTime: 5,
    answerTime: 7,
  },
  hard: {
    countries: countriesData.slice(0, 35),
    viewTime: 3,
    rememberTime: 4,
    answerTime: 6,
  },
  memory: {
    countries: countriesData.slice(0, 20),
    viewTime: 3,
    rememberTime: 5,
    answerTime: 7,
  },
};

// متغيرات D3
let svg, projection, path, g;

// تهيئة الخريطة
function initMap() {
  const width = document.getElementById("world-map").clientWidth;
  const height = 500;

  // إنشاء SVG
  svg = d3
    .select("#world-map")
    .append("svg")
    .attr("width", width)
    .attr("height", height);

  // إسقاط الخريطة
  projection = d3
    .geoMercator()
    .scale(width / 2 / Math.PI)
    .translate([width / 2, height / 2]);

  path = d3.geoPath().projection(projection);

  // مجموعة الخريطة
  g = svg.append("g");

  // تحميل بيانات الخريطة
  d3.json("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json")
    .then((world) => {
      drawWorldMap(world);
      setupEventListeners();
    })
    .catch((error) => {
      console.error("خطأ في تحميل الخريطة:", error);
      drawSimpleMap();
      setupEventListeners();
    });
}

// رسم خريطة العالم
function drawWorldMap(world) {
  // رسم الدول
  g.selectAll("path")
    .data(topojson.feature(world, world.objects.countries).features)
    .enter()
    .append("path")
    .attr("d", path)
    .attr("class", "country")
    .attr("fill", "#ecf0f1")
    .attr("stroke", "#bdc3c7")
    .attr("stroke-width", 0.5)
    .on("mouseover", function (event, d) {
      if (gameState.gameActive && gameState.showMap) {
        d3.select(this).attr("fill", "#3498db");
        showTooltip(event, d.properties.name);
      }
    })
    .on("mouseout", function () {
      if (gameState.gameActive && gameState.showMap) {
        d3.select(this).attr("fill", "#ecf0f1");
        hideTooltip();
      }
    })
    .on("click", function (event, d) {
      if (
        gameState.gameActive &&
        gameState.showMap &&
        gameState.currentPhase === "answer"
      ) {
        checkAnswer(d.properties.name);
      }
    });
}

// رسم خريطة مبسطة
function drawSimpleMap() {
  // رسم دوائر للمواقع
  g.selectAll("circle")
    .data(countriesData)
    .enter()
    .append("circle")
    .attr("cx", (d) => projection(d.coordinates)[0])
    .attr("cy", (d) => projection(d.coordinates)[1])
    .attr("r", 6)
    .attr("class", "country-simple")
    .attr("fill", "#3498db")
    .attr("stroke", "#2980b9")
    .attr("stroke-width", 1)
    .on("mouseover", function (event, d) {
      if (gameState.gameActive && gameState.showMap) {
        d3.select(this).attr("fill", "#e74c3c");
        showTooltip(event, d.name);
      }
    })
    .on("mouseout", function (event, d) {
      if (gameState.gameActive && gameState.showMap) {
        d3.select(this).attr("fill", "#3498db");
        hideTooltip();
      }
    })
    .on("click", function (event, d) {
      if (
        gameState.gameActive &&
        gameState.showMap &&
        gameState.currentPhase === "answer"
      ) {
        checkAnswer(d.name);
      }
    });
}

// بدء اللعبة
function startGame() {
  if (gameState.gameActive) return;

  resetGame();
  gameState.gameActive = true;

  updateUI();
  document.getElementById("start-game").disabled = true;

  startMainTimer();
  showNextCountry();

  console.log("🎮 بدأت اللعبة!");
}

// إيقاف/استئناف اللعبة
function togglePause() {
  if (!gameState.gameActive) return;

  gameState.gamePaused = !gameState.gamePaused;

  if (gameState.gamePaused) {
    clearInterval(gameState.timerInterval);
    if (gameState.phaseTimer) clearInterval(gameState.phaseTimer);
    document.getElementById("pause-game").innerHTML =
      '<i class="fas fa-play"></i> استئناف';
    showMessage("⏸️ اللعبة متوقفة", "#f39c12");
  } else {
    startMainTimer();
    document.getElementById("pause-game").innerHTML =
      '<i class="fas fa-pause"></i> إيقاف مؤقت';
    hideMessage();
  }
}

// إعادة تعيين اللعبة
function resetGame() {
  clearInterval(gameState.timerInterval);
  if (gameState.phaseTimer) clearInterval(gameState.phaseTimer);

  gameState.score = 0;
  gameState.timeLeft = 60;
  gameState.currentStreak = 0;
  gameState.maxStreak = 0;
  gameState.gameActive = false;
  gameState.gamePaused = false;
  gameState.currentCountry = null;
  gameState.selectedCountries.clear();
  gameState.totalQuestions = 0;
  gameState.correctAnswers = 0;
  gameState.hintsUsed = 0;
  gameState.currentPhase = null;
  gameState.showMap = false;

  // تنظيف الخريطة
  g.selectAll(".highlight").remove();
  g.selectAll(".pulse-circle").remove();

  // إظهار الخريطة
  showMap();

  updateUI();
  document.getElementById("start-game").disabled = false;
  document.getElementById("question").textContent =
    "🏳️ اختر مستوى الصعوبة وابدأ اللعبة";
  hideOverlay();
  resetPhases();

  console.log("🔄 تم إعادة تعيين اللعبة");
}

// بدء المؤقت الرئيسي
function startMainTimer() {
  gameState.timerInterval = setInterval(() => {
    if (!gameState.gamePaused) {
      gameState.timeLeft--;
      updateUI();

      if (gameState.timeLeft <= 0) {
        endGame();
      }

      if (gameState.timeLeft <= 10) {
        document.getElementById("timer").classList.add("pulse");
      }
    }
  }, 1000);
}

// عرض دولة جديدة
function showNextCountry() {
  if (!gameState.gameActive || gameState.gamePaused) return;

  const settings = difficultySettings[gameState.difficulty];
  let availableCountries = settings.countries.filter(
    (country) => !gameState.selectedCountries.has(country.name)
  );

  if (availableCountries.length === 0) {
    gameState.selectedCountries.clear();
    availableCountries = settings.countries;
  }

  const randomIndex = Math.floor(Math.random() * availableCountries.length);
  gameState.currentCountry = availableCountries[randomIndex];
  gameState.selectedCountries.add(gameState.currentCountry.name);
  gameState.totalQuestions++;

  console.log("🔍 الدولة الجديدة:", gameState.currentCountry.name);

  // بدء دورة الذاكرة
  startMemoryCycle();
}

// بدء دورة الذاكرة
function startMemoryCycle() {
  const settings = difficultySettings[gameState.difficulty];

  // المرحلة 1: المشاهدة
  startViewPhase(settings.viewTime);
}

// مرحلة المشاهدة
function startViewPhase(duration) {
  gameState.currentPhase = "view";
  gameState.showMap = true;

  updatePhaseUI("view");
  document.getElementById(
    "question"
  ).innerHTML = `👁️ شاهد موقع: <strong>${gameState.currentCountry.name}</strong>`;

  // تسليط الضوء على الدولة
  highlightCountry();

  // عد تنازلي
  startPhaseCountdown(duration, "view-countdown", () => {
    // الانتقال لمرحلة التذكر
    startRememberPhase(difficultySettings[gameState.difficulty].rememberTime);
  });
}

// مرحلة التذكر
function startRememberPhase(duration) {
  gameState.currentPhase = "remember";
  gameState.showMap = false;

  updatePhaseUI("remember");
  document.getElementById(
    "question"
  ).innerHTML = `🧠 تذكر موقع: <strong>${gameState.currentCountry.name}</strong>`;

  // إخفاء الخريطة
  hideMap();

  // عد تنازلي
  startPhaseCountdown(duration, "remember-countdown", () => {
    // الانتقال لمرحلة الإجابة
    startAnswerPhase(difficultySettings[gameState.difficulty].answerTime);
  });
}

// مرحلة الإجابة
function startAnswerPhase(duration) {
  gameState.currentPhase = "answer";
  gameState.showMap = true;

  updatePhaseUI("answer");
  document.getElementById(
    "question"
  ).innerHTML = `🎯 حدد موقع: <strong>${gameState.currentCountry.name}</strong>`;

  // إظهار الخريطة
  showMap();

  // عد تنازلي للإجابة
  startPhaseCountdown(duration, "answer-countdown", () => {
    // انتهى وقت الإجابة
    showMessage("⏰ انتهى وقت الإجابة!", "#e74c3c");
    gameState.currentStreak = 0;
    setTimeout(() => showNextCountry(), 2000);
  });
}

// بدء عد تنازلي للمرحلة
function startPhaseCountdown(duration, elementId, callback) {
  let timeLeft = duration;
  const countdownElement = document.getElementById(elementId);

  if (countdownElement) {
    countdownElement.textContent = timeLeft;
  }

  gameState.phaseTimer = setInterval(() => {
    timeLeft--;

    if (countdownElement) {
      countdownElement.textContent = timeLeft;

      if (timeLeft <= 3) {
        countdownElement.classList.add("pulse");
      }
    }

    if (timeLeft <= 0) {
      clearInterval(gameState.phaseTimer);
      if (callback) callback();
    }
  }, 1000);
}

// تسليط الضوء على الدولة
function highlightCountry() {
  // تنظيف التأثيرات السابقة
  g.selectAll(".highlight").remove();
  g.selectAll(".pulse-circle").remove();

  const [x, y] = projection(gameState.currentCountry.coordinates);

  // إضافة دائرة نبض
  for (let i = 0; i < 3; i++) {
    setTimeout(() => {
      const pulse = g
        .append("circle")
        .attr("class", "pulse-circle")
        .attr("cx", x)
        .attr("cy", y)
        .attr("r", 5)
        .attr("fill", "#e74c3c")
        .attr("stroke", "#c0392b")
        .attr("stroke-width", 2)
        .attr("opacity", 0.7);

      pulse
        .transition()
        .duration(1500)
        .attr("r", 30)
        .attr("opacity", 0)
        .remove();
    }, i * 500);
  }

  // تسليط الضوء على الدولة في الخريطة
  g.selectAll(".country, .country-simple")
    .filter((d) => {
      const countryName = d.properties ? d.properties.name : d.name;
      return countryName === gameState.currentCountry.name;
    })
    .attr("class", "country highlight")
    .attr("fill", "#e74c3c")
    .attr("stroke", "#c0392b")
    .attr("stroke-width", 2);
}

// إخفاء الخريطة
function hideMap() {
  document.getElementById("memory-overlay").style.display = "flex";
  document.getElementById("hidden-country").textContent =
    gameState.currentCountry.name;

  g.selectAll(".country, .country-simple")
    .transition()
    .duration(500)
    .attr("opacity", 0.3)
    .attr("fill", "#f5f5f5");
}

// إظهار الخريطة
function showMap() {
  document.getElementById("memory-overlay").style.display = "none";

  g.selectAll(".country, .country-simple")
    .transition()
    .duration(500)
    .attr("opacity", 1)
    .attr("fill", "#ecf0f1");

  // إزالة التظليل من الدولة المحددة
  g.selectAll(".highlight").attr("fill", "#ecf0f1").attr("stroke", "#bdc3c7");
}

// التحقق من الإجابة
function checkAnswer(clickedCountryName) {
  if (!gameState.currentCountry || gameState.currentPhase !== "answer") return;

  clearInterval(gameState.phaseTimer);

  const isCorrect = clickedCountryName === gameState.currentCountry.name;
  const [x, y] = projection(gameState.currentCountry.coordinates);

  if (isCorrect) {
    // إجابة صحيحة
    const basePoints = gameState.difficulty === "memory" ? 25 : 15;
    gameState.score += basePoints;
    gameState.currentStreak++;
    gameState.maxStreak = Math.max(
      gameState.maxStreak,
      gameState.currentStreak
    );
    gameState.correctAnswers++;

    // مكافأة السلسلة
    if (gameState.currentStreak >= 3) {
      const streakBonus = gameState.currentStreak * 5;
      gameState.score += streakBonus;
      showMessage(
        `✨ سلسلة ${gameState.currentStreak} متتالية! +${
          basePoints + streakBonus
        } نقطة`,
        "#2ecc71"
      );
    } else {
      showMessage(`✅ إجابة صحيحة! +${basePoints} نقطة`, "#2ecc71");
    }

    // تأثير النجاح
    createSuccessEffect(x, y);
  } else {
    // إجابة خاطئة
    gameState.score = Math.max(0, gameState.score - 5);
    gameState.currentStreak = 0;

    showMessage("❌ إجابة خاطئة! -5 نقاط", "#e74c3c");

    // تأثير الخطأ
    createErrorEffect(x, y);

    // إظهار الموقع الصحيح
    showCorrectLocation(x, y);
  }

  updateUI();

  // الانتقال للدولة التالية
  setTimeout(() => {
    resetPhases();
    showNextCountry();
  }, 2000);
}

// إنشاء تأثير النجاح
function createSuccessEffect(x, y) {
  // نجمة نابضة
  const star = g
    .append("text")
    .attr("x", x)
    .attr("y", y)
    .attr("text-anchor", "middle")
    .attr("dy", "0.3em")
    .attr("class", "success-star")
    .text("★")
    .attr("font-size", "40px")
    .attr("fill", "#f1c40f")
    .attr("opacity", 0);

  star
    .transition()
    .duration(500)
    .attr("opacity", 1)
    .attr("font-size", "60px")
    .transition()
    .duration(500)
    .attr("font-size", "40px")
    .attr("opacity", 0)
    .remove();

  // دوائر متتالية
  for (let i = 0; i < 3; i++) {
    setTimeout(() => {
      const circle = g
        .append("circle")
        .attr("cx", x)
        .attr("cy", y)
        .attr("r", 5)
        .attr("fill", "#2ecc71")
        .attr("stroke", "#27ae60")
        .attr("stroke-width", 2)
        .attr("opacity", 0.7);

      circle
        .transition()
        .duration(1000)
        .attr("r", 40)
        .attr("opacity", 0)
        .remove();
    }, i * 200);
  }
}

// إنشاء تأثير الخطأ
function createErrorEffect(x, y) {
  // علامة X
  const cross = g
    .append("text")
    .attr("x", x)
    .attr("y", y)
    .attr("text-anchor", "middle")
    .attr("dy", "0.3em")
    .attr("class", "error-cross")
    .text("✗")
    .attr("font-size", "40px")
    .attr("fill", "#e74c3c")
    .attr("opacity", 0);

  cross
    .transition()
    .duration(500)
    .attr("opacity", 1)
    .attr("font-size", "60px")
    .transition()
    .duration(500)
    .attr("font-size", "40px")
    .attr("opacity", 0)
    .remove();
}

// إظهار الموقع الصحيح
function showCorrectLocation(x, y) {
  // دائرة خضراء للموقع الصحيح
  g.append("circle")
    .attr("cx", x)
    .attr("cy", y)
    .attr("r", 8)
    .attr("class", "correct-location")
    .attr("fill", "#2ecc71")
    .attr("stroke", "#27ae60")
    .attr("stroke-width", 3)
    .attr("opacity", 0)
    .transition()
    .duration(500)
    .attr("r", 20)
    .attr("opacity", 0.7)
    .transition()
    .duration(500)
    .attr("r", 8)
    .attr("opacity", 1);
}

// عرض رسالة
function showMessage(text, color) {
  const messageDiv = document.createElement("div");
  messageDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${color};
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        font-weight: bold;
        font-size: 1.1rem;
        z-index: 10000;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        animation: slideIn 0.3s ease;
    `;

  messageDiv.textContent = text;
  document.body.appendChild(messageDiv);

  setTimeout(() => {
    messageDiv.style.animation = "slideOut 0.3s ease";
    setTimeout(() => messageDiv.remove(), 300);
  }, 2000);
}

// إخفاء الرسالة
function hideMessage() {
  // يمكن إضافة منطق إذا احتجنا
}

// إخفاء التغطية
function hideOverlay() {
  document.getElementById("memory-overlay").style.display = "none";
}

// عرض تلميح
function showHint() {
  if (!gameState.currentCountry || gameState.hintsUsed >= 3) return;

  gameState.score = Math.max(0, gameState.score - 5);
  gameState.hintsUsed++;

  showMessage("💡 تلميح: " + getHint(gameState.currentCountry), "#f39c12");
  updateUI();
}

// الحصول على تلميح
function getHint(country) {
  const hints = [
    `تقع في قارة ${country.continent}`,
    `تقع في النصف ${
      country.coordinates[1] > 0 ? "الشمالي" : "الجنوبي"
    } من الكرة الأرضية`,
    `تقع في الجزء ${
      country.coordinates[0] > 0 ? "الشرقي" : "الغربي"
    } من الكرة الأرضية`,
    `قريبة من خط العرض ${Math.abs(Math.round(country.coordinates[1]))}°`,
    `قريبة من خط الطول ${Math.abs(Math.round(country.coordinates[0]))}°`,
  ];

  return hints[Math.floor(Math.random() * hints.length)];
}

// تحديث واجهة المستخدم
function updateUI() {
  document.getElementById("score").textContent = gameState.score;
  document.getElementById("timer").textContent = gameState.timeLeft;
  document.getElementById("streak").textContent = gameState.currentStreak;

  // حساب الدقة
  const accuracy =
    gameState.totalQuestions > 0
      ? Math.round((gameState.correctAnswers / gameState.totalQuestions) * 100)
      : 0;
  document.getElementById("accuracy").textContent = `${accuracy}%`;

  // تحديث أزرار التحكم
  document.getElementById("pause-game").innerHTML = gameState.gamePaused
    ? '<i class="fas fa-play"></i> استئناف'
    : '<i class="fas fa-pause"></i> إيقاف مؤقت';
}

// تحديث مراحل الذاكرة
function updatePhaseUI(phase) {
  // إعادة تعيين جميع المراحل
  document.querySelectorAll(".phase").forEach((p) => {
    p.classList.remove("active", "completed");
  });

  // تفعيل المرحلة الحالية
  const phaseElement = document.getElementById(`${phase}-phase`);
  if (phaseElement) {
    phaseElement.classList.add("active");

    // تعليم المراحل السابقة كمكتملة
    const phases = ["view", "remember", "answer"];
    const currentIndex = phases.indexOf(phase);

    for (let i = 0; i < currentIndex; i++) {
      const prevPhase = document.getElementById(`${phases[i]}-phase`);
      if (prevPhase) {
        prevPhase.classList.remove("active");
        prevPhase.classList.add("completed");
      }
    }
  }
}

// إعادة تعيين المراحل
function resetPhases() {
  document.querySelectorAll(".phase").forEach((p) => {
    p.classList.remove("active", "completed");
  });

  document.querySelectorAll(".countdown").forEach((c) => {
    c.textContent = "";
    c.classList.remove("pulse");
  });
}

// إنهاء اللعبة
function endGame() {
  gameState.gameActive = false;
  clearInterval(gameState.timerInterval);
  if (gameState.phaseTimer) clearInterval(gameState.phaseTimer);

  const accuracy =
    gameState.totalQuestions > 0
      ? Math.round((gameState.correctAnswers / gameState.totalQuestions) * 100)
      : 0;

  const finalMessage = `
        🎯 انتهت اللعبة!<br/>
        النقاط النهائية: <strong>${gameState.score}</strong><br/>
        الدقة: ${accuracy}%<br/>
        أطول سلسلة: ${gameState.maxStreak}<br/>
        الأسئلة: ${gameState.totalQuestions}
    `;

  // يمكن إضافة منطق لحفظ النتيجة هنا
  showMessage(finalMessage, "#3498db");
  document.getElementById("start-game").disabled = false;
}

// إعداد أدوات التلميح
function showTooltip(event, text) {
  const tooltip = d3
    .select("body")
    .append("div")
    .attr("class", "tooltip")
    .html(`<strong>${text}</strong>`)
    .style("left", event.pageX + 15 + "px")
    .style("top", event.pageY - 30 + "px");
}

function hideTooltip() {
  d3.selectAll(".tooltip").remove();
}

// إعداد مستمعي الأحداث
function setupEventListeners() {
  // أزرار التحكم
  document.getElementById("start-game").addEventListener("click", startGame);
  document.getElementById("pause-game").addEventListener("click", togglePause);
  document.getElementById("reset-game").addEventListener("click", resetGame);
  document.getElementById("hint-btn").addEventListener("click", showHint);

  // أزرار الصعوبة
  document.querySelectorAll(".difficulty-option").forEach((button) => {
    button.addEventListener("click", function () {
      document.querySelectorAll(".difficulty-option").forEach((btn) => {
        btn.classList.remove("active");
      });
      this.classList.add("active");
      gameState.difficulty = this.dataset.level;
      console.log("📊 تغيير الصعوبة إلى:", gameState.difficulty);
    });
  });

  // اختصارات لوحة المفاتيح
  document.addEventListener("keydown", (event) => {
    if (event.key === " " || event.key === "Spacebar") {
      event.preventDefault();
      togglePause();
    }

    if (event.key === "h" || event.key === "H") {
      if (gameState.gameActive) showHint();
    }

    if (event.key === "r" && event.ctrlKey) {
      resetGame();
    }
  });

  // جعل "سهل" الخيار الافتراضي
  document
    .querySelector('.difficulty-option[data-level="easy"]')
    .classList.add("active");
}

// تهيئة اللعبة عند تحميل الصفحة
document.addEventListener("DOMContentLoaded", () => {
  initMap();

  console.log("🧠 لعبة الذاكرة البصرية الجغرافية جاهزة!");
  console.log("🎮 اضغط على زر 'بدء اللعبة' للبدء");
  console.log(
    "🎯 اختصارات: Space = إيقاف/استئناف, H = تلميح, Ctrl+R = إعادة تعيين"
  );
});

// إضافة أنماط CSS للرسوم المتحركة
const style = document.createElement("style");
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
