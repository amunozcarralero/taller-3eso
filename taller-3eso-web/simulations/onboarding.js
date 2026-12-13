const Onboarding = {
  step: 'avatar', // 'avatar' | 'tour'
  tourIndex: 0,
  cfg: {
    sex: 'chico',
    skin: '#f6d5b0',
    hairColor: '#3b2f2f',
    hairLen: 'corto',
    eyes: 'normal',
    nose: 'redonda',
    glasses: 'no'
  },

  badWords: ['tonto', 'idiota', 'imbecil', 'puta', 'mierda', 'cabron', 'gilipollas', 'subnormal', 'capullo', 'zorra'],

  tourSteps: [
    {
      icon: '⌨️',
      title: '1. El Gimnàs Mecanogràfic',
      color: '#ffca3a',
      desc: 'Tu primera parada diaria. Tiene 50 ejercicios súper progresivos (desde colocar los índices en F y J hasta escribir textos completos), teclado ilustrado con colores por dedo, juegos contrarreloj y su propio Ranking.'
    },
    {
      icon: '📚',
      title: '2. Unidades y Simulaciones',
      color: '#00bbf9',
      desc: 'Cada unidad tiene una zona de Estudio con la teoría clave, instrucciones exactas y simulaciones interactivas (conversor binario, fórmulas de Calc, radar anti-phishing, filtros GIMP...).'
    },
    {
      icon: '🏆',
      title: '3. Retos y Entregas en OneDrive',
      color: '#8ac926',
      desc: 'Las prácticas se presentan como Retos. Al abrir un reto verás su enunciado, un botón de Ayuda paso a paso y un espacio para pegar el enlace de tu archivo en OneDrive.'
    },
    {
      icon: '🥇',
      title: '4. Ranking y Recompensas',
      color: '#ff70a6',
      desc: 'Cada reto y ejercicio suma XP para subir de nivel (de Novato Digital a Leyenda 3º ESO). Puedes consultar el Ranking de tu aula o el Ranking Global de todo 3º ESO.'
    }
  ],

  renderAvatarSVG() {
    const { skin, hairColor, hairLen, eyes, nose, glasses } = this.cfg;
    const hairBack = hairLen === 'largo'
      ? `<rect x="32" y="25" width="76" height="85" rx="30" fill="${hairColor}" stroke="#1e1b4b" stroke-width="3"/>`
      : '';
    const hairTop = hairLen === 'rapado'
      ? `<path d="M38 55 Q70 25 102 55" fill="none" stroke="${hairColor}" stroke-width="8" stroke-linecap="round"/>`
      : `<path d="M35 60 Q70 15 105 60 Q90 42 70 44 Q50 42 35 60 Z" fill="${hairColor}" stroke="#1e1b4b" stroke-width="3"/>`;

    const eyesSvg = eyes === 'feliz'
      ? `<path d="M50 68 Q56 62 62 68" fill="none" stroke="#1e1b4b" stroke-width="3" stroke-linecap="round"/>
         <path d="M78 68 Q84 62 90 68" fill="none" stroke="#1e1b4b" stroke-width="3" stroke-linecap="round"/>`
      : eyes === 'guino'
      ? `<circle cx="56" cy="68" r="4.5" fill="#1e1b4b"/>
         <path d="M78 68 Q84 62 90 68" fill="none" stroke="#1e1b4b" stroke-width="3" stroke-linecap="round"/>`
      : `<circle cx="56" cy="68" r="4.5" fill="#1e1b4b"/><circle cx="84" cy="68" r="4.5" fill="#1e1b4b"/>`;

    const noseSvg = nose === 'picuda'
      ? `<path d="M70 72 L75 82 L67 82" fill="none" stroke="#1e1b4b" stroke-width="2.5" stroke-linecap="round"/>`
      : `<circle cx="70" cy="80" r="3.5" fill="#d97757"/>`;

    const glassesSvg = glasses === 'si'
      ? `<rect x="45" y="59" width="22" height="16" rx="4" fill="none" stroke="#1e1b4b" stroke-width="3"/>
         <rect x="73" y="59" width="22" height="16" rx="4" fill="none" stroke="#1e1b4b" stroke-width="3"/>
         <line x1="67" y1="67" x2="73" y2="67" stroke="#1e1b4b" stroke-width="3"/>`
      : '';

    return `
      <svg width="140" height="140" viewBox="0 0 140 140" style="background:#e0f2fe;border:3px solid #1e1b4b;border-radius:20px">
        ${hairBack}
        <circle cx="70" cy="74" r="34" fill="${skin}" stroke="#1e1b4b" stroke-width="3"/>
        ${hairTop}
        ${eyesSvg}
        ${glassesSvg}
        ${noseSvg}
        <path d="M57 92 Q70 102 83 92" fill="none" stroke="#1e1b4b" stroke-width="3" stroke-linecap="round"/>
      </svg>`;
  },

  saveAvatarAndAlias(e) {
    e.preventDefault();
    const alias = document.getElementById('ob-alias').value.trim();
    const lower = alias.toLowerCase();
    if (this.badWords.some(w => lower.includes(w))) {
      SQLiteManager.run('UPDATE users SET xp = MAX(0, xp - 20) WHERE id = ?', [App.user.id]);
      App.refreshUser();
      App.toast('⚠️ Alias irrespetuoso detectado. Sanción aplicada: -20 XP.');
      App.render();
      return;
    }
    SQLiteManager.run('UPDATE users SET alias = ? WHERE id = ?', [alias, App.user.id]);
    App.refreshUser();
    App.toast(`🎉 ¡Avatar y alias "${alias}" guardados!`);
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
              <p style="font-weight:800;margin-top:0.5rem">${App.user.alias ? `Alias actual: ${App.user.alias}` : 'Personaliza tu personaje'}</p>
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
              <div class="form-group">
                <label>Tu Alias (respeta siempre a los demás o habrá sanción de -20 XP)</label>
                <input id="ob-alias" type="text" class="form-control" value="${App.user.alias || ''}" placeholder="Ej: CyberFox3A" required />
              </div>
              <button type="submit" class="btn btn-success">💾 Guardar Avatar y Continuar al Tour ➡️</button>
            </form>
          </div>
        ` : `
          <div class="sim-box" style="background:${this.tourSteps[this.tourIndex].color};text-align:center">
            <div style="font-size:3rem">${this.tourSteps[this.tourIndex].icon}</div>
            <h3>${this.tourSteps[this.tourIndex].title}</h3>
            <p style="font-weight:700;max-width:600px;margin:0.5rem auto 1rem">${this.tourSteps[this.tourIndex].desc}</p>
            <div style="display:flex;justify-content:center;gap:0.75rem">
              <button class="btn btn-sm" ${this.tourIndex === 0 ? 'disabled' : ''} onclick="Onboarding.tourIndex--;App.render()">⬅️ Anterior</button>
              ${this.tourIndex < this.tourSteps.length - 1
                ? `<button class="btn btn-primary btn-sm" onclick="Onboarding.tourIndex++;App.render()">Siguiente ➡️</button>`
                : `<button class="btn btn-success btn-sm" onclick="App.toast('🎉 ¡Tour completado! Ya conoces toda la web.');App.page='typing';App.render()">⌨️ ¡Ir al Gimnàs Mecanogràfic!</button>`}
            </div>
          </div>
        `}
      </div>`;
  }
};
