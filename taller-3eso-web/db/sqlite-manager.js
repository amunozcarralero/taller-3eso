// Gestor de base de datos SQLite único en el navegador usando sql.js (WebAssembly)
const DB_STORAGE_KEY = 'taller_3eso_sqlite_b64';

const SQLiteManager = {
  db: null,
  SQL: null,

  async init() {
    this.SQL = await initSqlJs({
      locateFile: file => `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/${file}`
    });

    const savedB64 = localStorage.getItem(DB_STORAGE_KEY);
    if (savedB64) {
      const binary = atob(savedB64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
      this.db = new this.SQL.Database(bytes);
      this.db.run(`CREATE TABLE IF NOT EXISTS hidden_challenges (challenge_id TEXT PRIMARY KEY);`);
      this.db.run(`CREATE TABLE IF NOT EXISTS course_data (id INTEGER PRIMARY KEY, json_data TEXT NOT NULL);`);
      this.db.run(`CREATE TABLE IF NOT EXISTS hidden_typing (exercise_id INTEGER PRIMARY KEY);`);
      this.db.run(`CREATE TABLE IF NOT EXISTS typing_scores (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        exercise_id INTEGER NOT NULL,
        wpm INTEGER NOT NULL,
        accuracy INTEGER NOT NULL,
        errors INTEGER NOT NULL,
        score INTEGER NOT NULL,
        completed_at TEXT DEFAULT CURRENT_TIMESTAMP
      );`);
      try { this.db.run(`ALTER TABLE progress ADD COLUMN submission_url TEXT DEFAULT '';`); } catch (e) {}
      try { this.db.run(`ALTER TABLE users ADD COLUMN last_seen TEXT DEFAULT '';`); } catch (e) {}
      try { this.db.run(`ALTER TABLE users ADD COLUMN total_seconds INTEGER DEFAULT 0;`); } catch (e) {}
      try { this.db.run(`ALTER TABLE users ADD COLUMN alias TEXT DEFAULT '';`); } catch (e) {}
      try { this.db.run(`ALTER TABLE users ADD COLUMN nia TEXT DEFAULT '';`); } catch (e) {}
    } else {
      this.db = new this.SQL.Database();
      this.createSchema();
      this.seedInitialData();
      this.save();
    }
  },

  createSchema() {
    this.db.run(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        role TEXT NOT NULL CHECK(role IN ('superadmin', 'profesor', 'alumno')),
        group_name TEXT NOT NULL,
        status TEXT NOT NULL CHECK(status IN ('activo', 'espera', 'rechazado')),
        xp INTEGER DEFAULT 0,
        avatar TEXT DEFAULT '🦊',
        alias TEXT DEFAULT '',
        nia TEXT DEFAULT '',
        last_seen TEXT DEFAULT '',
        total_seconds INTEGER DEFAULT 0,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS progress (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        unit_id TEXT NOT NULL,
        challenge_id TEXT NOT NULL,
        xp_earned INTEGER NOT NULL,
        submission_url TEXT DEFAULT '',
        completed_at TEXT DEFAULT CURRENT_TIMESTAMP,
        UNIQUE(user_id, challenge_id)
      );

      CREATE TABLE IF NOT EXISTS hidden_challenges (
        challenge_id TEXT PRIMARY KEY
      );

      CREATE TABLE IF NOT EXISTS course_data (
        id INTEGER PRIMARY KEY,
        json_data TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS hidden_typing (
        exercise_id INTEGER PRIMARY KEY
      );

      CREATE TABLE IF NOT EXISTS typing_scores (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        exercise_id INTEGER NOT NULL,
        wpm INTEGER NOT NULL,
        accuracy INTEGER NOT NULL,
        errors INTEGER NOT NULL,
        score INTEGER NOT NULL,
        completed_at TEXT DEFAULT CURRENT_TIMESTAMP
      );
    `);
  },

  seedInitialData() {
    // Superadministrador obligatorio
    this.db.run(
      `INSERT INTO users (name, email, password, role, group_name, status, xp, avatar)
       VALUES (?, ?, ?, 'superadmin', 'TODOS', 'activo', 9999, '👑')`,
      ['Alfonso Muñoz', 'a.munozcarralero@edu.gva.es', '12345']
    );

    // Profesor de ejemplo
    this.db.run(
      `INSERT INTO users (name, email, password, role, group_name, status, xp, avatar)
       VALUES (?, ?, ?, 'profesor', '3ESO A', 'activo', 500, '🦉')`,
      ['Profe Demo 3A', 'profe3a@edu.gva.es', '12345']
    );

    // Alumnos de ejemplo (activos y en espera)
    const demoStudents = [
      ['Lucía García', 'lucia@edu.gva.es', '12345', 'alumno', '3ESO A', 'activo', 320, '🦊'],
      ['Mateo Pérez', 'mateo@edu.gva.es', '12345', 'alumno', '3ESO A', 'activo', 240, '🐼'],
      ['Sofía Martínez', 'sofia@edu.gva.es', '12345', 'alumno', '3ESO B', 'activo', 410, '🐯'],
      ['Hugo López', 'hugo@edu.gva.es', '12345', 'alumno', '3ESO A', 'espera', 0, '🐸']
    ];
    for (const s of demoStudents) {
      this.db.run(
        `INSERT INTO users (name, email, password, role, group_name, status, xp, avatar) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        s
      );
    }

    // Progreso de ejemplo
    this.db.run(`INSERT INTO progress (user_id, unit_id, challenge_id, xp_earned) VALUES (3, 'u1', 'u1-c1', 100)`);
    this.db.run(`INSERT INTO progress (user_id, unit_id, challenge_id, xp_earned) VALUES (3, 'u1', 'u1-c2', 120)`);
    this.db.run(`INSERT INTO progress (user_id, unit_id, challenge_id, xp_earned) VALUES (4, 'u1', 'u1-c1', 100)`);
    this.db.run(`INSERT INTO progress (user_id, unit_id, challenge_id, xp_earned) VALUES (5, 'u2', 'u2-c1', 150)`);
  },

  save() {
    const data = this.db.export();
    let binary = '';
    const chunkSize = 0x8000;
    for (let i = 0; i < data.length; i += chunkSize) {
      binary += String.fromCharCode.apply(null, data.subarray(i, i + chunkSize));
    }
    localStorage.setItem(DB_STORAGE_KEY, btoa(binary));
  },

  exportFile() {
    const data = this.db.export();
    const blob = new Blob([data], { type: 'application/x-sqlite3' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'taller3eso.sqlite';
    a.click();
    URL.revokeObjectURL(url);
  },

  async importFile(file) {
    const buf = await file.arrayBuffer();
    this.db = new this.SQL.Database(new Uint8Array(buf));
    this.save();
  },

  query(sql, params = []) {
    const stmt = this.db.prepare(sql);
    stmt.bind(params);
    const rows = [];
    while (stmt.step()) rows.push(stmt.getAsObject());
    stmt.free();
    return rows;
  },

  run(sql, params = []) {
    this.db.run(sql, params);
    this.save();
  },

  getUnits() {
    const rows = this.query('SELECT json_data FROM course_data WHERE id = 1');
    if (rows.length) {
      try { return JSON.parse(rows[0].json_data); } catch (e) {}
    }
    this.saveUnits(COURSE_UNITS);
    return JSON.parse(JSON.stringify(COURSE_UNITS));
  },

  saveUnits(units) {
    this.db.run(
      'INSERT OR REPLACE INTO course_data (id, json_data) VALUES (1, ?)',
      [JSON.stringify(units)]
    );
    this.save();
  }
};
