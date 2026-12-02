// ==========================================
// 管理者自訂學員固定排序設定 + 輸出 Excel (.xlsx) 報表功能
// （支援 Firestore 跨電腦/手機即時雙向同步 + 動態展開超過 6 格的訓練時段）
// ==========================================
let customStudentOrder = JSON.parse(localStorage.getItem('badminton_excel_student_order_v1')) || [];
if (!Array.isArray(customStudentOrder)) customStudentOrder = [];
customStudentOrder = [...new Set(customStudentOrder.map(n => toHalfWidth(n)).filter(Boolean))];
let hasSyncedExcelOrderFromCloud = false;

function formatSyncTimeStr(dateObj = new Date()) {
  const hh = String(dateObj.getHours()).padStart(2, '0');
  const mm = String(dateObj.getMinutes()).padStart(2, '0');
  const ss = String(dateObj.getSeconds()).padStart(2, '0');
  return `${hh}:${mm}:${ss}`;
}

function setExcelOrderSyncStatus(state, detailText = '') {
  if (!excelOrderSyncStatusEl) return;
  if (state === 'syncing') {
    excelOrderSyncStatusEl.className = 'text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-200 border border-amber-400/60 flex items-center gap-1';
    excelOrderSyncStatusEl.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> ${detailText || '正在同步至 Firestore...'}`;
  } else if (state === 'synced') {
    excelOrderSyncStatusEl.className = 'text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/25 text-lime-200 border border-lime-400/60 flex items-center gap-1';
    excelOrderSyncStatusEl.innerHTML = `<i class="fa-solid fa-cloud-check"></i> ${detailText || `已同步雲端 (${formatSyncTimeStr()})`}`;
  } else if (state === 'error') {
    excelOrderSyncStatusEl.className = 'text-[11px] font-bold px-2 py-0.5 rounded-full bg-rose-600/80 text-white border border-rose-300 flex items-center gap-1';
    excelOrderSyncStatusEl.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i> ${detailText || '雲端同步失敗'}`;
  } else {
    excelOrderSyncStatusEl.className = 'text-[11px] font-bold px-2 py-0.5 rounded-full bg-cyan-950/70 text-cyan-200 border border-cyan-500/50 flex items-center gap-1';
    excelOrderSyncStatusEl.innerHTML = `<i class="fa-solid fa-cloud"></i> ${detailText || '等待連線 Firestore...'}`;
  }
}

function updateExcelOrderBadge() {
  if (excelOrderSummaryBadge) {
    excelOrderSummaryBadge.innerText = customStudentOrder.length > 0
      ? `已設定 ${customStudentOrder.length} 位學員固定順序（雲端同步）`
      : '尚未設定固定順序（目前依年級預設）';
  }
  if (excelOrderTotalCountEl) {
    excelOrderTotalCountEl.innerText = customStudentOrder.length;
  }
}

function saveCustomStudentOrder(showAlertOnError = false) {
  customStudentOrder = [...new Set(customStudentOrder.map(n => toHalfWidth(n)).filter(Boolean))];
  localStorage.setItem('badminton_excel_student_order_v1', JSON.stringify(customStudentOrder));
  updateExcelOrderBadge();

  if (!window.db || !window.fsDoc || !window.fsSetDoc) {
    setExcelOrderSyncStatus('offline', '僅暫存本機（尚未連線資料庫）');
    return Promise.resolve(false);
  }

  setExcelOrderSyncStatus('syncing', '正在同步至 Firestore...');
  const nowIso = new Date().toISOString();
  const orderDocRef = window.fsDoc(window.db, "settings", "excelStudentOrder");
  return window.fsSetDoc(orderDocRef, {
    order: customStudentOrder,
    count: customStudentOrder.length,
    updatedAt: nowIso
  })
    .then(() => {
      hasSyncedExcelOrderFromCloud = true;
      setExcelOrderSyncStatus('synced', `已同步雲端 (${formatSyncTimeStr()})`);
      return true;
    })
    .catch(err => {
      console.error("學員匯出固定排序儲存失敗:", err);
      setExcelOrderSyncStatus('error', '雲端寫入失敗，請檢查 Firestore 權限');
      if (showAlertOnError) {
        alert('學員排序名單寫入 Firestore 失敗，請確認網路連線或 Firestore 安全規則是否允許寫入 settings/excelStudentOrder！');
      }
      return false;
    });
}

async function syncExcelOrderNow(interactive = false) {
  if (!window.db || !window.fsDoc || !window.fsGetDoc) {
    setExcelOrderSyncStatus('offline', '尚未連線 Firestore');
    if (interactive) alert('尚未連線至 Firestore 資料庫，請稍候再試！');
    return;
  }

  setExcelOrderSyncStatus('syncing', '正在與 Firestore 雙向同步...');
  try {
    const orderDocRef = window.fsDoc(window.db, "settings", "excelStudentOrder");
    const docSnap = await window.fsGetDoc(orderDocRef);

    if (docSnap.exists() && Array.isArray(docSnap.data().order) && docSnap.data().order.length > 0) {
      // 若雲端已有資料且本機有尚未上傳的本機資料（首次遷移情境），合併保留雲端順序並補入本機新增項；否則直接以雲端為準
      const cloudOrder = [...new Set(docSnap.data().order.map(n => toHalfWidth(n)).filter(Boolean))];
      if (!hasSyncedExcelOrderFromCloud && customStudentOrder.length > 0) {
        const merged = [...cloudOrder];
        const cloudSet = new Set(cloudOrder);
        let hasExtraLocal = false;
        customStudentOrder.forEach(localName => {
          if (!cloudSet.has(localName)) {
            merged.push(localName);
            cloudSet.add(localName);
            hasExtraLocal = true;
          }
        });
        customStudentOrder = merged;
        localStorage.setItem('badminton_excel_student_order_v1', JSON.stringify(customStudentOrder));
        updateExcelOrderBadge();
        renderExcelStudentOrderList();
        if (hasExtraLocal) {
          await saveCustomStudentOrder(interactive);
        } else {
          hasSyncedExcelOrderFromCloud = true;
          setExcelOrderSyncStatus('synced', `已載入雲端名單 (${formatSyncTimeStr()})`);
        }
      } else {
        customStudentOrder = cloudOrder;
        localStorage.setItem('badminton_excel_student_order_v1', JSON.stringify(customStudentOrder));
        hasSyncedExcelOrderFromCloud = true;
        updateExcelOrderBadge();
        renderExcelStudentOrderList();
        setExcelOrderSyncStatus('synced', `已同步雲端 (${formatSyncTimeStr()})`);
      }
      if (interactive) {
        alert(`已成功與 Firestore 雲端同步！目前共 ${customStudentOrder.length} 位固定排序學員。`);
      }
    } else if (customStudentOrder.length > 0) {
      // 雲端尚無資料，自動將本機排好的名單（例如 44 位學員）上傳至 Firestore
      const ok = await saveCustomStudentOrder(interactive);
      if (ok && interactive) {
        alert(`已將本機 ${customStudentOrder.length} 位學員排序名單上傳至 Firestore 雲端！其他電腦與手機現在都能看到相同排序。`);
      }
    } else {
      hasSyncedExcelOrderFromCloud = true;
      setExcelOrderSyncStatus('synced', '雲端目前無排序名單');
      if (interactive) {
        alert('雲端與本機目前皆尚無學員排序名單，請先新增或匯入學員！');
      }
    }
  } catch (err) {
    console.error("手動同步學員排序失敗:", err);
    setExcelOrderSyncStatus('error', '雲端讀取/同步失敗');
    if (interactive) {
      alert('連線 Firestore 同步學員排序時發生錯誤，請檢查網路或資料庫規則！');
    }
  }
}

function setupExcelOrderFirestoreListener() {
  updateExcelOrderBadge();
  if (!window.db) {
    setExcelOrderSyncStatus('offline', '尚未連線 Firestore');
    return;
  }
  if (excelOrderUnsubscribe) excelOrderUnsubscribe();

  setExcelOrderSyncStatus('syncing', '連線雲端監聽中...');
  const orderDocRef = window.fsDoc(window.db, "settings", "excelStudentOrder");
  excelOrderUnsubscribe = window.fsOnSnapshot(orderDocRef, (docSnap) => {
    if (docSnap.exists() && Array.isArray(docSnap.data().order)) {
      const cloudOrder = [...new Set(docSnap.data().order.map(n => toHalfWidth(n)).filter(Boolean))];
      // 若雲端為空陣列但本機有資料且尚未完成初次同步，則自動推送本機名單上雲端
      if (cloudOrder.length === 0 && customStudentOrder.length > 0 && !hasSyncedExcelOrderFromCloud) {
        saveCustomStudentOrder(false);
        return;
      }
      customStudentOrder = cloudOrder;
      localStorage.setItem('badminton_excel_student_order_v1', JSON.stringify(customStudentOrder));
      hasSyncedExcelOrderFromCloud = true;
      updateExcelOrderBadge();
      setExcelOrderSyncStatus('synced', `已與雲端即時同步 (${formatSyncTimeStr()})`);
      if (excelStudentOrderModal && !excelStudentOrderModal.classList.contains('hidden')) {
        renderExcelStudentOrderList();
      }
    } else if (customStudentOrder.length > 0) {
      // Firestore 尚無此文件，但本機已有排序名單 -> 立即自動上傳至 Firestore
      saveCustomStudentOrder(false);
    } else {
      hasSyncedExcelOrderFromCloud = true;
      setExcelOrderSyncStatus('synced', '已連線雲端（尚無名單）');
    }
  }, (err) => {
    console.error("學員匯出固定排序 Firestore 監聽失敗:", err);
    setExcelOrderSyncStatus('error', '雲端監聽失敗');
  });
}

function getStudentCustomRank(studentName) {
  const clean = toHalfWidth(studentName);
  const idx = customStudentOrder.findIndex(n => toHalfWidth(n) === clean);
  return idx !== -1 ? idx : Number.MAX_SAFE_INTEGER;
}

function moveStudentOrder(fromIdx, toIdx) {
  if (fromIdx < 0 || fromIdx >= customStudentOrder.length) return;
  const clampedTo = Math.max(0, Math.min(customStudentOrder.length - 1, toIdx));
  if (fromIdx === clampedTo) return;
  const [moved] = customStudentOrder.splice(fromIdx, 1);
  customStudentOrder.splice(clampedTo, 0, moved);
  saveCustomStudentOrder(true);
  renderExcelStudentOrderList();
}

let draggedOrderIndex = null;

function renderExcelStudentOrderList() {
  if (!excelOrderListEl) return;
  excelOrderListEl.innerHTML = '';
  updateExcelOrderBadge();

  if (customStudentOrder.length === 0) {
    excelOrderListEl.innerHTML = `
      <div class="text-xs text-slate-400 text-center py-8 bg-slate-50 rounded-lg border border-dashed border-slate-300 space-y-1.5">
        <div class="font-bold text-slate-500">目前尚未建立學員匯出固定順序名單</div>
        <div>可點擊上方「匯入總表與預約學員」或直接在下方輸入學員姓名加入。</div>
      </div>
    `;
    return;
  }

  customStudentOrder.forEach((studentName, idx) => {
    const grade = getSingleStudentGrade(studentName, '');
    const row = document.createElement('div');
    row.className = 'flex items-center justify-between gap-2 bg-slate-50 hover:bg-cyan-50/60 p-2 rounded-lg border border-slate-200 transition select-none';
    row.setAttribute('draggable', 'true');
    row.dataset.index = idx;

    row.innerHTML = `
      <div class="flex items-center gap-2 min-w-0 flex-1">
        <span class="cursor-grab active:cursor-grabbing text-slate-400 hover:text-cyan-700 px-1" title="按住上下拖曳調整順序">
          <i class="fa-solid fa-grip-vertical"></i>
        </span>
        <input type="number" min="1" max="${customStudentOrder.length}" value="${idx + 1}"
          class="w-12 text-center text-xs font-mono font-black text-cyan-900 bg-white border border-cyan-300 rounded py-1 focus:outline-none focus:ring-1 focus:ring-cyan-500 excel-order-rank-input"
          data-index="${idx}" title="直接輸入順位數字按 Enter 跳轉">
        <span class="font-bold text-xs sm:text-sm text-slate-800 truncate">${studentName}</span>
        ${grade ? `<span class="text-[10px] bg-teal-100 text-teal-800 px-1.5 py-0.5 rounded font-medium shrink-0">${grade}</span>` : ''}
      </div>
      <div class="flex items-center gap-1 shrink-0">
        <button type="button" class="px-1.5 py-1 bg-white hover:bg-cyan-100 text-slate-600 hover:text-cyan-800 border border-slate-300 rounded text-[11px] transition excel-order-top-btn ${idx === 0 ? 'opacity-30 pointer-events-none' : ''}" data-index="${idx}" title="移至最頂端">
          <i class="fa-solid fa-angles-up"></i>
        </button>
        <button type="button" class="px-1.5 py-1 bg-white hover:bg-cyan-100 text-slate-600 hover:text-cyan-800 border border-slate-300 rounded text-[11px] transition excel-order-up-btn ${idx === 0 ? 'opacity-30 pointer-events-none' : ''}" data-index="${idx}" title="上移一位">
          <i class="fa-solid fa-chevron-up"></i>
        </button>
        <button type="button" class="px-1.5 py-1 bg-white hover:bg-cyan-100 text-slate-600 hover:text-cyan-800 border border-slate-300 rounded text-[11px] transition excel-order-down-btn ${idx === customStudentOrder.length - 1 ? 'opacity-30 pointer-events-none' : ''}" data-index="${idx}" title="下移一位">
          <i class="fa-solid fa-chevron-down"></i>
        </button>
        <button type="button" class="px-1.5 py-1 bg-white hover:bg-cyan-100 text-slate-600 hover:text-cyan-800 border border-slate-300 rounded text-[11px] transition excel-order-bottom-btn ${idx === customStudentOrder.length - 1 ? 'opacity-30 pointer-events-none' : ''}" data-index="${idx}" title="移至最底端">
          <i class="fa-solid fa-angles-down"></i>
        </button>
        <button type="button" class="ml-1 px-2 py-1 bg-rose-600 hover:bg-rose-500 text-white rounded text-[11px] transition excel-order-del-btn" data-index="${idx}" title="從排序名單移除">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>
    `;

    // 拖曳事件
    row.addEventListener('dragstart', (e) => {
      draggedOrderIndex = idx;
      row.classList.add('opacity-50', 'border-cyan-500');
      if (e.dataTransfer) {
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', String(idx));
      }
    });

    row.addEventListener('dragend', () => {
      draggedOrderIndex = null;
      row.classList.remove('opacity-50', 'border-cyan-500');
    });

    row.addEventListener('dragover', (e) => {
      e.preventDefault();
      row.classList.add('ring-2', 'ring-cyan-500');
    });

    row.addEventListener('dragleave', () => {
      row.classList.remove('ring-2', 'ring-cyan-500');
    });

    row.addEventListener('drop', (e) => {
      e.preventDefault();
      row.classList.remove('ring-2', 'ring-cyan-500');
      if (draggedOrderIndex !== null && draggedOrderIndex !== idx) {
        moveStudentOrder(draggedOrderIndex, idx);
      }
    });

    excelOrderListEl.appendChild(row);
  });

  // 順位數字直接輸入
  excelOrderListEl.querySelectorAll('.excel-order-rank-input').forEach(inp => {
    const commitRankChange = (e) => {
      const fromIdx = parseInt(e.target.dataset.index, 10);
      const targetPos = parseInt(e.target.value, 10);
      if (!isNaN(targetPos) && targetPos >= 1) {
        moveStudentOrder(fromIdx, targetPos - 1);
      } else {
        e.target.value = fromIdx + 1;
      }
    };
    inp.addEventListener('change', commitRankChange);
    inp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        commitRankChange(e);
      }
    });
  });

  excelOrderListEl.querySelectorAll('.excel-order-top-btn').forEach(btn => {
    btn.addEventListener('click', () => moveStudentOrder(parseInt(btn.dataset.index, 10), 0));
  });
  excelOrderListEl.querySelectorAll('.excel-order-up-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const i = parseInt(btn.dataset.index, 10);
      moveStudentOrder(i, i - 1);
    });
  });
  excelOrderListEl.querySelectorAll('.excel-order-down-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const i = parseInt(btn.dataset.index, 10);
      moveStudentOrder(i, i + 1);
    });
  });
  excelOrderListEl.querySelectorAll('.excel-order-bottom-btn').forEach(btn => {
    btn.addEventListener('click', () => moveStudentOrder(parseInt(btn.dataset.index, 10), customStudentOrder.length - 1));
  });
  excelOrderListEl.querySelectorAll('.excel-order-del-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const i = parseInt(btn.dataset.index, 10);
      customStudentOrder.splice(i, 1);
      saveCustomStudentOrder(true);
      renderExcelStudentOrderList();
    });
  });
}

function openExcelStudentOrderModal() {
  if (!isAdminLoggedIn) return;
  if (newExcelOrderNameInput) newExcelOrderNameInput.value = '';
  renderExcelStudentOrderList();
  if (excelStudentOrderModal) excelStudentOrderModal.classList.remove('hidden');
  // 開啟時立即向 Firestore 確認同步狀態（若雲端尚未建立則自動上傳本機名單）
  syncExcelOrderNow(false);
}

if (manageExcelOrderBtn) {
  manageExcelOrderBtn.addEventListener('click', openExcelStudentOrderModal);
}
if (openExcelOrderFromStatsBtn) {
  openExcelOrderFromStatsBtn.addEventListener('click', openExcelStudentOrderModal);
}
if (syncOrderFirestoreBtn) {
  syncOrderFirestoreBtn.addEventListener('click', () => syncExcelOrderNow(true));
}
if (closeExcelOrderModalBtn) {
  closeExcelOrderModalBtn.addEventListener('click', () => excelStudentOrderModal.classList.add('hidden'));
}
if (closeExcelOrderBottomBtn) {
  closeExcelOrderBottomBtn.addEventListener('click', async () => {
    await saveCustomStudentOrder(true);
    excelStudentOrderModal.classList.add('hidden');
  });
}

if (addExcelOrderBtn) {
  addExcelOrderBtn.addEventListener('click', () => {
    const raw = toHalfWidth(newExcelOrderNameInput.value);
    if (!raw) {
      alert('請輸入學員姓名！');
      return;
    }
    const names = raw.split('/').map(n => toHalfWidth(n)).filter(Boolean);
    let added = 0;
    names.forEach(n => {
      if (!customStudentOrder.some(existing => toHalfWidth(existing) === n)) {
        customStudentOrder.push(n);
        added++;
      }
    });
    if (added > 0) {
      saveCustomStudentOrder(true);
      renderExcelStudentOrderList();
      newExcelOrderNameInput.value = '';
    } else {
      alert('該學員已在固定排序名單中！');
    }
  });
}

if (newExcelOrderNameInput) {
  newExcelOrderNameInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addExcelOrderBtn.click();
    }
  });
}

if (importOrderFromAllBtn) {
  importOrderFromAllBtn.addEventListener('click', () => {
    const existingSet = new Set(customStudentOrder.map(n => toHalfWidth(n)));
    let addedCount = 0;

    // 1. 先從學員年級總表匯入
    Object.keys(studentGradeMap || {}).forEach(name => {
      const clean = toHalfWidth(name);
      if (clean && !existingSet.has(clean)) {
        customStudentOrder.push(clean);
        existingSet.add(clean);
        addedCount++;
      }
    });

    // 2. 再從目前載入的所有預約紀錄匯入
    Object.values(bookings || {}).forEach(dayData => {
      if (!dayData || !dayData.slots) return;
      Object.values(dayData.slots).forEach(slot => {
        if (slot.type === 'personal' && slot.student) {
          const names = toHalfWidth(slot.student).split('/').map(n => toHalfWidth(n)).filter(Boolean);
          names.forEach(clean => {
            if (!existingSet.has(clean)) {
              customStudentOrder.push(clean);
              existingSet.add(clean);
              addedCount++;
            }
          });
        }
      });
    });

    if (addedCount > 0) {
      saveCustomStudentOrder(true);
      renderExcelStudentOrderList();
      alert(`已成功匯入 ${addedCount} 位新學員至固定排序清單並同步至 Firestore（既有順序保持不變）！`);
    } else {
      alert('所有總表及已載入預約中的學員皆已在排序清單內！');
    }
  });
}

if (sortOrderByGradeBtn) {
  sortOrderByGradeBtn.addEventListener('click', () => {
    if (customStudentOrder.length <= 1) return;
    if (!confirm('確定要將目前清單先依「年級由低到高」重新排列嗎？（之後仍可手動拖曳微調）')) return;
    customStudentOrder.sort((a, b) => {
      const rankA = getGradeRank(getSingleStudentGrade(a, ''));
      const rankB = getGradeRank(getSingleStudentGrade(b, ''));
      if (rankA !== rankB) return rankA - rankB;
      return a.localeCompare(b, 'zh-Hant');
    });
    saveCustomStudentOrder(true);
    renderExcelStudentOrderList();
  });
}

function getCoachOrderRank(coachName) {
  const clean = toHalfWidth(coachName);
  const idx = coachList.findIndex(c => toHalfWidth(c.name) === clean);
  return idx !== -1 ? idx : Number.MAX_SAFE_INTEGER;
}

function buildSortedExcelGroups(targetDates, filterType = null, filterTarget = null, includeZeroStudents = false) {
  let allSlots = [];

  targetDates.forEach(dStr => {
    const dayData = bookings[dStr];
    if (!dayData || !dayData.slots) return;

    Object.keys(dayData.slots).forEach(sKey => {
      const slot = dayData.slots[sKey];
      if (slot.type === 'personal' && slot.student) {
        const rawStudentStr = toHalfWidth(slot.student);
        const hasSlash = rawStudentStr.includes('/');
        const studentList = hasSlash
          ? rawStudentStr.split('/').map(n => toHalfWidth(n)).filter(n => n !== '')
          : [rawStudentStr];
        const is1on2 = hasSlash;
        const coachName = slot.coach || '無';
        const coachObj = getCoachObj(coachName);
        const unitRate = is1on2 ? coachObj.rate2 : coachObj.rate1;

        studentList.forEach(singleStudent => {
          if (filterType && filterTarget) {
            const isMatch =
              (filterType === 'coach' && toHalfWidth(coachName) === toHalfWidth(filterTarget)) ||
              (filterType === 'student' && singleStudent === toHalfWidth(filterTarget));
            if (!isMatch) return;
          }

          const [, tIdx] = sKey.split('_').map(Number);
          const dObj = new Date(dStr);
          const weekDays = ['日', '一', '二', '三', '四', '五', '六'];
          const monthDayStr = `${dObj.getMonth() + 1}/${dObj.getDate()}(${weekDays[dObj.getDay()]})`;
          const timeDisplay = (slot.timeNote && slot.timeNote.trim() !== '')
            ? slot.timeNote.trim()
            : ALL_TIME_SLOTS[tIdx].replace(/\s~\s/g, '-');
          const otherStudents = studentList.filter(n => n !== singleStudent);
          const partnerNote = (is1on2 && otherStudents.length > 0) ? ` (with ${otherStudents.join('/')})` : '';
          const formattedTime = `${monthDayStr} ${timeDisplay}${partnerNote}`;
          const resolvedGrade = getSingleStudentGrade(singleStudent, slot.grade || '');

          allSlots.push({
            date: dStr,
            timeIdx: tIdx,
            student: singleStudent,
            coach: coachName,
            grade: resolvedGrade,
            formattedTime,
            is1on2,
            unitRate
          });
        });
      }
    });
  });

  // 依日期與當天時段先後順序排列，確保填入 Excel 時段格子時完全照時間序
  allSlots.sort((a, b) => {
    const dateDiff = a.date.localeCompare(b.date);
    if (dateDiff !== 0) return dateDiff;
    return (a.timeIdx ?? 0) - (b.timeIdx ?? 0);
  });

  const groupMap = {};
  allSlots.forEach(item => {
    const mapKey = `${item.student}__${item.coach}`;
    if (!groupMap[mapKey]) {
      groupMap[mapKey] = {
        student: item.student,
        coach: item.coach,
        grade: item.grade,
        times: [],
        hr1on1: 0,
        hr1on2: 0,
        totalFee: 0
      };
    }
    if (item.grade && !groupMap[mapKey].grade) {
      groupMap[mapKey].grade = item.grade;
    }
    groupMap[mapKey].times.push(item.formattedTime);
    if (item.is1on2) {
      groupMap[mapKey].hr1on2 += 1;
    } else {
      groupMap[mapKey].hr1on1 += 1;
    }
    groupMap[mapKey].totalFee += item.unitRate;
  });

  // 若啟用「包含固定名單中無預約學員」，補入該區間尚無紀錄的固定名單學員（時數與費用填 0）
  if (includeZeroStudents && !filterType && customStudentOrder.length > 0) {
    const activeStudentSet = new Set(Object.values(groupMap).map(g => toHalfWidth(g.student)));
    customStudentOrder.forEach(orderedName => {
      const cleanName = toHalfWidth(orderedName);
      if (cleanName && !activeStudentSet.has(cleanName)) {
        groupMap[`${cleanName}__`] = {
          student: cleanName,
          coach: '',
          grade: getSingleStudentGrade(cleanName, ''),
          times: [],
          hr1on1: 0,
          hr1on2: 0,
          totalFee: 0
        };
      }
    });
  }

  // 優先依照管理者設定的固定順序 (customStudentOrder) 排序；
  // 若有尚未列入固定名單的新學員，則排在固定名單之後（依年級與姓名排序）
  return Object.values(groupMap).sort((a, b) => {
    const customRankA = getStudentCustomRank(a.student);
    const customRankB = getStudentCustomRank(b.student);
    if (customRankA !== customRankB) return customRankA - customRankB;

    if (customRankA === Number.MAX_SAFE_INTEGER && customRankB === Number.MAX_SAFE_INTEGER) {
      const gradeRankA = getGradeRank(a.grade);
      const gradeRankB = getGradeRank(b.grade);
      if (gradeRankA !== gradeRankB) return gradeRankA - gradeRankB;
      const nameDiff = a.student.localeCompare(b.student, 'zh-Hant');
      if (nameDiff !== 0) return nameDiff;
    }

    // 同一位學員若有多位教練，依教練清單順序排列
    const coachRankA = getCoachOrderRank(a.coach);
    const coachRankB = getCoachOrderRank(b.coach);
    if (coachRankA !== coachRankB) return coachRankA - coachRankB;
    return a.coach.localeCompare(b.coach, 'zh-Hant');
  });
}

function downloadExcelWorkbook(sortedGroups, titleRowText, sheetName, fileName) {
  // 動態計算所需「訓練時間」欄數：至少保留 6 格，若任一學員超過 6 格則自動擴充至最大時段數，完整保留所有時段！
  const maxTimeCols = Math.max(6, ...sortedGroups.map(g => g.times.length));

  const headerRow = [null, '姓名', '訓練時間'];
  for (let i = 1; i < maxTimeCols; i++) {
    headerRow.push(null);
  }
  headerRow.push('一對一（hr）', '一對二（hr）', '費用', '教練');

  const excelRows = [
    [null, '請教練或家長溝通好，自行登記個練訓練時間，並由雙方確認訓練時間、費用無誤後，於每月1日晚上21：00前停止登記前一個月的時數。'],
    [null, '麻煩大家務必配合，再次感謝協助每個月協助場地紀錄表的前會長 信維爸爸、每月協助登記及帳務處理的姜宸媽媽、峻誠媽媽，辛苦了。'],
    [null, null],
    [null, null],
    [null, titleRowText],
    headerRow
  ];

  sortedGroups.forEach(sData => {
    const rowData = [null, sData.student];
    for (let i = 0; i < maxTimeCols; i++) {
      rowData.push(sData.times[i] || null);
    }
    rowData.push(sData.hr1on1 > 0 ? sData.hr1on1 : (sData.times.length === 0 ? 0 : null));
    rowData.push(sData.hr1on2 > 0 ? sData.hr1on2 : (sData.times.length === 0 ? 0 : null));
    rowData.push(sData.totalFee);
    rowData.push(sData.coach || null);
    excelRows.push(rowData);
  });

  const ws = XLSX.utils.aoa_to_sheet(excelRows);

  // 合併「訓練時間」標題儲存格，使其完整橫跨所有時段欄位（即使超過 6 格也完整對齊）
  const lastTimeColIdx = 2 + maxTimeCols - 1;
  ws['!merges'] = [
    { s: { r: 5, c: 2 }, e: { r: 5, c: lastTimeColIdx } }
  ];

  const colsConfig = [
    { wch: 3 },
    { wch: 12 }
  ];
  for (let i = 0; i < maxTimeCols; i++) {
    colsConfig.push({ wch: 26 });
  }
  colsConfig.push(
    { wch: 14 },
    { wch: 14 },
    { wch: 12 },
    { wch: 12 }
  );
  ws['!cols'] = colsConfig;

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, sheetName);
  XLSX.writeFile(wb, fileName);
}

// 匯出當前篩選對象報表
exportExcelBtn.addEventListener('click', async () => {
  const range = statsRangeSelect.value;
  const targetDates = getStatsTargetDates();

  if (targetDates.length > 0) {
    statsLoadingOverlay.classList.remove('hidden');
    await fetchMissingDatesData(targetDates);
    statsLoadingOverlay.classList.add('hidden');
  }

  const type = statsTypeSelect.value;
  const target = statsTargetSelect.value;
  const sortedGroups = buildSortedExcelGroups(targetDates, type, target, false);

  if (sortedGroups.length === 0) {
    alert('目前無符合條件的個練統計紀錄可供匯出！');
    return;
  }

  const activeSingleDate = statsSingleDateInput.value || currentDate;
  const dateTitleStr = range === 'custom'
    ? `${statsStartDateInput.value} ~ ${statsEndDateInput.value}`
    : activeSingleDate;
  const fileDateSuffix = range === 'custom'
    ? `${statsStartDateInput.value}_${statsEndDateInput.value}`
    : activeSingleDate;

  downloadExcelWorkbook(
    sortedGroups,
    dateTitleStr,
    '個練統計表',
    `個練統計表_${target}_${fileDateSuffix}.xlsx`
  );
});

// 匯出全體學員總表
exportAllStudentsExcelBtn.addEventListener('click', async () => {
  const range = statsRangeSelect.value;
  const targetDates = getStatsTargetDates();

  if (targetDates.length > 0) {
    statsLoadingOverlay.classList.remove('hidden');
    await fetchMissingDatesData(targetDates);
    statsLoadingOverlay.classList.add('hidden');
  }

  const includeZero = !!(excelIncludeZeroStudentsCheckbox && excelIncludeZeroStudentsCheckbox.checked);
  const sortedGroups = buildSortedExcelGroups(targetDates, null, null, includeZero);

  if (sortedGroups.length === 0) {
    alert('選取的時間區間內查無任何個練學員紀錄！');
    return;
  }

  const activeSingleDate = statsSingleDateInput.value || currentDate;
  const dateRangeLabel = range === 'custom'
    ? `${statsStartDateInput.value} ~ ${statsEndDateInput.value}`
    : `當日 (${activeSingleDate})`;
  const fileDateSuffix = range === 'custom'
    ? `${statsStartDateInput.value}_${statsEndDateInput.value}`
    : activeSingleDate;

  downloadExcelWorkbook(
    sortedGroups,
    `羽球隊個人練習總表 (${dateRangeLabel})`,
    '全體學員總表',
    `全體學員個練總表_${fileDateSuffix}.xlsx`
  );
});
