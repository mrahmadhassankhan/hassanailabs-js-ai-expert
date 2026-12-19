import { DatabaseSync } from "node:sqlite";

const db = new DatabaseSync(":memory:");
db.exec("CREATE TABLE users (name TEXT, email TEXT)");
const insert = db.prepare("INSERT INTO users VALUES (?, ?)");
insert.run("sara", "sara@example.com");
insert.run("ali", "ali@example.com");

const name = "nobody' OR '1'='1"; // typed into a search box by an attacker

const unsafe = db.prepare(`SELECT email FROM users WHERE name = '${name}'`).all();
console.log("string built: ", unsafe.length, "rows", unsafe.map((row) => row.email));

const safe = db.prepare("SELECT email FROM users WHERE name = ?").all(name); // parameterized
console.log("parameterized:", safe.length, "rows");
