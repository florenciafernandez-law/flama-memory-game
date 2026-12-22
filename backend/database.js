import { DatabaseSync } from "node:sqlite";
const db = new DatabaseSync("cards.sqlite3");
db.exec(`CREATE TABLE IF NOT EXISTS cards (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  image TEXT NOT NULL
);`);
const tables = db
  .prepare("SELECT name FROM sqlite_master WHERE type = 'table'")
  .all();

console.log(tables);
db.exec(`
    INSERT OR IGNORE INTO cards (id, name, image)
    VALUES
        (1, 'rocket', '🚀'),
        (2, 'pizza', '🍕'),
        (3, 'cat', '🐱'),
        (4, 'cactus', '🌵'),
        (5, 'guitar', '🎸'),
        (6, 'diamond', '💎');
`);
const cards = db.prepare("SELECT * FROM cards").all();

console.table(cards);
export default db;
