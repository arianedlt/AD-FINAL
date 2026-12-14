const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const database = new sqlite3.Database(path.join(__dirname, "kitawise.db"));

database.serialize();
database.run("PRAGMA foreign_keys = ON");

function run(sql, params = []) {
  return new Promise((resolve, reject) => {
    database.run(sql, params, function (err) {
      if (err) return reject(err);
      resolve({ lastID: this.lastID, changes: this.changes });
    });
  });
}

function get(sql, params = []) {
  return new Promise((resolve, reject) => {
    database.get(sql, params, (err, row) => {
      if (err) return reject(err);
      resolve(row);
    });
  });
}

function all(sql, params = []) {
  return new Promise((resolve, reject) => {
    database.all(sql, params, (err, rows) => {
      if (err) return reject(err);
      resolve(rows);
    });
  });
}

function exec(sql) {
  return new Promise((resolve, reject) => {
    database.exec(sql, (err) => {
      if (err) return reject(err);
      resolve();
    });
  });
}

const ready = exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL,
    createdAt TEXT DEFAULT CURRENT_TIMESTAMP
  );
`)
  .then(() =>
    exec("ALTER TABLE users DROP COLUMN businessName").catch(() => {})
  )
  .then(() =>
    exec("ALTER TABLE users DROP COLUMN username").catch(() => {})
  )
  // adds the phone column once; the error on later runs is expected, so it is ignored
  .then(() =>
    exec("ALTER TABLE users ADD COLUMN phone TEXT DEFAULT ''").catch(() => {})
  )
  .then(() =>
    exec(`
      CREATE TABLE IF NOT EXISTS user_data (
        userId INTEGER NOT NULL REFERENCES users(id),
        key TEXT NOT NULL,
        value TEXT NOT NULL,
        updatedAt TEXT DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (userId, key)
      );
    `)
  );

module.exports = { run, get, all, exec, ready };