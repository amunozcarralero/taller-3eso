const Simulations = {
  render(simId) {
    switch (simId) {
      case 'sim-binary':
        return `
          <div class="sim-box">
            <h4>🔢 Simulador Binari i Unitats</h4>
            <div class="grid grid-2">
              <div>
                <label><b>Número Decimal (0 - 255):</b></label>
                <input type="number" id="sim-dec" class="form-control" value="42" min="0" max="255" oninput="Simulations.updateBinary()" />
                <p style="margin-top:0.5rem">Binari (8 bits): <span id="sim-bin-out" class="pill pill-xp">00101010</span></p>
              </div>
              <div>
                <label><b>Megabytes (MB):</b></label>
                <input type="number" id="sim-mb" class="form-control" value="2" min="0" oninput="Simulations.updateUnits()" />
                <p style="margin-top:0.5rem">Equivalència: <span id="sim-kb-out" class="pill">2048 KB</span> <span id="sim-b-out" class="pill">2,097,152 B</span></p>
              </div>
            </div>
          </div>`;

      case 'sim-calc':
        return `
          <div class="sim-box">
            <h4>📊 Simulador Full de Càlcul</h4>
            <p>Canvia els valors de A1, A2, A3 i prova una fórmula:</p>
            <div class="grid grid-4" style="margin-bottom:0.75rem">
              <div><label>A1</label><input id="c-a1" type="number" class="form-control" value="8" oninput="Simulations.updateCalc()"></div>
              <div><label>A2</label><input id="c-a2" type="number" class="form-control" value="6" oninput="Simulations.updateCalc()"></div>
              <div><label>A3</label><input id="c-a3" type="number" class="form-control" value="10" oninput="Simulations.updateCalc()"></div>
              <div>
                <label>Fórmula</label>
                <select id="c-fn" class="form-control" onchange="Simulations.updateCalc()">
                  <option value="SUMA">=SUMA(A1:A3)</option>
                  <option value="MITJANA">=MITJANA(A1:A3)</option>
                  <option value="MAX">=MAX(A1:A3)</option>
                  <option value="MIN">=MIN(A1:A3)</option>
                </select>
              </div>
            </div>
            <p>Resultat: <span id="c-res" class="pill pill-xp">24</span></p>
          </div>`;

      case 'sim-password':
        return `
          <div class="sim-box">
            <h4>🔐 Comprovador de Contrasenyes Segures</h4>
            <input type="text" id="sim-pwd" class="form-control" placeholder="Escriu una contrasenya de prova..." oninput="Simulations.checkPwd()" />
            <div id="sim-pwd-res" style="margin-top:0.6rem;font-weight:800">Escriu almenys 12 caràcters amb majúscules, números i símbols.</div>
          </div>`;

      case 'sim-phishing':
        return `
          <div class="sim-box">
            <h4>🎣 Simulador Anti-Phishing</h4>
            <p><b>Correu rebut:</b> De: <code>soporte@bnco-seguro-alerta.xyz</code> — <i>"URGENT! El teu compte serà bloquejat en 2 hores. Fes clic ací per verificar la teua contrasenya."</i></p>
            <div style="display:flex;gap:0.6rem;flex-wrap:wrap">
              <button class="btn btn-primary btn-sm" onclick="Simulations.phishChoice(true)">🚨 És Phishing!</button>
              <button class="btn btn-secondary btn-sm" onclick="Simulations.phishChoice(false)">✅ És segur</button>
            </div>
            <p id="sim-phish-res" style="margin-top:0.6rem;font-weight:800"></p>
          </div>`;

      case 'sim-gimp':
        return `
          <div class="sim-box">
            <h4>🎨 Laboratori de Colors i Filtres (estil GIMP)</h4>
            <div class="grid grid-2" style="align-items:center">
              <div>
                <label>Brillantor: <span id="g-b-val">100</span>%</label>
                <input type="range" min="40" max="180" value="100" id="g-b" class="form-control" oninput="Simulations.updateGimp()">
                <label>Contrast: <span id="g-c-val">100</span>%</label>
                <input type="range" min="40" max="200" value="100" id="g-c" class="form-control" oninput="Simulations.updateGimp()">
                <label>Saturació: <span id="g-s-val">100</span>%</label>
                <input type="range" min="0" max="250" value="100" id="g-s" class="form-control" oninput="Simulations.updateGimp()">
              </div>
              <div style="text-align:center">
                <div id="g-preview" style="font-size:4.5rem;padding:1rem;background:#fff;border:3px solid #1e1b4b;border-radius:16px;display:inline-block">🦊🌈</div>
              </div>
            </div>
          </div>`;

      case 'sim-netiqueta':
        return `
          <div class="sim-box">
            <h4>✉️ Simulador de Netiqueta</h4>
            <p>Tria l'assumpte i inici més adequat per a escriure al professor:</p>
            <button class="btn btn-sm" onclick="document.getElementById('net-out').innerHTML='❌ Massa informal i en majúscules!'">"PROFE MIRAT EL MEU TREBALL JA"</button>
            <button class="btn btn-sm btn-success" onclick="document.getElementById('net-out').innerHTML='✅ Perfecte! Assumpte clar, salutació i respecte.'">"Dubte Pràctica 1-5 · Bon dia Alfonso..."</button>
            <p id="net-out" style="margin-top:0.5rem;font-weight:800"></p>
          </div>`;

      default:
        return `
          <div class="sim-box">
            <h4>⚡ Zona de Pràctica Ràpida</h4>
            <p>Recorda les dreceres clau: <b>Win + Majús + S</b> (Captura), <b>Ctrl + C / V</b> (Copiar/Enganxar), <b>Ctrl + Z</b> (Desfer).</p>
          </div>`;
    }
  },

  updateBinary() {
    const v = Math.max(0, Math.min(255, parseInt(document.getElementById('sim-dec').value || 0, 10)));
    document.getElementById('sim-bin-out').textContent = v.toString(2).padStart(8, '0');
  },

  updateUnits() {
    const mb = Math.max(0, parseFloat(document.getElementById('sim-mb').value || 0));
    document.getElementById('sim-kb-out').textContent = `${(mb * 1024).toLocaleString()} KB`;
    document.getElementById('sim-b-out').textContent = `${(mb * 1024 * 1024).toLocaleString()} B`;
  },

  updateCalc() {
    const vals = ['c-a1', 'c-a2', 'c-a3'].map(id => parseFloat(document.getElementById(id).value || 0));
    const fn = document.getElementById('c-fn').value;
    let res = 0;
    if (fn === 'SUMA') res = vals.reduce((a, b) => a + b, 0);
    if (fn === 'MITJANA') res = (vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(2);
    if (fn === 'MAX') res = Math.max(...vals);
    if (fn === 'MIN') res = Math.min(...vals);
    document.getElementById('c-res').textContent = res;
  },

  checkPwd() {
    const p = document.getElementById('sim-pwd').value;
    let score = 0;
    if (p.length >= 12) score++;
    if (/[A-Z]/.test(p)) score++;
    if (/[0-9]/.test(p)) score++;
    if (/[^A-Za-z0-9]/.test(p)) score++;
    const msgs = ['🔴 Molt feble', '🟠 Feble', '🟡 Acceptable', '🟢 Forta', '🛡️ Indesxifrable!'];
    document.getElementById('sim-pwd-res').textContent = `${msgs[score]} (${score}/4 criteris)`;
  },

  phishChoice(isPhish) {
    document.getElementById('sim-phish-res').textContent = isPhish
      ? '✅ Correcte! El domini .xyz fals i la urgència extrema són senyals clars de Phishing.'
      : '❌ Compte! Mai faces clic en enllaços urgents amb dominis estranys.';
  },

  updateGimp() {
    const b = document.getElementById('g-b').value;
    const c = document.getElementById('g-c').value;
    const s = document.getElementById('g-s').value;
    document.getElementById('g-b-val').textContent = b;
    document.getElementById('g-c-val').textContent = c;
    document.getElementById('g-s-val').textContent = s;
    document.getElementById('g-preview').style.filter = `brightness(${b}%) contrast(${c}%) saturate(${s}%)`;
  },

  renderHelpAnimation(unitId) {
    const anims = {
      u0: {
        title: '⌨️ Demostración animada: Captura de Pantalla',
        html: `<div style="display:flex;align-items:center;justify-content:center;gap:0.5rem;flex-wrap:wrap;padding:0.75rem">
          <span class="pill pill-xp anim-step-1">1. ⊞ Win + ⇧ Shift + S</span>
          <span class="anim-arrow">➡️</span>
          <span class="pill anim-step-2" style="background:#fff">2. ✂️ Recorta la zona</span>
          <span class="anim-arrow">➡️</span>
          <span class="pill pill-ok anim-step-3">3. Ctrl + V en Word</span>
        </div>`
      },
      u1: {
        title: '📄 Demostración animada: Word / Tabuladores y OneDrive',
        html: `<div style="padding:0.6rem">
          <div style="background:#f8fafc;border:2px solid #1e1b4b;border-radius:8px;padding:0.5rem;margin-bottom:0.6rem;font-family:monospace;font-size:0.85rem">
            <div style="border-bottom:2px dashed #94a3b8;padding-bottom:0.25rem;margin-bottom:0.35rem;color:#475569">
              Regla: |---- 4cm ----|---- 8cm (Tab) ----|---- 14cm (Tab) ----|
            </div>
            <div><b>Pel·lícula</b> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <b>Any</b> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <b>Nota</b></div>
            <div>Spider-Man &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 2023 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 9.5</div>
          </div>
          <div style="display:flex;align-items:center;justify-content:center;gap:0.5rem;flex-wrap:wrap">
            <span class="pill anim-step-1" style="background:#fff">1. Crea en Word</span>
            <span class="anim-arrow">➡️</span>
            <span class="pill pill-role anim-step-2">2. Sube a OneDrive</span>
            <span class="anim-arrow">➡️</span>
            <span class="pill pill-xp anim-step-3">3. Pega el enlace</span>
          </div>
        </div>`
      },
      u2: {
        title: '🔢 Demostración animada: Decimal a Binario',
        html: `<div style="display:flex;align-items:center;justify-content:center;gap:0.5rem;flex-wrap:wrap;padding:0.75rem">
          <span class="pill anim-step-1" style="background:#fff">1. Decimal: 42</span>
          <span class="anim-arrow">➡️</span>
          <span class="pill pill-xp anim-step-2">2. Divide entre 2</span>
          <span class="anim-arrow">➡️</span>
          <span class="pill pill-ok anim-step-3">3. Binario: 00101010</span>
        </div>`
      },
      u3: {
        title: '📊 Demostración animada: Fórmula fija ($) en Calc',
        html: `<div style="display:flex;align-items:center;justify-content:center;gap:0.5rem;flex-wrap:wrap;padding:0.75rem">
          <span class="pill anim-step-1" style="background:#fff">1. B3: <code>=A3*$B$1</code></span>
          <span class="anim-arrow">⬇️</span>
          <span class="pill pill-xp anim-step-2">2. Arrastra esquina</span>
          <span class="anim-arrow">➡️</span>
          <span class="pill pill-ok anim-step-3">3. B4: <code>=A4*$B$1</code></span>
        </div>`
      },
      u4: {
        title: '🔐 Demostración animada: Contraseña Segura',
        html: `<div style="display:flex;align-items:center;justify-content:center;gap:0.5rem;flex-wrap:wrap;padding:0.75rem">
          <span class="pill anim-step-1" style="background:#fff">1. 12+ letras</span>
          <span class="anim-arrow">+</span>
          <span class="pill pill-xp anim-step-2">2. MAYÚS + 123</span>
          <span class="anim-arrow">+</span>
          <span class="pill pill-ok anim-step-3">3. Símbolos @#$</span>
        </div>`
      },
      u5: {
        title: '🕵️ Demostración animada: Radar Anti-Phishing',
        html: `<div style="display:flex;align-items:center;justify-content:center;gap:0.5rem;flex-wrap:wrap;padding:0.75rem">
          <span class="pill anim-step-1" style="background:#ffd166">1. Mira el remitente</span>
          <span class="anim-arrow">➡️</span>
          <span class="pill anim-step-2" style="background:#ffd166">2. ¿Urgencia falsa?</span>
          <span class="anim-arrow">➡️</span>
          <span class="pill pill-ok anim-step-3">3. ¡No hagas clic!</span>
        </div>`
      },
      u6: {
        title: '🎨 Demostración animada: Capas en GIMP',
        html: `<div style="display:flex;align-items:center;justify-content:center;gap:0.5rem;flex-wrap:wrap;padding:0.75rem">
          <span class="pill anim-step-1" style="background:#fff">1. 🖼️ Capa Fondo</span>
          <span class="anim-arrow">+</span>
          <span class="pill pill-role anim-step-2">2. ✂️ Capa Recorte</span>
          <span class="anim-arrow">➡️</span>
          <span class="pill pill-ok anim-step-3">3. Exportar .PNG</span>
        </div>`
      },
      u7: {
        title: '✍️ Demostración animada: Entrada en el Blog',
        html: `<div style="display:flex;align-items:center;justify-content:center;gap:0.5rem;flex-wrap:wrap;padding:0.75rem">
          <span class="pill pill-xp anim-step-1">1. Título claro</span>
          <span class="anim-arrow">+</span>
          <span class="pill anim-step-2" style="background:#fff">2. Texto + Imagen</span>
          <span class="anim-arrow">➡️</span>
          <span class="pill pill-ok anim-step-3">3. Publicar y Comentar</span>
        </div>`
      }
    };
    const item = anims[unitId] || anims.u0;
    return `
      <div style="margin-top:0.75rem;padding:0.75rem;background:#fff;border:2px dashed #1e1b4b;border-radius:12px">
        <div style="font-weight:800;margin-bottom:0.35rem;text-align:center">${item.title}</div>
        ${item.html}
      </div>`;
  }
};
