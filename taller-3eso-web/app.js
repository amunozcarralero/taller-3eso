const App = {
  user: null,
  viewAsStudent: false,
  page: 'dashboard', // 'dashboard' | 'unit' | 'profile' | 'ranking'
  selectedUnitId: null,
  unitTab: 'study', // 'study' | 'challenges'
  authMode: 'login', // 'login' | 'register'
  adminFilterGroup: 'TODOS',
  adminFilterRole: 'TODOS',
  rankingFilterGroup: 'TODOS',
  editorUnitId: 'u0',
  selectedStudentId: null, // Para ver estadísticas al hacer clic en un alumno
  activeChallenge: null,   // { unitId, challenge } para abrir enunciado + ayuda
  showHelpInModal: false,

  async init() {
    await SQLiteManager.init();
    const savedId = sessionStorage.getItem('taller_user_id');
    if (savedId) {
      const rows = SQLiteManager.query('SELECT * FROM users WHERE id = ?', [Number(savedId)]);
      if (rows.length && rows[0].status === 'activo') this.user = rows[0];
    }
    this.startHeartbeat();
    this.render();
  },

  startHeartbeat() {
    setInterval(() => {
      if (!this.user) return;
      const now = new Date().toISOString();
      SQLiteManager.run('UPDATE users SET last_seen = ?, total_seconds = COALESCE(total_seconds, 0) + 30 WHERE id = ?', [now, this.user.id]);
      this.refreshUser();
    }, 30000);
  },

  isOnline(u) {
    if (!u.last_seen) return false;
    return (Date.now() - Date.parse(u.last_seen)) < 120000;
  },

  formatDuration(sec) {
    const s = sec || 0;
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    return `${h}h ${m}m`;
  },

  toast(msg) {
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    document.getElementById('toast-container').appendChild(el);
    setTimeout(() => el.remove(), 3200);
  },

  getReward(xp) {
    let current = REWARDS[0];
    for (const r of REWARDS) if (xp >= r.xp) current = r;
    return current;
  },

  getHiddenChallengeSet() {
    const rows = SQLiteManager.query('SELECT challenge_id FROM hidden_challenges');
    return new Set(rows.map(r => r.challenge_id));
  },

  toggleChallengeVisibility(challengeId) {
    const hidden = this.getHiddenChallengeSet();
    if (hidden.has(challengeId)) {
      SQLiteManager.run('DELETE FROM hidden_challenges WHERE challenge_id = ?', [challengeId]);
      this.toast('👁️ Tarea visible para el alumnado');
    } else {
      SQLiteManager.run('INSERT OR IGNORE INTO hidden_challenges (challenge_id) VALUES (?)', [challengeId]);
      this.toast('🙈 Tarea oculta para el alumnado');
    }
    this.render();
  },

  changeUserGroup(userId, newGroup) {
    SQLiteManager.run('UPDATE users SET group_name = ? WHERE id = ?', [newGroup, userId]);
    this.toast(`✅ Grupo actualizado a ${newGroup}`);
    this.render();
  },

  importItacaStudents(e, defaultGroup) {
    e.preventDefault();
    const raw = document.getElementById('itaca-list').value.trim();
    const groupEl = document.getElementById('itaca-group');
    const group = groupEl ? groupEl.value : defaultGroup;
    if (!raw) return;

    const lines = raw.split('\n').map(l => l.trim()).filter(Boolean);
    let added = 0;
    for (const line of lines) {
      // Formato esperado: "Apellidos, Nombre NIA" (separado por espacio o tabulador al final)
      const match = line.match(/^(.+?)\s+(\d{5,12})$/);
      if (!match) continue;
      const fullName = match[1].trim();
      const nia = match[2].trim();
      const email = `${nia}@alu.edu.gva.es`;
      const exists = SQLiteManager.query('SELECT id FROM users WHERE lower(email) = ?', [email]);
      if (exists.length) continue;

      SQLiteManager.run(
        `INSERT INTO users (name, email, password, role, group_name, status, xp, avatar, nia)
         VALUES (?, ?, ?, 'alumno', ?, 'activo', 0, '🦊', ?)`,
        [fullName, nia, nia, group, nia]
      );
      added++;
    }
    this.toast(`📥 ${added} alumnos importados en ${group} (usuario: NIA@alu.edu.gva.es / clave: NIA)`);
    this.render();
  },

  refreshUser() {
    if (!this.user) return;
    const rows = SQLiteManager.query('SELECT * FROM users WHERE id = ?', [this.user.id]);
    if (rows.length) this.user = rows[0];
  },

  logout() {
    this.user = null;
    this.viewAsStudent = false;
    this.page = 'dashboard';
    this.selectedStudentId = null;
    this.activeChallenge = null;
    sessionStorage.removeItem('taller_user_id');
    this.render();
  },

  toggleStudentView() {
    this.viewAsStudent = !this.viewAsStudent;
    this.page = 'dashboard';
    this.selectedStudentId = null;
    this.activeChallenge = null;
    this.render();
  },

  openUnit(unitId) {
    this.selectedUnitId = unitId;
    this.unitTab = 'study';
    this.page = 'unit';
    this.render();
  },

  openChallenge(unitId, challengeId) {
    const u = SQLiteManager.getUnits().find(x => x.id === unitId);
    const ch = u?.challenges.find(c => c.id === challengeId);
    if (!ch) return;
    this.activeChallenge = { unitId, challenge: ch };
    this.showHelpInModal = false;
    this.render();
  },

  completeChallenge(unitId, challengeId, xp) {
    const exists = SQLiteManager.query(
      'SELECT id FROM progress WHERE user_id = ? AND challenge_id = ?',
      [this.user.id, challengeId]
    );
    if (exists.length) {
      this.toast('¡Ya habías superado este reto!');
      return;
    }
    const urlInput = document.getElementById('challenge-submission-url');
    const submissionUrl = urlInput ? urlInput.value.trim() : '';
    SQLiteManager.run(
      'INSERT INTO progress (user_id, unit_id, challenge_id, xp_earned, submission_url) VALUES (?, ?, ?, ?, ?)',
      [this.user.id, unitId, challengeId, xp, submissionUrl]
    );
    SQLiteManager.run('UPDATE users SET xp = xp + ? WHERE id = ?', [xp, this.user.id]);
    this.refreshUser();
    this.activeChallenge = null;
    this.toast(`🎉 ¡Reto superado! +${xp} XP`);
    this.render();
  },

  handleLogin(e) {
    e.preventDefault();
    const loginId = document.getElementById('login-email').value.trim().toLowerCase();
    const password = document.getElementById('login-pass').value;
    const rows = SQLiteManager.query('SELECT * FROM users WHERE (lower(email) = ? OR lower(nia) = ?) AND password = ?', [loginId, loginId, password]);
    if (!rows.length) {
      this.toast('❌ Correo o contraseña incorrectos');
      return;
    }
    const u = rows[0];
    if (u.status === 'espera') {
      this.toast('⏳ Tu cuenta está en espera de aprobación por el profesor o administrador.');
      return;
    }
    if (u.status === 'rechazado') {
      this.toast('🚫 Tu solicitud de acceso fue rechazada.');
      return;
    }
    this.user = u;
    SQLiteManager.run('UPDATE users SET last_seen = ? WHERE id = ?', [new Date().toISOString(), u.id]);
    sessionStorage.setItem('taller_user_id', String(u.id));
    this.toast(`¡Bienvenido/a, ${u.name}!`);
    this.render();
  },

  handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById('reg-name').value.trim();
    const email = document.getElementById('reg-email').value.trim().toLowerCase();
    const nia = (document.getElementById('reg-nia')?.value || '').trim();
    const password = nia && role === 'alumno' ? nia : document.getElementById('reg-pass').value;
    const loginUser = nia && role === 'alumno' ? nia : email;

    const exists = SQLiteManager.query('SELECT id FROM users WHERE lower(email) = ? OR (nia != "" AND lower(nia) = ?)', [loginUser, nia.toLowerCase()]);
    if (exists.length) {
      this.toast('⚠️ Aquest usuari/NIA ja està registrat.');
      return;
    }

    SQLiteManager.run(
      `INSERT INTO users (name, email, password, role, group_name, status, xp, avatar, nia)
       VALUES (?, ?, ?, ?, ?, 'espera', 0, ?, ?)`,
      [name, loginUser, password, role, group, avatar, nia]
    );
    this.toast('✅ Registro enviado. Quedas en estado "espera" hasta que el profesor te apruebe.');
    this.authMode = 'login';
    this.render();
  },

  updateUserStatus(userId, newStatus) {
    SQLiteManager.run('UPDATE users SET status = ? WHERE id = ?', [newStatus, userId]);
    this.toast(newStatus === 'activo' ? '✅ Usuario aprobado' : '🚫 Usuario rechazado');
    this.render();
  },

  deleteUser(userId) {
    if (userId === this.user.id) {
      this.toast('⚠️ No pots eliminar el teu propi usuari.');
      return;
    }
    SQLiteManager.run('DELETE FROM progress WHERE user_id = ?', [userId]);
    SQLiteManager.run('DELETE FROM typing_scores WHERE user_id = ?', [userId]);
    SQLiteManager.run('DELETE FROM users WHERE id = ?', [userId]);
    if (this.selectedStudentId === userId) this.selectedStudentId = null;
    this.toast('🗑️ Usuari eliminat correctament');
    this.render();
  },

  addTeacher(e) {
    e.preventDefault();
    const name = document.getElementById('new-t-name').value.trim();
    const email = document.getElementById('new-t-email').value.trim().toLowerCase();
    const password = document.getElementById('new-t-pass').value;
    const group = document.getElementById('new-t-group').value;
    const exists = SQLiteManager.query('SELECT id FROM users WHERE lower(email) = ?', [email]);
    if (exists.length) {
      this.toast('⚠️ Aquest correu ja està registrat.');
      return;
    }
    SQLiteManager.run(
      `INSERT INTO users (name, email, password, role, group_name, status, xp, avatar)
       VALUES (?, ?, ?, 'profesor', ?, 'activo', 500, '🦉')`,
      [name, email, password, group]
    );
    this.toast(`🦉 Professor/a ${name} registrat/da en ${group}`);
    this.render();
  },

  changePassword(e) {
    e.preventDefault();
    const p1 = document.getElementById('new-pass-1').value;
    const p2 = document.getElementById('new-pass-2').value;
    if (!p1 || p1 !== p2) {
      this.toast('❌ Las contraseñas no coinciden');
      return;
    }
    SQLiteManager.run('UPDATE users SET password = ? WHERE id = ?', [p1, this.user.id]);
    this.refreshUser();
    this.toast('🔐 Contraseña actualizada correctamente');
    e.target.reset();
  },

  render() {
    const app = document.getElementById('app');
    if (!this.user) {
      app.innerHTML = this.renderAuth();
      return;
    }
    const effectiveRole = this.viewAsStudent ? 'alumno' : this.user.role;
    let body = '';
    if (this.page === 'unit') body = this.renderUnit();
    else if (this.page === 'typing') body = TypingGym.render();
    else if (this.page === 'profile') body = this.renderProfile();
    else if (this.page === 'ranking') body = this.renderRanking();
    else {
      if (effectiveRole === 'alumno') body = this.renderStudentDashboard();
      else body = this.renderAdminDashboard(effectiveRole);
    }
    app.innerHTML = this.renderTopbar(effectiveRole) + `<main class="container">${body}</main>` + this.renderChallengeModal();
  },

  renderAuth() {
    return `
      <div class="auth-wrapper">
        <div class="auth-card">
          <div style="text-align:center;margin-bottom:1.25rem">
            <div class="brand-logo" style="margin:0 auto 0.6rem">🚀</div>
            <h1>Taller d'aprofundiment - 3º ESO</h1>
            <p style="color:var(--muted);font-weight:700;margin:0">Aules ESO convertit en aventura interactiva</p>
          </div>
          <div class="auth-tabs">
            <button class="btn ${this.authMode === 'login' ? 'btn-primary' : ''}" onclick="App.authMode='login';App.render()">🔑 Entrar</button>
            <button class="btn ${this.authMode === 'register' ? 'btn-secondary' : ''}" onclick="App.authMode='register';App.render()">📝 Registrar-se</button>
          </div>
          ${this.authMode === 'login' ? `
            <form onsubmit="App.handleLogin(event)">
              <div class="form-group">
                <label>Usuari (NIA) o Correu electrònic</label>
                <input id="login-email" type="text" class="form-control" required placeholder="El teu NIA o correu" />
              </div>
              <div class="form-group">
                <label>Contraseña</label>
                <input id="login-pass" type="password" class="form-control" required placeholder="•••••" />
              </div>
              <button type="submit" class="btn btn-primary" style="width:100%;justify-content:center">🚀 ¡Entrar al Taller!</button>
            </form>
          ` : `
            <form onsubmit="App.handleRegister(event)">
              <div class="form-group">
                <label>Nom complet</label>
                <input id="reg-name" type="text" class="form-control" required placeholder="Ex: Alex Navarro" />
              </div>
              <div class="grid grid-2">
                <div class="form-group">
                  <label>NIA (per a alumnat)</label>
                  <input id="reg-nia" type="text" class="form-control" placeholder="Ex: 10293847" />
                </div>
                <div class="form-group">
                  <label>Correu electrònic</label>
                  <input id="reg-email" type="email" class="form-control" required placeholder="alex@edu.gva.es" />
                </div>
              </div>
              <div class="grid grid-2">
                <div class="form-group">
                  <label>Rol</label>
                  <select id="reg-role" class="form-control">
                    <option value="alumno">🎒 Alumno/a</option>
                    <option value="profesor">🦉 Profesor/a</option>
                  </select>
                </div>
                <div class="form-group">
                  <label>Grupo</label>
                  <select id="reg-group" class="form-control">
                    ${GROUPS.map(g => `<option value="${g}">${g}</option>`).join('')}
                  </select>
                </div>
              </div>
              <div class="grid grid-2">
                <div class="form-group">
                  <label>Avatar</label>
                  <select id="reg-avatar" class="form-control">
                    <option>🦊</option><option>🐼</option><option>🐯</option><option>🐸</option><option>🦄</option><option>🤖</option>
                  </select>
                </div>
                <div class="form-group">
                  <label>Contraseña</label>
                  <input id="reg-pass" type="password" class="form-control" required />
                </div>
              </div>
              <button type="submit" class="btn btn-secondary" style="width:100%;justify-content:center">📩 Solicitar acceso</button>
            </form>
          `}
        </div>
      </div>`;
  },

  renderTopbar(effectiveRole) {
    const reward = this.getReward(this.user.xp);
    const canSwitch = this.user.role === 'profesor' || this.user.role === 'superadmin';
    return `
      <header class="topbar">
        <div class="brand" onclick="App.page='dashboard';App.selectedStudentId=null;App.render()">
          <div class="brand-logo">🚀</div>
          <div>
            <div class="brand-title">Taller d'aprofundiment - 3º ESO</div>
            <div class="brand-sub">Missió Digital · Alfonso Muñoz</div>
          </div>
        </div>
        <div class="topbar-actions">
          <span class="pill pill-xp">${reward.badge} ${this.user.xp} XP · ${reward.title}</span>
          <span class="pill pill-role">${this.user.avatar} ${this.user.alias || this.user.name} (${effectiveRole.toUpperCase()})</span>
          ${canSwitch ? `
            <button class="btn btn-purple btn-sm" onclick="App.toggleStudentView()">
              ${this.viewAsStudent ? '🔙 Volver a mi panel' : '🎒 Vista Alumno'}
            </button>` : ''}
          <button class="btn btn-sm" onclick="App.page='ranking';App.render()">🏆 Rànquing</button>
          <button class="btn btn-sm" onclick="App.page='profile';App.render()">👤 El meu Perfil</button>
          <button class="btn btn-primary btn-sm" onclick="App.logout()">🚪 Eixir</button>
        </div>
      </header>`;
  },

  renderStudentDashboard() {
    const doneRows = SQLiteManager.query('SELECT challenge_id FROM progress WHERE user_id = ?', [this.user.id]);
    const doneSet = new Set(doneRows.map(r => r.challenge_id));
    const hiddenSet = this.getHiddenChallengeSet();

    const units = SQLiteManager.getUnits();
    const visibleChallenges = units.flatMap(u => u.challenges.filter(c => !hiddenSet.has(c.id)));
    const completedVisible = visibleChallenges.filter(c => doneSet.has(c.id)).length;
    const pct = visibleChallenges.length ? Math.round((completedVisible / visibleChallenges.length) * 100) : 0;

    return `
      <section class="card" style="margin-bottom:1.5rem;background:linear-gradient(135deg,#fff,#e0f2fe)">
        <h2>Hola, ${this.user.avatar} ${this.user.alias || this.user.name}! (${this.user.group_name})</h2>
        <p style="margin:0.25rem 0">Has completat <b>${completedVisible} de ${visibleChallenges.length} reptes disponibles</b> (${pct}%).</p>
        <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
      </section>
      <div class="grid grid-3">
        <article class="card unit-card" onclick="App.page='typing';App.render()">
          <div>
            <div class="unit-banner" style="background:#ffca3a">
              <span>⌨️</span>
              <span class="pill">GIMNÀS</span>
            </div>
            <h3>Gimnàs mecanogràfic</h3>
            <p style="font-size:0.9rem;color:var(--muted)">Curs progressiu de 50 exercicis de mecanografia, il·lustració de dits, jocs i ranking propi.</p>
          </div>
          <div>
            <div style="display:flex;justify-content:space-between;font-weight:800;font-size:0.85rem;margin-top:0.75rem">
              <span>🎯 50 exercicis + Jocs</span>
              <span>Entrar ➡️</span>
            </div>
          </div>
        </article>
        ${units.map(u => {
          const uVisible = u.challenges.filter(c => !hiddenSet.has(c.id));
          const uDone = uVisible.filter(c => doneSet.has(c.id)).length;
          const uPct = uVisible.length ? Math.round((uDone / uVisible.length) * 100) : 0;
          return `
            <article class="card unit-card" onclick="App.openUnit('${u.id}')">
              <div>
                <div class="unit-banner" style="background:${u.color}">
                  <span>${u.icon}</span>
                  <span class="pill">${u.code}</span>
                </div>
                <h3>${u.title}</h3>
                <p style="font-size:0.9rem;color:var(--muted)">${u.description}</p>
              </div>
              <div>
                <div class="progress-bar"><div class="progress-fill" style="width:${uPct}%"></div></div>
                <div style="display:flex;justify-content:space-between;font-weight:800;font-size:0.85rem">
                  <span>🎯 ${uDone}/${uVisible.length} retos</span>
                  <span>Entrar ➡️</span>
                </div>
              </div>
            </article>`;
        }).join('')}
      </div>`;
  },

  renderUnit() {
    const u = SQLiteManager.getUnits().find(x => x.id === this.selectedUnitId);
    const doneSet = new Set(SQLiteManager.query('SELECT challenge_id FROM progress WHERE user_id = ?', [this.user.id]).map(r => r.challenge_id));
    const hiddenSet = this.getHiddenChallengeSet();
    const visibleChallenges = u.challenges.filter(c => !hiddenSet.has(c.id));

    return `
      <button class="btn btn-sm" style="margin-bottom:1rem" onclick="App.page='dashboard';App.render()">⬅️ Volver a Unidades</button>
      <div class="card" style="margin-bottom:1.25rem;background:${u.color}">
        <h2>${u.icon} ${u.code}: ${u.title}</h2>
        <p style="margin:0;font-weight:700">${u.description}</p>
      </div>
      <div class="tabs">
        <button class="btn ${this.unitTab === 'study' ? 'btn-secondary' : ''}" onclick="App.unitTab='study';App.render()">📖 Estudio y Simulación</button>
        <button class="btn ${this.unitTab === 'challenges' ? 'btn-primary' : ''}" onclick="App.unitTab='challenges';App.render()">🏆 Retos Prácticos (${visibleChallenges.length})</button>
      </div>
      ${this.unitTab === 'study' ? `
        ${u.id === 'u0' ? Onboarding.render() : ''}
        <div class="card">
          <h3>📚 Teoría clave</h3>
          <ul>${u.study.theory.map(t => `<li>${t}</li>`).join('')}</ul>
          <h3>🧭 Instrucciones exactas</h3>
          <ul>${u.study.instructions.map(i => `<li>${i}</li>`).join('')}</ul>
          ${Simulations.render(u.study.simId)}
        </div>
      ` : `
        <div class="grid grid-2">
          ${visibleChallenges.length ? visibleChallenges.map(c => {
            const isDone = doneSet.has(c.id);
            return `
              <div class="card">
                <div style="display:flex;justify-content:space-between;align-items:center">
                  <span style="font-size:2rem">${c.badge}</span>
                  <span class="pill pill-xp">+${c.xp} XP</span>
                </div>
                <h3>${c.title}</h3>
                <p style="color:var(--muted)">${c.desc}</p>
                ${isDone
                  ? `<div style="display:flex;gap:0.5rem;align-items:center;flex-wrap:wrap">
                       <span class="pill pill-ok">✅ Reto Superado</span>
                       <button class="btn btn-sm" onclick="App.openChallenge('${u.id}','${c.id}')">👁️ Ver enunciado</button>
                     </div>`
                  : `<button class="btn btn-success" onclick="App.openChallenge('${u.id}','${c.id}')">📜 Abrir Reto y Enunciado</button>`}
              </div>`;
          }).join('') : '<div class="card"><p>El profesor ha ocultado temporalmente las tareas de esta unidad.</p></div>'}
        </div>
      `}`;
  },

  renderChallengeModal() {
    if (!this.activeChallenge) return '';
    const { unitId, challenge } = this.activeChallenge;
    const doneSet = new Set(SQLiteManager.query('SELECT challenge_id FROM progress WHERE user_id = ?', [this.user.id]).map(r => r.challenge_id));
    const isDone = doneSet.has(challenge.id);

    return `
      <div style="position:fixed;inset:0;background:rgba(30,27,75,0.65);display:grid;place-items:center;padding:1rem;z-index:100">
        <div class="card" style="max-width:620px;width:100%;max-height:90vh;overflow-y:auto;background:#fff">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.75rem">
            <span class="pill pill-xp">${challenge.badge} +${challenge.xp} XP</span>
            <button class="btn btn-sm" onclick="App.activeChallenge=null;App.render()">✖️ Cerrar</button>
          </div>
          <h2>${challenge.title}</h2>
          <div class="sim-box" style="background:#fef9ef;margin-bottom:1rem">
            <h4 style="margin-top:0">📝 Enunciado de la práctica</h4>
            <p style="margin-bottom:0;font-weight:700">${challenge.statement || challenge.desc}</p>
          </div>
          <div style="margin-bottom:1rem">
            <button class="btn btn-accent btn-sm" onclick="App.showHelpInModal=!App.showHelpInModal;App.render()">
              💡 ${this.showHelpInModal ? 'Ocultar Ayuda' : 'Ayuda (Pasos detallados)'}
            </button>
          </div>
          ${this.showHelpInModal ? `
            <div class="sim-box" style="background:#e0f2fe;margin-bottom:1rem">
              <h4 style="margin-top:0">🧭 Pasos detallados para completar el reto</h4>
              <ol style="margin-bottom:0;padding-left:1.2rem">
                ${(challenge.helpSteps || ['Sigue las instrucciones de la pestaña Estudio.']).map(s => `<li style="margin-bottom:0.35rem">${s}</li>`).join('')}
              </ol>
            </div>
          ` : ''}
          ${!isDone ? `
            <div class="form-group">
              <label>☁️ Enlace de tu entrega en OneDrive (opcional o requerido por el profe)</label>
              <input id="challenge-submission-url" type="url" class="form-control" placeholder="https://onedrive.live.com/..." />
            </div>
          ` : ''}
          <div style="display:flex;justify-content:flex-end;gap:0.6rem">
            ${isDone
              ? `<span class="pill pill-ok">✅ Reto ya superado</span>`
              : `<button class="btn btn-success" onclick="App.completeChallenge('${unitId}','${challenge.id}',${challenge.xp})">🚀 ¡Marcar Reto como Completado!</button>`}
          </div>
        </div>
      </div>`;
  },

  renderRanking() {
    const students = SQLiteManager.query(
      `SELECT name, group_name, xp, avatar FROM users WHERE role = 'alumno' AND status = 'activo' ORDER BY xp DESC`
    );
    const filtered = this.rankingFilterGroup === 'TODOS'
      ? students
      : students.filter(s => s.group_name === this.rankingFilterGroup);

    return `
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.75rem;margin-bottom:1rem">
          <h3 style="margin:0">🏆 Ranking ${this.rankingFilterGroup === 'TODOS' ? 'Global 3º ESO' : `del Grupo ${this.rankingFilterGroup}`}</h3>
          <div style="display:flex;align-items:center;gap:0.5rem">
            <b>Filtrar por grupo:</b>
            <select class="form-control" style="width:auto" onchange="App.rankingFilterGroup=this.value;App.render()">
              <option value="TODOS" ${this.rankingFilterGroup === 'TODOS' ? 'selected' : ''}>🌍 Todos los grupos (Global)</option>
              ${GROUPS.map(g => `<option value="${g}" ${this.rankingFilterGroup === g ? 'selected' : ''}>🏫 ${g}</option>`).join('')}
            </select>
          </div>
        </div>
        ${this.renderRankTable(filtered)}
      </div>`;
  },

  renderRankTable(list) {
    if (!list.length) return '<p>No hay alumnos activos todavía.</p>';
    return `
      <div class="table-wrap">
        <table>
          <thead><tr><th>#</th><th>Alumno/a</th><th>Grupo</th><th>XP</th></tr></thead>
          <tbody>
            ${list.map((s, idx) => `
              <tr>
                <td><b>${idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : idx + 1}</b></td>
                <td>${s.avatar} ${s.name}</td>
                <td>${s.group_name}</td>
                <td><span class="pill pill-xp">${s.xp} XP</span></td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>`;
  },

  renderProfile() {
    const done = SQLiteManager.query('SELECT * FROM progress WHERE user_id = ? ORDER BY completed_at DESC', [this.user.id]);
    const reward = this.getReward(this.user.xp);
    return `
      <div class="grid grid-2">
        <div class="card">
          <h2>${this.user.avatar} ${this.user.name}</h2>
          <p><b>Correo:</b> ${this.user.email}</p>
          <p><b>Rol:</b> ${this.user.role} · <b>Grupo:</b> ${this.user.group_name}</p>
          <p><b>Nivel actual:</b> ${reward.badge} ${reward.title} (${this.user.xp} XP)</p>
          <p><b>Retos superados:</b> ${done.length}</p>
        </div>
        <div class="card">
          <h3>🔐 Cambiar Contraseña</h3>
          <form onsubmit="App.changePassword(event)">
            <div class="form-group">
              <label>Nueva contraseña</label>
              <input id="new-pass-1" type="password" class="form-control" required />
            </div>
            <div class="form-group">
              <label>Repetir contraseña</label>
              <input id="new-pass-2" type="password" class="form-control" required />
            </div>
            <button type="submit" class="btn btn-primary">💾 Guardar contraseña</button>
          </form>
        </div>
      </div>`;
  },

  updateStudentData(e, studentId) {
    e.preventDefault();
    const name = document.getElementById('ed-st-name').value.trim();
    const alias = document.getElementById('ed-st-alias').value.trim();
    const nia = document.getElementById('ed-st-nia').value.trim();
    SQLiteManager.run('UPDATE users SET name = ?, alias = ?, nia = ? WHERE id = ?', [name, alias, nia, studentId]);
    this.toast('💾 Dades de l\'alumne actualitzades');
    this.render();
  },

  resetStudentCredentials(studentId) {
    const rows = SQLiteManager.query('SELECT nia, email FROM users WHERE id = ?', [studentId]);
    if (!rows.length) return;
    const nia = (rows[0].nia || rows[0].email || '12345').trim();
    SQLiteManager.run('UPDATE users SET email = ?, password = ? WHERE id = ?', [nia, nia, studentId]);
    this.toast(`🔄 Usuari i contrasenya resetejats a: ${nia}`);
    this.render();
  },

  renderStudentDetailCard(studentId) {
    const rows = SQLiteManager.query('SELECT * FROM users WHERE id = ?', [studentId]);
    if (!rows.length) return '';
    const st = rows[0];
    const done = SQLiteManager.query('SELECT * FROM progress WHERE user_id = ? ORDER BY completed_at DESC', [st.id]);
    const reward = this.getReward(st.xp);
    const online = this.isOnline(st);
    const lastSeenText = st.last_seen ? new Date(st.last_seen).toLocaleString('es-ES') : 'Sin registro';

    return `
      <div class="card" style="margin-bottom:1.25rem;background:#f0f9ff">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem">
          <h3>📊 Estadísticas de ${st.avatar} ${st.name} (${st.group_name}) ${online ? '<span class="pill pill-ok">🟢 En línea</span>' : ''}</h3>
          <button class="btn btn-sm" onclick="App.selectedStudentId=null;App.render()">✖️ Cerrar detalle</button>
        </div>
        <p><b>Nivel:</b> ${reward.badge} ${reward.title} · <b>XP Total:</b> ${st.xp} XP · <b>Retos completados:</b> ${done.length}</p>
        <p><b>🕒 Última connexió:</b> ${lastSeenText} · <b>⏱️ Temps acumulat:</b> ${this.formatDuration(st.total_seconds)}</p>
        <form onsubmit="App.updateStudentData(event, ${st.id})" style="background:#fff;padding:0.75rem;border:2px solid #1e1b4b;border-radius:12px;margin-bottom:0.75rem">
          <div class="grid grid-3">
            <div class="form-group" style="margin-bottom:0.5rem"><label>Nom</label><input id="ed-st-name" class="form-control" value="${st.name}" required /></div>
            <div class="form-group" style="margin-bottom:0.5rem"><label>Àlies</label><input id="ed-st-alias" class="form-control" value="${st.alias || ''}" /></div>
            <div class="form-group" style="margin-bottom:0.5rem"><label>NIA</label><input id="ed-st-nia" class="form-control" value="${st.nia || ''}" /></div>
          </div>
          <div style="display:flex;gap:0.5rem;flex-wrap:wrap">
            <button type="submit" class="btn btn-secondary btn-sm">💾 Guardar dades</button>
            <button type="button" class="btn btn-accent btn-sm" onclick="App.resetStudentCredentials(${st.id})">🔄 Resetear usuari i clau al NIA</button>
            ${st.role !== 'superadmin' && (this.user.role === 'superadmin' || st.role === 'alumno')
              ? `<button type="button" class="btn btn-primary btn-sm" onclick="App.deleteUser(${st.id})">🗑️ Eliminar usuari</button>`
              : ''}
          </div>
        </form>
        ${done.length ? `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Unidad</th><th>Reto</th><th>Entrega (OneDrive)</th><th>XP</th><th>Fecha</th></tr></thead>
              <tbody>
                ${done.map(d => {
                  const u = SQLiteManager.getUnits().find(x => x.id === d.unit_id);
                  const ch = u?.challenges.find(c => c.id === d.challenge_id);
                  const link = d.submission_url
                    ? `<a href="${d.submission_url}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm">🔗 Ver entrega</a>`
                    : `<span style="color:var(--muted)">Sin enlace</span>`;
                  return `<tr><td>${u ? u.code : d.unit_id}</td><td>${ch ? ch.title : d.challenge_id}</td><td>${link}</td><td>+${d.xp_earned} XP</td><td>${d.completed_at}</td></tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
        ` : '<p>Este alumno aún no ha completado ningún reto.</p>'}
      </div>`;
  },

  renderAdminDashboard(role) {
    const isSuper = role === 'superadmin';
    let users = SQLiteManager.query('SELECT * FROM users ORDER BY status DESC, xp DESC');
    if (!isSuper) {
      // Cada profesor solo gestiona los alumnos de su grupo
      users = users.filter(u => u.role === 'alumno' && u.group_name === this.user.group_name);
    } else {
      if (this.adminFilterGroup !== 'TODOS') users = users.filter(u => u.group_name === this.adminFilterGroup);
      if (this.adminFilterRole !== 'TODOS') users = users.filter(u => u.role === this.adminFilterRole);
    }

    const waiting = users.filter(u => u.status === 'espera');
    const activeStudents = users.filter(u => u.role === 'alumno' && u.status === 'activo');
    const avgXp = activeStudents.length ? Math.round(activeStudents.reduce((a, b) => a + b.xp, 0) / activeStudents.length) : 0;
    const hiddenSet = this.getHiddenChallengeSet();

    return `
      <div class="grid grid-3" style="margin-bottom:1.25rem">
        <div class="card"><h3>⏳ En espera</h3><p style="font-size:2rem;margin:0;font-weight:900">${waiting.length}</p></div>
        <div class="card"><h3>🎒 Alumnos activos</h3><p style="font-size:2rem;margin:0;font-weight:900">${activeStudents.length}</p></div>
        <div class="card"><h3>⭐ Media XP</h3><p style="font-size:2rem;margin:0;font-weight:900">${avgXp} XP</p></div>
      </div>

      ${this.selectedStudentId ? this.renderStudentDetailCard(this.selectedStudentId) : ''}

      ${isSuper ? `
        <div class="card" style="margin-bottom:1.25rem;display:flex;flex-wrap:wrap;gap:0.8rem;align-items:center;justify-content:space-between">
          <div style="display:flex;gap:0.6rem;flex-wrap:wrap;align-items:center">
            <b>Filtros Superadmin:</b>
            <select class="form-control" style="width:auto" onchange="App.adminFilterGroup=this.value;App.render()">
              <option value="TODOS" ${this.adminFilterGroup === 'TODOS' ? 'selected' : ''}>Todos los grupos</option>
              ${GROUPS.map(g => `<option value="${g}" ${this.adminFilterGroup === g ? 'selected' : ''}>${g}</option>`).join('')}
            </select>
            <select class="form-control" style="width:auto" onchange="App.adminFilterRole=this.value;App.render()">
              <option value="TODOS" ${this.adminFilterRole === 'TODOS' ? 'selected' : ''}>Todos los roles</option>
              <option value="alumno" ${this.adminFilterRole === 'alumno' ? 'selected' : ''}>Alumnos</option>
              <option value="profesor" ${this.adminFilterRole === 'profesor' ? 'selected' : ''}>Profesores</option>
            </select>
          </div>
          <div style="display:flex;gap:0.5rem;flex-wrap:wrap">
            <button class="btn btn-accent btn-sm" onclick="SQLiteManager.exportFile()">💾 Descargar .sqlite</button>
            <label class="btn btn-secondary btn-sm" style="cursor:pointer">
              📂 Cargar .sqlite
              <input type="file" accept=".sqlite,.db" style="display:none" onchange="SQLiteManager.importFile(this.files[0]).then(()=>{App.toast('Base SQLite cargada');App.render();})" />
            </label>
          </div>
        </div>

        <div class="card" style="margin-bottom:1.25rem">
          <h3>🦉 Registrar nou Professor/a</h3>
          <form onsubmit="App.addTeacher(event)" style="display:flex;gap:0.5rem;flex-wrap:wrap;align-items:flex-end">
            <input id="new-t-name" class="form-control" style="flex:1;min-width:150px" placeholder="Nom complet" required />
            <input id="new-t-email" type="email" class="form-control" style="flex:1;min-width:170px" placeholder="Correu @edu.gva.es" required />
            <input id="new-t-pass" type="password" class="form-control" style="width:130px" placeholder="Contrasenya" required />
            <select id="new-t-group" class="form-control" style="width:auto">
              ${GROUPS.map(g => `<option value="${g}">${g}</option>`).join('')}
            </select>
            <button type="submit" class="btn btn-success btn-sm">➕ Registrar Professor</button>
          </form>
        </div>
      ` : ''}

      <div class="card" style="margin-bottom:1.25rem">
        <h3>📥 Importar Alumnos desde ITACA (Listado rápido)</h3>
        <p style="font-size:0.9rem;color:var(--muted);margin-top:0">Pega una línea por alumno con el formato: <code>Apellidos, Nombre NIA</code>. Se crearán activos con correo <code>NIA@alu.edu.gva.es</code> y contraseña su <code>NIA</code>.</p>
        <form onsubmit="App.importItacaStudents(event, '${this.user.group_name}')">
          ${isSuper ? `
            <div class="form-group">
              <label>Grupo destino</label>
              <select id="itaca-group" class="form-control" style="max-width:220px">
                ${GROUPS.map(g => `<option value="${g}">${g}</option>`).join('')}
              </select>
            </div>
          ` : ''}
          <div class="form-group">
            <textarea id="itaca-list" class="form-control" rows="4" placeholder="García López, Lucía 10293847&#10;Pérez Martínez, Mateo 56473829" required></textarea>
          </div>
          <button type="submit" class="btn btn-success btn-sm">➕ Importar Alumnos</button>
        </form>
      </div>

      <div class="card" style="margin-bottom:1.25rem">
        <h3>⏳ Solicitudes en Espera de Aprobación</h3>
        ${waiting.length ? `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Nombre</th><th>Correo</th><th>Rol</th><th>Grupo</th><th>Acciones</th></tr></thead>
              <tbody>
                ${waiting.map(u => `
                  <tr>
                    <td>${u.avatar} ${u.name}</td>
                    <td>${u.email}</td>
                    <td>${u.role}</td>
                    <td>${u.group_name}</td>
                    <td>
                      <button class="btn btn-success btn-sm" onclick="App.updateUserStatus(${u.id},'activo')">✅ Aprobar</button>
                      <button class="btn btn-primary btn-sm" onclick="App.updateUserStatus(${u.id},'rechazado')">❌ Rechazar</button>
                    </td>
                  </tr>`).join('')}
              </tbody>
            </table>
          </div>
        ` : '<p>No hay usuarios pendientes de aprobación.</p>'}
      </div>

      <div class="card" style="margin-bottom:1.25rem">
        <h3>📊 Estadísticas y Gestión de Grupos (haz clic en un alumno para ver su evolución)</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Usuario</th><th>Rol</th><th>Grupo (Cambiar)</th><th>Estado</th><th>XP</th><th>Nivel</th><th>Acció</th></tr></thead>
            <tbody>
              ${users.map(u => {
                const r = this.getReward(u.xp);
                const online = this.isOnline(u);
                return `
                  <tr>
                    <td>
                      <button class="btn btn-sm" style="${online ? 'background:#dcfce7;border-color:#16a34a' : ''}" onclick="App.selectedStudentId=${u.id};App.render()">
                        ${online ? '🟢 ' : ''}${u.avatar} ${u.name}
                      </button>
                    </td>
                    <td>${u.role}</td>
                    <td>
                      ${u.role === 'superadmin' ? u.group_name : `
                        <select class="form-control" style="width:auto;padding:0.25rem 0.5rem" onchange="App.changeUserGroup(${u.id}, this.value)">
                          ${GROUPS.map(g => `<option value="${g}" ${u.group_name === g ? 'selected' : ''}>${g}</option>`).join('')}
                        </select>`}
                    </td>
                    <td><span class="pill ${u.status === 'activo' ? 'pill-ok' : 'pill-wait'}">${u.status}</span></td>
                    <td><b>${u.xp} XP</b></td>
                    <td>${r.badge} ${r.title}</td>
                    <td>
                      ${u.role !== 'superadmin' && (isSuper || u.role === 'alumno')
                        ? `<button class="btn btn-primary btn-sm" style="padding:0.2rem 0.5rem" onclick="App.deleteUser(${u.id})">🗑️</button>`
                        : ''}
                    </td>
                  </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h3>👁️ Mostrar / Ocultar Tareas para el Alumnado</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Unidad</th><th>Reto / Práctica</th><th>XP</th><th>Estado</th><th>Acción</th></tr></thead>
            <tbody>
              ${SQLiteManager.getUnits().flatMap(u => u.challenges.map(c => {
                const isHidden = hiddenSet.has(c.id);
                return `
                  <tr>
                    <td><b>${u.code}</b></td>
                    <td>${c.badge} ${c.title}</td>
                    <td>${c.xp} XP</td>
                    <td><span class="pill ${isHidden ? 'pill-wait' : 'pill-ok'}">${isHidden ? 'Oculta' : 'Visible'}</span></td>
                    <td>
                      <button class="btn btn-sm ${isHidden ? 'btn-success' : 'btn-primary'}" onclick="App.toggleChallengeVisibility('${c.id}')">
                        ${isHidden ? '👁️ Mostrar' : '🙈 Ocultar'}
                      </button>
                    </td>
                  </tr>`;
              })).join('')}
            </tbody>
          </table>
        </div>
      </div>
      ${this.renderCourseEditor()}
      ${this.renderTypingAdmin()}`;
  },

  renderTypingAdmin() {
    const hidden = TypingGym.getHiddenSet();
    return `
      <div class="card" style="margin-top:1.25rem">
        <h3>⌨️ Activar / Desactivar Ejercicios del Gimnàs Mecanogràfic (50)</h3>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:0.5rem;max-height:300px;overflow-y:auto;padding:0.25rem">
          ${TYPING_EXERCISES.map(ex => {
            const isHidden = hidden.has(ex.id);
            return `
              <div style="display:flex;justify-content:space-between;align-items:center;padding:0.4rem 0.6rem;border:2px solid #1e1b4b;border-radius:10px;background:${isHidden ? '#f1f5f9' : '#dcfce7'}">
                <span style="font-size:0.82rem;font-weight:700">${ex.title}</span>
                <button class="btn btn-sm ${isHidden ? 'btn-success' : 'btn-primary'}" style="padding:0.2rem 0.5rem;font-size:0.75rem" onclick="TypingGym.toggleVisibility(${ex.id})">
                  ${isHidden ? 'Activar' : 'Ocultar'}
                </button>
              </div>`;
          }).join('')}
        </div>
      </div>`;
  },

  addUnit(e) {
    e.preventDefault();
    const units = SQLiteManager.getUnits();
    const id = 'u' + Date.now();
    units.push({
      id,
      code: document.getElementById('new-u-code').value.trim() || 'NOVA UNITAT',
      title: document.getElementById('new-u-title').value.trim(),
      icon: document.getElementById('new-u-icon').value.trim() || '📘',
      color: '#00bbf9',
      description: document.getElementById('new-u-desc').value.trim(),
      study: { theory: ['Contingut inicial de la unitat.'], instructions: ['1. Llig la teoria.'], simId: 'sim-screenshot' },
      challenges: []
    });
    SQLiteManager.saveUnits(units);
    this.editorUnitId = id;
    this.toast('✅ Unidad añadida');
    this.render();
  },

  deleteUnit(unitId) {
    const units = SQLiteManager.getUnits().filter(u => u.id !== unitId);
    SQLiteManager.saveUnits(units);
    this.editorUnitId = units[0]?.id || null;
    this.toast('🗑️ Unidad eliminada');
    this.render();
  },

  updateUnitInfo(e, unitId) {
    e.preventDefault();
    const units = SQLiteManager.getUnits();
    const u = units.find(x => x.id === unitId);
    if (!u) return;
    u.title = document.getElementById('ed-u-title').value.trim();
    u.description = document.getElementById('ed-u-desc').value.trim();
    SQLiteManager.saveUnits(units);
    this.toast('💾 Unidad actualizada');
    this.render();
  },

  addTheory(e, unitId) {
    e.preventDefault();
    const units = SQLiteManager.getUnits();
    const u = units.find(x => x.id === unitId);
    const txt = document.getElementById('ed-new-theory').value.trim();
    if (u && txt) {
      u.study.theory.push(txt);
      SQLiteManager.saveUnits(units);
      this.toast('📖 Contenido teórico añadido');
      this.render();
    }
  },

  deleteTheory(unitId, idx) {
    const units = SQLiteManager.getUnits();
    const u = units.find(x => x.id === unitId);
    if (u) {
      u.study.theory.splice(idx, 1);
      SQLiteManager.saveUnits(units);
      this.render();
    }
  },

  addChallenge(e, unitId) {
    e.preventDefault();
    const units = SQLiteManager.getUnits();
    const u = units.find(x => x.id === unitId);
    if (!u) return;
    const stepsRaw = document.getElementById('ed-c-steps').value.trim();
    u.challenges.push({
      id: `${unitId}-c${Date.now()}`,
      title: document.getElementById('ed-c-title').value.trim(),
      xp: parseInt(document.getElementById('ed-c-xp').value || 100, 10),
      badge: document.getElementById('ed-c-badge').value.trim() || '⭐',
      desc: document.getElementById('ed-c-statement').value.trim(),
      statement: document.getElementById('ed-c-statement').value.trim(),
      helpSteps: stepsRaw ? stepsRaw.split('\n').map(s => s.trim()).filter(Boolean) : ['Sigue las instrucciones de la unidad.']
    });
    SQLiteManager.saveUnits(units);
    this.toast('🏆 Reto añadido a la unidad');
    this.render();
  },

  deleteChallenge(unitId, challengeId) {
    const units = SQLiteManager.getUnits();
    const u = units.find(x => x.id === unitId);
    if (u) {
      u.challenges = u.challenges.filter(c => c.id !== challengeId);
      SQLiteManager.saveUnits(units);
      this.toast('🗑️ Reto eliminado');
      this.render();
    }
  },

  renderCourseEditor() {
    const units = SQLiteManager.getUnits();
    const u = units.find(x => x.id === this.editorUnitId) || units[0];
    return `
      <div class="card" style="margin-top:1.25rem;background:#fef9ef">
        <h3>📚 Editor de Unidades, Teoría y Retos</h3>
        <div class="grid grid-2" style="margin-bottom:1rem">
          <div>
            <label><b>Seleccionar unidad a editar:</b></label>
            <div style="display:flex;gap:0.5rem;margin-top:0.35rem">
              <select class="form-control" onchange="App.editorUnitId=this.value;App.render()">
                ${units.map(x => `<option value="${x.id}" ${u && x.id === u.id ? 'selected' : ''}>${x.code}: ${x.title}</option>`).join('')}
              </select>
              ${u ? `<button class="btn btn-primary btn-sm" onclick="App.deleteUnit('${u.id}')">🗑️ Eliminar</button>` : ''}
            </div>
          </div>
          <form onsubmit="App.addUnit(event)" style="display:flex;gap:0.4rem;flex-wrap:wrap;align-items:flex-end">
            <input id="new-u-code" class="form-control" style="width:110px" placeholder="UNITAT 8" required />
            <input id="new-u-icon" class="form-control" style="width:60px" placeholder="📘" />
            <input id="new-u-title" class="form-control" style="flex:1;min-width:140px" placeholder="Título nueva unidad" required />
            <input id="new-u-desc" class="form-control" style="width:100%" placeholder="Descripción breve" required />
            <button type="submit" class="btn btn-success btn-sm">➕ Crear Unidad</button>
          </form>
        </div>

        ${u ? `
          <div class="grid grid-2">
            <div class="card">
              <h4>✏️ Editar Unidad y Teoría (${u.code})</h4>
              <form onsubmit="App.updateUnitInfo(event, '${u.id}')" style="margin-bottom:1rem">
                <div class="form-group"><label>Título</label><input id="ed-u-title" class="form-control" value="${u.title}" required /></div>
                <div class="form-group"><label>Descripción</label><input id="ed-u-desc" class="form-control" value="${u.description}" required /></div>
                <button type="submit" class="btn btn-secondary btn-sm">💾 Guardar cambios</button>
              </form>
              <h5>📖 Contenidos teóricos</h5>
              <ul style="padding-left:1.2rem">
                ${u.study.theory.map((t, i) => `
                  <li style="margin-bottom:0.35rem">${t}
                    <button class="btn btn-sm" style="padding:0.1rem 0.4rem" onclick="App.deleteTheory('${u.id}', ${i})">❌</button>
                  </li>`).join('')}
              </ul>
              <form onsubmit="App.addTheory(event, '${u.id}')" style="display:flex;gap:0.4rem">
                <input id="ed-new-theory" class="form-control" placeholder="Nuevo punto de teoría..." required />
                <button type="submit" class="btn btn-accent btn-sm">➕ Añadir</button>
              </form>
            </div>

            <div class="card">
              <h4>🏆 Retos de ${u.code} (${u.challenges.length})</h4>
              <ul style="padding-left:1.2rem;margin-bottom:1rem">
                ${u.challenges.map(c => `
                  <li style="margin-bottom:0.35rem">${c.badge} <b>${c.title}</b> (${c.xp} XP)
                    <button class="btn btn-sm" style="padding:0.1rem 0.4rem" onclick="App.deleteChallenge('${u.id}', '${c.id}')">🗑️</button>
                  </li>`).join('')}
              </ul>
              <h5>➕ Añadir nuevo reto / práctica</h5>
              <form onsubmit="App.addChallenge(event, '${u.id}')">
                <div class="grid grid-2">
                  <div class="form-group"><label>Título del reto</label><input id="ed-c-title" class="form-control" required /></div>
                  <div class="form-group"><label>XP / Insignia</label>
                    <div style="display:flex;gap:0.4rem">
                      <input id="ed-c-xp" type="number" class="form-control" value="100" required />
                      <input id="ed-c-badge" class="form-control" style="width:60px" value="⭐" />
                    </div>
                  </div>
                </div>
                <div class="form-group"><label>Enunciado de la práctica</label><textarea id="ed-c-statement" class="form-control" rows="2" required></textarea></div>
                <div class="form-group"><label>Pasos de ayuda (uno por línea)</label><textarea id="ed-c-steps" class="form-control" rows="2" placeholder="1. Abre Word..."></textarea></div>
                <button type="submit" class="btn btn-success btn-sm">➕ Añadir Reto</button>
              </form>
            </div>
          </div>
        ` : ''}
      </div>`;
  }
};

window.addEventListener('DOMContentLoaded', () => App.init());
