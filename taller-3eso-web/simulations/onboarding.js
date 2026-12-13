const Onboarding = {
  step: 'avatar', // 'avatar' | 'tour'
  avatarTab: 'cara', // 'cara' | 'pelo' | 'ojos' | 'extras'
  tourIndex: 0,
  cfg: {
    sex: 'chico',
    skin: '#f6d5b0',
    hairColor: '#3b2f2f',
    hairLen: 'corto',
    eyes: 'normal',
    mouth: 'sonrisa',
    nose: 'redonda',
    glasses: 'no',
    bg: '#e0f2fe',
    shirt: '#ff595e'
  },

  badWords: ['tonto', 'idiota', 'imbecil', 'puta', 'mierda', 'cabron', 'gilipollas', 'subnormal', 'capullo', 'zorra'],

  tourSteps: [
    {
      icon: '⌨️',
      title: '1. Entra al Gimnàs Mecanogràfic',
      color: '#ffca3a',
      desc: 'Tu primera parada diaria: 50 ejercicios progresivos, teclado de colores por dedo y juegos contrarreloj.',
      actionLabel: '⌨️ Abrir Gimnàs Mecanogràfic',
      actionPage: 'typing'
    },
    {
      icon: '📚',
      title: '2. Explora las Unidades y Tareas',
      color: '#00bbf9',
      desc: 'Aquí encontrarás todas las unidades del curso, la teoría, simulaciones interactivas y los retos para entregar por OneDrive.',
      actionLabel: '📚 Ir a Unidades y Tareas',
      actionPage: 'dashboard'
    },
    {
      icon: '🥇',
      title: '3. Mira tu puesto en el Ranking',
      color: '#ff70a6',
      desc: 'Comprueba cómo ya apareces en la clasificación de tu aula y en el Ranking Global de 3º ESO.',
      actionLabel: '🏆 Ver mi puesto en el Ranking',
      actionPage: 'ranking'
    }
  ],

  randomizeAvatar() {
    const skins = ['#fde2c4', '#f6d5b0', '#d99b66', '#8d5524'];
    const hairs = ['#3b2f2f', '#1e1b4b', '#f4d03f', '#ff595e', '#6a4c93'];
    const lens = ['corto', 'largo', 'rapado'];
    const eyes = ['normal', 'feliz', 'guino'];
    const mouths = ['sonrisa', 'risa', 'serio'];
    const shirts = ['#ff595e', '#1982c4', '#8ac926', '#6a4c93', '#ffca3a'];
    const pick = arr => arr[Math.floor(Math.random() * arr.length)];
    this.cfg.skin = pick(skins);
    this.cfg.hairColor = pick(hairs);
    this.cfg.hairLen = pick(lens);
    this.cfg.eyes = pick(eyes);
    this.cfg.mouth = pick(mouths);
    this.cfg.shirt = pick(shirts);
    this.cfg.glasses = Math.random() > 0.6 ? 'si' : 'no';
    App.render();
  },

  renderAvatarSVG() {
    const { skin, hairColor, hairLen, eyes, mouth, nose, glasses, bg, shirt } = this.cfg;
    const hairBack = hairLen === 'largo'
      ? `<rect x="30" y="25" width="80" height="88" rx="32" fill="${hairColor}" stroke="#1e1b4b" stroke-width="3"/>`
      : '';
    const hairTop = hairLen === 'rapado'
      ? `<path d="M38 55 Q70 25 102 55" fill="none" stroke="${hairColor}" stroke-width="8" stroke-linecap="round"/>`
      : `<path d="M34 60 Q70 12 106 60 Q90 40 70 42 Q50 40 34 60 Z" fill="${hairColor}" stroke="#1e1b4b" stroke-width="3"/>`;

    const eyesSvg = eyes === 'feliz'
      ? `<path d="M50 68 Q56 61 62 68" fill="none" stroke="#1e1b4b" stroke-width="3" stroke-linecap="round"/>
         <path d="M78 68 Q84 61 90 68" fill="none" stroke="#1e1b4b" stroke-width="3" stroke-linecap="round"/>`
      : eyes === 'guino'
      ? `<circle cx="56" cy="68" r="5" fill="#1e1b4b"/><circle cx="57.5" cy="66.5" r="1.5" fill="#fff"/>
         <path d="M78 68 Q84 61 90 68" fill="none" stroke="#1e1b4b" stroke-width="3" stroke-linecap="round"/>`
      : `<circle cx="56" cy="68" r="5" fill="#1e1b4b"/><circle cx="57.5" cy="66.5" r="1.5" fill="#fff"/>
         <circle cx="84" cy="68" r="5" fill="#1e1b4b"/><circle cx="85.5" cy="66.5" r="1.5" fill="#fff"/>`;

    const mouthSvg = mouth === 'risa'
      ? `<path d="M55 88 Q70 105 85 88 Z" fill="#fff" stroke="#1e1b4b" stroke-width="2.5"/>`
      : mouth === 'serio'
      ? `<line x1="60" y1="92" x2="80" y2="92" stroke="#1e1b4b" stroke-width="3" stroke-linecap="round"/>`
      : `<path d="M57 90 Q70 101 83 90" fill="none" stroke="#1e1b4b" stroke-width="3" stroke-linecap="round"/>`;

    const noseSvg = nose === 'picuda'
      ? `<path d="M70 71 L75 81 L67 81" fill="none" stroke="#1e1b4b" stroke-width="2.5" stroke-linecap="round"/>`
      : `<circle cx="70" cy="79" r="3.5" fill="#d97757"/>`;

    const glassesSvg = glasses === 'si'
      ? `<rect x="44" y="59" width="23" height="17" rx="4" fill="rgba(255,255,255,0.25)" stroke="#1e1b4b" stroke-width="3"/>
         <rect x="73" y="59" width="23" height="17" rx="4" fill="rgba(255,255,255,0.25)" stroke="#1e1b4b" stroke-width="3"/>
         <line x1="67" y1="67" x2="73" y2="67" stroke="#1e1b4b" stroke-width="3"/>`
      : '';

    return `
      <svg width="150" height="150" viewBox="0 0 140 140" style="background:${bg};border:3px solid #1e1b4b;border-radius:22px;box-shadow:4px 4px 0 #1e1b4b">
        <path d="M30 140 Q70 105 110 140 Z" fill="${shirt}" stroke="#1e1b4b" stroke-width="3"/>
        ${hairBack}
        <circle cx="70" cy="74" r="34" fill="${skin}" stroke="#1e1b4b" stroke-width="3"/>
        ${hairTop}
        ${eyesSvg}
        ${glassesSvg}
        ${noseSvg}
        ${mouthSvg}
      </svg>`;
  },

  saveAvatarAndAlias(e) {
    e.preventDefault();
    const alias = document.getElementById('ob-alias').value.trim();
    const email = document.getElementById('ob-email').value.trim().toLowerCase();
    const lower = alias.toLowerCase();
    if (this.badWords.some(w => lower.includes(w))) {
      SQLiteManager.run('UPDATE users SET xp = MAX(0, xp - 20) WHERE id = ?', [App.user.id]);
      App.refreshUser();
      App.toast('⚠️ Alias irrespetuoso detectado. Sanción aplicada: -20 XP.');
      App.render();
      return;
    }
    SQLiteManager.run('UPDATE users SET alias = ?, email = ? WHERE id = ?', [alias, email, App.user.id]);
    App.refreshUser();
    App.toast(`🎉 ¡Avatar, alias "${alias}" y correo guardados!`);
    this.step = 'tour';
    this.tourIndex = 0;
    App.render();
  },

  render() {
    return `
      <div class="card" style="margin-bottom:1.25rem;background:#fef9ef">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:1rem">
          <h3 style="margin:0">🎨 Misión Inicial: Crea tu Avatar y Recorre la Web</h3>
          <div style="display:flex;gap:0.5rem">
            <button class="btn btn-sm ${this.step === 'avatar' ? 'btn-primary' : ''}" onclick="Onboarding.step='avatar';App.render()">1. Crear Avatar</button>
            <button class="btn btn-sm ${this.step === 'tour' ? 'btn-secondary' : ''}" onclick="Onboarding.step='tour';App.render()">2. Tour Guiado</button>
          </div>
        </div>

        ${this.step === 'avatar' ? `
          <div class="grid grid-2" style="align-items:center">
            <div style="text-align:center">
              ${this.renderAvatarSVG()}
              <div style="margin-top:0.6rem">
                <button type="button" class="btn btn-accent btn-sm" onclick="Onboarding.randomizeAvatar()">🎲 Aleatorio (Cartoonify)</button>
              </div>
              <p style="font-weight:800;margin-top:0.4rem">${App.user.alias ? `Alias actual: ${App.user.alias}` : 'Personaliza tu personaje'}</p>
            </div>
            <form onsubmit="Onboarding.saveAvatarAndAlias(event)">
              <div class="grid grid-2">
                <div class="form-group">
                  <label>Sexo / Estilo</label>
                  <select class="form-control" onchange="Onboarding.cfg.sex=this.value;App.render()">
                    <option value="chico" ${this.cfg.sex==='chico'?'selected':''}>Chico</option>
                    <option value="chica" ${this.cfg.sex==='chica'?'selected':''}>Chica</option>
                    <option value="neutro" ${this.cfg.sex==='neutro'?'selected':''}>Neutro</option>
                  </select>
                </div>
                <div class="form-group">
                  <label>Color de piel</label>
                  <select class="form-control" onchange="Onboarding.cfg.skin=this.value;App.render()">
                    <option value="#fde2c4" ${this.cfg.skin==='#fde2c4'?'selected':''}>Claro</option>
                    <option value="#f6d5b0" ${this.cfg.skin==='#f6d5b0'?'selected':''}>Medio</option>
                    <option value="#d99b66" ${this.cfg.skin==='#d99b66'?'selected':''}>Moreno</option>
                    <option value="#8d5524" ${this.cfg.skin==='#8d5524'?'selected':''}>Oscuro</option>
                  </select>
                </div>
                <div class="form-group">
                  <label>Color de pelo</label>
                  <select class="form-control" onchange="Onboarding.cfg.hairColor=this.value;App.render()">
                    <option value="#3b2f2f" ${this.cfg.hairColor==='#3b2f2f'?'selected':''}>Castaño</option>
                    <option value="#1e1b4b" ${this.cfg.hairColor==='#1e1b4b'?'selected':''}>Negro</option>
                    <option value="#f4d03f" ${this.cfg.hairColor==='#f4d03f'?'selected':''}>Rubio</option>
                    <option value="#ff595e" ${this.cfg.hairColor==='#ff595e'?'selected':''}>Rojo / Fantasía</option>
                  </select>
                </div>
                <div class="form-group">
                  <label>Longitud de pelo</label>
                  <select class="form-control" onchange="Onboarding.cfg.hairLen=this.value;App.render()">
                    <option value="corto" ${this.cfg.hairLen==='corto'?'selected':''}>Corto</option>
                    <option value="largo" ${this.cfg.hairLen==='largo'?'selected':''}>Largo</option>
                    <option value="rapado" ${this.cfg.hairLen==='rapado'?'selected':''}>Rapado</option>
                  </select>
                </div>
                <div class="form-group">
                  <label>Ojos</label>
                  <select class="form-control" onchange="Onboarding.cfg.eyes=this.value;App.render()">
                    <option value="normal" ${this.cfg.eyes==='normal'?'selected':''}>Normales</option>
                    <option value="feliz" ${this.cfg.eyes==='feliz'?'selected':''}>Felices</option>
                    <option value="guino" ${this.cfg.eyes==='guino'?'selected':''}>Guiño</option>
                  </select>
                </div>
                <div class="form-group">
                  <label>Nariz / Gafas</label>
                  <div style="display:flex;gap:0.35rem">
                    <select class="form-control" onchange="Onboarding.cfg.nose=this.value;App.render()">
                      <option value="redonda" ${this.cfg.nose==='redonda'?'selected':''}>Redonda</option>
                      <option value="picuda" ${this.cfg.nose==='picuda'?'selected':''}>Picuda</option>
                    </select>
                    <select class="form-control" onchange="Onboarding.cfg.glasses=this.value;App.render()">
                      <option value="no" ${this.cfg.glasses==='no'?'selected':''}>Sin gafas</option>
                      <option value="si" ${this.cfg.glasses==='si'?'selected':''}>Con gafas</option>
                    </select>
                  </div>
                </div>
              </div>
              <div class="grid grid-2">
                <div class="form-group">
                  <label>Tu Alias (sin faltas de respeto)</label>
                  <input id="ob-alias" type="text" class="form-control" value="${App.user.alias || ''}" placeholder="Ej: CyberFox3A" required />
                </div>
                <div class="form-group">
                  <label>Tu Correo Electrónico</label>
                  <input id="ob-email" type="email" class="form-control" value="${App.user.email || ''}" required />
                </div>
              </div>
              <button type="submit" class="btn btn-success">💾 Guardar Avatar, Alias y Correo ➡️</button>
            </form>
          </div>
        ` : `
          <div class="sim-box" style="background:${this.tourSteps[this.tourIndex].color};text-align:center">
            <div style="font-size:3rem">${this.tourSteps[this.tourIndex].icon}</div>
            <h3>${this.tourSteps[this.tourIndex].title}</h3>
            <p style="font-weight:700;max-width:600px;margin:0.5rem auto 1rem">${this.tourSteps[this.tourIndex].desc}</p>
            <div style="margin-bottom:1rem">
              <button class="btn btn-accent" onclick="App.page='${this.tourSteps[this.tourIndex].actionPage}';App.render()">
                ${this.tourSteps[this.tourIndex].actionLabel}
              </button>
            </div>
            <div style="display:flex;justify-content:center;gap:0.75rem">
              <button class="btn btn-sm" ${this.tourIndex === 0 ? 'disabled' : ''} onclick="Onboarding.tourIndex--;App.render()">⬅️ Anterior</button>
              ${this.tourIndex < this.tourSteps.length - 1
                ? `<button class="btn btn-primary btn-sm" onclick="Onboarding.tourIndex++;App.render()">Siguiente paso ➡️</button>`
                : `<button class="btn btn-success btn-sm" onclick="App.toast('🎉 ¡Tour completado!');App.page='ranking';App.render()">🏆 Ir al Ranking ahora</button>`}
            </div>
          </div>
        `}
      </div>`;
  }
};
