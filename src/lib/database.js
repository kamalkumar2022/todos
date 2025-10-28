import Database from "better-sqlite3";

const db = new Database("todos.db");

// create table if not exists
db.prepare(`
  CREATE TABLE IF NOT EXISTS todos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL
  )
`).run();

export default db;