// ==========================================
// 集中管理所有 Modal 彈出視窗模板（於 state.js 前載入）
// ==========================================
document.getElementById('modals-root').innerHTML = `
  <!-- 公開公告視窗 -->
  <div id="public-announcement-modal" class="hidden fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-3 sm:p-4">
    <div class="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
      <div class="p-4 sm:p-5 bg-gradient-to-r from-sky-800 via-indigo-900 to-emerald-900 text-white flex items-center justify-between shrink-0">
        <div class="flex items-center gap-3 min-w-0">
          <div id="modal-announcement-sticker" class="text-3xl sm:text-4xl bg-white/15 p-2 rounded-xl border border-white/20 shadow-inner sticker-bounce shrink-0">🏸</div>
          <div class="min-w-0">
            <span class="inline-block text-[10px] font-black uppercase tracking-wider bg-amber-400 text-slate-950 px-2 py-0.5 rounded mb-1">球隊公告 & 教練資訊</span>
            <h3 id="modal-announcement-title" class="font-black text-base sm:text-lg leading-snug text-white">歡迎來到羽球場預約統計系統！</h3>
          </div>
        </div>
        <button id="close-public-announcement-btn" class="text-slate-200 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition shrink-0">
          <i class="fa-solid fa-xmark text-xl"></i>
        </button>
      </div>

      <div class="p-4 sm:p-5 space-y-4 overflow-y-auto flex-1 bg-slate-50">
        <div id="modal-countdown-card" class="bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 rounded-xl p-3.5 shadow-md border border-amber-300 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div class="flex items-center gap-2 font-black text-xs sm:text-sm">
            <span class="text-xl">⏳</span>
            <span id="modal-countdown-title">距離下次重要活動倒數</span>
          </div>
          <div id="modal-countdown-timer" class="bg-slate-950 text-amber-300 font-mono font-black text-sm sm:text-base px-3 py-1 rounded-lg tracking-wider shadow-inner">
            -- 天 -- 時 -- 分 -- 秒
          </div>
        </div>

        <div class="bg-white rounded-xl p-4 border border-slate-200 shadow-sm space-y-3">
          <div class="flex items-center justify-between border-b border-slate-100 pb-2">
            <span class="text-xs font-extrabold text-sky-800 flex items-center gap-1.5">
              <i class="fa-solid fa-message"></i> 公告內容說明
            </span>
            <span id="modal-announcement-updated" class="text-[11px] text-slate-400 font-mono"></span>
          </div>
          <div id="modal-announcement-content-layout" class="flex flex-col gap-3">
            <div id="modal-announcement-body" class="text-slate-700 leading-relaxed whitespace-pre-line break-words flex-1 min-w-0"></div>
            <div id="modal-announcement-image-wrap" class="hidden shrink-0 max-w-full">
              <img id="modal-announcement-image" src="" alt="公告貼圖" class="rounded-lg border border-slate-200 object-contain shadow-sm max-w-full h-auto">
            </div>
          </div>
        </div>

        <div id="modal-coach-intro-section" class="space-y-2.5">
          <div class="flex items-center justify-between">
            <h4 class="text-xs sm:text-sm font-black text-slate-800 flex items-center gap-1.5">
              <i class="fa-solid fa-medal text-amber-500"></i> 教練團簡介
            </h4>
            <span class="text-[11px] text-slate-500">專業個別指導・歡迎預約諮詢</span>
          </div>
          <div id="modal-coach-cards-grid" class="grid grid-cols-1 sm:grid-cols-2 gap-2.5"></div>
        </div>
      </div>

      <div class="p-3.5 bg-white border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 shrink-0">
        <label class="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer select-none hover:text-slate-950">
          <input type="checkbox" id="dont-show-same-ann-checkbox" class="w-4 h-4 accent-emerald-600 rounded cursor-pointer">
          <span>下次開啟不再自動顯示此則公告 <span class="text-[11px] font-normal text-slate-400">(若有新公告會再次提醒)</span></span>
        </label>
        <button id="confirm-public-announcement-btn" class="w-full sm:w-auto px-5 py-2 bg-emerald-700 hover:bg-emerald-600 text-white rounded-xl text-xs sm:text-sm font-bold shadow transition shrink-0">
          我知道了，進入預約表
        </button>
      </div>
    </div>
  </div>

  <!-- 管理者專屬：公告系統與倒數計時器設定 Modal -->
  <div id="board-manage-modal" class="hidden fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-3 sm:p-4">
    <div class="bg-white rounded-xl shadow-xl border border-slate-200 w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
      <div class="p-4 bg-sky-800 text-white flex items-center justify-between shrink-0">
        <h3 class="font-bold text-sm flex items-center gap-2">
          <i class="fa-solid fa-bullhorn"></i>
          <span>管理者設定：公告系統（貼圖 / 教練簡介）與倒數計時器</span>
        </h3>
        <button id="close-board-manage-btn" class="text-sky-200 hover:text-white">
          <i class="fa-solid fa-xmark text-lg"></i>
        </button>
      </div>

      <div class="p-4 space-y-5 overflow-y-auto flex-1">
        <div class="bg-amber-50/70 border border-amber-200 rounded-xl p-3.5 space-y-3">
          <div class="flex items-center justify-between">
            <h4 class="font-black text-xs sm:text-sm text-amber-900 flex items-center gap-1.5">
              <i class="fa-solid fa-hourglass-half text-amber-600"></i> 1. 倒數計時器設定
            </h4>
            <label class="flex items-center gap-1.5 text-xs font-bold text-amber-900 cursor-pointer">
              <input type="checkbox" id="admin-countdown-enabled" class="w-4 h-4 accent-amber-600 rounded">
              <span>啟用倒數計時器</span>
            </label>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">倒數事件標題</label>
              <input type="text" id="admin-countdown-title" placeholder="例如：距離 115年縣長盃羽球賽" class="w-full text-xs p-2 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-amber-500">
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">目標日期與時間</label>
              <input type="datetime-local" id="admin-countdown-datetime" class="w-full text-xs p-2 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-amber-500 font-mono">
            </div>
          </div>

          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">倒數結束後顯示文字</label>
            <input type="text" id="admin-countdown-endmsg" placeholder="例如：🎉 活動已正式開始，大家加油！" class="w-full text-xs p-2 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-amber-500">
          </div>
        </div>

        <div class="bg-sky-50/70 border border-sky-200 rounded-xl p-3.5 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h4 class="font-black text-xs sm:text-sm text-sky-900 flex items-center gap-1.5">
              <i class="fa-solid fa-note-sticky text-sky-600"></i> 2. 公告內容與貼圖設定
            </h4>
            <div class="flex items-center gap-3">
              <label class="flex items-center gap-1.5 text-xs font-bold text-sky-900 cursor-pointer">
                <input type="checkbox" id="admin-ann-enabled" class="w-4 h-4 accent-sky-600 rounded">
                <span>顯示頂部公告列</span>
              </label>
              <label class="flex items-center gap-1.5 text-xs font-bold text-indigo-900 cursor-pointer">
                <input type="checkbox" id="admin-ann-autopopup" class="w-4 h-4 accent-indigo-600 rounded">
                <span>開啟網頁自動彈出視窗</span>
              </label>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">主視覺貼圖</label>
              <input type="text" id="admin-ann-sticker" value="🏸" class="w-full text-center text-lg p-1.5 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-sky-500">
            </div>
            <div class="sm:col-span-3">
              <label class="block text-xs font-bold text-slate-700 mb-1">公告主標題</label>
              <input type="text" id="admin-ann-title" placeholder="輸入公告標題..." class="w-full text-xs p-2 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-sky-500 font-bold">
            </div>
          </div>

          <div>
            <label class="block text-[11px] font-bold text-slate-600 mb-1">點選貼圖（可設為主貼圖或插入內文）：</label>
            <div id="sticker-picker-grid" class="flex flex-wrap gap-1.5 bg-white p-2 rounded-lg border border-slate-200"></div>
          </div>

          <div class="space-y-1.5">
            <label class="block text-xs font-bold text-slate-700">
              公告詳細內文 <span class="text-[11px] text-slate-400 font-normal">(可調整整段或反白選取局部文字的大小與顏色)</span>
            </label>

            <div class="flex flex-wrap items-center gap-1.5 bg-white p-2 rounded-t-lg border border-b-0 border-slate-300 text-xs">
              <div class="flex items-center gap-1 bg-slate-50 px-1.5 py-1 rounded border border-slate-200">
                <i class="fa-solid fa-text-height text-slate-500 text-[11px]"></i>
                <select id="ann-font-size-select" class="bg-transparent text-xs font-bold text-slate-700 focus:outline-none cursor-pointer">
                  <option value="12px">12px (小)</option>
                  <option value="14px" selected>14px (標準)</option>
                  <option value="16px">16px (中大)</option>
                  <option value="18px">18px (大)</option>
                  <option value="22px">22px (特大)</option>
                  <option value="26px">26px (醒目標題)</option>
                </select>
              </div>

              <div class="flex items-center gap-1 bg-slate-50 px-1.5 py-1 rounded border border-slate-200">
                <span class="text-[11px] font-bold text-slate-500 mr-0.5">字色:</span>
                <button type="button" class="ann-color-swatch w-4 h-4 rounded-full border border-slate-300 shadow-sm hover:scale-110 transition" style="background:#334155" data-color="#334155"></button>
                <button type="button" class="ann-color-swatch w-4 h-4 rounded-full border border-slate-300 shadow-sm hover:scale-110 transition" style="background:#dc2626" data-color="#dc2626"></button>
                <button type="button" class="ann-color-swatch w-4 h-4 rounded-full border border-slate-300 shadow-sm hover:scale-110 transition" style="background:#ea580c" data-color="#ea580c"></button>
                <button type="button" class="ann-color-swatch w-4 h-4 rounded-full border border-slate-300 shadow-sm hover:scale-110 transition" style="background:#ca8a04" data-color="#ca8a04"></button>
                <button type="button" class="ann-color-swatch w-4 h-4 rounded-full border border-slate-300 shadow-sm hover:scale-110 transition" style="background:#059669" data-color="#059669"></button>
                <button type="button" class="ann-color-swatch w-4 h-4 rounded-full border border-slate-300 shadow-sm hover:scale-110 transition" style="background:#2563eb" data-color="#2563eb"></button>
                <button type="button" class="ann-color-swatch w-4 h-4 rounded-full border border-slate-300 shadow-sm hover:scale-110 transition" style="background:#7c3aed" data-color="#7c3aed"></button>
                <label class="cursor-pointer flex items-center ml-0.5 text-[11px] text-sky-700 font-bold hover:text-sky-900">
                  <i class="fa-solid fa-palette"></i>
                  <input type="color" id="ann-custom-color-picker" value="#334155" class="w-0 h-0 opacity-0 absolute">
                </label>
              </div>

              <div class="flex items-center gap-1">
                <button type="button" id="ann-bold-btn" class="px-2 py-1 bg-slate-50 hover:bg-sky-100 border border-slate-200 rounded font-black text-slate-700 transition">B</button>
                <button type="button" id="ann-underline-btn" class="px-2 py-1 bg-slate-50 hover:bg-sky-100 border border-slate-200 rounded underline text-slate-700 transition">U</button>
                <button type="button" id="ann-highlight-btn" class="px-2 py-1 bg-amber-100 hover:bg-amber-200 border border-amber-300 rounded font-bold text-amber-900 transition"><i class="fa-solid fa-highlighter text-[11px]"></i></button>
                <button type="button" id="ann-clear-format-btn" class="px-2 py-1 bg-slate-50 hover:bg-rose-100 border border-slate-200 rounded text-slate-600 hover:text-rose-700 transition"><i class="fa-solid fa-eraser text-[11px]"></i></button>
              </div>
            </div>

            <div id="admin-ann-content-editor" contenteditable="true" data-placeholder="輸入公告說明文字..." class="w-full p-2.5 bg-white border border-slate-300 rounded-b-lg focus:outline-none focus:ring-2 focus:ring-sky-500 leading-relaxed whitespace-pre-wrap" style="font-size: 14px; color: #334155;"></div>
          </div>

          <div class="space-y-2.5 pt-1 border-t border-sky-200/80">
            <label class="block text-xs font-bold text-slate-700">附加貼圖 / 海報圖片 <span class="text-slate-400 font-normal">(選填)</span></label>
            <div class="flex flex-wrap items-center gap-2">
              <label class="cursor-pointer bg-sky-600 hover:bg-sky-500 text-white font-bold px-3 py-1.5 rounded-lg text-xs transition shadow-sm flex items-center gap-1.5 shrink-0">
                <i class="fa-solid fa-folder-open"></i><span>選擇本機圖片檔案</span>
                <input type="file" id="admin-ann-image-file" accept="image/*" class="hidden">
              </label>
              <span id="admin-ann-file-status" class="text-[11px] text-slate-500 truncate max-w-[240px]">尚未選擇本機檔案</span>
              <button type="button" id="admin-ann-clear-image-btn" class="hidden text-xs bg-rose-100 hover:bg-rose-200 text-rose-700 font-bold px-2.5 py-1 rounded-lg transition shrink-0">
                <i class="fa-solid fa-trash-can mr-1"></i>移除圖片
              </button>
            </div>
            <input type="text" id="admin-ann-image-url" placeholder="或貼上外部圖片網址 (https://...)" class="w-full text-xs p-2 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-sky-500 font-mono">
            
            <div id="admin-ann-image-preview-wrap" class="hidden bg-white p-3 rounded-xl border border-slate-200 space-y-3 shadow-inner">
              <div class="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100 text-xs">
                <div class="flex flex-wrap items-center gap-1">
                  <span class="font-bold text-slate-700 mr-1"><i class="fa-solid fa-table-columns text-sky-600 mr-1"></i>圖文排版:</span>
                  <button type="button" class="ann-layout-btn px-2 py-1 rounded border text-[11px] font-bold transition" data-layout="bottom"><i class="fa-solid fa-arrow-down mr-0.5"></i>圖在下方</button>
                  <button type="button" class="ann-layout-btn px-2 py-1 rounded border text-[11px] font-bold transition" data-layout="top"><i class="fa-solid fa-arrow-up mr-0.5"></i>圖在上方</button>
                  <button type="button" class="ann-layout-btn px-2 py-1 rounded border text-[11px] font-bold transition" data-layout="left"><i class="fa-solid fa-arrow-left mr-0.5"></i>圖左文右</button>
                  <button type="button" class="ann-layout-btn px-2 py-1 rounded border text-[11px] font-bold transition" data-layout="right"><i class="fa-solid fa-arrow-right mr-0.5"></i>文左圖右</button>
                </div>

                <div id="ann-align-controls" class="flex items-center gap-1">
                  <span class="text-[11px] text-slate-500">對齊:</span>
                  <button type="button" class="ann-align-btn px-2 py-1 rounded border text-[11px] font-bold transition" data-align="left"><i class="fa-solid fa-align-left"></i></button>
                  <button type="button" class="ann-align-btn px-2 py-1 rounded border text-[11px] font-bold transition" data-align="center"><i class="fa-solid fa-align-center"></i></button>
                  <button type="button" class="ann-align-btn px-2 py-1 rounded border text-[11px] font-bold transition" data-align="right"><i class="fa-solid fa-align-right"></i></button>
                </div>
              </div>

              <div class="flex flex-wrap items-center gap-2 text-xs bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-200">
                <span class="font-bold text-slate-700 shrink-0"><i class="fa-solid fa-up-right-and-down-left-from-center text-sky-600 mr-1"></i>拖拉或滑桿調整大小:</span>
                <input type="range" id="admin-ann-img-width-slider" min="80" max="560" value="240" class="flex-1 min-w-[100px] accent-sky-600 cursor-pointer">
                <span id="admin-ann-img-size-badge" class="font-mono font-bold text-sky-800 bg-sky-100 px-2 py-0.5 rounded text-[11px] shrink-0">240 px</span>
                <button type="button" id="admin-ann-img-reset-size-btn" class="text-[11px] bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 px-2 py-0.5 rounded font-bold transition shrink-0">重設大小</button>
              </div>

              <div id="admin-ann-preview-stage" class="bg-slate-100/80 border border-dashed border-slate-300 rounded-lg p-3 overflow-x-auto flex justify-center">
                <div id="admin-ann-resizable-box" class="relative inline-block border-2 border-sky-500/80 rounded-lg bg-white shadow-sm select-none" style="width: 240px; max-width: 100%;">
                  <img id="admin-ann-image-preview" src="" alt="圖片預覽" class="w-full h-auto rounded-md block pointer-events-none">
                  <div id="admin-ann-resize-handle-e" class="resize-handle-e"></div>
                  <div id="admin-ann-resize-handle-se" class="resize-handle-se">
                    <i class="fa-solid fa-up-right-and-down-left-from-center text-[8px] text-white"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="bg-emerald-50/70 border border-emerald-200 rounded-xl p-3.5 space-y-3">
          <div class="flex items-center justify-between">
            <h4 class="font-black text-xs sm:text-sm text-emerald-900 flex items-center gap-1.5">
              <i class="fa-solid fa-medal text-emerald-600"></i> 3. 公告內「教練團簡介」設定
            </h4>
            <label class="flex items-center gap-1.5 text-xs font-bold text-emerald-900 cursor-pointer">
              <input type="checkbox" id="admin-ann-show-coaches" class="w-4 h-4 accent-emerald-600 rounded">
              <span>在公告中展示教練簡介</span>
            </label>
          </div>
          <div id="admin-coach-profiles-list" class="space-y-2.5"></div>
        </div>
      </div>

      <div class="p-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-2 shrink-0">
        <button type="button" id="cancel-board-manage-btn" class="px-3.5 py-1.5 border border-slate-300 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-100">取消</button>
        <button type="button" id="save-board-manage-btn" class="px-4 py-1.5 bg-sky-700 hover:bg-sky-600 text-white rounded-lg text-xs font-bold shadow transition flex items-center gap-1.5">
          <i class="fa-solid fa-floppy-disk"></i> 儲存並立即發布
        </button>
      </div>
    </div>
  </div>

  <!-- 預約詳情 / 新增 Modal -->
  <div id="booking-modal" class="hidden fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
    <div class="bg-white rounded-xl shadow-xl border border-slate-200 w-full max-w-md overflow-hidden">
      <div class="p-4 bg-emerald-800 text-white flex items-center justify-between">
        <h3 class="font-bold text-sm flex items-center gap-2">
          <i class="fa-solid fa-calendar-check"></i><span id="modal-title">預約詳情</span>
        </h3>
        <button id="close-modal-btn" class="text-emerald-200 hover:text-white"><i class="fa-solid fa-xmark text-lg"></i></button>
      </div>

      <div class="p-5 space-y-4">
        <div id="modal-slots-summary" class="bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs text-slate-600 font-mono max-h-24 overflow-y-auto"></div>

        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">預約類型</label>
          <div class="grid grid-cols-3 gap-1.5">
            <button type="button" id="type-personal-btn" class="py-1.5 px-2 border border-emerald-600 bg-emerald-50 text-emerald-700 rounded-lg text-xs font-medium text-center transition">個人練習</button>
            <button type="button" id="type-club-btn" class="py-1.5 px-2 border border-slate-300 bg-white text-slate-600 rounded-lg text-xs font-medium text-center transition hover:bg-slate-50">社團包場</button>
            <button type="button" id="type-other-btn" class="py-1.5 px-2 border border-slate-300 bg-white text-slate-600 rounded-lg text-xs font-medium text-center transition hover:bg-slate-50">其他用途</button>
          </div>
        </div>

        <div id="personal-fields" class="space-y-3">
          <div>
            <label class="block text-xs font-semibold text-slate-700 mb-1">
              學員姓名 <span class="text-rose-500">*</span>
              <span class="text-[10px] text-amber-700 font-normal ml-1">(1對2合練請用斜線分隔，如：以家/非非)</span>
            </label>
            <input type="text" id="input-student" placeholder="例如：以家/非非 或 峻誠" class="w-full text-xs p-2 bg-slate-50 border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-emerald-500">
            <div id="auto-grade-preview" class="hidden mt-1.5 text-[11px] px-2 py-1 rounded bg-teal-50 border border-teal-200 text-teal-800 flex items-center justify-between">
              <span id="auto-grade-preview-text"></span>
              <button type="button" id="quick-open-grade-master-btn" class="text-[10px] underline font-bold text-teal-700 hover:text-teal-900 ml-2 shrink-0">設定總表</button>
            </div>
          </div>

          <div>
            <label class="block text-xs font-semibold text-slate-700 mb-1 flex items-center justify-between">
              <span>指導教練</span><span class="text-[10px] text-slate-400 font-normal">可從清單選取或新增</span>
            </label>
            <select id="select-coach" class="w-full text-xs p-2 bg-slate-50 border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-emerald-500">
              <option value="">-- 無指定教練 --</option>
            </select>
          </div>

          <div>
            <label class="block text-xs font-semibold text-slate-700 mb-1">精確時間備註 <span class="text-slate-400 font-normal">(選填)</span></label>
            <input type="text" id="input-time-note" placeholder="例如：18:20-19:20" class="w-full text-xs p-2 bg-slate-50 border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-emerald-500">
          </div>
        </div>

        <div id="club-fields" class="hidden">
          <p class="text-xs text-amber-700 bg-amber-50 p-2.5 rounded-md border border-amber-200">選取時段將標記為「社團包場」，適用於團體活動或社團包場。</p>
        </div>

        <div id="other-fields" class="hidden space-y-3">
          <p class="text-xs text-purple-700 bg-purple-50 p-2.5 rounded-md border border-purple-200">選取時段將標記為「其他用途」，預約後將以紫色呈顯。</p>
          <div>
            <label class="block text-xs font-semibold text-slate-700 mb-1">用途備註 / 活動名稱 <span class="text-rose-500">*</span></label>
            <input type="text" id="input-other-note" placeholder="例如：比賽場地佈置、保養清潔、裁判講習..." class="w-full text-xs p-2 bg-slate-50 border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-purple-500">
          </div>
        </div>
      </div>

      <div class="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
        <button id="delete-booking-btn" class="hidden text-xs text-rose-600 hover:text-rose-700 font-medium flex items-center gap-1">
          <i class="fa-solid fa-trash-can"></i> 取消此預約
        </button>
        <div class="flex gap-2 ml-auto">
          <button id="cancel-modal-action" class="px-3 py-1.5 border border-slate-300 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-100">關閉</button>
          <button id="save-booking-btn" class="px-4 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg text-xs font-medium shadow transition">確認儲存</button>
        </div>
      </div>
    </div>
  </div>

  <!-- 學員年級總表 Modal -->
  <div id="student-grade-modal" class="hidden fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
    <div class="bg-white rounded-xl shadow-xl border border-slate-200 w-full max-w-lg overflow-hidden flex flex-col max-h-[85vh]">
      <div class="p-4 bg-teal-800 text-white flex items-center justify-between shrink-0">
        <h3 class="font-bold text-sm text-white flex items-center gap-1.5">
          <i class="fa-solid fa-graduation-cap"></i><span>學員年級總表管理 (自動帶入預約與報表)</span>
        </h3>
        <button id="close-student-grade-modal-btn" class="text-teal-200 hover:text-white"><i class="fa-solid fa-xmark text-base"></i></button>
      </div>

      <div class="p-4 space-y-3 flex-1 overflow-y-auto">
        <div class="bg-teal-50 border border-teal-200 rounded-lg p-2.5 text-[11px] text-teal-900 flex flex-wrap items-center justify-between gap-2">
          <span>設定好學員年級後，每次預約（含快速文字預約）與匯出報表將自動帶入年級。</span>
          <button type="button" id="import-students-from-bookings-btn" class="bg-teal-700 hover:bg-teal-600 text-white font-bold px-2.5 py-1 rounded text-[11px] transition shadow-sm shrink-0">
            <i class="fa-solid fa-file-import mr-1"></i>從現有預約匯入學員
          </button>
        </div>

        <div class="flex gap-2">
          <input type="text" id="student-grade-search" placeholder="搜尋學員姓名..." class="flex-1 text-xs p-2 bg-slate-50 border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-teal-500">
          <select id="student-grade-filter" class="text-xs p-2 bg-slate-50 border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-teal-500 font-medium">
            <option value="ALL">全部年級</option>
            <option value="UNSET">尚未設定年級</option>
            <option value="幼兒園">幼兒園</option>
            <option value="一年級">一年級</option>
            <option value="二年級">二年級</option>
            <option value="三年級">三年級</option>
            <option value="四年級">四年級</option>
            <option value="五年級">五年級</option>
            <option value="六年級">六年級</option>
            <option value="國中">國中</option>
          </select>
        </div>

        <div class="space-y-2" id="student-grade-list"></div>
      </div>

      <div class="p-3 bg-slate-50 border-t flex gap-2 items-center shrink-0">
        <input type="text" id="new-student-grade-name" placeholder="輸入學員姓名..." class="flex-1 text-xs p-2 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-teal-500">
        <select id="new-student-grade-select" class="text-xs p-2 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-teal-500 font-medium">
          <option value="幼兒園">幼兒園</option>
          <option value="一年級">一年級 (小一)</option>
          <option value="二年級">二年級 (小二)</option>
          <option value="三年級" selected>三年級 (小三)</option>
          <option value="四年級">四年級 (小四)</option>
          <option value="五年級">五年級 (小五)</option>
          <option value="六年級">六年級 (小六)</option>
          <option value="國中">國中</option>
        </select>
        <button id="add-student-grade-btn" class="px-3.5 py-2 bg-teal-700 hover:bg-teal-600 text-white rounded-md text-xs font-bold transition shadow shrink-0">新增至總表</button>
      </div>
    </div>
  </div>

  <!-- 快速文字預約 Modal -->
  <div id="quick-parse-modal" class="hidden fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
    <div class="bg-white rounded-xl shadow-xl border border-slate-200 w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
      <div class="p-4 bg-fuchsia-800 text-white flex items-center justify-between shrink-0">
        <h3 class="font-bold text-sm flex items-center gap-2">
          <i class="fa-solid fa-wand-magic-sparkles"></i><span>管理者特殊欄位：快速文字自動預約 / 取消</span>
        </h3>
        <button id="close-quick-parse-btn" class="text-fuchsia-200 hover:text-white"><i class="fa-solid fa-xmark text-lg"></i></button>
      </div>

      <div class="p-4 space-y-3 flex-1 overflow-y-auto">
        <div class="bg-fuchsia-50 border border-fuchsia-200 rounded-lg p-3 text-xs text-fuchsia-950 space-y-1.5">
          <div class="flex items-center justify-between">
            <span class="font-bold text-fuchsia-800"><i class="fa-solid fa-circle-info mr-1"></i>輸入格式說明（支援一次貼上多筆）：</span>
            <button type="button" id="fill-quick-example-btn" class="text-[11px] bg-fuchsia-200 hover:bg-fuchsia-300 text-fuchsia-900 font-bold px-2 py-0.5 rounded transition">填入範例文字</button>
          </div>
          <pre class="bg-white/90 p-2 rounded border border-fuchsia-200 font-mono text-xs text-slate-700 leading-relaxed select-all">冬孜(張教練)
11/14(六) 14:00-15:00(新增)</pre>
          <ul class="text-[11px] text-slate-600 list-disc pl-4 space-y-0.5">
            <li>第一行填寫 <b>選手姓名(教練名)</b>，支援 1對2 合練如 <code>以家/非非(彭教練)</code>，年級將自動由總表帶入。</li>
            <li>第二行（可多行）填寫 <b>日期(星期) 時間(新增 或 取消)</b>，省略 <code>(新增)</code> 亦預設為新增預約。</li>
            <li>支援全形文字、全形括號與任意空白，系統會自動轉為半形比對，避免重複預約。</li>
          </ul>
        </div>

        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">請貼上預約文字內容：</label>
          <textarea id="quick-parse-textarea" rows="6" placeholder="瑀珊（張教練）&#10;11/7 （六）07:00-08:00&#10;11/14 (六) 07:00-08:00&#10;11/21 (六) 07:00-08:00 (新增)" class="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-fuchsia-500 font-mono leading-relaxed"></textarea>
        </div>

        <div id="quick-parse-result" class="hidden space-y-1.5 text-xs bg-slate-50 p-2.5 rounded-lg border border-slate-200 max-h-40 overflow-y-auto"></div>
      </div>

      <div class="p-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-2 shrink-0">
        <button type="button" id="clear-quick-parse-btn" class="px-3 py-1.5 border border-slate-300 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-100">清空內容</button>
        <div class="flex gap-2">
          <button type="button" id="cancel-quick-parse-btn" class="px-3 py-1.5 border border-slate-300 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-100">關閉</button>
          <button type="button" id="submit-quick-parse-btn" class="px-4 py-1.5 bg-fuchsia-700 hover:bg-fuchsia-600 text-white rounded-lg text-xs font-bold shadow transition flex items-center gap-1.5">
            <i class="fa-solid fa-bolt"></i> 執行自動預約 / 取消
          </button>
        </div>
      </div>
    </div>
  </div>

  <!-- 管理員登入 Modal -->
  <div id="login-modal" class="hidden fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
    <div class="bg-white rounded-xl shadow-xl border border-slate-200 w-full max-w-xs overflow-hidden p-5 space-y-4">
      <div class="flex items-center justify-between border-b pb-2">
        <h3 class="font-bold text-sm text-slate-800 flex items-center gap-1.5"><i class="fa-solid fa-lock text-indigo-600"></i> 管理員登入</h3>
        <button id="close-login-btn" class="text-slate-400 hover:text-slate-600"><i class="fa-solid fa-xmark text-base"></i></button>
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">請輸入管理密碼</label>
        <input type="password" id="admin-password-input" placeholder="請輸入密碼" class="w-full text-xs p-2 bg-slate-50 border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-indigo-500">
      </div>
      <div class="flex justify-end gap-2 pt-2">
        <button id="submit-login-btn" class="w-full py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-medium transition shadow">登入系統</button>
      </div>
    </div>
  </div>

  <!-- 教練管理 Modal -->
  <div id="coach-manage-modal" class="hidden fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
    <div class="bg-white rounded-xl shadow-xl border border-slate-200 w-full max-w-lg overflow-hidden flex flex-col max-h-[85vh]">
      <div class="p-4 bg-indigo-800 text-white flex items-center justify-between shrink-0">
        <h3 class="font-bold text-sm text-white flex items-center gap-1.5"><i class="fa-solid fa-user-gear"></i> 教練與專屬費率管理</h3>
        <button id="close-coach-modal-btn" class="text-indigo-200 hover:text-white"><i class="fa-solid fa-xmark text-base"></i></button>
      </div>
      <div class="p-4 space-y-3 flex-1 overflow-y-auto">
        <p class="text-[11px] text-slate-500 bg-slate-50 p-2 rounded border">在此可維護教練名單，並為每位教練設定專屬的 <b>1對1</b> 與 <b>1對2</b> 每小時收費標準（教練簡介可於「公告與倒數設定」編輯）。</p>
        <div class="space-y-2.5" id="coach-manage-list"></div>
      </div>
      <div class="p-3 bg-slate-50 border-t flex gap-2 items-center shrink-0">
        <input type="text" id="new-coach-input" placeholder="新教練姓名..." class="text-xs p-2 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-indigo-500 w-28">
        <input type="number" id="new-coach-1on1" placeholder="1對1費率" value="600" class="text-xs p-2 bg-white border border-slate-300 rounded-md w-20 text-right font-mono">
        <input type="number" id="new-coach-1on2" placeholder="1對2費率" value="400" class="text-xs p-2 bg-white border border-slate-300 rounded-md w-20 text-right font-mono">
        <button id="add-coach-submit-btn" class="flex-1 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-md text-xs font-bold transition shadow">新增教練</button>
      </div>
    </div>
  </div>

  <!-- 統計報表 Modal -->
  <div id="stats-modal" class="hidden fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
    <div class="bg-white rounded-xl shadow-xl border border-slate-200 w-full max-w-3xl overflow-hidden flex flex-col max-h-[90vh]">
      <div class="p-4 bg-amber-600 text-white flex items-center justify-between shrink-0">
        <h3 class="font-bold text-sm flex items-center gap-2"><i class="fa-solid fa-chart-pie"></i><span>個人練習時間統計與收費明細</span></h3>
        <button id="close-stats-modal-btn" class="text-amber-100 hover:text-white"><i class="fa-solid fa-xmark text-lg"></i></button>
      </div>

      <div class="p-4 space-y-4 flex-1 overflow-y-auto">
        <div class="bg-slate-50 p-3 rounded-lg border border-slate-200 space-y-3">
          <div class="grid grid-cols-1 sm:grid-cols-12 gap-3">
            <div class="sm:col-span-3">
              <label class="block text-xs font-bold text-slate-700 mb-1">統計視角</label>
              <select id="stats-type-select" class="w-full text-xs p-2 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-amber-500">
                <option value="coach">依指導教練</option>
                <option value="student">依學員姓名</option>
              </select>
            </div>
            <div class="sm:col-span-3">
              <label class="block text-xs font-bold text-slate-700 mb-1">對象名稱</label>
              <select id="stats-target-select" class="w-full text-xs p-2 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-amber-500"></select>
            </div>
            <div class="sm:col-span-6">
              <label class="block text-xs font-bold text-slate-700 mb-1">時間範圍</label>
              <div class="flex flex-wrap sm:flex-nowrap items-center gap-1.5">
                <select id="stats-range-select" class="flex-1 min-w-[120px] text-xs p-2 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-amber-500">
                  <option value="current" selected>僅當日統計</option>
                  <option value="custom">自訂日期區間</option>
                </select>
                <div id="single-date-switcher" class="flex items-center bg-white border border-slate-300 rounded-md p-0.5 shrink-0">
                  <button type="button" id="stats-prev-day-btn" class="px-2 py-1 rounded hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition" title="前一天"><i class="fa-solid fa-chevron-left text-xs"></i></button>
                  <input type="date" id="stats-single-date" class="text-xs px-1 py-0.5 bg-transparent text-slate-800 font-medium focus:outline-none cursor-pointer">
                  <button type="button" id="stats-next-day-btn" class="px-2 py-1 rounded hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition" title="後一天"><i class="fa-solid fa-chevron-right text-xs"></i></button>
                </div>
              </div>
            </div>
          </div>

          <div id="coach-rate-badge-wrapper" class="flex items-center justify-between bg-amber-100/60 p-2 rounded border border-amber-200 text-xs font-medium text-amber-900">
            <div><i class="fa-solid fa-tag mr-1 text-amber-600"></i> 目前套用教練專屬費率：</div>
            <div class="space-x-3 font-bold">
              <span>1對1: <span id="display-rate-1on1" class="text-emerald-700 font-mono">600</span> 元/hr</span>
              <span>1對2: <span id="display-rate-1on2" class="text-indigo-700 font-mono">400</span> 元/hr</span>
            </div>
          </div>

          <div id="custom-date-range-wrapper" class="hidden grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">開始日期</label>
              <input type="date" id="stats-start-date" class="w-full text-xs p-2 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-amber-500">
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">結束日期</label>
              <input type="date" id="stats-end-date" class="w-full text-xs p-2 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-amber-500">
            </div>
          </div>
        </div>

        <div id="stats-summary-card" class="bg-amber-50 border border-amber-200 rounded-lg p-3 text-xs text-amber-900 flex flex-wrap items-center justify-between gap-2">
          <div><span class="font-bold">統計對象：</span><span id="stats-target-label" class="font-bold text-amber-700 text-sm">--</span></div>
          <div class="flex items-center gap-3">
            <span>1對1: <b id="stats-count-1on1" class="text-emerald-700">0</b> hr</span>
            <span>1對2: <b id="stats-count-1on2" class="text-indigo-700">0</b> hr</span>
            <span class="border-l border-amber-300 pl-3">結算預估總額: <b id="stats-total-fee" class="text-rose-700 text-base font-black">$0</b> 元</span>
          </div>
        </div>

        <div class="border border-slate-200 rounded-lg overflow-x-auto relative min-h-[140px]">
          <div id="stats-loading-overlay" class="hidden absolute inset-0 bg-white/80 backdrop-blur-[1px] flex items-center justify-center z-10">
            <div class="text-xs font-bold text-amber-700 flex items-center gap-2"><i class="fa-solid fa-spinner fa-spin text-base"></i> 正在載入歷史資料...</div>
          </div>
          <table class="w-full text-left border-collapse text-xs">
            <thead>
              <tr class="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                <th class="p-2 border-r">日期</th>
                <th class="p-2 border-r">場地</th>
                <th class="p-2 border-r">時段</th>
                <th class="p-2 border-r">學員</th>
                <th class="p-2 border-r">指導教練</th>
                <th class="p-2 border-r">類型與單價</th>
                <th class="p-2">原始輸入/時間備註</th>
              </tr>
            </thead>
            <tbody id="stats-table-body" class="divide-y divide-slate-100"></tbody>
          </table>
        </div>
      </div>

      <div class="p-3 border-t border-slate-200 bg-slate-50 space-y-2 shrink-0">
        <div class="flex flex-wrap items-center justify-between gap-2 bg-cyan-50/80 border border-cyan-200 rounded-lg px-2.5 py-1.5 text-xs">
          <div class="flex flex-wrap items-center gap-2">
            <button type="button" id="open-excel-order-from-stats-btn" class="px-2.5 py-1 bg-cyan-700 hover:bg-cyan-600 text-white rounded-md text-xs font-bold transition shadow-sm flex items-center gap-1.5">
              <i class="fa-solid fa-arrow-down-1-9"></i> 設定學員匯出固定排序
            </button>
            <span id="excel-order-summary-badge" class="text-[11px] font-bold text-cyan-900 bg-white px-2 py-0.5 rounded border border-cyan-200">已設定 0 位學員順序</span>
          </div>
          <label class="flex items-center gap-1.5 text-[11px] font-bold text-slate-700 cursor-pointer select-none">
            <input type="checkbox" id="excel-include-zero-students" class="w-3.5 h-3.5 accent-cyan-700 rounded cursor-pointer">
            <span>全體總表包含無預約之固定名單學員（時數/金額填 0）</span>
          </label>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex flex-wrap gap-2">
            <button id="export-excel-btn" class="px-3 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg text-xs font-bold transition shadow flex items-center gap-1.5"><i class="fa-solid fa-file-excel text-sm"></i> 📥 匯出當前對象報表</button>
            <button id="export-all-students-excel-btn" class="px-3 py-1.5 bg-indigo-700 hover:bg-indigo-600 text-white rounded-lg text-xs font-bold transition shadow flex items-center gap-1.5"><i class="fa-solid fa-users-rectangle text-sm"></i> 📥 匯出全體學員總表 (.xlsx)</button>
          </div>
          <button id="close-stats-btn-bottom" class="px-4 py-1.5 bg-slate-600 hover:bg-slate-700 text-white rounded-lg text-xs font-medium transition shadow">關閉</button>
        </div>
      </div>
    </div>
  </div>

  <!-- Excel 匯出學員固定排序管理 Modal -->
  <div id="excel-student-order-modal" class="hidden fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
    <div class="bg-white rounded-xl shadow-xl border border-slate-200 w-full max-w-xl overflow-hidden flex flex-col max-h-[88vh]">
      <div class="p-4 bg-cyan-800 text-white flex items-center justify-between shrink-0 gap-2">
        <div class="flex flex-wrap items-center gap-2 min-w-0">
          <h3 class="font-bold text-sm text-white flex items-center gap-2">
            <i class="fa-solid fa-arrow-down-1-9"></i>
            <span>Excel 匯出學員固定排序設定</span>
          </h3>
          <span id="excel-order-sync-status" class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-cyan-950/70 text-cyan-200 border border-cyan-500/50 flex items-center gap-1">
            <i class="fa-solid fa-cloud"></i> 檢查雲端同步狀態...
          </span>
        </div>
        <button id="close-excel-order-modal-btn" class="text-cyan-200 hover:text-white shrink-0"><i class="fa-solid fa-xmark text-base"></i></button>
      </div>

      <div class="p-4 space-y-3 flex-1 overflow-y-auto">
        <div class="bg-cyan-50 border border-cyan-200 rounded-lg p-2.5 text-[11px] text-cyan-950 space-y-1.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="font-bold text-cyan-900"><i class="fa-solid fa-cloud-arrow-up mr-1"></i>即時同步 Firestore（所有電腦與手機共用同一份排序）：</span>
            <div class="flex flex-wrap gap-1.5">
              <button type="button" id="sync-order-firestore-btn" class="bg-emerald-700 hover:bg-emerald-600 text-white font-bold px-2.5 py-1 rounded text-[11px] transition shadow-sm">
                <i class="fa-solid fa-rotate mr-1"></i>立即同步雲端
              </button>
              <button type="button" id="import-order-from-all-btn" class="bg-cyan-700 hover:bg-cyan-600 text-white font-bold px-2.5 py-1 rounded text-[11px] transition shadow-sm">
                <i class="fa-solid fa-user-plus mr-1"></i>匯入總表與預約學員
              </button>
              <button type="button" id="sort-order-by-grade-btn" class="bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 font-bold px-2 py-1 rounded text-[11px] transition">
                依年級重排
              </button>
            </div>
          </div>
          <p class="text-slate-600">支援<b>上下拖曳</b>、<b>修改左側順位數字</b>或點擊<b>置頂 / 上移 / 下移 / 置底</b>調整順序。每次調整皆會自動寫入 Firestore 資料庫（<code>settings/excelStudentOrder</code>），其他電腦與手機開啟即同步顯示相同排序。</p>
        </div>

        <div class="flex gap-2 items-center">
          <input type="text" id="new-excel-order-name" placeholder="提前輸入欲加入排序的學員姓名..." class="flex-1 text-xs p-2 bg-slate-50 border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-cyan-500">
          <button type="button" id="add-excel-order-btn" class="px-3.5 py-2 bg-cyan-700 hover:bg-cyan-600 text-white rounded-md text-xs font-bold transition shadow shrink-0">
            <i class="fa-solid fa-plus mr-1"></i>加入名單
          </button>
        </div>

        <div id="excel-order-list" class="space-y-1.5"></div>
      </div>

      <div class="p-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-2 shrink-0">
        <span class="text-[11px] text-slate-500">共 <b id="excel-order-total-count" class="text-cyan-800">0</b> 位固定排序學員</span>
        <div class="flex gap-2">
          <button type="button" id="close-excel-order-bottom-btn" class="px-4 py-1.5 bg-cyan-800 hover:bg-cyan-700 text-white rounded-lg text-xs font-bold transition shadow flex items-center gap-1.5">
            <i class="fa-solid fa-cloud-arrow-up"></i> 同步至雲端並關閉
          </button>
        </div>
      </div>
    </div>
  </div>
`;