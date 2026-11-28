(function () {
  "use strict";

  const DATA = window.MEDICUREST_DATA;

  // Escape helper for safe HTML rendering
  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(msg) {
    const toast = document.getElementById("toastBox");
    toast.textContent = msg;
    toast.classList.remove("hidden");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.classList.add("hidden");
    }, 2600);
  }

  // ----------------------------
  // Navigation & Safety Modal
  // ----------------------------
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");
  mobileBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    mobileBtn.setAttribute("aria-expanded", String(isOpen));
  });
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      mobileBtn.setAttribute("aria-expanded", "false");
    });
  });

  const helpModal = document.getElementById("helpModal");
  document.getElementById("openHelpModal").addEventListener("click", () => helpModal.classList.remove("hidden"));
  document.getElementById("closeHelpModal").addEventListener("click", () => helpModal.classList.add("hidden"));
  document.getElementById("okHelpModal").addEventListener("click", () => helpModal.classList.add("hidden"));
  helpModal.addEventListener("click", (e) => {
    if (e.target === helpModal) helpModal.classList.add("hidden");
  });

  // ----------------------------
  // 1. Mood Checkup + Breathing Coach
  // ----------------------------
  let moodIndex = 0;
  let moodAnswers = new Array(DATA.moodQuestions.length).fill(null);

  const moodProgressLabel = document.getElementById("moodProgressLabel");
  const moodProgressPercent = document.getElementById("moodProgressPercent");
  const moodProgressFill = document.getElementById("moodProgressFill");
  const moodQuestionStage = document.getElementById("moodQuestionStage");
  const moodResultStage = document.getElementById("moodResultStage");
  const moodCategory = document.getElementById("moodCategory");
  const moodQuestionText = document.getElementById("moodQuestionText");
  const moodQuestionSub = document.getElementById("moodQuestionSub");
  const moodOptions = document.getElementById("moodOptions");
  const moodPrevBtn = document.getElementById("moodPrevBtn");

  // Breathing state
  let currentBreathPattern = { name: "Balanced 4-4-4 Focus Breath", inhale: 4, hold: 4, exhale: 4 };
  let breathInterval = null;
  let breathRunning = false;
  let breathPhaseIdx = 0;
  let breathRemaining = 4;

  const breathTitle = document.getElementById("breathTitle");
  const breathSubtitle = document.getElementById("breathSubtitle");
  const breathRing = document.getElementById("breathRing");
  const breathPhase = document.getElementById("breathPhase");
  const breathCountdown = document.getElementById("breathCountdown");
  const breathStartBtn = document.getElementById("breathStartBtn");
  const breathResetBtn = document.getElementById("breathResetBtn");

  function setBreathPattern(pattern) {
    currentBreathPattern = pattern;
    breathTitle.textContent = pattern.name;
    breathSubtitle.textContent = `Inhale ${pattern.inhale}s · Hold ${pattern.hold}s · Exhale ${pattern.exhale}s`;
    resetBreathing();
  }

  function resetBreathing() {
    clearInterval(breathInterval);
    breathRunning = false;
    breathPhaseIdx = 0;
    breathRemaining = currentBreathPattern.inhale;
    breathRing.className = "breath-ring";
    breathPhase.textContent = "Ready";
    breathCountdown.textContent = `${currentBreathPattern.inhale}s`;
    breathStartBtn.textContent = "▶ Start Breathing";
  }

  function stepBreathing() {
    const phases = [
      { key: "inhale", label: "Inhale", sec: currentBreathPattern.inhale },
      { key: "hold", label: "Hold", sec: currentBreathPattern.hold },
      { key: "exhale", label: "Exhale", sec: currentBreathPattern.exhale }
    ];
    const active = phases[breathPhaseIdx];
    breathRing.className = `breath-ring ${active.key}`;
    breathPhase.textContent = active.label;
    breathCountdown.textContent = `${breathRemaining}s`;

    breathRemaining -= 1;
    if (breathRemaining < 0) {
      breathPhaseIdx = (breathPhaseIdx + 1) % phases.length;
      breathRemaining = phases[breathPhaseIdx].sec;
    }
  }

  breathStartBtn.addEventListener("click", () => {
    if (breathRunning) {
      clearInterval(breathInterval);
      breathRunning = false;
      breathStartBtn.textContent = "▶ Resume";
    } else {
      breathRunning = true;
      breathStartBtn.textContent = "⏸ Pause";
      stepBreathing();
      breathInterval = setInterval(stepBreathing, 1000);
    }
  });

  breathResetBtn.addEventListener("click", resetBreathing);

  function renderMoodQuestion() {
    const total = DATA.moodQuestions.length;
    const q = DATA.moodQuestions[moodIndex];
    const pct = Math.round(((moodIndex + 1) / total) * 100);

    moodQuestionStage.classList.remove("hidden");
    moodResultStage.classList.add("hidden");

    moodProgressLabel.textContent = `Question ${moodIndex + 1} of ${total}`;
    moodProgressPercent.textContent = `${pct}%`;
    moodProgressFill.style.width = `${pct}%`;

    moodCategory.textContent = q.category;
    moodQuestionText.textContent = q.question;
    moodQuestionSub.textContent = q.subtitle;

    moodPrevBtn.style.visibility = moodIndex === 0 ? "hidden" : "visible";

    moodOptions.innerHTML = "";
    q.options.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `option-btn${moodAnswers[moodIndex] === idx ? " selected" : ""}`;
      btn.innerHTML = `
        <span class="option-emoji" aria-hidden="true">${opt.emoji}</span>
        <span>${esc(opt.label)}</span>
      `;
      btn.addEventListener("click", () => {
        moodAnswers[moodIndex] = idx;
        if (moodIndex < total - 1) {
          moodIndex += 1;
          renderMoodQuestion();
        } else {
          renderMoodResult();
        }
      });
      moodOptions.appendChild(btn);
    });
  }

  function renderMoodResult() {
    const totals = { energized: 0, calm: 0, fatigued: 0, anxious: 0, stressed: 0, low: 0 };
    moodAnswers.forEach((ansIdx, qIdx) => {
      if (ansIdx === null) return;
      const scores = DATA.moodQuestions[qIdx].options[ansIdx].scores;
      Object.entries(scores).forEach(([k, val]) => {
        totals[k] = (totals[k] || 0) + val;
      });
    });

    const sortedMoods = Object.entries(totals).sort((a, b) => b[1] - a[1]);
    const winnerKey = sortedMoods[0][0];
    const profile = DATA.moodProfiles[winnerKey];

    moodQuestionStage.classList.add("hidden");
    moodResultStage.classList.remove("hidden");
    moodProgressLabel.textContent = "Mood Checkup Complete";
    moodProgressPercent.textContent = "100%";
    moodProgressFill.style.width = "100%";

    setBreathPattern(profile.breathPattern);

    const metricsHtml = Object.entries(profile.metrics)
      .map(
        ([label, val]) => `
        <div class="metric-item">
          <div class="metric-head"><span>${esc(label)}</span><span>${val}%</span></div>
          <div class="metric-track"><div class="metric-fill" style="width:${val}%; background:${profile.color};"></div></div>
        </div>
      `
      )
      .join("");

    const actionsHtml = profile.actions.map((a) => `<li>${esc(a)}</li>`).join("");
    const foodsHtml = profile.foods.map((f) => `<span class="chip">🥗 ${esc(f)}</span>`).join("");

    moodResultStage.innerHTML = `
      <div class="mood-result-banner" style="background:${profile.bgTint}; border:1px solid ${profile.color}33;">
        <div class="mood-result-emoji">${profile.emoji}</div>
        <div>
          <span class="eyebrow" style="background:#fff; color:${profile.color}; border-color:${profile.color}44;">${esc(profile.badge)}</span>
          <h3 style="font-size:1.45rem; margin-top:8px;">You seem ${esc(profile.title)}</h3>
          <p style="color:var(--ink-muted); margin-top:6px; font-size:0.94rem;">${esc(profile.summary)}</p>
        </div>
      </div>

      <div class="metrics-grid">${metricsHtml}</div>

      <div style="margin-top:16px;">
        <h4 style="font-size:1rem;">Immediate Steps Recommended for You</h4>
        <ul class="rec-list">${actionsHtml}</ul>
      </div>

      <div style="margin-top:16px;">
        <h4 style="font-size:1rem;">Mood-Supportive Foods Right Now</h4>
        <div class="chip-list">${foodsHtml}</div>
      </div>

      <div class="quiz-nav">
        <button type="button" class="btn btn-secondary btn-sm" id="moodRetakeInner">↺ Retake Quiz</button>
        <a href="#diet" class="btn btn-primary btn-sm" id="moodGoStressDiet">View Stress &amp; Mood 5-Food Plan →</a>
      </div>
    `;

    document.getElementById("moodRetakeInner").addEventListener("click", resetMoodQuiz);
    document.getElementById("moodGoStressDiet").addEventListener("click", () => {
      selectCondition("stress");
    });
  }

  function resetMoodQuiz() {
    moodIndex = 0;
    moodAnswers = new Array(DATA.moodQuestions.length).fill(null);
    renderMoodQuestion();
  }

  moodPrevBtn.addEventListener("click", () => {
    if (moodIndex > 0) {
      moodIndex -= 1;
      renderMoodQuestion();
    }
  });
  document.getElementById("restartMoodBtn").addEventListener("click", resetMoodQuiz);

  // ----------------------------
  // 2. Health Checkup & Recommendations
  // ----------------------------
  const symptomPillsEl = document.getElementById("symptomPills");
  const selectedSymptoms = new Set();

  DATA.healthCheckupSymptoms.forEach((sym) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "symptom-pill";
    btn.textContent = sym.label;
    btn.addEventListener("click", () => {
      if (selectedSymptoms.has(sym.id)) {
        selectedSymptoms.delete(sym.id);
        btn.classList.remove("active");
      } else {
        selectedSymptoms.add(sym.id);
        btn.classList.add("active");
      }
    });
    symptomPillsEl.appendChild(btn);
  });

  function renderHealthReport() {
    const age = document.getElementById("hcAge").value;
    const condition = document.getElementById("hcCondition").value;
    const sleep = document.getElementById("hcSleep").value;
    const water = document.getElementById("hcWater").value;
    const activity = document.getElementById("hcActivity").value;
    const dietPref = document.getElementById("hcDiet").value;

    let score = 86;
    if (sleep === "moderate") score -= 8;
    if (sleep === "poor") score -= 18;
    if (water === "moderate") score -= 5;
    if (water === "low") score -= 12;
    if (activity === "moderate") score -= 5;
    if (activity === "sedentary") score -= 13;
    score -= Math.min(selectedSymptoms.size * 4, 20);
    score = Math.max(38, Math.min(96, score));

    const condPlan = DATA.dietPlans[condition];
    const recs = [];

    if (sleep !== "good") {
      recs.push("Aim for a fixed 7–8 hr sleep window and dim screens 45 minutes before bed to support hormone & cortisol recovery.");
    }
    if (water !== "good") {
      recs.push("Increase hydration to 2.5L daily—add soaked chia or lemon water mid-morning to reduce fatigue and headaches.");
    }
    if (activity === "sedentary") {
      recs.push("Start with a 15-minute brisk walk after lunch or dinner to improve insulin sensitivity and digestion.");
    }

    const labMap = {
      thyroid: ["TSH, Free T3 & Free T4", "Vitamin D & Vitamin B12", "Serum Ferritin (Iron)"],
      diabetes: ["Fasting Blood Glucose & HbA1c", "Lipid Profile", "Kidney Function (eGFR)"],
      hypertension: ["Home BP Log (7-day AM/PM)", "Serum Electrolytes & Creatinine", "Lipid Profile"],
      pcos: ["Fasting Insulin & Glucose", "Total/Free Testosterone & LH/FSH", "TSH & Vitamin D"],
      stress: ["Vitamin D, B12 & Iron Panel", "Morning Thyroid Screen (TSH)", "Sleep Hygiene Audit"],
      acidity: ["H. pylori / Gastritis Review (if chronic)", "Vitamin B12 (if on long-term PPIs)", "Meal-Timing Check (3hr pre-bed gap)"]
    };

    if (selectedSymptoms.has("fatigue") || selectedSymptoms.has("hair")) {
      recs.push("Because you flagged fatigue or hair/skin changes, ask a doctor about checking TSH, Ferritin, Vitamin D, and B12.");
    }
    if (selectedSymptoms.has("acidity")) {
      recs.push("Keep dinner light and finish eating at least 2.5 hours before lying down; try buttermilk or fennel after lunch.");
    }
    if (selectedSymptoms.has("sugar")) {
      recs.push("Pair fruit or carbs with protein/nuts (like almonds or eggs) to prevent afternoon energy crashes.");
    }
    if (recs.length < 3) {
      recs.push(`Keep following ${condPlan.name}-friendly meals and track energy levels for 14 days.`);
    }

    const labsHtml = labMap[condition].map((l) => `<span class="chip">🧪 ${esc(l)}</span>`).join("");
    const recsHtml = recs.map((r) => `<li>${esc(r)}</li>`).join("");

    const card = document.getElementById("healthResultCard");
    card.innerHTML = `
      <div class="score-ring-row">
        <div class="score-badge">
          ${score}
          <small>/ 100</small>
        </div>
        <div>
          <span class="eyebrow">${esc(condPlan.name)} · Age ${esc(age)}</span>
          <h3 style="margin-top:6px; font-size:1.22rem;">${score >= 78 ? "Strong Wellness Foundation" : score >= 60 ? "Moderate Room to Optimize" : "Priority Recovery Recommended"}</h3>
          <p style="font-size:0.86rem; color:var(--ink-muted); margin-top:4px;">Educational wellness snapshot based on your habits and ${selectedSymptoms.size} noted symptom(s).</p>
        </div>
      </div>

      <div>
        <h4 style="font-size:0.98rem;">Personalized Lifestyle &amp; Food Guidance</h4>
        <ul class="rec-list">${recsHtml}</ul>
      </div>

      <div style="margin-top:16px;">
        <h4 style="font-size:0.98rem;">Suggested Screenings to Discuss with a Doctor</h4>
        <div class="chip-list">${labsHtml}</div>
      </div>

      <div style="display:flex; flex-wrap:wrap; gap:10px; margin-top:20px; padding-top:16px; border-top:1px solid var(--border);">
        <a href="#diet" class="btn btn-primary btn-sm" id="applyToDietBtn">Open ${esc(condPlan.name)} 5-Food Plan →</a>
        <a href="#compare" class="btn btn-secondary btn-sm" id="applyToMedBtn">Compare Related Medicines</a>
      </div>
    `;

    document.getElementById("applyToDietBtn").addEventListener("click", () => {
      selectCondition(condition);
      setDietPref(dietPref);
    });

    document.getElementById("applyToMedBtn").addEventListener("click", () => {
      if (condition === "thyroid") loadMedPair("thyronorm-50", "eltroxin-50");
      else if (condition === "diabetes") loadMedPair("glycomet-500-sr", "glucophage-500-xr");
      else if (condition === "hypertension") loadMedPair("telma-40", "telmikind-40");
      else if (condition === "acidity") loadMedPair("pan-d", "omez-d");
      else loadMedPair("neurobion-forte", "becosules-z");
    });
  }

  document.getElementById("healthCheckupForm").addEventListener("submit", (e) => {
    e.preventDefault();
    renderHealthReport();
    showToast("Health checkup report updated!");
  });

  // ----------------------------
  // 3. Medicine Price Comparator
  // ----------------------------
  const medSelectA = document.getElementById("medSelectA");
  const medSelectB = document.getElementById("medSelectB");
  const compareVerdict = document.getElementById("compareVerdict");
  const compareCards = document.getElementById("compareCards");
  const popularPresets = document.getElementById("popularPresets");
  const medSearchInput = document.getElementById("medSearchInput");
  const medCategoryFilter = document.getElementById("medCategoryFilter");
  const medCatalogGrid = document.getElementById("medCatalogGrid");

  function getPackQty(packSizeStr) {
    const match = String(packSizeStr).match(/\d+/);
    return match ? parseInt(match[0], 10) : 1;
  }

  function getLowestMarketPrice(med) {
    const retailEntries = Object.entries(med.prices).filter(([k]) => !k.toLowerCase().includes("generic"));
    const prices = retailEntries.map(([, v]) => v);
    return Math.min(...prices);
  }

  function getPerUnit(med) {
    const qty = getPackQty(med.packSize);
    return getLowestMarketPrice(med) / qty;
  }

  function populateMedicineDropdowns() {
    const categories = [...new Set(DATA.medicines.map((m) => m.category))];
    categories.forEach((cat) => {
      const opt = document.createElement("option");
      opt.value = cat;
      opt.textContent = cat;
      medCategoryFilter.appendChild(opt);
    });

    [medSelectA, medSelectB].forEach((sel) => {
      sel.innerHTML = "";
      DATA.medicines.forEach((m) => {
        const opt = document.createElement("option");
        opt.value = m.id;
        opt.textContent = `${m.name} (${m.brand}) — ₹${getLowestMarketPrice(m)}`;
        sel.appendChild(opt);
      });
    });

    medSelectA.value = "thyronorm-50";
    medSelectB.value = "eltroxin-50";
  }

  function renderPresets() {
    popularPresets.innerHTML = "";
    DATA.popularComparisons.forEach((p, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `preset-btn${idx === 0 ? " active" : ""}`;
      btn.textContent = p.label;
      btn.addEventListener("click", () => {
        popularPresets.querySelectorAll(".preset-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        loadMedPair(p.a, p.b);
      });
      popularPresets.appendChild(btn);
    });
  }

  function loadMedPair(idA, idB) {
    medSelectA.value = idA;
    medSelectB.value = idB;
    renderComparison();
  }

  function renderComparison() {
    const medA = DATA.medicines.find((m) => m.id === medSelectA.value) || DATA.medicines[0];
    const medB = DATA.medicines.find((m) => m.id === medSelectB.value) || DATA.medicines[1];

    const unitA = getPerUnit(medA);
    const unitB = getPerUnit(medB);
    const sameSalt = medA.saltKey === medB.saltKey;

    let winnerId = null;
    let verdictText = "";
    if (medA.id === medB.id) {
      verdictText = "You selected the same medicine in both slots. Pick a second medicine to compare savings.";
    } else if (Math.abs(unitA - unitB) < 0.01) {
      verdictText = `Both ${medA.name} and ${medB.name} cost virtually the same per unit (₹${unitA.toFixed(2)}/unit).`;
    } else {
      const cheaper = unitA < unitB ? medA : medB;
      const costlier = unitA < unitB ? medB : medA;
      const cUnit = Math.min(unitA, unitB);
      const eUnit = Math.max(unitA, unitB);
      const pctSave = Math.round(((eUnit - cUnit) / eUnit) * 100);
      winnerId = cheaper.id;
      verdictText = `${cheaper.name} is ${pctSave}% cheaper per unit (₹${cUnit.toFixed(2)} vs ₹${eUnit.toFixed(2)} per tablet/capsule).`;
    }

    compareVerdict.innerHTML = `
      <div>
        <strong style="color:var(--primary-dark);">${esc(verdictText)}</strong>
        <div style="font-size:0.84rem; color:var(--ink-muted); margin-top:3px;">
          ${sameSalt
            ? "✅ Same Active Salt Composition — bioequivalent ingredient; confirm with your doctor/pharmacist before switching."
            : "⚠️ Different Active Salts / Strengths — compare cost carefully and never substitute without a doctor's prescription."}
        </div>
      </div>
      <span class="chip">${sameSalt ? "Exact Salt Match" : "Different Composition"}</span>
    `;

    compareCards.innerHTML = [medA, medB]
      .map((med) => {
        const bestRetail = getLowestMarketPrice(med);
        const perUnit = getPerUnit(med);
        const isWinner = winnerId === med.id;
        const rows = Object.entries(med.prices)
          .map(
            ([store, price]) => `
            <tr>
              <td>${esc(store)}</td>
              <td>₹${price.toFixed(2)}</td>
            </tr>`
          )
          .join("");

        return `
          <article class="med-card${isWinner ? " winner" : ""}">
            ${isWinner ? `<span class="winner-tag">Best Value / Unit</span>` : ""}
            <div class="med-header">
              <div>
                <h3 style="font-size:1.18rem;">${esc(med.name)}</h3>
                <div style="font-size:0.84rem; color:var(--ink-subtle); margin-top:3px;">${esc(med.brand)} · ${esc(med.packSize)}</div>
              </div>
              <span class="rx-tag${med.rxRequired ? " rx" : ""}">${med.rxRequired ? "Rx Required" : "OTC"}</span>
            </div>

            <div class="price-hero">
              <span class="price-main">₹${bestRetail.toFixed(2)}</span>
              <span class="price-mrp">MRP ₹${med.mrp.toFixed(2)}</span>
              <span class="price-per-unit">₹${perUnit.toFixed(2)} / unit</span>
            </div>

            <table class="pharmacy-table" aria-label="Reference pharmacy prices for ${esc(med.name)}">
              <tbody>${rows}</tbody>
            </table>

            <div class="med-detail-list">
              <div><strong>Active Salt:</strong> ${esc(med.salt)}</div>
              <div><strong>Primary Use:</strong> ${esc(med.use)}</div>
              <div><strong>Typical Timing:</strong> ${esc(med.timing)}</div>
              <div><strong>Precaution:</strong> ${esc(med.precautions)}</div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderCatalog() {
    const q = medSearchInput.value.trim().toLowerCase();
    const cat = medCategoryFilter.value;
    const filtered = DATA.medicines.filter((m) => {
      const catOk = cat === "all" || m.category === cat;
      const textOk =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.salt.toLowerCase().includes(q) ||
        m.brand.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q);
      return catOk && textOk;
    });

    if (filtered.length === 0) {
      medCatalogGrid.innerHTML = `<p style="color:var(--ink-subtle);">No matching medicines found. Try another salt or category.</p>`;
      return;
    }

    medCatalogGrid.innerHTML = "";
    filtered.forEach((m) => {
      const item = document.createElement("div");
      item.className = "catalog-item";
      item.innerHTML = `
        <div>
          <div style="display:flex; justify-content:space-between; gap:8px; align-items:center;">
            <span class="chip" style="font-size:0.74rem; padding:3px 9px;">${esc(m.category)}</span>
            <strong style="color:var(--primary-dark);">₹${getLowestMarketPrice(m)}</strong>
          </div>
          <h4 style="margin-top:8px; font-size:0.97rem;">${esc(m.name)}</h4>
          <div style="font-size:0.8rem; color:var(--ink-subtle); margin-top:2px;">${esc(m.salt)}</div>
        </div>
        <div class="catalog-actions">
          <button type="button" class="btn btn-secondary btn-sm" style="flex:1;" data-slot="A">Set as A</button>
          <button type="button" class="btn btn-primary btn-sm" style="flex:1;" data-slot="B">Set as B</button>
        </div>
      `;
      item.querySelector('[data-slot="A"]').addEventListener("click", () => {
        medSelectA.value = m.id;
        renderComparison();
        showToast(`${m.name} set as Medicine A`);
      });
      item.querySelector('[data-slot="B"]').addEventListener("click", () => {
        medSelectB.value = m.id;
        renderComparison();
        showToast(`${m.name} set as Medicine B`);
      });
      medCatalogGrid.appendChild(item);
    });
  }

  medSelectA.addEventListener("change", renderComparison);
  medSelectB.addEventListener("change", renderComparison);
  document.getElementById("swapMedsBtn").addEventListener("click", () => {
    const tmp = medSelectA.value;
    medSelectA.value = medSelectB.value;
    medSelectB.value = tmp;
    renderComparison();
  });
  medSearchInput.addEventListener("input", renderCatalog);
  medCategoryFilter.addEventListener("change", renderCatalog);

  // ----------------------------
  // 4. Condition Diet & 5-Best-Foods Explorer
  // ----------------------------
  const CATEGORY_META = [
    { key: "breakfast", label: "5 Best Breakfast Foods", icon: "🌅" },
    { key: "lunch", label: "5 Best Lunch Foods", icon: "🍛" },
    { key: "dinner", label: "5 Best Dinner Foods", icon: "🌙" },
    { key: "fruits", label: "5 Best Fruits", icon: "🍓" },
    { key: "veg", label: "5 Best Veg Foods", icon: "🥦" },
    { key: "nonVeg", label: "5 Best Non-Veg Foods", icon: "🐟" }
  ];

  let activeCondition = "thyroid";
  let activeMealTab = "all"; // 'all' shows all 6 categories (30 foods), or a specific category key
  let activeDietPref = "all"; // 'all' | 'veg' | 'nonveg'
  const savedFoods = new Set();

  const conditionTabsEl = document.getElementById("conditionTabs");
  const dietConditionBanner = document.getElementById("dietConditionBanner");
  const mealCategoryTabsEl = document.getElementById("mealCategoryTabs");
  const dietFoodContainer = document.getElementById("dietFoodContainer");
  const foodsToLimitBox = document.getElementById("foodsToLimitBox");
  const savedFoodCount = document.getElementById("savedFoodCount");
  const savedFoodPreview = document.getElementById("savedFoodPreview");

  function renderConditionTabs() {
    conditionTabsEl.innerHTML = "";
    Object.entries(DATA.dietPlans).forEach(([key, plan]) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `cond-tab${activeCondition === key ? " active" : ""}`;
      btn.textContent = plan.name;
      btn.addEventListener("click", () => selectCondition(key));
      conditionTabsEl.appendChild(btn);
    });
  }

  function renderMealTabs() {
    mealCategoryTabsEl.innerHTML = "";
    const tabs = [{ key: "all", label: "All 6 Categories (30 Foods)", icon: "✨" }, ...CATEGORY_META];
    tabs.forEach((t) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `meal-tab${activeMealTab === t.key ? " active" : ""}`;
      btn.textContent = `${t.icon} ${t.label}`;
      btn.addEventListener("click", () => {
        activeMealTab = t.key;
        renderMealTabs();
        renderDietFoods();
      });
      mealCategoryTabsEl.appendChild(btn);
    });
  }

  function selectCondition(condKey) {
    if (!DATA.dietPlans[condKey]) return;
    activeCondition = condKey;
    renderConditionTabs();
    renderDietSection();
  }

  function setDietPref(pref) {
    activeDietPref = pref;
    document.querySelectorAll(".pref-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.pref === pref);
    });
    renderDietFoods();
  }

  document.querySelectorAll(".pref-btn").forEach((btn) => {
    btn.addEventListener("click", () => setDietPref(btn.dataset.pref));
  });

  function updateSavedPlanUI() {
    savedFoodCount.textContent = String(savedFoods.size);
    if (savedFoods.size === 0) {
      savedFoodPreview.textContent = 'Click "+ Add to Plan" on any food card to build your custom daily checklist.';
    } else {
      savedFoodPreview.textContent = Array.from(savedFoods).join(" · ");
    }
  }

  function renderDietSection() {
    const plan = DATA.dietPlans[activeCondition];
    dietConditionBanner.innerHTML = `
      <div class="diet-banner-head">
        <div>
          <h3 style="font-size:1.25rem;">${esc(plan.name)} — ${esc(plan.subtitle)}</h3>
          <p style="font-size:0.9rem; color:var(--ink-muted); margin-top:4px;">${esc(plan.overview)}</p>
        </div>
        <span class="chip">${esc(plan.badge)}</span>
      </div>
      <div style="font-size:0.88rem; color:#9a3412; font-weight:600; background:#fff; padding:10px 14px; border-radius:10px; border:1px solid #fed7aa;">
        ⏰ ${esc(plan.medTimingTip)}
      </div>
    `;

    foodsToLimitBox.innerHTML = `
      <summary>⚠️ Foods &amp; Habits to Limit for ${esc(plan.name)} (Click to toggle)</summary>
      <ul>${plan.foodsToLimit.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>
    `;

    renderDietFoods();
  }

  function renderDietFoods() {
    const plan = DATA.dietPlans[activeCondition];
    const catsToShow = activeMealTab === "all" ? CATEGORY_META : CATEGORY_META.filter((c) => c.key === activeMealTab);

    dietFoodContainer.innerHTML = "";

    catsToShow.forEach((cat) => {
      const items = plan.categories[cat.key] || [];
      const filtered = items.filter((item) => {
        if (activeDietPref === "veg") return item.type === "veg";
        if (activeDietPref === "nonveg") return item.type === "nonveg" || cat.key === "fruits";
        return true;
      });

      // If filter yields empty (e.g., Veg Only inside Non-Veg 5 foods), show helpful note
      const block = document.createElement("section");
      block.className = "diet-category-block";
      block.innerHTML = `
        <div class="diet-category-header">
          <h3><span>${cat.icon}</span> ${esc(cat.label)}</h3>
          <span class="chip">${filtered.length} of ${items.length} shown</span>
        </div>
      `;

      if (filtered.length === 0) {
        const emptyNote = document.createElement("p");
        emptyNote.style.color = "var(--ink-subtle)";
        emptyNote.style.fontSize = "0.9rem";
        emptyNote.textContent = `Filtered out under "${activeDietPref === "veg" ? "Veg Only" : "Non-Veg Focus"}". Switch to "All Foods" above to view all 5 ${cat.label.toLowerCase()}.`;
        block.appendChild(emptyNote);
      } else {
        const grid = document.createElement("div");
        grid.className = "food-5-grid";
        filtered.forEach((food, idx) => {
          const card = document.createElement("article");
          card.className = "food-card";
          const isSaved = savedFoods.has(food.name);
          card.innerHTML = `
            <div>
              <div class="food-rank-row">
                <span class="food-rank">#${idx + 1}</span>
                <span class="diet-dot ${food.type}">${food.type === "veg" ? "🌱 Veg" : "🍗 Non-Veg"}</span>
              </div>
              <h4 style="margin-top:10px;">${esc(food.name)}</h4>
              <div class="food-tag" style="margin-top:4px;">${esc(food.tag)}</div>
              <p class="food-benefit" style="margin-top:8px;">${esc(food.benefit)}</p>
            </div>
            <button type="button" class="save-food-btn${isSaved ? " saved" : ""}">
              ${isSaved ? "✓ In My Plan" : "+ Add to Plan"}
            </button>
          `;
          const saveBtn = card.querySelector(".save-food-btn");
          saveBtn.addEventListener("click", () => {
            if (savedFoods.has(food.name)) {
              savedFoods.delete(food.name);
              saveBtn.classList.remove("saved");
              saveBtn.textContent = "+ Add to Plan";
            } else {
              savedFoods.add(food.name);
              saveBtn.classList.add("saved");
              saveBtn.textContent = "✓ In My Plan";
            }
            updateSavedPlanUI();
          });
          grid.appendChild(card);
        });
        block.appendChild(grid);
      }

      dietFoodContainer.appendChild(block);
    });
  }

  document.getElementById("clearSavedFoodsBtn").addEventListener("click", () => {
    savedFoods.clear();
    updateSavedPlanUI();
    renderDietFoods();
  });

  document.getElementById("printDietBtn").addEventListener("click", () => {
    window.print();
  });

  // ----------------------------
  // Initial Boot
  // ----------------------------
  renderMoodQuestion();
  renderHealthReport();
  populateMedicineDropdowns();
  renderPresets();
  renderComparison();
  renderCatalog();
  renderConditionTabs();
  renderMealTabs();
  renderDietSection();
  updateSavedPlanUI();
})();
