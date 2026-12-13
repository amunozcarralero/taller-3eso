const TypingGym = {
  tab: 'exercises', // 'exercises' | 'games' | 'ranking'
  selectedId: 1,
  typed: '',
  errors: 0,
  startTime: null,
  finished: false,
  lastResult: null,
  // Juego Contrarreloj
  gameActive: false,
  gameWords: ['faja', 'sala', 'ruta', 'vida', 'mano', 'nube', 'tecla', 'clave', 'datos', 'gimp', 'calc', 'blog', 'wifi', 'pixel'],
  gameCurrentWord: '',
  gameScore: 0,
  gameErrors: 0,
  gameTimeLeft: 30,
  gameTimer: null,

  getHiddenSet() {
    const rows = SQLiteManager.query('SELECT exercise_id FROM hidden_typing');
    return new Set(rows.map(r => r.exercise_id));
  },

  toggleVisibility(exId) {
    const hidden = this.getHiddenSet();
    if (hidden.has(exId)) {
      SQLiteManager.run('DELETE FROM hidden_typing WHERE exercise_id = ?', [exId]);
      App.toast('👁️ Ejercicio activado');
    } else {
      SQLiteManager.run('INSERT OR IGNORE INTO hidden_typing (exercise_id) VALUES (?)', [exId]);
      App.toast('🙈 Ejercicio desactivado');
    }
    App.render();
  },

  selectExercise(id) {
    this.selectedId = id;
    this.typed = '';
    this.errors = 0;
    this.startTime = null;
    this.finished = false;
    this.lastResult = null;
    App.render();
    setTimeout(() => document.getElementById('typing-input')?.focus(), 50);
  },

  handleInput(val) {
    const ex = TYPING_EXERCISES.find(e => e.id === this.selectedId);
    if (!ex || this.finished) return;
    if (!this.startTime && val.length > 0) this.startTime = Date.now();

    const target = ex.text;
    const lastIdx = val.length - 1;
    if (lastIdx >= 0 && val[lastIdx] !== target[lastIdx]) {
      this.errors++;
    }
    this.typed = val;

    if (val.length >= target.length) {
      this.finishExercise(ex);
    } else {
      App.render();
      setTimeout(() => {
        const inp = document.getElementById('typing-input');
        if (inp) { inp.focus(); inp.setSelectionRange(val.length, val.length); }
      }, 10);
    }
  },

  finishExercise(ex) {
    this.finished = true;
    const elapsedMin = Math.max(0.05, (Date.now() - (this.startTime || Date.now())) / 60000);
    const words = ex.text.length / 5;
    const wpm = Math.round(words / elapsedMin);
    const totalChars = ex.text.length;
    const accuracy = Math.max(0, Math.round(((totalChars - this.errors) / totalChars) * 100));
    const score = Math.max(10, (wpm * 4) + accuracy - (this.errors * 10));

    SQLiteManager.run(
      'INSERT INTO typing_scores (user_id, exercise_id, wpm, accuracy, errors, score) VALUES (?, ?, ?, ?, ?, ?)',
      [App.user.id, ex.id, wpm, accuracy, this.errors, score]
    );
    SQLiteManager.run('UPDATE users SET xp = xp + ? WHERE id = ?', [Math.min(60, Math.round(score / 5)), App.user.id]);
    App.refreshUser();
    this.lastResult = { wpm, accuracy, errors: this.errors, score };
    App.toast(`⌨️ ¡Ejercicio completado! ${score} pts`);
    App.render();
  },

  startGame() {
    this.gameActive = true;
    this.gameScore = 0;
    this.gameErrors = 0;
    this.gameTimeLeft = 30;
    this.gameCurrentWord = this.gameWords[Math.floor(Math.random() * this.gameWords.length)];
    clearInterval(this.gameTimer);
    this.gameTimer = setInterval(() => {
      this.gameTimeLeft--;
      if (this.gameTimeLeft <= 0) {
        clearInterval(this.gameTimer);
        this.gameActive = false;
        const finalScore = Math.max(0, this.gameScore * 25 - this.gameErrors * 10);
        SQLiteManager.run(
          'INSERT INTO typing_scores (user_id, exercise_id, wpm, accuracy, errors, score) VALUES (?, 0, ?, 100, ?, ?)',
          [App.user.id, this.gameScore * 2, this.gameErrors, finalScore]
        );
        App.toast(`🎮 ¡Tiempo! Puntuación: ${finalScore} pts`);
      }
      App.render();
      setTimeout(() => document.getElementById('game-word-input')?.focus(), 20);
    }, 1000);
    App.render();
    setTimeout(() => document.getElementById('game-word-input')?.focus(), 50);
  },

  checkGameWord(val) {
    if (!this.gameActive) return;
    if (val.trim().toLowerCase() === this.gameCurrentWord) {
      this.gameScore++;
      this.gameCurrentWord = this.gameWords[Math.floor(Math.random() * this.gameWords.length)];
      App.render();
      setTimeout(() => document.getElementById('game-word-input')?.focus(), 10);
    } else if (val.length >= this.gameCurrentWord.length) {
      this.gameErrors++;
    }
  },

  renderKeyboard(targetChar) {
    const nextChar = (targetChar || '').toLowerCase();
    const fingerKey = KEY_FINGER_MAP[nextChar];
    const fingerInfo = fingerKey ? FINGER_COLORS[fingerKey] : null;

    return `
      <div style="background:#f8fafc;border:2px solid #1e1b4b;border-radius:14px;padding:0.75rem;margin:0.75rem 0">
        <div style="text-align:center;margin-bottom:0.5rem;font-weight:800">
          ${fingerInfo
            ? `Tecla siguiente: <span class="pill" style="background:${fingerInfo.color};color:#fff">${nextChar === ' ' ? 'ESPACIO' : nextChar.toUpperCase()}</span> · Usa: <b>${fingerInfo.label}</b>`
            : 'Coloca los índices en <b>F</b> y <b>J</b>'}
        </div>
        <div style="display:flex;flex-direction:column;gap:0.3rem;align-items:center">
          ${KEYBOARD_ROWS.map(row => `
            <div style="display:flex;gap:0.25rem;flex-wrap:wrap;justify-content:center">
              ${row.map(k => {
                const f = KEY_FINGER_MAP[k];
                const col = f ? FINGER_COLORS[f].color : '#e2e8f0';
                const isTarget = k === nextChar;
                const isHome = k === 'f' || k === 'j';
                return `<span style="
                  display:inline-grid;place-items:center;width:30px;height:30px;
                  border:2px solid #1e1b4b;border-radius:6px;font-weight:900;font-size:0.8rem;
                  background:${isTarget ? col : '#fff'};color:${isTarget ? '#fff' : '#1e1b4b'};
                  box-shadow:${isTarget ? '0 0 0 3px #ffca3a' : 'none'};
                  text-decoration:${isHome ? 'underline' : 'none'};
                ">${k.toUpperCase()}</span>`;
              }).join('')}
            </div>`).join('')}
          <div style="margin-top:0.2rem">
            <span style="display:inline-block;padding:0.25rem 3rem;border:2px solid #1e1b4b;border-radius:6px;font-weight:800;font-size:0.75rem;background:${nextChar === ' ' ? '#00bbf9' : '#fff'};color:${nextChar === ' ' ? '#fff' : '#1e1b4b'}">ESPACIO (Pulgar)</span>
          </div>
        </div>
      </div>`;
  },

  render() {
    const hidden = this.getHiddenSet();
    const visibleExercises = TYPING_EXERCISES.filter(e => !hidden.has(e.id));
    const ex = visibleExercises.find(e => e.id === this.selectedId) || visibleExercises[0];
    const nextChar = ex && !this.finished ? ex.text[this.typed.length] : '';

    return `
      <button class="btn btn-sm" style="margin-bottom:1rem" onclick="clearInterval(TypingGym.gameTimer);App.page='dashboard';App.render()">⬅️ Volver a Unidades</button>
      <div class="card" style="margin-bottom:1.25rem;background:#ffca3a">
        <h2>⌨️ Gimnàs Mecanogràfic (50 Exercicis + Jocs)</h2>
        <p style="margin:0;font-weight:700">Aprèn a escriure sense mirar el teclat amb els dits adequats.</p>
      </div>
      <div class="tabs">
        <button class="btn ${this.tab === 'exercises' ? 'btn-primary' : ''}" onclick="TypingGym.tab='exercises';App.render()">⌨️ Exercicis (${visibleExercises.length})</button>
        <button class="btn ${this.tab === 'games' ? 'btn-secondary' : ''}" onclick="TypingGym.tab='games';App.render()">🎮 Jocs de Teclat</button>
        <button class="btn ${this.tab === 'ranking' ? 'btn-accent' : ''}" onclick="TypingGym.tab='ranking';App.render()">🏆 Ranking Gimnàs</button>
      </div>

      ${this.tab === 'exercises' ? (ex ? `
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.75rem">
            <select class="form-control" style="max-width:360px" onchange="TypingGym.selectExercise(Number(this.value))">
              ${visibleExercises.map(e => `<option value="${e.id}" ${e.id === ex.id ? 'selected' : ''}>[${e.level}] ${e.title}</option>`).join('')}
            </select>
            <button class="btn btn-sm" onclick="TypingGym.selectExercise(${ex.id})">🔄 Reiniciar</button>
          </div>
          <div class="sim-box" style="background:#fef9ef;margin-top:0">
            <b>🧭 Guia de dits:</b> ${ex.guide}
          </div>
          ${this.renderKeyboard(nextChar)}
          <div style="font-family:monospace;font-size:1.35rem;padding:0.9rem;background:#1e1b4b;color:#fff;border-radius:12px;letter-spacing:1.5px;margin-bottom:0.75rem">
            ${ex.text.split('').map((ch, idx) => {
              let color = '#94a3b8';
              if (idx < this.typed.length) color = this.typed[idx] === ch ? '#8ac926' : '#ff595e';
              else if (idx === this.typed.length) color = '#ffca3a';
              return `<span style="color:${color};text-decoration:${idx === this.typed.length ? 'underline' : 'none'}">${ch === ' ' ? '&nbsp;' : ch}</span>`;
            }).join('')}
          </div>
          <input id="typing-input" type="text" class="form-control" value="${this.typed}" placeholder="Escriu ací el text..." oninput="TypingGym.handleInput(this.value)" ${this.finished ? 'disabled' : ''} />
          <div style="margin-top:0.6rem;display:flex;gap:0.6rem;flex-wrap:wrap">
            <span class="pill">❌ Errors: ${this.errors}</span>
            ${this.lastResult ? `<span class="pill pill-ok">⚡ ${this.lastResult.wpm} PPM · 🎯 ${this.lastResult.accuracy}% · 🏆 ${this.lastResult.score} pts</span>` : ''}
          </div>
        </div>
      ` : '<div class="card"><p>No hi ha exercicis actius en aquest moment.</p></div>') : ''}

      ${this.tab === 'games' ? `
        <div class="card">
          <h3>🎮 Repte Contrarellotge (30 segons)</h3>
          <p>Escriu tantes paraules com pugues en 30 segons usant els dits correctes. Cada encert suma +25 pts i cada fallada resta -10 pts.</p>
          ${!this.gameActive ? `
            <button class="btn btn-primary" onclick="TypingGym.startGame()">🚀 Començar Joc!</button>
          ` : `
            <div style="display:flex;gap:0.75rem;margin-bottom:0.75rem">
              <span class="pill pill-xp">⏱️ ${this.gameTimeLeft}s</span>
              <span class="pill pill-ok">✅ Encerts: ${this.gameScore}</span>
              <span class="pill">❌ Fallades: ${this.gameErrors}</span>
            </div>
            <div style="font-size:2rem;font-weight:900;text-align:center;padding:1rem;background:#e0f2fe;border:3px solid #1e1b4b;border-radius:14px;margin-bottom:0.75rem">
              ${this.gameCurrentWord}
            </div>
            <input id="game-word-input" type="text" class="form-control" placeholder="Escriu la paraula..." oninput="TypingGym.checkGameWord(this.value)" />
          `}
        </div>
      ` : ''}

      ${this.tab === 'ranking' ? this.renderRanking() : ''}
    `;
  },

  renderRanking() {
    const rows = SQLiteManager.query(`
      SELECT u.name, u.group_name, u.avatar,
             COUNT(t.id) as sessions,
             ROUND(AVG(t.wpm)) as avg_wpm,
             ROUND(AVG(t.accuracy)) as avg_acc,
             SUM(t.errors) as total_errors,
             SUM(t.score) as total_score
      FROM typing_scores t
      JOIN users u ON u.id = t.user_id
      GROUP BY u.id
      ORDER BY total_score DESC
    `);
    return `
      <div class="card">
        <h3>🏆 Ranking del Gimnàs Mecanogràfic</h3>
        ${rows.length ? `
          <div class="table-wrap">
            <table>
              <thead><tr><th>#</th><th>Alumne/a</th><th>Grup</th><th>PPM Mitjà</th><th>Precisió</th><th>Fallades</th><th>Puntuació</th></tr></thead>
              <tbody>
                ${rows.map((r, i) => `
                  <tr>
                    <td><b>${i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : i + 1}</b></td>
                    <td>${r.avatar} ${r.name}</td>
                    <td>${r.group_name}</td>
                    <td>${r.avg_wpm} PPM</td>
                    <td>${r.avg_acc}%</td>
                    <td>${r.total_errors}</td>
                    <td><span class="pill pill-xp">${r.total_score} pts</span></td>
                  </tr>`).join('')}
              </tbody>
            </table>
          </div>
        ` : '<p>Encara no hi ha puntuacions registrades. Completa un exercici o joc!</p>'}
      </div>`;
  }
};
