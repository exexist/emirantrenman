/**
 * Emir ANTRENMAN — Ana Uygulama Scripti
 * LocalStorage tabanlı fitness takip uygulaması
 */

(function () {
  'use strict';

  const STORAGE_KEY = 'emir_antrenman_data';
  const RING_CIRCUMFERENCE = 163;

  const DAY_NAMES = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
  const DAY_SHORT = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];

  const WORKOUT_PLAN = {
    1: {
      title: 'Göğüs & Omuz & Sırt & Kol',
      type: 'strength',
      exercises: [
        { name: 'Bench Press', sets: '3×8-10' },
        { name: 'Incline Dumbbell Press', sets: '3×8-10' },
        { name: 'Lat Pulldown', sets: '3×10-12' },
        { name: 'Seated Cable Row', sets: '3×10-12' },
        { name: 'Dumbbell Shoulder Press', sets: '3×10' },
        { name: 'Dumbbell Lateral Raise', sets: '4×12-15' },
        { name: 'Cable Triceps Pushdown', sets: '3×12' },
        { name: 'Alternating Dumbbell Curl', sets: '3×12' },
        { name: 'Kardiyo', sets: '25 Dakika' }
      ]
    },
    2: {
      title: 'Bacak & Karın',
      type: 'strength',
      exercises: [
        { name: 'Leg Press', sets: '3×10' },
        { name: 'Leg Extension', sets: '3×12-15' },
        { name: 'Seated Leg Curl', sets: '3×12-15' },
        { name: 'Seated Calf Raise', sets: '4×15' },
        { name: 'Hanging Knee Raise', sets: '3×MAX' },
        { name: 'Plank', sets: '3x45s' },
        { name: 'Kardiyo', sets: '25 Dakika' }
      ]
    },
    3: {
      title: 'Dinlenme',
      type: 'rest',
      
    },
    4: {
      title: 'Üst Vücut HIIT',
      type: 'strength',
      exercises: [
        { name: 'Chest Press Machine', sets: '3×10-12' },
        { name: 'Close-Grip Lat Pulldown', sets: '3×10-12' },
        { name: 'Dumbbell Incline Fly', sets: '3×12' },
        { name: 'Cable Face Pull', sets: '4×15' },
        { name: 'Dumbbell Hammer Curl', sets: '3×12' },
        { name: 'Overhead Cable Triceps Extension', sets: '3x12' },
        { name: 'Kardiyo', sets: '25 Dakika' }
      ]
    },
    5: {
      title: 'Alt Gövde & Karın',
      type: 'strength',
      exercises: [
        { name: 'Goblet Squat', sets: '3x12' },
        { name: 'Walking Lunges', sets: '3×' },
        { name: 'Lying Leg Curl', sets: '3x12' },
        { name: 'Cable Crunch', sets: '3×15' },
        { name: 'Kardiyo', sets: '25 Dakika' }
       
      ]
    },
    6: {
      title: 'Dinlenme Günü',
      type: 'rest',
      
        
      
    },
    0: {
      title: 'Dinlenme Günü',
      type: 'rest',
      subtitle: 'Kasların yenilenmesi için aktif dinlenme önerilir.'
    }
  };

  const MEAL_PLAN = [
    {
      id: 'breakfast',
      title: 'Kahvaltı',
      icon: '🌅',
      time: '08:00 – 10:00',
      startHour: 8,
      endHour: 10,
      items: [
        '1 tam yumurta',
        '2 kibrit kutusu beyaz peynir (az yağlı)',
        '4 imce dilim ekmek (100gr) tam buğday',
        '5 adet zeytin veya 2 ceviz',
        'Kıvırcık-dereotu-maydanoz-salatalık-domates vb.(2 tatlı kaşığı zeytinyağı'
      ]
    },
    
    {
      id: 'lunch',
      title: 'Öğle Yemeği',
      icon: '🍗',
      time: '12:00 – 14:00',
      startHour: 12,
      endHour: 14,
      items: [
        '10 kaşık sebze yemeği veya salata (3 tatlı kaşığı zeytinyağı)',
        '2 ince dilim ekmek veya 6 kaşık bulgur pilavı/tam buğday makarna',
        '1 kase yoğurt veya 2 su bardağı ayran',
        '1 büyük kase çorba'
      ]
    },
    {
      id: 'preworkout',
      title: 'Ara',
      icon: '⚡',
      time: '16:00 – 17:00',
      startHour: 16,
      endHour: 17,
      items: [
        '1 muz + 1 yemek kaşığı fıstık ezmesi',
        '5 adet fındık veya 2 adet ceviz veya 7 badem',
        'Pre-workout (isteğe bağlı)'
      ]
    },
    {
      id: 'dinner',
      title: 'Akşam Yemeği',
      icon: '🥩',
      time: '18:00 – 20:00',
      startHour: 18,
      endHour: 20,
      items: [
         '10 kaşık sebze yemeği veya salata (3 tatlı kaşığı zeytinyağı)',
        '2 ince dilim ekmek veya 6 kaşık bulgur pilavı/tam buğday makarna',
        '1 kase yoğurt veya 2 su bardağı ayran',
        '1 büyük kase çorba'
      ]
    },
    {
      id: 'snack2',
      title: 'Gece Ara Öğün',
      icon: '🌙',
      time: '21:00 – 22:00',
      startHour: 21,
      endHour: 22,
      items: [
        '1 porsiyon meyve',
        '5 adet fındık veya 2 adet ceviz veya 7 badem',
      ]
    }
  ];

  let state = {
    settings: {
      waterGoal: 3000,
      macroGoals: { protein: 150, carb: 200, fat: 60, calories: 2000 },
      theme: 'dark',
      notifications: false
    },
    water: {},
    workouts: {},
    meals: {},
    foodLog: {},
    measurements: [],
    meta: { firstUseDate: null }
  };

  let selectedWorkoutDay = null;
  let chartPeriod = 'weekly';
  let dateTimeInterval = null;

  // ─── Yardımcı Fonksiyonlar ───────────────────────────────────────────────

  function getTodayKey() {
    const d = new Date();
    return formatDateKey(d);
  }

  function formatDateKey(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function parseDateKey(key) {
    const [y, m, d] = key.split('-').map(Number);
    return new Date(y, m - 1, d);
  }

  function getDayOfWeek(date) {
    return date.getDay();
  }

  function formatTurkishDate(date) {
    return date.toLocaleDateString('tr-TR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  }

  function formatShortDate(date) {
    return date.toLocaleDateString('tr-TR', {
      day: 'numeric',
      month: 'short'
    });
  }

  function formatDisplayDate(key) {
    return formatShortDate(parseDateKey(key));
  }

  function clamp(val, min, max) {
    return Math.min(Math.max(val, min), max);
  }

  function round1(n) {
    return Math.round(n * 10) / 10;
  }

  function $(sel) {
    return document.querySelector(sel);
  }

  function $$(sel) {
    return document.querySelectorAll(sel);
  }

  // ─── LocalStorage ──────────────────────────────────────────────────────────

  function loadData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        state = deepMerge(defaultState(), parsed);
      }
    } catch (e) {
      console.warn('Veri yüklenemedi, varsayılanlar kullanılıyor.', e);
      state = defaultState();
    }
    if (!state.meta.firstUseDate) {
      state.meta.firstUseDate = getTodayKey();
      saveData();
    }
  }

  function defaultState() {
    return {
      settings: {
        waterGoal: 3000,
        macroGoals: { protein: 150, carb: 200, fat: 60, calories: 2000 },
        theme: 'dark',
        notifications: false
      },
      water: {},
      workouts: {},
      meals: {},
      foodLog: {},
      measurements: [],
      meta: { firstUseDate: null }
    };
  }

  function deepMerge(base, override) {
    const result = { ...base };
    for (const key of Object.keys(override)) {
      if (
        override[key] &&
        typeof override[key] === 'object' &&
        !Array.isArray(override[key])
      ) {
        result[key] = deepMerge(base[key] || {}, override[key]);
      } else {
        result[key] = override[key];
      }
    }
    return result;
  }

  function saveData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function getWaterToday() {
    return state.water[getTodayKey()] || 0;
  }

  function setWaterToday(amount) {
    state.water[getTodayKey()] = Math.max(0, amount);
    saveData();
  }

  function getWorkoutToday() {
    const key = getTodayKey();
    if (!state.workouts[key]) {
      const day = getDayOfWeek(new Date());
      state.workouts[key] = { day, completed: [], cardioDone: false };
    }
    return state.workouts[key];
  }

  function getMealsToday() {
    const key = getTodayKey();
    if (!state.meals[key]) state.meals[key] = {};
    return state.meals[key];
  }

  function getFoodLogToday() {
    const key = getTodayKey();
    if (!state.foodLog[key]) state.foodLog[key] = [];
    return state.foodLog[key];
  }

  function getMacroTotalsToday() {
    const foods = getFoodLogToday();
    return foods.reduce(
      (acc, f) => ({
        protein: acc.protein + (f.protein || 0),
        carb: acc.carb + (f.carb || 0),
        fat: acc.fat + (f.fat || 0),
        calories: acc.calories + (f.calories || 0)
      }),
      { protein: 0, carb: 0, fat: 0, calories: 0 }
    );
  }

  // ─── Toast ─────────────────────────────────────────────────────────────────

  function showToast(message, type = 'info') {
    const container = $('#toast-container');
    if (!container) return;

    const icons = {
      success: 'fa-circle-check',
      error: 'fa-circle-xmark',
      warning: 'fa-triangle-exclamation',
      info: 'fa-circle-info'
    };

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
      <div class="toast-icon"><i class="fa-solid ${icons[type] || icons.info}"></i></div>
      <span class="toast-text">${message}</span>
    `;
    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('out');
      setTimeout(() => toast.remove(), 250);
    }, 3000);
  }

  // ─── Splash ────────────────────────────────────────────────────────────────

  function initSplash() {
    setTimeout(() => {
      const splash = $('#splash-screen');
      const app = $('#app');
      if (splash) splash.classList.add('hidden');
      if (app) app.classList.remove('hidden');
      initReveal();
      refreshAll();
    }, 2100);
  }

  // ─── Tarih & Saat ──────────────────────────────────────────────────────────

  function updateDateTime() {
    const now = new Date();
    const dateEl = $('#live-date');
    const timeEl = $('#live-time');
    const greetingSub = $('#greeting-sub');
    const nutritionDate = $('#nutrition-date');

    if (dateEl) dateEl.textContent = formatTurkishDate(now);
    if (timeEl) {
      timeEl.textContent = now.toLocaleTimeString('tr-TR', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
    }
    if (nutritionDate) nutritionDate.textContent = formatShortDate(now);

    if (greetingSub) {
      const hour = now.getHours();
      let msg = 'Bugün harika görünüyorsun!';
      if (hour < 6) msg = 'Erken kalkan, yol alır! 🌙';
      else if (hour < 12) msg = 'Günaydın! Bugün hedeflerine odaklan 💪';
      else if (hour < 17) msg = 'Öğleden sonra enerjini koru! 🔥';
      else if (hour < 21) msg = 'Akşam antrenmanı zamanı yaklaşıyor!';
      else msg = 'İyi geceler! Yarın için hazırlan 🌟';
      greetingSub.textContent = msg;
    }
  }

  function startDateTimeClock() {
    updateDateTime();
    if (dateTimeInterval) clearInterval(dateTimeInterval);
    dateTimeInterval = setInterval(updateDateTime, 1000);
  }

  // ─── Tab Navigasyonu ───────────────────────────────────────────────────────

  function initTabs() {
    const navItems = $$('.nav-item');
    navItems.forEach((item) => {
      item.addEventListener('click', () => {
        const tab = item.dataset.tab;
        switchTab(tab);
      });
    });
  }

  function switchTab(tabId) {
    $$('.nav-item').forEach((el) => {
      const active = el.dataset.tab === tabId;
      el.classList.toggle('active', active);
      el.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    $$('.tab-pane').forEach((pane) => {
      pane.classList.toggle('active', pane.id === `tab-${tabId}`);
    });

    if (tabId === 'progress') {
      requestAnimationFrame(() => {
        renderCharts();
        renderMeasurementHistory();
        renderChangeSummary();
      });
    }

    requestAnimationFrame(() => initReveal());
  }

  // ─── Reveal Animasyonları ──────────────────────────────────────────────────

  function initReveal() {
    const reveals = $$('.reveal:not(.visible)');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
    );
    reveals.forEach((el) => observer.observe(el));
  }

  // ─── İstatistikler ─────────────────────────────────────────────────────────

  function calculateTotalWorkouts() {
    return Object.values(state.workouts).filter((w) => {
      const plan = WORKOUT_PLAN[w.day];
      if (!plan || plan.type === 'rest') return false;
      if (plan.type === 'cardio') return w.cardioDone;
      const total = plan.exercises ? plan.exercises.length : 0;
      return w.completed && w.completed.length >= total && total > 0;
    }).length;
  }

  function calculateWeeklyStreak() {
    let streak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < 7; i++) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const key = formatDateKey(d);
      const dayNum = getDayOfWeek(d);
      const plan = WORKOUT_PLAN[dayNum];

      if (plan.type === 'rest') {
        streak++;
        continue;
      }

      const w = state.workouts[key];
      if (!w) break;

      if (plan.type === 'cardio') {
        if (w.cardioDone) streak++;
        else break;
      } else {
        const total = plan.exercises.length;
        if (w.completed && w.completed.length >= total) streak++;
        else break;
      }
    }
    return streak;
  }

  function calculateWaterSuccess() {
    const keys = Object.keys(state.water);
    if (keys.length === 0) return 0;
    const goal = state.settings.waterGoal;
    let success = 0;
    keys.forEach((key) => {
      if (state.water[key] >= goal) success++;
    });
    return Math.round((success / keys.length) * 100);
  }

  function calculateTotalDays() {
    const allDates = new Set([
      ...Object.keys(state.water),
      ...Object.keys(state.workouts),
      ...Object.keys(state.meals),
      ...Object.keys(state.foodLog),
      ...state.measurements.map((m) => m.date)
    ]);
    if (state.meta.firstUseDate) allDates.add(state.meta.firstUseDate);
    return allDates.size;
  }

  function updateStats() {
    const el = (id, val) => {
      const node = $(id);
      if (node) node.textContent = val;
    };
    el('#stat-total-workouts', calculateTotalWorkouts());
    el('#stat-streak', calculateWeeklyStreak());
    el('#stat-water-success', `${calculateWaterSuccess()}%`);
    el('#stat-total-days', calculateTotalDays());
  }

  // ─── Antrenman ─────────────────────────────────────────────────────────────

  function updateDayBadges() {
    const today = new Date();
    const dayNum = getDayOfWeek(today);
    const badgeText = DAY_NAMES[dayNum];

    const todayBadge = $('#today-day-badge');
    const workoutBadge = $('#workout-day-badge');
    if (todayBadge) todayBadge.textContent = badgeText;
    if (workoutBadge) workoutBadge.textContent = badgeText;
  }

  function syncDaySelector() {
    const today = getDayOfWeek(new Date());
    if (selectedWorkoutDay === null) selectedWorkoutDay = today;

    $$('.day-btn').forEach((btn) => {
      const day = parseInt(btn.dataset.day, 10);
      btn.classList.toggle('active', day === selectedWorkoutDay);
      btn.classList.toggle('today', day === today);
    });
  }

  function getWorkoutProgress(workoutData, plan) {
    if (!plan || plan.type === 'rest') return { done: 0, total: 0, pct: 0 };
    if (plan.type === 'cardio') {
      return { done: workoutData.cardioDone ? 1 : 0, total: 1, pct: workoutData.cardioDone ? 100 : 0 };
    }
    const total = plan.exercises.length;
    const done = (workoutData.completed || []).length;
    return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
  }

  function isTodayWorkoutDay(dayNum) {
    return dayNum === getDayOfWeek(new Date());
  }

  function getWorkoutDataForDay(dayNum) {
    if (isTodayWorkoutDay(dayNum)) {
      return getWorkoutToday();
    }
    return { day: dayNum, completed: [], cardioDone: false };
  }

  function renderWorkoutCard(container, dayNum, isHome) {
    const plan = WORKOUT_PLAN[dayNum];
    const isToday = isTodayWorkoutDay(dayNum);
    const workoutData = getWorkoutDataForDay(dayNum);
    const canInteract = isHome || isToday;
    const progress = getWorkoutProgress(workoutData, plan);

    if (plan.type === 'rest') {
      container.innerHTML = `
        <div class="rest-card">
          <div class="rest-emoji">😴</div>
          <h3 class="rest-title">${plan.title}</h3>
          <p class="rest-subtitle">${plan.subtitle || 'Dinlen, toparlan ve beslenmene odaklan.'}</p>
        </div>
      `;
      return;
    }

    if (plan.type === 'cardio') {
      const done = workoutData.cardioDone;
      container.innerHTML = `
        <div class="workout-card-header">
          <h3 class="workout-card-title">${plan.title}</h3>
          ${plan.tag ? `<span class="cardio-tag"><i class="fa-solid fa-heart-pulse"></i> ${plan.tag}</span>` : ''}
        </div>
        <p class="rest-subtitle" style="margin-bottom:16px;text-align:center">${plan.subtitle}</p>
        <div class="workout-progress-wrap">
          <div class="workout-progress-label">
            <span>İlerleme</span>
            <span class="workout-progress-pct">${progress.pct}%</span>
          </div>
          <div class="progress-bar-wrap">
            <div class="progress-bar-fill ${done ? 'green' : ''}" style="width:${progress.pct}%"></div>
          </div>
        </div>
        ${canInteract ? `
        <button class="btn btn-primary btn-full" data-cardio-toggle>
          <i class="fa-solid ${done ? 'fa-rotate-left' : 'fa-check'}"></i>
          ${done ? 'Tamamlanmadı Olarak İşaretle' : 'Kardiyo Tamamlandı'}
        </button>` : `<p class="rest-subtitle" style="text-align:center;margin-top:12px">Bu günün antrenmanını ${DAY_NAMES[dayNum]} günü işaretleyebilirsin.</p>`}
      `;
      const btn = container.querySelector('[data-cardio-toggle]');
      if (btn) {
        btn.addEventListener('click', () => toggleCardio(isHome));
      }
      return;
    }

    const exercisesHtml = plan.exercises
      .map((ex, i) => {
        const completed = (workoutData.completed || []).includes(i);
        return `
          <div class="exercise-item ${completed ? 'completed' : ''}" data-exercise="${i}">
            <div class="exercise-checkbox"><i class="fa-solid fa-check"></i></div>
            <div class="exercise-info">
              <div class="exercise-name">${ex.name}</div>
              <div class="exercise-sets">${ex.sets}</div>
            </div>
          </div>
        `;
      })
      .join('');

    container.innerHTML = `
      <div class="workout-card-header">
        <h3 class="workout-card-title">${plan.title}</h3>
        <span class="day-badge">${DAY_SHORT[dayNum]}</span>
      </div>
      <div class="workout-progress-wrap">
        <div class="workout-progress-label">
          <span>${progress.done} / ${progress.total} egzersiz</span>
          <span class="workout-progress-pct">${progress.pct}%</span>
        </div>
        <div class="progress-bar-wrap">
          <div class="progress-bar-fill ${progress.pct === 100 ? 'green' : ''}" style="width:${progress.pct}%"></div>
        </div>
      </div>
      <div class="exercise-list">${exercisesHtml}</div>
    `;

    if (canInteract) {
      container.querySelectorAll('.exercise-item').forEach((item) => {
        item.addEventListener('click', () => {
          const idx = parseInt(item.dataset.exercise, 10);
          toggleExercise(idx, isHome);
        });
      });
    } else {
      container.querySelectorAll('.exercise-item').forEach((item) => {
        item.style.opacity = '0.7';
        item.style.cursor = 'default';
      });
    }
  }

  function getOrCreateWorkoutEntry() {
    const key = getTodayKey();
    const dayNum = getDayOfWeek(new Date());
    if (!state.workouts[key]) {
      state.workouts[key] = { day: dayNum, completed: [], cardioDone: false };
    }
    return state.workouts[key];
  }

  function toggleExercise(index, isHome) {
    const entry = getOrCreateWorkoutEntry();
    const dayNum = getDayOfWeek(new Date());
    const completed = entry.completed || [];
    const pos = completed.indexOf(index);
    if (pos >= 0) completed.splice(pos, 1);
    else completed.push(index);
    entry.completed = completed;
    saveData();

    const plan = WORKOUT_PLAN[dayNum];
    const total = plan.exercises.length;
    if (completed.length === total) {
      showWorkoutComplete();
    }

    renderHomeWorkout();
    if (!isHome) renderWorkoutTab();
    updateStats();
  }

  function toggleCardio(isHome) {
    const entry = getOrCreateWorkoutEntry();
    entry.cardioDone = !entry.cardioDone;
    saveData();

    if (entry.cardioDone) showWorkoutComplete();

    renderHomeWorkout();
    if (!isHome) renderWorkoutTab();
    updateStats();
  }

  function renderHomeWorkout() {
    const container = $('#home-workout-card');
    if (!container) return;
    const dayNum = getDayOfWeek(new Date());
    renderWorkoutCard(container, dayNum, true);
  }

  function renderWorkoutTab() {
    syncDaySelector();
    const container = $('#workout-content');
    if (!container) return;
    renderWorkoutCard(container, selectedWorkoutDay, false);
  }

  function initWorkoutTab() {
    $$('.day-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedWorkoutDay = parseInt(btn.dataset.day, 10);
        syncDaySelector();
        renderWorkoutTab();
      });
    });
  }

  // ─── Antrenman Tamamlandı Overlay ──────────────────────────────────────────

  function showWorkoutComplete() {
    const overlay = $('#workout-complete-overlay');
    if (!overlay) return;
    overlay.classList.remove('hidden');
    spawnConfetti();
    showToast('Antrenman tamamlandı! Harika iş çıkardın 🏆', 'success');
  }

  function hideWorkoutComplete() {
    const overlay = $('#workout-complete-overlay');
    if (overlay) overlay.classList.add('hidden');
    const confetti = $('#confetti-container');
    if (confetti) confetti.innerHTML = '';
  }

  function spawnConfetti() {
    const container = $('#confetti-container');
    if (!container) return;
    container.innerHTML = '';
    const colors = ['#FF7B00', '#22C55E', '#3B82F6', '#EAB308', '#EF4444', '#FFFFFF'];
    for (let i = 0; i < 40; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.background = colors[Math.floor(Math.random() * colors.length)];
      piece.style.animationDuration = `${1.5 + Math.random() * 2}s`;
      piece.style.animationDelay = `${Math.random() * 0.5}s`;
      piece.style.width = `${4 + Math.random() * 8}px`;
      piece.style.height = piece.style.width;
      container.appendChild(piece);
    }
  }

  // ─── Su Takibi ─────────────────────────────────────────────────────────────

  function renderWaterCard() {
    const container = $('#home-water-card');
    if (!container) return;

    const current = getWaterToday();
    const goal = state.settings.waterGoal;
    const pct = Math.min(100, Math.round((current / goal) * 100));
    const remaining = Math.max(0, goal - current);
    const completed = current >= goal;

    container.classList.toggle('completed', completed);

    container.innerHTML = `
      <div class="water-card-header">
        <div class="water-icon">💧</div>
        <div class="water-stats">
          <div class="water-amount">${current} ml</div>
          <div class="water-goal">Hedef: ${goal} ml</div>
        </div>
      </div>
      <div class="workout-progress-wrap">
        <div class="workout-progress-label">
          <span>İlerleme</span>
          <span class="workout-progress-pct" style="color:var(--color-blue)">${pct}%</span>
        </div>
        <div class="progress-bar-wrap">
          <div class="progress-bar-fill green" style="width:${pct}%;background:linear-gradient(90deg,var(--color-blue),#2563EB)"></div>
        </div>
      </div>
      <p class="water-remaining">
        ${completed ? '🎉 Hedefe ulaştın!' : `Kalan: <strong>${remaining} ml</strong>`}
      </p>
      <div class="water-btns">
        <button class="water-btn" data-water="250">+250ml</button>
        <button class="water-btn" data-water="500">+500ml</button>
        <button class="water-btn" data-water="750">+750ml</button>
        <button class="water-btn reset" data-water-reset>Sıfırla</button>
      </div>
    `;

    container.querySelectorAll('[data-water]').forEach((btn) => {
      btn.addEventListener('click', () => {
        addWater(parseInt(btn.dataset.water, 10));
      });
    });

    const resetBtn = container.querySelector('[data-water-reset]');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        setWaterToday(0);
        renderWaterCard();
        updateStats();
        showToast('Su takibi sıfırlandı', 'info');
      });
    }
  }

  function addWater(ml) {
    const current = getWaterToday();
    const goal = state.settings.waterGoal;
    setWaterToday(current + ml);
    renderWaterCard();
    updateStats();

    const newAmount = getWaterToday();
    if (current < goal && newAmount >= goal) {
      showToast('Su hedefine ulaştın! 💧', 'success');
    } else {
      showToast(`+${ml}ml su eklendi`, 'info');
    }
  }

  // ─── Beslenme ──────────────────────────────────────────────────────────────

  function renderMacroRing(name, value, goal, cssClass) {
    const pct = goal > 0 ? clamp(value / goal, 0, 1) : 0;
    const offset = RING_CIRCUMFERENCE * (1 - pct);
    const displayVal = Math.round(value);

    return `
      <div class="macro-ring-item">
        <div class="macro-ring-wrap">
          <svg class="macro-ring-svg" viewBox="0 0 64 64">
            <circle class="macro-ring-bg" cx="32" cy="32" r="26"></circle>
            <circle class="macro-ring-fill ${cssClass}" cx="32" cy="32" r="26"
              stroke-dasharray="${RING_CIRCUMFERENCE}"
              stroke-dashoffset="${offset}"></circle>
          </svg>
          <div class="macro-ring-label">
            <span class="macro-ring-value">${displayVal}</span>
            <span class="macro-ring-unit">/ ${goal}</span>
          </div>
        </div>
        <span class="macro-ring-name">${name}</span>
      </div>
    `;
  }

  function renderMacroRings() {
    const container = $('#macro-rings-card');
    if (!container) return;

    const totals = getMacroTotalsToday();
    const goals = state.settings.macroGoals;

    container.innerHTML = `
      <h3 class="macro-rings-title">Günlük Makro Özeti</h3>
      <div class="macro-rings-grid">
        ${renderMacroRing('Protein', totals.protein, goals.protein, 'protein')}
        ${renderMacroRing('Karb', totals.carb, goals.carb, 'carb')}
        ${renderMacroRing('Yağ', totals.fat, goals.fat, 'fat')}
        ${renderMacroRing('Kalori', totals.calories, goals.calories, 'calorie')}
      </div>
    `;
  }

  function getActiveMealId() {
    const hour = new Date().getHours();
    for (const meal of MEAL_PLAN) {
      if (hour >= meal.startHour && hour < meal.endHour) return meal.id;
    }
    return null;
  }

  function renderMealCards() {
    const container = $('#meal-cards-container');
    if (!container) return;

    const mealsToday = getMealsToday();
    const activeId = getActiveMealId();

    container.innerHTML = MEAL_PLAN.map((meal) => {
      const done = !!mealsToday[meal.id];
      const isActive = meal.id === activeId;
      const itemsHtml = meal.items
        .map(
          (item) => `
          <div class="meal-item">
            <span class="meal-item-dot"></span>
            <span class="meal-item-text">${item}</span>
          </div>
        `
        )
        .join('');

      return `
        <div class="meal-card glass ${isActive ? 'active-meal' : ''} ${done ? 'meal-done' : ''}" data-meal="${meal.id}">
          <div class="meal-card-header">
            <div class="meal-info">
              <div class="meal-icon">${meal.icon}</div>
              <div>
                <div class="meal-title">${meal.title}</div>
                <div class="meal-time">${meal.time}</div>
              </div>
            </div>
            <div class="meal-actions">
              <button class="meal-complete-btn ${done ? 'done' : ''}" data-meal-complete="${meal.id}">
                ${done ? '<i class="fa-solid fa-check"></i> Tamam' : 'Tamamla'}
              </button>
              <i class="fa-solid fa-chevron-down meal-chevron"></i>
            </div>
          </div>
          <div class="meal-card-body">
            <div class="meal-items">${itemsHtml}</div>
          </div>
        </div>
      `;
    }).join('');

    container.querySelectorAll('.meal-card-header').forEach((header) => {
      header.addEventListener('click', (e) => {
        if (e.target.closest('[data-meal-complete]')) return;
        const card = header.closest('.meal-card');
        card.classList.toggle('expanded');
      });
    });

    container.querySelectorAll('[data-meal-complete]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const mealId = btn.dataset.mealComplete;
        toggleMealComplete(mealId);
      });
    });
  }

  function toggleMealComplete(mealId) {
    const meals = getMealsToday();
    meals[mealId] = !meals[mealId];
    saveData();
    renderMealCards();
    showToast(
      meals[mealId] ? 'Öğün tamamlandı ✓' : 'Öğün işareti kaldırıldı',
      meals[mealId] ? 'success' : 'info'
    );
  }

  function renderFoodLog() {
    const container = $('#food-log-container');
    if (!container) return;

    const foods = getFoodLogToday();

    if (foods.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">🍽️</div>
          <div class="empty-state-title">Henüz yiyecek eklenmedi</div>
          <div class="empty-state-desc">Yukarıdaki formdan makrolarını takip et.</div>
        </div>
      `;
      return;
    }

    container.innerHTML = foods
      .map(
        (food, i) => `
        <div class="food-log-item" data-food-index="${i}">
          <span class="food-log-name">${food.name}</span>
          <div class="food-log-macros">
            <span class="food-macro-tag p">P ${round1(food.protein)}g</span>
            <span class="food-macro-tag c">K ${round1(food.carb)}g</span>
            <span class="food-macro-tag f">Y ${round1(food.fat)}g</span>
            <span class="food-macro-tag k">${Math.round(food.calories)} kcal</span>
          </div>
          <button class="food-delete-btn" data-delete-food="${i}" aria-label="Sil">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </div>
      `
      )
      .join('');

    container.querySelectorAll('[data-delete-food]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.deleteFood, 10);
        deleteFood(idx);
      });
    });
  }

  function addFood() {
    const name = $('#food-name')?.value.trim();
    const protein = parseFloat($('#food-protein')?.value) || 0;
    const carb = parseFloat($('#food-carb')?.value) || 0;
    const fat = parseFloat($('#food-fat')?.value) || 0;
    let calories = parseFloat($('#food-calories')?.value) || 0;

    if (!name) {
      showToast('Yiyecek adı girin', 'warning');
      return;
    }

    if (calories === 0 && (protein || carb || fat)) {
      calories = protein * 4 + carb * 4 + fat * 9;
    }

    const foods = getFoodLogToday();
    foods.push({ name, protein, carb, fat, calories: Math.round(calories), id: Date.now() });
    saveData();

    $('#food-name').value = '';
    $('#food-protein').value = '';
    $('#food-carb').value = '';
    $('#food-fat').value = '';
    $('#food-calories').value = '';

    renderFoodLog();
    renderMacroRings();
    renderNutritionSummary();
    showToast(`${name} eklendi`, 'success');
  }

  function deleteFood(index) {
    const foods = getFoodLogToday();
    foods.splice(index, 1);
    saveData();
    renderFoodLog();
    renderMacroRings();
    renderNutritionSummary();
    showToast('Yiyecek silindi', 'info');
  }

  function clearFoodLog() {
    if (!confirm('Bugünkü tüm yiyecek kayıtları silinsin mi?')) return;
    state.foodLog[getTodayKey()] = [];
    saveData();
    renderFoodLog();
    renderMacroRings();
    renderNutritionSummary();
    showToast('Yiyecek listesi temizlendi', 'info');
  }

  function renderNutritionSummary() {
    const container = $('#home-nutrition-summary');
    if (!container) return;

    const totals = getMacroTotalsToday();
    const goals = state.settings.macroGoals;

    const items = [
      { key: 'protein', label: 'Protein', val: totals.protein, goal: goals.protein },
      { key: 'carb', label: 'Karbonhidrat', val: totals.carb, goal: goals.carb },
      { key: 'fat', label: 'Yağ', val: totals.fat, goal: goals.fat },
      { key: 'calorie', label: 'Kalori', val: totals.calories, goal: goals.calories }
    ];

    container.innerHTML = `
      <div class="nutrition-summary-grid">
        ${items
          .map((item) => {
            const pct = item.goal > 0 ? clamp((item.val / item.goal) * 100, 0, 100) : 0;
            const unit = item.key === 'calorie' ? 'kcal' : 'g';
            return `
              <div class="nutrition-summary-item">
                <span class="ns-label">${item.label}</span>
                <span class="ns-val">${Math.round(item.val)} / ${item.goal} ${unit}</span>
                <div class="ns-bar">
                  <div class="ns-bar-fill ${item.key}" style="width:${pct}%"></div>
                </div>
              </div>
            `;
          })
          .join('')}
      </div>
    `;
  }

  // ─── Ölçümler & Grafikler ──────────────────────────────────────────────────

  function initMeasurementForm() {
    const dateInput = $('#meas-date');
    if (dateInput && !dateInput.value) {
      dateInput.value = getTodayKey();
    }
  }

  function saveMeasurement() {
    const date = $('#meas-date')?.value;
    const weight = parseFloat($('#meas-weight')?.value);
    const height = parseFloat($('#meas-height')?.value);
    const waist = parseFloat($('#meas-waist')?.value);
    const chest = parseFloat($('#meas-chest')?.value);
    const arm = parseFloat($('#meas-arm')?.value);
    const shoulder = parseFloat($('#meas-shoulder')?.value);
    const hip = parseFloat($('#meas-hip')?.value);
    const leg = parseFloat($('#meas-leg')?.value);
    const fat = parseFloat($('#meas-fat')?.value);

    if (!date) {
      showToast('Tarih seçin', 'warning');
      return;
    }
    if (!weight && weight !== 0) {
      showToast('En az kilo bilgisi girin', 'warning');
      return;
    }

    const existing = state.measurements.findIndex((m) => m.date === date);
    const entry = {
      date,
      weight: weight || null,
      height: height || null,
      waist: waist || null,
      chest: chest || null,
      arm: arm || null,
      shoulder: shoulder || null,
      hip: hip || null,
      leg: leg || null,
      fat: fat || null
    };

    if (existing >= 0) state.measurements[existing] = entry;
    else state.measurements.push(entry);

    state.measurements.sort((a, b) => a.date.localeCompare(b.date));
    saveData();

    $('#meas-weight').value = '';
    $('#meas-waist').value = '';
    $('#meas-chest').value = '';
    $('#meas-arm').value = '';
    $('#meas-shoulder').value = '';
    $('#meas-hip').value = '';
    $('#meas-leg').value = '';
    $('#meas-fat').value = '';

    renderCharts();
    renderMeasurementHistory();
    renderChangeSummary();
    updateStats();
    showToast('Ölçüm kaydedildi', 'success');
  }

  function getFilteredMeasurements() {
    const days = chartPeriod === 'weekly' ? 7 : 30;
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - days);

    return state.measurements.filter((m) => parseDateKey(m.date) >= cutoff);
  }

  function renderCharts() {
    const data = getFilteredMeasurements();
    drawLineChart('weight-chart', data, [{ key: 'weight', label: 'Kilo (kg)', color: '#FF7B00' }], 'kg');
    drawLineChart('fat-chart', data, [{ key: 'fat', label: 'Yağ %', color: '#EAB308' }], '%');
    drawLineChart(
      'body-chart',
      data,
      [
        { key: 'waist', label: 'Bel', color: '#3B82F6' },
        { key: 'chest', label: 'Göğüs', color: '#FF7B00' },
        { key: 'arm', label: 'Kol', color: '#22C55E' },
        { key: 'hip', label: 'Kalça', color: '#EF4444' }
      ],
      'cm'
    );
  }

  function drawLineChart(canvasId, data, series, unit) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const w = rect.width || 300;
    const h = rect.height || 160;

    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.scale(dpr, dpr);

    const pad = { top: 20, right: 16, bottom: 32, left: 44 };
    const chartW = w - pad.left - pad.right;
    const chartH = h - pad.top - pad.bottom;

    ctx.clearRect(0, 0, w, h);

    const hasData = data.length > 0 && series.some((s) => data.some((d) => d[s.key] != null));

    if (!hasData) {
      ctx.fillStyle = 'rgba(255,255,255,0.35)';
      ctx.font = '13px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Henüz veri yok', w / 2, h / 2);
      return;
    }

    const allValues = [];
    data.forEach((d) => {
      series.forEach((s) => {
        if (d[s.key] != null) allValues.push(d[s.key]);
      });
    });

    let minVal = Math.min(...allValues);
    let maxVal = Math.max(...allValues);
    const range = maxVal - minVal || 1;
    minVal -= range * 0.1;
    maxVal += range * 0.1;

    const gridLines = 4;
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 1;
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.font = '10px Inter, sans-serif';
    ctx.textAlign = 'right';

    for (let i = 0; i <= gridLines; i++) {
      const y = pad.top + (chartH / gridLines) * i;
      const val = maxVal - ((maxVal - minVal) / gridLines) * i;
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(pad.left + chartW, y);
      ctx.stroke();
      ctx.fillText(round1(val).toString(), pad.left - 6, y + 3);
    }

    const stepX = data.length > 1 ? chartW / (data.length - 1) : chartW / 2;

    data.forEach((d, i) => {
      const x = pad.left + (data.length > 1 ? stepX * i : chartW / 2);
      ctx.fillStyle = 'rgba(255,255,255,0.4)';
      ctx.textAlign = 'center';
      ctx.fillText(formatDisplayDate(d.date), x, h - 8);
    });

    series.forEach((s) => {
      const points = [];
      data.forEach((d, i) => {
        if (d[s.key] == null) return;
        const x = pad.left + (data.length > 1 ? stepX * i : chartW / 2);
        const y = pad.top + chartH - ((d[s.key] - minVal) / (maxVal - minVal)) * chartH;
        points.push({ x, y, val: d[s.key] });
      });

      if (points.length < 1) return;

      ctx.beginPath();
      ctx.strokeStyle = s.color;
      ctx.lineWidth = 2;
      ctx.lineJoin = 'round';
      points.forEach((p, i) => {
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      });
      ctx.stroke();

      points.forEach((p) => {
        ctx.beginPath();
        ctx.fillStyle = s.color;
        ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
        ctx.fill();
      });
    });

    if (unit) {
      ctx.fillStyle = 'rgba(255,255,255,0.25)';
      ctx.font = '9px Inter, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(unit, pad.left, pad.top - 6);
    }
  }

  function renderMeasurementHistory() {
    const container = $('#measurement-history');
    if (!container) return;

    const sorted = [...state.measurements].sort((a, b) => b.date.localeCompare(a.date));

    if (sorted.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">📏</div>
          <div class="empty-state-title">Ölçüm kaydı yok</div>
          <div class="empty-state-desc">Yukarıdan ilk ölçümünü ekle.</div>
        </div>
      `;
      return;
    }

    container.innerHTML = `
      <table class="measurement-history-table">
        <tbody>
          ${sorted
            .slice(0, 20)
            .map(
              (m) => `
            <tr class="meas-row">
              <td class="meas-cell">${formatDisplayDate(m.date)}</td>
              <td class="meas-cell">Kilo: <span class="meas-value">${m.weight ?? '—'}</span> kg</td>
              <td class="meas-cell">Yağ: <span class="meas-value">${m.fat ?? '—'}</span>%</td>
              <td class="meas-cell">
                <button class="food-delete-btn" data-delete-meas="${m.date}" aria-label="Sil">
                  <i class="fa-solid fa-trash-can"></i>
                </button>
              </td>
            </tr>
          `
            )
            .join('')}
        </tbody>
      </table>
    `;

    container.querySelectorAll('[data-delete-meas]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const date = btn.dataset.deleteMeas;
        if (!confirm('Bu ölçüm silinsin mi?')) return;
        state.measurements = state.measurements.filter((m) => m.date !== date);
        saveData();
        renderMeasurementHistory();
        renderCharts();
        renderChangeSummary();
        showToast('Ölçüm silindi', 'info');
      });
    });
  }

  function renderChangeSummary() {
    const container = $('#change-summary');
    if (!container) return;

    const sorted = [...state.measurements].sort((a, b) => a.date.localeCompare(b.date));

    if (sorted.length < 2) {
      container.innerHTML = `
        <div class="empty-state" style="padding:24px">
          <div class="empty-state-desc">Değişim özeti için en az 2 ölçüm gerekli.</div>
        </div>
      `;
      return;
    }

    const first = sorted[0];
    const last = sorted[sorted.length - 1];

    const metrics = [
      { label: 'Kilo', key: 'weight', unit: 'kg' },
      { label: 'Yağ Oranı', key: 'fat', unit: '%' },
      { label: 'Bel', key: 'waist', unit: 'cm' },
      { label: 'Göğüs', key: 'chest', unit: 'cm' },
      { label: 'Kol', key: 'arm', unit: 'cm' },
      { label: 'Kalça', key: 'hip', unit: 'cm' }
    ];

    container.innerHTML = `
      <div class="change-grid">
        ${metrics
          .map((m) => {
            const v1 = first[m.key];
            const v2 = last[m.key];
            if (v1 == null || v2 == null) {
              return `
                <div class="change-item">
                  <span class="change-label">${m.label}</span>
                  <span class="change-delta neutral">—</span>
                </div>
              `;
            }
            const delta = round1(v2 - v1);
            const sign = delta > 0 ? '+' : '';
            let cls = 'neutral';
            if (m.key === 'weight' || m.key === 'fat' || m.key === 'waist') {
              cls = delta < 0 ? 'positive' : delta > 0 ? 'negative' : 'neutral';
            } else {
              cls = delta > 0 ? 'positive' : delta < 0 ? 'negative' : 'neutral';
            }
            return `
              <div class="change-item">
                <span class="change-label">${m.label}</span>
                <span class="change-delta ${cls}">${sign}${delta} ${m.unit}</span>
              </div>
            `;
          })
          .join('')}
      </div>
    `;
  }

  function initPeriodSelector() {
    $$('.period-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        chartPeriod = btn.dataset.period;
        $$('.period-btn').forEach((b) => b.classList.toggle('active', b === btn));
        renderCharts();
      });
    });
  }

  // ─── Ayarlar ───────────────────────────────────────────────────────────────

  function applyTheme(theme) {
    document.body.classList.toggle('theme-oled', theme === 'oled');
    $$('.theme-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.theme === theme);
    });
    state.settings.theme = theme;
    saveData();
  }

  function loadSettingsUI() {
    const { waterGoal, macroGoals, theme, notifications } = state.settings;

    const waterInput = $('#water-goal-input');
    if (waterInput) waterInput.value = waterGoal;

    const gp = $('#goal-protein');
    const gc = $('#goal-carb');
    const gf = $('#goal-fat');
    const gcal = $('#goal-calories');
    if (gp) gp.value = macroGoals.protein;
    if (gc) gc.value = macroGoals.carb;
    if (gf) gf.value = macroGoals.fat;
    if (gcal) gcal.value = macroGoals.calories;

    applyTheme(theme);

    const notifToggle = $('#notif-toggle');
    if (notifToggle) notifToggle.checked = notifications;
  }

  function saveWaterGoal() {
    const val = parseInt($('#water-goal-input')?.value, 10);
    if (!val || val < 500) {
      showToast('Geçerli bir su hedefi girin (min 500ml)', 'warning');
      return;
    }
    state.settings.waterGoal = val;
    saveData();
    renderWaterCard();
    showToast('Su hedefi kaydedildi', 'success');
  }

  function saveMacroGoals() {
    const protein = parseInt($('#goal-protein')?.value, 10) || 0;
    const carb = parseInt($('#goal-carb')?.value, 10) || 0;
    const fat = parseInt($('#goal-fat')?.value, 10) || 0;
    const calories = parseInt($('#goal-calories')?.value, 10) || 0;

    state.settings.macroGoals = { protein, carb, fat, calories };
    saveData();
    renderMacroRings();
    renderNutritionSummary();
    showToast('Makro hedefleri kaydedildi', 'success');
  }

  async function toggleNotifications(enabled) {
    state.settings.notifications = enabled;
    saveData();

    if (enabled && 'Notification' in window) {
      const perm = await Notification.requestPermission();
      if (perm !== 'granted') {
        state.settings.notifications = false;
        saveData();
        const toggle = $('#notif-toggle');
        if (toggle) toggle.checked = false;
        showToast('Bildirim izni verilmedi', 'warning');
        return;
      }
      showToast('Bildirimler etkinleştirildi', 'success');
      scheduleNotifications();
    } else if (!enabled) {
      showToast('Bildirimler kapatıldı', 'info');
    }
  }

  function scheduleNotifications() {
    if (!state.settings.notifications) return;

    const now = new Date();
    const reminders = [
      { hour: 8, msg: '💧 Sabah suyunu içmeyi unutma!' },
      { hour: 12, msg: '🍗 Öğle yemeği zamanı!' },
      { hour: 17, msg: '💪 Antrenman zamanı yaklaşıyor!' },
      { hour: 21, msg: '🌙 Gece ara öğününü atma!' }
    ];

    reminders.forEach((r) => {
      const target = new Date(now);
      target.setHours(r.hour, 0, 0, 0);
      if (target > now) {
        const delay = target - now;
        setTimeout(() => {
          if (state.settings.notifications && Notification.permission === 'granted') {
            new Notification('Emir ANTRENMAN', { body: r.msg, icon: undefined });
          }
        }, delay);
      }
    });
  }

  function exportData() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `emir-antrenman-${getTodayKey()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Veriler indirildi', 'success');
  }

  function importData(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const imported = JSON.parse(e.target.result);
        state = deepMerge(defaultState(), imported);
        saveData();
        loadSettingsUI();
        refreshAll();
        showToast('Veriler başarıyla içe aktarıldı', 'success');
      } catch (err) {
        showToast('Geçersiz JSON dosyası', 'error');
      }
    };
    reader.readAsText(file);
  }

  function resetAllData() {
    if (!confirm('Tüm veriler kalıcı olarak silinecek. Emin misin?')) return;
    localStorage.removeItem(STORAGE_KEY);
    state = defaultState();
    state.meta.firstUseDate = getTodayKey();
    saveData();
    loadSettingsUI();
    refreshAll();
    showToast('Tüm veriler silindi', 'warning');
  }

  function initSettings() {
    $('#save-water-goal-btn')?.addEventListener('click', saveWaterGoal);
    $('#save-macro-goals-btn')?.addEventListener('click', saveMacroGoals);

    $$('.theme-btn').forEach((btn) => {
      btn.addEventListener('click', () => applyTheme(btn.dataset.theme));
    });

    $('#notif-toggle')?.addEventListener('change', (e) => {
      toggleNotifications(e.target.checked);
    });

    $('#export-btn')?.addEventListener('click', exportData);

    $('#import-file')?.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) importData(file);
      e.target.value = '';
    });

    $('#reset-btn')?.addEventListener('click', resetAllData);
  }

  // ─── Header Butonları ──────────────────────────────────────────────────────

  function initHeader() {
    $('#refresh-btn')?.addEventListener('click', () => {
      refreshAll();
      showToast('Veriler yenilendi', 'info');
    });

    $('#notif-btn')?.addEventListener('click', async () => {
      if (!('Notification' in window)) {
        showToast('Tarayıcı bildirimleri desteklenmiyor', 'warning');
        return;
      }
      const perm = await Notification.requestPermission();
      if (perm === 'granted') {
        state.settings.notifications = true;
        saveData();
        const toggle = $('#notif-toggle');
        if (toggle) toggle.checked = true;
        scheduleNotifications();
        showToast('Bildirimler etkinleştirildi', 'success');
      } else {
        showToast('Bildirim izni reddedildi', 'warning');
      }
    });
  }

  // ─── Beslenme & Antrenman Formları ─────────────────────────────────────────

  function initForms() {
    $('#add-food-btn')?.addEventListener('click', addFood);
    $('#clear-food-log')?.addEventListener('click', clearFoodLog);
    $('#save-measurement-btn')?.addEventListener('click', saveMeasurement);
    $('#close-complete-btn')?.addEventListener('click', hideWorkoutComplete);

    ['food-protein', 'food-carb', 'food-fat'].forEach((id) => {
      $(`#${id}`)?.addEventListener('input', autoCalcCalories);
    });

    const calInput = $('#food-calories');
    if (calInput) {
      calInput.addEventListener('input', function () {
        this.dataset.manual = this.value ? '1' : '';
      });
    }
  }

  function autoCalcCalories() {
    const protein = parseFloat($('#food-protein')?.value) || 0;
    const carb = parseFloat($('#food-carb')?.value) || 0;
    const fat = parseFloat($('#food-fat')?.value) || 0;
    const calInput = $('#food-calories');
    if (calInput && !calInput.dataset.manual) {
      calInput.value = Math.round(protein * 4 + carb * 4 + fat * 9) || '';
    }
  }

  // ─── Tüm UI Yenileme ───────────────────────────────────────────────────────

  function refreshAll() {
    updateDateTime();
    updateDayBadges();
    updateStats();
    renderHomeWorkout();
    renderWorkoutTab();
    renderWaterCard();
    renderMacroRings();
    renderMealCards();
    renderFoodLog();
    renderNutritionSummary();
    renderCharts();
    renderMeasurementHistory();
    renderChangeSummary();
    initMeasurementForm();
  }

  // ─── Başlatma ──────────────────────────────────────────────────────────────

  function init() {
    loadData();
    loadSettingsUI();
    initSplash();
    startDateTimeClock();
    initTabs();
    initWorkoutTab();
    initPeriodSelector();
    initSettings();
    initHeader();
    initForms();

    if (state.settings.notifications) scheduleNotifications();

    window.addEventListener('resize', () => {
      if ($('#tab-progress')?.classList.contains('active')) renderCharts();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
