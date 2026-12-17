// ==========================================
// 家長快速查詢功能（僅選月份與選手名單 -> 行事曆風格帶出當月個練排程）
// 風格主題：陽光黃 (#FFD803) + 冰薄荷藍 (#E3F6F5) + 深海軍藍線框 (#232136)
// ==========================================
(function initParentQuickQueryModule() {
  const modalsRoot = document.getElementById('modals-root');
  if (modalsRoot && !document.getElementById('parent-query-modal')) {
    const modalWrapper = document.createElement('div');
    modalWrapper.innerHTML = `
      <!-- 家長快速查詢視窗（可愛插畫風瀏覽器視窗配色） -->
      <div id="parent-query-modal" class="hidden fixed inset-0 bg-[#232136]/55 backdrop-blur-[2px] z-50 flex items-center justify-center p-2 sm:p-4">
        <div class="bg-white rounded-2xl border-[3px] border-[#232136] shadow-[6px_6px_0px_#232136] w-full max-w-5xl overflow-hidden flex flex-col max-h-[92vh]">
          <!-- 標題列（模擬圖片中冰薄荷藍瀏覽器頂列 + 三圓點 + 微笑小太陽） -->
          <div class="px-3 sm:px-4 py-2.5 bg-[#E3F6F5] border-b-[3px] border-[#232136] flex items-center justify-between gap-2 shrink-0">
            <div class="flex items-center gap-2.5 min-w-0">
              <!-- 三圓點視窗裝飾 -->
              <div class="hidden sm:flex items-center gap-1.5 mr-1 shrink-0" aria-hidden="true">
                <span class="w-3 h-3 rounded-full bg-[#FFD803] border-2 border-[#232136]"></span>
                <span class="w-3 h-3 rounded-full bg-white border-2 border-[#232136]"></span>
                <span class="w-3 h-3 rounded-full bg-white border-2 border-[#232136]"></span>
              </div>
              <!-- 小太陽徽章 -->
              <div class="w-9 h-9 rounded-full bg-[#FFD803] border-2 border-[#232136] shadow-[2px_2px_0px_#232136] flex items-center justify-center shrink-0 text-lg leading-none select-none">
                ☀️
              </div>
              <div class="min-w-0">
                <h3 class="font-black text-sm sm:text-base text-[#232136] tracking-wide flex flex-wrap items-center gap-1.5">
                  <span>家長快速查詢｜選手月曆排程</span>
                  <span class="hidden sm:inline-block text-[10px] bg-[#FFD803] text-[#232136] border-2 border-[#232136] px-2 py-0.5 rounded-full font-black">個練專屬行事曆</span>
                </h3>
                <p class="text-[11px] text-[#232136]/80 font-semibold truncate">選擇查詢月份與選手姓名，立即以可愛月曆檢視當月全部個練時段</p>
              </div>
            </div>
            <button type="button" id="close-parent-query-btn" class="w-8 h-8 rounded-full bg-white hover:bg-[#FFD803] text-[#232136] border-2 border-[#232136] shadow-[2px_2px_0px_#232136] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none flex items-center justify-center transition shrink-0" title="關閉視窗">
              <i class="fa-solid fa-xmark text-base font-black"></i>
            </button>
          </div>

          <!-- 篩選區：僅提供「查詢月份」與「選手名單」 -->
          <div class="px-3 sm:px-5 py-3 bg-[#F3FBFB] border-b-2 border-[#232136] shrink-0">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 items-end">
              <!-- 1. 查詢月份 -->
              <div>
                <label for="parent-query-month" class="block text-xs font-black text-[#232136] mb-1.5 flex items-center gap-1">
                  <span class="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#FFD803] border border-[#232136] text-[10px]">1</span>
                  <span>選擇查詢月份</span>
                </label>
                <div class="flex items-center gap-1.5">
                  <button type="button" id="parent-prev-month-btn" class="px-2.5 py-2 bg-white hover:bg-[#FFD803] text-[#232136] border-2 border-[#232136] shadow-[2px_2px_0px_#232136] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none rounded-xl text-xs font-black transition shrink-0" title="上個月">
                    <i class="fa-solid fa-chevron-left"></i> 上月
                  </button>
                  <input type="month" id="parent-query-month" class="flex-1 bg-white border-2 border-[#232136] rounded-xl px-3 py-1.5 text-sm font-extrabold text-[#232136] focus:outline-none focus:ring-2 focus:ring-[#FFD803] shadow-[2px_2px_0px_#232136]">
                  <button type="button" id="parent-next-month-btn" class="px-2.5 py-2 bg-white hover:bg-[#FFD803] text-[#232136] border-2 border-[#232136] shadow-[2px_2px_0px_#232136] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none rounded-xl text-xs font-black transition shrink-0" title="下個月">
                    下月 <i class="fa-solid fa-chevron-right"></i>
                  </button>
                </div>
              </div>

              <!-- 2. 選手名單 -->
              <div>
                <label for="parent-query-student" class="block text-xs font-black text-[#232136] mb-1.5 flex items-center gap-1">
                  <span class="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#FFD803] border border-[#232136] text-[10px]">2</span>
                  <span>選擇選手名單</span>
                </label>
                <div class="flex items-center gap-2">
                  <select id="parent-query-student" class="flex-1 bg-white border-2 border-[#232136] rounded-xl px-3 py-2 text-sm font-extrabold text-[#232136] focus:outline-none focus:ring-2 focus:ring-[#FFD803] shadow-[2px_2px_0px_#232136]">
                    <option value="">-- 請選擇選手 --</option>
                  </select>
                  <button type="button" id="parent-query-submit-btn" class="px-4 py-2 bg-[#FFD803] hover:bg-[#FFE54C] text-[#232136] font-black border-2 border-[#232136] shadow-[2px_2px_0px_#232136] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none rounded-xl text-xs sm:text-sm transition flex items-center gap-1.5 shrink-0">
                    <i class="fa-solid fa-magnifying-glass"></i><span>查詢排程</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- 摘要資訊列 -->
          <div id="parent-query-summary-bar" class="px-3 sm:px-5 py-2.5 bg-white border-b-2 border-[#232136] flex flex-wrap items-center justify-between gap-2 text-xs shrink-0">
            <div class="flex flex-wrap items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full bg-[#FFD803] border-2 border-[#232136] inline-block"></span>
              <span class="font-black text-[#232136] text-sm sm:text-base" id="parent-summary-title">請選擇月份與選手</span>
              <span id="parent-summary-grade-badge" class="hidden text-[11px] font-black px-2.5 py-0.5 rounded-full bg-[#E3F6F5] text-[#232136] border-2 border-[#232136]"></span>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <span class="bg-[#FFD803] border-2 border-[#232136] shadow-[2px_2px_0px_#232136] text-[#232136] px-3 py-1 rounded-full font-black">
                本月共 <b id="parent-summary-sessions" class="font-mono text-sm mx-0.5">0</b> 堂個練
              </span>
              <span class="bg-[#E3F6F5] border-2 border-[#232136] shadow-[2px_2px_0px_#232136] text-[#232136] px-3 py-1 rounded-full font-black">
                上課 <b id="parent-summary-days" class="font-mono text-sm mx-0.5">0</b> 天
              </span>
            </div>
          </div>

          <!-- 月曆行事曆主內容區 -->
          <div class="relative flex-1 overflow-y-auto p-2.5 sm:p-4 bg-[#E3F6F5]/65">
            <!-- 載入中遮罩 -->
            <div id="parent-query-loading" class="hidden absolute inset-0 bg-white/85 backdrop-blur-[1px] z-20 flex flex-col items-center justify-center gap-2">
              <div class="w-11 h-11 rounded-full bg-[#FFD803] border-2 border-[#232136] shadow-[3px_3px_0px_#232136] flex items-center justify-center">
                <i class="fa-solid fa-spinner fa-spin text-xl text-[#232136]"></i>
              </div>
              <span class="text-xs font-black text-[#232136]">正在讀取當月雲端個練排程...</span>
            </div>

            <!-- 行事曆外框（電腦滿版、手機可左右滑動完整檢視月曆格） -->
            <div class="bg-white rounded-2xl border-2 border-[#232136] shadow-[4px_4px_0px_#232136] overflow-x-auto">
              <div id="parent-calendar-container" class="min-w-[680px]"></div>
            </div>

            <!-- 底部圖例說明 -->
            <div class="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold text-[#232136] px-1">
              <div class="flex flex-wrap items-center gap-2.5">
                <span class="flex items-center gap-1.5 bg-white px-2 py-0.5 rounded-full border-2 border-[#232136]">
                  <span class="w-3 h-3 rounded bg-[#E3F6F5] border-2 border-[#232136] inline-block"></span> 1對1 個練
                </span>
                <span class="flex items-center gap-1.5 bg-white px-2 py-0.5 rounded-full border-2 border-[#232136]">
                  <span class="w-3 h-3 rounded bg-[#FFF7C2] border-2 border-[#232136] inline-block"></span> 1對2 個練
                </span>
                <span class="flex items-center gap-1.5 bg-white px-2 py-0.5 rounded-full border-2 border-[#232136]">
                  <span class="w-3 h-3 rounded-full bg-[#FFD803] border-2 border-[#232136] inline-block"></span> 今日日期
                </span>
                <span class="flex items-center gap-1.5 bg-white px-2 py-0.5 rounded-full border-2 border-[#232136]">
                  <span class="w-3 h-3 rounded-full bg-[#FFE4E6] border-2 border-[#232136] inline-block"></span> 假日
                </span>
              </div>
              <span class="text-[#232136]/80">※ 若時段有時間備註（如 18:20-19:20），將直接取代原整點時間顯示</span>
            </div>
          </div>

          <!-- 底部關閉列 -->
          <div class="px-4 py-2.5 bg-white border-t-2 border-[#232136] flex items-center justify-between shrink-0">
            <span class="text-[11px] font-bold text-[#232136]/75"><i class="fa-solid fa-circle-info mr-1 text-[#232136]"></i>僅顯示所選選手之個人練習時段排程</span>
            <button type="button" id="close-parent-query-bottom-btn" class="px-4 py-1.5 bg-[#FFD803] hover:bg-[#FFE54C] text-[#232136] border-2 border-[#232136] shadow-[2px_2px_0px_#232136] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none rounded-xl text-xs font-black transition">
              關閉視窗
            </button>
          </div>
        </div>
      </div>
    `;
    modalsRoot.appendChild(modalWrapper.firstElementChild);
  }

  const openParentQueryBtn = document.getElementById('open-parent-query-btn');
  const parentQueryModal = document.getElementById('parent-query-modal');
  const closeParentQueryBtn = document.getElementById('close-parent-query-btn');
  const closeParentQueryBottomBtn = document.getElementById('close-parent-query-bottom-btn');
  const parentMonthInput = document.getElementById('parent-query-month');
  const parentPrevMonthBtn = document.getElementById('parent-prev-month-btn');
  const parentNextMonthBtn = document.getElementById('parent-next-month-btn');
  const parentStudentSelect = document.getElementById('parent-query-student');
  const parentQuerySubmitBtn = document.getElementById('parent-query-submit-btn');
  const parentSummaryTitle = document.getElementById('parent-summary-title');
  const parentSummaryGradeBadge = document.getElementById('parent-summary-grade-badge');
  const parentSummarySessions = document.getElementById('parent-summary-sessions');
  const parentSummaryDays = document.getElementById('parent-summary-days');
  const parentQueryLoading = document.getElementById('parent-query-loading');
  const parentCalendarContainer = document.getElementById('parent-calendar-container');

  if (!openParentQueryBtn || !parentQueryModal) return;

  function normalizeStudentToken(raw) {
    return toHalfWidth(raw)
      .replace(/[\u200B-\u200D\uFEFF]/g, '')
      .replace(/\([^)]*\)/g, '')
      .replace(/\s+/g, '')
      .trim();
  }

  function extractStudentNamesFromSlot(rawStudentStr) {
    const cleaned = toHalfWidth(rawStudentStr).replace(/[\u200B-\u200D\uFEFF]/g, '');
    if (!cleaned) return [];
    // 支援 / 、 ， , + & \ | 以及空白分隔的 1對2 多人寫法
    const parts = cleaned
      .split(/[\/,+&\\|\s]+/)
      .map(s => normalizeStudentToken(s))
      .filter(Boolean);
    return [...new Set(parts)];
  }

  function getMonthDatesList(ymStr) {
    if (!/^\d{4}-\d{2}$/.test(ymStr)) return [];
    const [year, month] = ymStr.split('-').map(Number);
    const daysInMonth = new Date(year, month, 0).getDate();
    const list = [];
    for (let d = 1; d <= daysInMonth; d++) {
      list.push(`${year}-${String(month).padStart(2, '0')}-${String(d).padStart(2, '0')}`);
    }
    return list;
  }

  function shiftYearMonth(ymStr, deltaMonths) {
    const base = /^\d{4}-\d{2}$/.test(ymStr) ? ymStr : new Date().toISOString().slice(0, 7);
    const [y, m] = base.split('-').map(Number);
    const d = new Date(y, m - 1 + deltaMonths, 1);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
  }

  async function refreshMonthBookingsFromCloud(targetDates) {
    if (!window.db || !window.fsDoc || !window.fsGetDoc) {
      if (typeof fetchMissingDatesData === 'function') {
        await fetchMissingDatesData(targetDates);
      }
      return;
    }
    await Promise.all(targetDates.map(async (dStr) => {
      try {
        const docRef = window.fsDoc(window.db, "bookings", dStr);
        const docSnap = await window.fsGetDoc(docRef);
        if (docSnap.exists()) {
          const data = docSnap.data() || {};
          bookings[dStr] = {
            eventTitle: '',
            nightOnly: false,
            hideAllSlots: false,
            ...data,
            slots: data.slots || {}
          };
        } else if (!bookings[dStr]) {
          bookings[dStr] = { eventTitle: '', nightOnly: false, hideAllSlots: false, slots: {} };
        }
      } catch (e) {
        console.error(`家長查詢讀取日期 ${dStr} 失敗:`, e);
      }
    }));
  }

  function populateParentStudentOptions(monthDates) {
    const prevVal = normalizeStudentToken(parentStudentSelect.value || localStorage.getItem('badminton_parent_last_student') || '');
    const studentSet = new Set();

    // 1. 學員年級總表名單
    if (typeof studentGradeMap === 'object' && studentGradeMap !== null) {
      Object.keys(studentGradeMap).forEach(name => {
        const clean = normalizeStudentToken(name);
        if (clean) studentSet.add(clean);
      });
    }

    // 2. 自訂排序名單
    if (Array.isArray(customStudentOrder)) {
      customStudentOrder.forEach(name => {
        const clean = normalizeStudentToken(name);
        if (clean) studentSet.add(clean);
      });
    }

    // 3. 當月所有個練預約中出現的選手名單（含各種分隔符號的 1對2 名單）
    monthDates.forEach(dStr => {
      const dayData = bookings[dStr];
      if (!dayData || dayData.hideAllSlots || !dayData.slots) return;
      Object.values(dayData.slots).forEach(slot => {
        if (!slot || slot.type === 'club' || slot.type === 'other' || !slot.student) return;
        const names = extractStudentNamesFromSlot(slot.student);
        names.forEach(n => studentSet.add(n));
      });
    });

    const sortedStudents = Array.from(studentSet).sort((a, b) => {
      if (typeof getStudentCustomRank === 'function') {
        const rA = getStudentCustomRank(a);
        const rB = getStudentCustomRank(b);
        if (rA !== rB) return rA - rB;
      }
      const gA = typeof getSingleStudentGrade === 'function' ? getGradeRank(getSingleStudentGrade(a, '')) : 99;
      const gB = typeof getSingleStudentGrade === 'function' ? getGradeRank(getSingleStudentGrade(b, '')) : 99;
      if (gA !== gB) return gA - gB;
      return a.localeCompare(b, 'zh-Hant');
    });

    parentStudentSelect.innerHTML = '<option value="">-- 請選擇選手名單 --</option>';
    sortedStudents.forEach(name => {
      const opt = document.createElement('option');
      opt.value = name;
      const grade = typeof getSingleStudentGrade === 'function' ? getSingleStudentGrade(name, '') : '';
      opt.innerText = grade ? `${name} (${grade})` : name;
      if (name === prevVal) opt.selected = true;
      parentStudentSelect.appendChild(opt);
    });
  }

  function renderParentCalendarGrid() {
    const ymStr = parentMonthInput.value;
    const selectedStudent = normalizeStudentToken(parentStudentSelect.value);

    if (!/^\d{4}-\d{2}$/.test(ymStr)) {
      parentCalendarContainer.innerHTML = '<div class="p-8 text-center text-[#232136]/70 font-bold text-sm">請先選擇有效的查詢月份</div>';
      return;
    }

    const [year, month] = ymStr.split('-').map(Number);
    const firstDayWeekday = new Date(year, month - 1, 1).getDay(); // 0=日 ~ 6=六
    const daysInMonth = new Date(year, month, 0).getDate();
    const todayStr = new Date().toISOString().split('T')[0];

    if (!selectedStudent) {
      parentSummaryTitle.innerText = `${year} 年 ${month} 月｜請選擇選手`;
      parentSummaryGradeBadge.classList.add('hidden');
      parentSummarySessions.innerText = '0';
      parentSummaryDays.innerText = '0';
      parentCalendarContainer.innerHTML = `
        <div class="p-10 text-center bg-white">
          <div class="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#FFD803] border-2 border-[#232136] shadow-[3px_3px_0px_#232136] text-[#232136] mb-3 text-2xl">
            ☀️
          </div>
          <p class="text-sm font-black text-[#232136]">請於上方「2. 選擇選手名單」點選欲查詢的選手</p>
          <p class="text-xs font-semibold text-[#232136]/70 mt-1">選定後將自動帶出 ${year} 年 ${month} 月該選手的所有個人練習月曆排程</p>
        </div>
      `;
      return;
    }

    localStorage.setItem('badminton_parent_last_student', selectedStudent);
    const studentGrade = typeof getSingleStudentGrade === 'function' ? getSingleStudentGrade(selectedStudent, '') : '';
    parentSummaryTitle.innerText = `${year} 年 ${month} 月｜${selectedStudent}`;
    if (studentGrade) {
      parentSummaryGradeBadge.innerText = studentGrade;
      parentSummaryGradeBadge.classList.remove('hidden');
    } else {
      parentSummaryGradeBadge.classList.add('hidden');
    }

    // 整理該月每一天符合該選手的個練紀錄（不帶出活動備註）
    const sessionsByDate = {};
    let totalSessionsCount = 0;
    let totalActiveDays = 0;

    for (let d = 1; d <= daysInMonth; d++) {
      const dStr = `${year}-${String(month).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const dayData = bookings[dStr];
      if (!dayData || dayData.hideAllSlots || !dayData.slots) continue;

      const dayMatches = [];
      const sortedKeys = Object.keys(dayData.slots).sort((a, b) => {
        const [cA, tA] = a.split('_').map(Number);
        const [cB, tB] = b.split('_').map(Number);
        return tA !== tB ? tA - tB : cA - cB;
      });

      sortedKeys.forEach(sKey => {
        const slot = dayData.slots[sKey];
        if (!slot || slot.type === 'club' || slot.type === 'other' || !slot.student) return;

        const names = extractStudentNamesFromSlot(slot.student);
        if (names.includes(selectedStudent)) {
          const [cIdx, tIdx] = sKey.split('_').map(Number);
          const partners = names.filter(n => n !== selectedStudent);
          dayMatches.push({
            court: COURTS[cIdx] || `場地${cIdx + 1}`,
            timeSlot: (ALL_TIME_SLOTS[tIdx] || '').replace(' ~ ', '-'),
            timeNote: slot.timeNote ? toHalfWidth(slot.timeNote) : '',
            coach: slot.coach ? toHalfWidth(slot.coach) : '未指定教練',
            is1on2: names.length >= 2,
            partnerText: partners.length > 0 ? `with(${partners.join('、')})` : ''
          });
        }
      });

      if (dayMatches.length > 0) {
        sessionsByDate[dStr] = dayMatches;
        totalSessionsCount += dayMatches.length;
        totalActiveDays += 1;
      }
    }

    parentSummarySessions.innerText = totalSessionsCount;
    parentSummaryDays.innerText = totalActiveDays;

    // 繪製週日～週六標頭（深海軍藍文字配冰薄荷底色，假日微亮黃標示）
    const weekHeaders = ['週日', '週一', '週二', '週三', '週四', '週五', '週六'];
    let html = `<div class="grid grid-cols-7 bg-[#E3F6F5] text-[#232136] text-center text-xs font-black border-b-2 border-[#232136]">`;
    weekHeaders.forEach((w, idx) => {
      const weekendStyle = (idx === 0 || idx === 6) ? 'bg-[#FFE4E6] text-[#9F1239]' : 'text-[#232136]';
      html += `<div class="py-2.5 border-r-2 border-[#232136]/20 last:border-r-0 ${weekendStyle}">${w}</div>`;
    });
    html += `</div>`;

    // 繪製月曆日期格
    html += `<div class="grid grid-cols-7 divide-x divide-y divide-[#232136]/20 border-b border-[#232136]/20">`;

    // 前置空白格
    for (let blank = 0; blank < firstDayWeekday; blank++) {
      html += `<div class="min-h-[108px] bg-[#F4FBFB] p-1.5"></div>`;
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const dStr = `${year}-${String(month).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const dayOfWeek = (firstDayWeekday + d - 1) % 7;
      const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
      const isToday = dStr === todayStr;
      const matches = sessionsByDate[dStr] || [];
      const hasClass = matches.length > 0;

      let cellBg = hasClass
        ? 'bg-[#FFFFFF]'
        : (isWeekend ? 'bg-[#FFF9FA]' : 'bg-[#FAFEFE]');
      if (isToday) {
        cellBg += ' ring-[3px] ring-inset ring-[#FFD803] bg-[#FFFDF0]';
      }

      // 圓形日期徽章：放大字體並區別今日 / 假日 / 平日有課 / 平日無課
      let dayNumBadge = '';
      if (isToday) {
        dayNumBadge = `<span class="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#FFD803] text-[#232136] border-2 border-[#232136] shadow-[1.5px_1.5px_0px_#232136] font-mono font-black text-sm leading-none">${d}</span>`;
      } else if (isWeekend) {
        dayNumBadge = `<span class="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#FFE4E6] text-[#9F1239] border-2 border-[#232136] font-mono font-black text-sm leading-none">${d}</span>`;
      } else if (hasClass) {
        dayNumBadge = `<span class="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#E3F6F5] text-[#232136] border-2 border-[#232136] font-mono font-black text-sm leading-none">${d}</span>`;
      } else {
        dayNumBadge = `<span class="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white text-[#232136]/75 border border-[#232136]/30 font-mono font-extrabold text-sm leading-none">${d}</span>`;
      }

      const countTag = hasClass
        ? `<span class="text-[10px] font-black px-2 py-0.5 rounded-full bg-[#232136] text-[#FFD803]">${matches.length}堂</span>`
        : '';

      let itemsHtml = '';
      matches.forEach(item => {
        // 1對1：冰薄荷藍底 + 深海軍藍線框；1對2：暖黃底 + 深海軍藍線框
        const cardStyle = item.is1on2
          ? 'bg-[#FFF7C2] border-2 border-[#232136] shadow-[2px_2px_0px_#232136] text-[#232136]'
          : 'bg-[#E3F6F5] border-2 border-[#232136] shadow-[2px_2px_0px_#232136] text-[#232136]';
        const badgeStyle = item.is1on2
          ? 'bg-[#FFD803] text-[#232136] border border-[#232136]'
          : 'bg-[#232136] text-white';
        const typeText = item.is1on2 ? '1對2' : '1對1';

        // 若有時間備註，僅顯示時間備註，不重複顯示原整點時間
        const displayTime = item.timeNote ? item.timeNote : item.timeSlot;
        const timeIcon = item.timeNote ? '⏰ ' : '';

        itemsHtml += `
          <div class="mt-2 p-1.5 rounded-xl ${cardStyle} text-left leading-tight">
            <div class="flex items-center justify-between gap-1">
              <span class="font-mono font-black text-[11px] tracking-tight">${timeIcon}${displayTime}</span>
              <span class="text-[9px] font-black px-1.5 py-0.5 rounded-full ${badgeStyle} shrink-0">${typeText}</span>
            </div>
            ${item.is1on2 && item.partnerText ? `<div class="mt-1 text-[10px] font-black text-[#232136] bg-white border border-[#232136]/40 px-1.5 py-0.5 rounded-lg inline-block">🤝 ${item.partnerText}</div>` : ''}
            <div class="mt-1 flex items-center justify-between text-[10px] font-extrabold text-[#232136]/90">
              <span>📍 ${item.court}</span>
              <span>🏸 ${item.coach}</span>
            </div>
          </div>
        `;
      });

      html += `
        <div class="min-h-[118px] p-1.5 flex flex-col ${cellBg} transition">
          <div class="flex items-center justify-between gap-1">
            ${dayNumBadge}
            ${countTag}
          </div>
          <div class="flex-1">
            ${itemsHtml}
          </div>
        </div>
      `;
    }

    // 補齊月底空白格
    const totalCells = firstDayWeekday + daysInMonth;
    const trailingBlanks = (7 - (totalCells % 7)) % 7;
    for (let b = 0; b < trailingBlanks; b++) {
      html += `<div class="min-h-[108px] bg-[#F4FBFB] p-1.5"></div>`;
    }

    html += `</div>`;
    parentCalendarContainer.innerHTML = html;
  }

  async function loadMonthAndRenderParentCalendar() {
    const ymStr = parentMonthInput.value;
    const monthDates = getMonthDatesList(ymStr);
    if (monthDates.length > 0) {
      parentQueryLoading.classList.remove('hidden');
      try {
        await refreshMonthBookingsFromCloud(monthDates);
      } finally {
        parentQueryLoading.classList.add('hidden');
      }
    }
    populateParentStudentOptions(monthDates);
    renderParentCalendarGrid();
  }

  openParentQueryBtn.addEventListener('click', async () => {
    const defaultYm = /^\d{4}-\d{2}-\d{2}$/.test(currentDate)
      ? currentDate.slice(0, 7)
      : new Date().toISOString().slice(0, 7);
    parentMonthInput.value = defaultYm;
    parentQueryModal.classList.remove('hidden');
    await loadMonthAndRenderParentCalendar();
  });

  parentMonthInput.addEventListener('change', loadMonthAndRenderParentCalendar);

  parentPrevMonthBtn.addEventListener('click', () => {
    parentMonthInput.value = shiftYearMonth(parentMonthInput.value, -1);
    loadMonthAndRenderParentCalendar();
  });

  parentNextMonthBtn.addEventListener('click', () => {
    parentMonthInput.value = shiftYearMonth(parentMonthInput.value, 1);
    loadMonthAndRenderParentCalendar();
  });

  parentStudentSelect.addEventListener('change', renderParentCalendarGrid);
  parentQuerySubmitBtn.addEventListener('click', renderParentCalendarGrid);

  closeParentQueryBtn.addEventListener('click', () => parentQueryModal.classList.add('hidden'));
  closeParentQueryBottomBtn.addEventListener('click', () => parentQueryModal.classList.add('hidden'));
})();
