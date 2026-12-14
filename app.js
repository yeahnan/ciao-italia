// Ciao Italia! App Logic 🇮🇹✨
(function () {
  const STORAGE_KEY = 'ciao_italia_state_v1';

  const PRAISES = [
    "Bravissimo! 🎉 逻辑完全拿捏了，太厉害啦！",
    "Fantastico! ✨ 你已经像意大利语高手一样思考了！",
    "Perfetto! 🔥 一步一个脚印，基础越来越稳！",
    "Ottimo lavoro! 💪 这种自己搞懂的感觉是不是超爽？",
    "Magnifico! 🎆 给你放一朵小烟花，继续冲！"
  ];

  const GENTLE_HINTS = [
    "没关系哦！💡 语言逻辑就是试错中记住的，看看下面的拆解，再点一次就会啦～",
    "差一点点！😊 别急，看一眼提示里的词尾/人称规律，你马上就能反应过来！"
  ];

  let state = loadState();
  let currentLevel = null;
  let currentStep = 0;
  let quizScore = 0;
  let quizAnswered = {};

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return {
      xp: 0,
      streak: 0,
      completedLevels: [],
      notebookChecks: {}
    };
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    updateHeaderStats();
  }

  function speakItalian(text) {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'it-IT';
    utter.rate = 0.92;
    window.speechSynthesis.speak(utter);
  }

  function setMascot(msg) {
    document.getElementById('mascot-text').textContent = msg;
  }

  function updateHeaderStats() {
    document.getElementById('xp-count').textContent = state.xp;
    document.getElementById('streak-count').textContent = state.streak;
    const pct = Math.round((state.completedLevels.length / LEVELS.length) * 100);
    document.getElementById('progress-percent').textContent = `${pct}% (${state.completedLevels.length}/${LEVELS.length} 关)`;
    document.getElementById('global-progress-fill').style.width = `${pct}%`;
  }

  // Render Adventure Map
  function renderMap() {
    const container = document.getElementById('adventure-path');
    const freeExplore = document.getElementById('free-explore-toggle').checked;
    container.innerHTML = '';

    LEVELS.forEach((lvl, idx) => {
      const isDone = state.completedLevels.includes(lvl.id);
      const isUnlocked = freeExplore || idx === 0 || state.completedLevels.includes(LEVELS[idx - 1].id);

      const card = document.createElement('div');
      card.className = `level-card ${isDone ? 'completed' : ''} ${!isUnlocked ? 'locked' : ''}`;
      card.innerHTML = `
        <div class="level-card-top">
          <div class="level-icon">${lvl.emoji}</div>
          <span class="level-status-pill ${isDone ? 'status-done' : isUnlocked ? 'status-open' : 'status-locked'}">
            ${isDone ? '✅ 已通关' : isUnlocked ? '🚀 可挑战' : '🔒 待解锁'}
          </span>
        </div>
        <div class="level-card-ref">第 ${lvl.id} 关 · ${lvl.bookRef}</div>
        <h3>${lvl.title}</h3>
        <p class="level-card-desc">${lvl.subtitle}</p>
        <div class="level-card-footer">
          <span>⭐ +${lvl.xpReward} XP</span>
          <span>${isDone ? '再去复习 →' : '开始冒险 →'}</span>
        </div>
      `;

      if (isUnlocked) {
        card.addEventListener('click', () => openLevel(lvl.id));
      } else {
        card.addEventListener('click', () => {
          setMascot('这一关需要先通关上一关解锁哦，或者你可以勾选上方「🔓 自由探索模式」直接进去看！✨');
        });
      }
      container.appendChild(card);
    });
  }

  function showView(viewId) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.getElementById(viewId).classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openLevel(levelId) {
    currentLevel = LEVELS.find(l => l.id === levelId);
    currentStep = 0;
    quizScore = 0;
    quizAnswered = {};

    document.getElementById('level-badge').textContent = `第 ${currentLevel.id} 关`;
    document.getElementById('level-book-ref').textContent = currentLevel.bookRef;
    document.getElementById('level-header-card').innerHTML = `
      <h2>${currentLevel.emoji} ${currentLevel.title}</h2>
      <p>${currentLevel.subtitle}</p>
    `;

    setMascot(`太棒了！我们开始「第 ${currentLevel.id} 关：${currentLevel.title}」🚀 先在黑板上把底层逻辑看透，点击蓝色意大利语单词还能听发音哦！🔊`);
    showView('level-view');
    renderStep(0);
  }

  function renderStep(stepIdx) {
    currentStep = stepIdx;
    document.querySelectorAll('.step-tab').forEach(t => {
      t.classList.toggle('active', Number(t.dataset.step) === stepIdx);
    });

    const content = document.getElementById('step-content');
    if (stepIdx === 0) renderBlackboard(content);
    else if (stepIdx === 1) renderMemoryBridge(content);
    else if (stepIdx === 2) renderBuilders(content);
    else if (stepIdx === 3) renderMediaAndDissection(content);
    else if (stepIdx === 4) renderQuiz(content);
    else if (stepIdx === 5) renderNotebook(content);

    // Bind TTS clicks
    content.querySelectorAll('[data-say]').forEach(el => {
      el.addEventListener('click', () => speakItalian(el.dataset.say));
    });
  }

  // Step 1: Blackboard
  function renderBlackboard(container) {
    const bb = currentLevel.blackboard;
    const rulesHtml = bb.rules.map(r => `
      <div class="rule-box">
        <h4>${r.title}</h4>
        <p>${r.desc}</p>
      </div>
    `).join('');

    const thHtml = bb.tableHeaders.map(h => `<th>${h}</th>`).join('');
    const trHtml = bb.tableRows.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('');

    container.innerHTML = `
      <div class="card">
        <h3 class="card-title">🧑‍🏫 私教黑板 · 底层逻辑拆解</h3>
        <p style="line-height:1.6;margin-top:0;">${bb.intro}</p>
        ${rulesHtml}
        <div style="overflow-x:auto;">
          <table class="logic-table">
            <thead><tr>${thHtml}</tr></thead>
            <tbody>${trHtml}</tbody>
          </table>
        </div>
        <div class="step-nav-footer">
          <span style="font-size:13px;color:var(--text-muted);">💡 点击表格里的蓝色单词可听意语发音</span>
          <button class="btn-primary" id="btn-next-step">懂了！去记忆加固 🧠 →</button>
        </div>
      </div>
    `;
    document.getElementById('btn-next-step').addEventListener('click', () => renderStep(1));
  }

  // Step 2: Memory Bridge (Mnemonic Chant + Pitfall Twins + Guided Warmup)
  function renderMemoryBridge(container) {
    const mb = MEMORY_BRIDGES[currentLevel.id];
    const pitfallsHtml = mb.pitfalls.map(p => `
      <div class="pitfall-card">
        <div class="pitfall-pair">⚠️ ${p.pair}</div>
        <div class="pitfall-desc">${p.desc}</div>
      </div>
    `).join('');

    const warmupsHtml = mb.warmups.map((w, idx) => `
      <div class="builder-item" id="warmup-${idx}">
        <div class="builder-prompt">${w.q}</div>
        <button class="hint-toggle-btn" data-hidx="${idx}">🔍 偷看规则胶囊</button>
        <div class="hint-capsule" id="hint-cap-${idx}">${w.hint}</div>
        <div class="builder-options">
          ${w.options.map((opt, oIdx) => `<button class="opt-btn warmup-opt" data-widx="${idx}" data-oidx="${oIdx}">${opt}</button>`).join('')}
        </div>
        <div class="feedback-box" id="w-fb-${idx}"></div>
      </div>
    `).join('');

    container.innerHTML = `
      <div class="card">
        <h3 class="card-title">🧠 记忆加固桥 · 一秒记住不遗忘</h3>
        <div class="mnemonic-box">
          <p class="mnemonic-chant">${mb.chant}</p>
          <p class="mnemonic-tip">${mb.tip}</p>
        </div>

        <h4 style="margin:0 0 10px;font-size:15px;">⚠️ 防踩坑 · 双胞胎对比卡</h4>
        <div class="pitfall-grid">${pitfallsHtml}</div>

        <h4 style="margin:14px 0 10px;font-size:15px;">🪜 “带辅助轮”热身选择题（忘了可以随时偷看胶囊 💡）</h4>
        ${warmupsHtml}

        <div class="step-nav-footer">
          <button class="btn-secondary" id="btn-prev-step">← 回看黑板</button>
          <button class="btn-primary" id="btn-next-step">记牢啦！去搭配拼装 🧩 →</button>
        </div>
      </div>
    `;

    container.querySelectorAll('.hint-toggle-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const cap = document.getElementById(`hint-cap-${btn.dataset.hidx}`);
        cap.classList.toggle('show');
      });
    });

    container.querySelectorAll('.warmup-opt').forEach(btn => {
      btn.addEventListener('click', () => {
        const wIdx = Number(btn.dataset.widx);
        const oIdx = Number(btn.dataset.oidx);
        const item = mb.warmups[wIdx];
        const fb = document.getElementById(`w-fb-${wIdx}`);
        const parent = document.getElementById(`warmup-${wIdx}`);
        parent.querySelectorAll('.warmup-opt').forEach(b => b.classList.remove('correct', 'wrong'));

        if (oIdx === item.answer) {
          btn.classList.add('correct');
          fb.className = 'feedback-box show ok';
          fb.textContent = `✅ ${item.explain}`;
          state.xp += 10;
          state.streak += 1;
          saveState();
          window.fireMiniConfetti();
          setMascot(PRAISES[Math.floor(Math.random() * PRAISES.length)]);
        } else {
          btn.classList.add('wrong');
          fb.className = 'feedback-box show err';
          fb.textContent = `💡 点一下上面的「🔍 偷看规则胶囊」，再试一次就记牢啦！`;
          state.streak = 0;
          saveState();
          setMascot(GENTLE_HINTS[Math.floor(Math.random() * GENTLE_HINTS.length)]);
        }
      });
    });

    document.getElementById('btn-prev-step').addEventListener('click', () => renderStep(0));
    document.getElementById('btn-next-step').addEventListener('click', () => renderStep(2));
  }

  // Step 2: Interactive Builders
  function renderBuilders(container) {
    let html = `<div class="card"><h3 class="card-title">🧩 亲手搭配拼装台（即时逻辑反馈）</h3>`;
    currentLevel.builders.forEach((b, idx) => {
      html += `
        <div class="builder-item" id="builder-${idx}">
          <div class="builder-prompt">${b.prompt}</div>
          <div class="builder-options">
            ${b.options.map((opt, oIdx) => `<button class="opt-btn" data-bidx="${idx}" data-oidx="${oIdx}">${opt}</button>`).join('')}
          </div>
          <div class="feedback-box" id="b-fb-${idx}"></div>
        </div>
      `;
    });
    html += `
      <div class="step-nav-footer">
        <button class="btn-secondary" id="btn-prev-step">← 回看黑板</button>
        <button class="btn-primary" id="btn-next-step">去看视频与对话拉片 🎬 →</button>
      </div></div>
    `;
    container.innerHTML = html;

    container.querySelectorAll('.opt-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const bIdx = Number(btn.dataset.bidx);
        const oIdx = Number(btn.dataset.oidx);
        const item = currentLevel.builders[bIdx];
        const fb = document.getElementById(`b-fb-${bIdx}`);
        const parent = document.getElementById(`builder-${bIdx}`);
        parent.querySelectorAll('.opt-btn').forEach(b => b.classList.remove('correct', 'wrong'));

        if (oIdx === item.answer) {
          btn.classList.add('correct');
          fb.className = 'feedback-box show ok';
          fb.textContent = `✅ ${item.explain}`;
          state.xp += 15;
          state.streak += 1;
          saveState();
          window.fireMiniConfetti();
          setMascot(PRAISES[Math.floor(Math.random() * PRAISES.length)]);
          speakItalian(item.options[oIdx]);
        } else {
          btn.classList.add('wrong');
          fb.className = 'feedback-box show err';
          fb.textContent = `💡 再想想哦：${item.explain}`;
          state.streak = 0;
          saveState();
          setMascot(GENTLE_HINTS[Math.floor(Math.random() * GENTLE_HINTS.length)]);
        }
      });
    });

    document.getElementById('btn-prev-step').addEventListener('click', () => renderStep(1));
    document.getElementById('btn-next-step').addEventListener('click', () => renderStep(3));
  }

  // Step 3: MP4 Video + MP3 Audio + Word-by-Word Dissection
  function renderMediaAndDissection(container) {
    const dialoguesHtml = currentLevel.dialogues.map(d => `
      <div class="dialogue-line">
        <div class="dialogue-speaker">${d.speaker}</div>
        <div class="dialogue-it">
          <span>${d.it}</span>
          <button class="btn-speak" data-say="${d.it.replace(/"/g, '')}">🔊 朗读整句</button>
        </div>
        <div class="dialogue-zh">${d.zh}</div>
        <div class="word-chips">
          ${d.words.map(w => `
            <div class="word-chip" data-say="${w.it.replace(/\(.*?\)/g, '')}">
              <div class="word-chip-it">${w.it}</div>
              <div class="word-chip-logic">${w.logic}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `).join('');

    container.innerHTML = `
      <div class="card">
        <h3 class="card-title">🎬 视频与音频学习区</h3>
        <div class="media-grid">
          <div id="local-video-wrap">
            <p style="margin:0 0 8px;font-size:13px;font-weight:700;color:var(--text-muted);">${currentLevel.videoTitle}</p>
            <video class="video-player" id="lesson-video" controls playsinline preload="metadata" src="${currentLevel.video}">
              你的浏览器暂不支持视频播放。
            </video>
          </div>
          <div class="audio-row">
            <div id="local-audio-wrap">
              <div style="font-size:13px;font-weight:700;margin-bottom:4px;">🎧 原书配套 MP3 音频</div>
              <audio id="lesson-audio" controls src="${currentLevel.audio}" style="height:36px;"></audio>
            </div>
            <a class="bili-link" href="${currentLevel.biliUrl}" target="_blank" rel="noopener">📺 打开 B 站原版情景视频</a>
          </div>
        </div>
      </div>

      <div class="card">
        <h3 class="card-title">🔍 透明逐词拉片（点击任意词块听发音 🔊）</h3>
        ${dialoguesHtml}
        <div class="step-nav-footer">
          <button class="btn-secondary" id="btn-prev-step">← 上一步</button>
          <button class="btn-primary" id="btn-next-step">准备好啦！去逻辑闯关 ⚔️ →</button>
        </div>
      </div>
    `;

    // Graceful fallback when viewed on GitHub Pages (without large local MP4s)
    const vidEl = document.getElementById('lesson-video');
    vidEl.addEventListener('error', () => {
      document.getElementById('local-video-wrap').innerHTML = `
        <div class="workbook-banner" style="margin-bottom:0;">
          📺 <b>公网在线模式提示：</b>本地大体积 MP4 老师视频仅在连接你的 Mac 局域网时加载；在线分享版请直接点击下方 <b>B 站原版情景视频</b>，并点击下方任意意大利语词块听纯正发音 🔊！
        </div>
      `;
    });

    document.getElementById('btn-prev-step').addEventListener('click', () => renderStep(2));
    document.getElementById('btn-next-step').addEventListener('click', () => renderStep(4));
  }

  // Step 4: Logic Challenge Quiz
  function renderQuiz(container) {
    let html = `
      <div class="card">
        <h3 class="card-title">⚔️ 逻辑闯关（答对全部即可放烟花通关 🎆）</h3>
        <div class="workbook-banner">
          📘 <b>纸质书 & iPad 练习册同步：</b>本关对应 <b>${currentLevel.bookRef}</b> 以及 <b>${currentLevel.workbookRef}</b>。你可以在网页里直接闯关，也可以同时在 iPad 上手写练习册！
        </div>
        <div class="quiz-progress" id="quiz-progress">当前进度：${Object.keys(quizAnswered).length} / ${currentLevel.quiz.length} 题</div>
    `;

    currentLevel.quiz.forEach((q, idx) => {
      html += `
        <div class="builder-item" id="quiz-item-${idx}">
          <div class="builder-prompt">${q.q}</div>
          <div class="builder-options">
            ${q.options.map((opt, oIdx) => `<button class="opt-btn" data-qidx="${idx}" data-oidx="${oIdx}">${opt}</button>`).join('')}
          </div>
          <div class="feedback-box" id="q-fb-${idx}"></div>
        </div>
      `;
    });

    html += `
      <div class="step-nav-footer">
        <button class="btn-secondary" id="btn-prev-step">← 回看拉片</button>
        <button class="btn-primary" id="btn-next-step">去抄写纸质笔记 ✍️ →</button>
      </div></div>
    `;
    container.innerHTML = html;

    container.querySelectorAll('.opt-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const qIdx = Number(btn.dataset.qidx);
        const oIdx = Number(btn.dataset.oidx);
        const item = currentLevel.quiz[qIdx];
        const fb = document.getElementById(`q-fb-${qIdx}`);
        const parent = document.getElementById(`quiz-item-${qIdx}`);
        parent.querySelectorAll('.opt-btn').forEach(b => b.classList.remove('correct', 'wrong'));

        if (oIdx === item.answer) {
          btn.classList.add('correct');
          fb.className = 'feedback-box show ok';
          fb.textContent = `🎉 答对啦！${item.explain}`;
          if (!quizAnswered[qIdx]) {
            quizAnswered[qIdx] = true;
            state.xp += 20;
            state.streak += 1;
            saveState();
          }
          window.fireMiniConfetti();
          setMascot(PRAISES[Math.floor(Math.random() * PRAISES.length)]);
          document.getElementById('quiz-progress').textContent = `当前进度：${Object.keys(quizAnswered).length} / ${currentLevel.quiz.length} 题`;

          // Check level completion!
          if (Object.keys(quizAnswered).length === currentLevel.quiz.length) {
            completeCurrentLevel();
          }
        } else {
          btn.classList.add('wrong');
          fb.className = 'feedback-box show err';
          fb.textContent = `💡 别灰心，看这里的逻辑：${item.explain}`;
          state.streak = 0;
          saveState();
          setMascot(GENTLE_HINTS[Math.floor(Math.random() * GENTLE_HINTS.length)]);
        }
      });
    });

    document.getElementById('btn-prev-step').addEventListener('click', () => renderStep(3));
    document.getElementById('btn-next-step').addEventListener('click', () => renderStep(5));
  }

  function completeCurrentLevel() {
    const firstTime = !state.completedLevels.includes(currentLevel.id);
    if (firstTime) {
      state.completedLevels.push(currentLevel.id);
      state.xp += currentLevel.xpReward;
      saveState();
    }
    window.fireGrandFireworks();
    setMascot(`🎆 太牛了！！你已经彻底打通「第 ${currentLevel.id} 关：${currentLevel.title}」！记得去第 5 步把核心公式抄到纸质笔记本上哦！✍️`);

    document.getElementById('modal-title').textContent = `Bravissimo! 第 ${currentLevel.id} 关通关！`;
    document.getElementById('modal-message').textContent = `你已经彻底搞懂了「${currentLevel.title}」的底层逻辑，意大利语骨架又变强了一大截！🇮🇹✨`;
    document.getElementById('modal-rewards').textContent = firstTime
      ? `🎁 通关奖励：+${currentLevel.xpReward} XP · 🎆 烟花勋章已点亮！`
      : `✨ 复习巩固完成！继续保持这份超棒的手感！`;

    const nextBtn = document.getElementById('modal-btn-next');
    nextBtn.textContent = '去第 6 步抄写笔记 ✍️';
    nextBtn.onclick = () => {
      document.getElementById('celebration-modal').classList.remove('show');
      renderStep(5);
    };

    document.getElementById('celebration-modal').classList.add('show');
  }

  // Step 5: Paper Notebook Copying Checklist
  function renderNotebook(container) {
    const checks = state.notebookChecks[currentLevel.id] || [];
    let html = `
      <div class="card">
        <h3 class="card-title">✍️ 纸质笔记本抄写清单（落笔最牢！）</h3>
        <p style="font-size:14px;color:var(--text-muted);margin-top:0;line-height:1.55;">
          拿出你的本子和笔，把下面最精华的逻辑公式亲手抄一遍！每抄完一项就打个勾，全部勾完有大烟花奖励哦 🎆✨
        </p>
    `;

    currentLevel.notebook.forEach((n, idx) => {
      const isChecked = checks.includes(idx);
      html += `
        <label class="notebook-item ${isChecked ? 'checked' : ''}">
          <input type="checkbox" data-nidx="${idx}" ${isChecked ? 'checked' : ''} />
          <div>
            <div class="notebook-text-main">${n.main}</div>
            <div class="notebook-text-sub">${n.sub}</div>
          </div>
        </label>
      `;
    });

    const nextLvl = LEVELS.find(l => l.id === currentLevel.id + 1);
    html += `
      <div class="step-nav-footer">
        <button class="btn-secondary" id="btn-prev-step">← 返回闯关</button>
        ${nextLvl
          ? `<button class="btn-primary" id="btn-go-next-lvl">前往第 ${nextLvl.id} 关：${nextLvl.emoji} →</button>`
          : `<button class="btn-primary" id="btn-go-map">🏆 返回地图查看全通关！</button>`
        }
      </div></div>
    `;
    container.innerHTML = html;

    container.querySelectorAll('input[type="checkbox"]').forEach(cb => {
      cb.addEventListener('change', () => {
        const nIdx = Number(cb.dataset.nidx);
        const list = state.notebookChecks[currentLevel.id] || [];
        if (cb.checked && !list.includes(nIdx)) {
          list.push(nIdx);
          state.xp += 10;
          window.fireMiniConfetti();
          setMascot('✍️ 落笔生根！抄完一条记一辈子，你太棒了！+10 XP ✨');
        } else if (!cb.checked) {
          const pos = list.indexOf(nIdx);
          if (pos > -1) list.splice(pos, 1);
        }
        state.notebookChecks[currentLevel.id] = list;
        saveState();
        cb.closest('.notebook-item').classList.toggle('checked', cb.checked);

        if (list.length === currentLevel.notebook.length) {
          window.fireGrandFireworks();
          setMascot('🎆 哇！！本关纸质笔记全部抄写完成！明天翻翻本子就能瞬间回忆起全部逻辑！Bravissimo! 🎉');
        }
      });
    });

    document.getElementById('btn-prev-step').addEventListener('click', () => renderStep(4));
    const nextLvlBtn = document.getElementById('btn-go-next-lvl');
    if (nextLvlBtn) nextLvlBtn.addEventListener('click', () => openLevel(nextLvl.id));
    const goMapBtn = document.getElementById('btn-go-map');
    if (goMapBtn) goMapBtn.addEventListener('click', () => { renderMap(); showView('map-view'); });
  }

  // Event Bindings
  document.getElementById('btn-home').addEventListener('click', () => {
    renderMap();
    showView('map-view');
  });

  document.getElementById('btn-back-map').addEventListener('click', () => {
    renderMap();
    showView('map-view');
  });

  document.getElementById('btn-firework').addEventListener('click', () => {
    window.fireGrandFireworks();
    setMascot('🎆 砰砰砰！今天也在认真变强的你值得一场专属烟花！Forza! 加油！🇮🇹✨');
  });

  document.getElementById('free-explore-toggle').addEventListener('change', renderMap);

  document.querySelectorAll('.step-tab').forEach(tab => {
    tab.addEventListener('click', () => renderStep(Number(tab.dataset.step)));
  });

  document.getElementById('modal-btn-close').addEventListener('click', () => {
    document.getElementById('celebration-modal').classList.remove('show');
  });

  // Sync Progress Modal Logic
  function encodeState(obj) {
    const json = JSON.stringify(obj);
    return 'CIAO-' + btoa(unescape(encodeURIComponent(json)));
  }

  function decodeState(code) {
    const clean = code.trim();
    if (!clean.startsWith('CIAO-')) throw new Error('Invalid prefix');
    const json = decodeURIComponent(escape(atob(clean.slice(5))));
    const parsed = JSON.parse(json);
    if (typeof parsed.xp !== 'number' || !Array.isArray(parsed.completedLevels)) {
      throw new Error('Invalid payload');
    }
    return parsed;
  }

  document.getElementById('btn-sync').addEventListener('click', () => {
    document.getElementById('sync-export-code').value = encodeState(state);
    document.getElementById('sync-import-code').value = '';
    document.getElementById('sync-msg').textContent = '';
    document.getElementById('sync-modal').classList.add('show');
  });

  document.getElementById('btn-close-sync').addEventListener('click', () => {
    document.getElementById('sync-modal').classList.remove('show');
  });

  document.getElementById('btn-copy-sync').addEventListener('click', async () => {
    const code = document.getElementById('sync-export-code').value;
    const btn = document.getElementById('btn-copy-sync');
    try {
      await navigator.clipboard.writeText(code);
      btn.textContent = '✅ 已复制！快去另一台设备粘贴吧';
    } catch (e) {
      document.getElementById('sync-export-code').select();
      document.execCommand('copy');
      btn.textContent = '✅ 已复制！';
    }
    setTimeout(() => { btn.textContent = '📋 一键复制进度码'; }, 2200);
  });

  document.getElementById('btn-apply-sync').addEventListener('click', () => {
    const raw = document.getElementById('sync-import-code').value;
    const msgEl = document.getElementById('sync-msg');
    try {
      const restored = decodeState(raw);
      state = {
        xp: restored.xp || 0,
        streak: restored.streak || 0,
        completedLevels: restored.completedLevels || [],
        notebookChecks: restored.notebookChecks || {}
      };
      saveState();
      renderMap();
      if (currentLevel) renderStep(currentStep);
      msgEl.style.color = 'var(--green)';
      msgEl.textContent = '🎉 进度恢复成功！你的战绩已经同步过来啦！';
      window.fireMiniConfetti();
      setMascot('💾 跨设备进度同步成功！欢迎回来继续冒险！🇮🇹✨');
      setTimeout(() => {
        document.getElementById('sync-modal').classList.remove('show');
      }, 1200);
    } catch (e) {
      msgEl.style.color = '#C0392B';
      msgEl.textContent = '❌ 进度码格式不对哦，请检查有没有完整复制 CIAO-... 开头的代码！';
    }
  });

  // Init
  updateHeaderStats();
  renderMap();
})();
