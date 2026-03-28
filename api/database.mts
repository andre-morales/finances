import Sql from 'node:sqlite';
import FS from 'node:fs/promises'

const DB_PATH = 'data/finances.db';

let db: Sql.DatabaseSync;

export async function init() {

	log("Opening database...");

	db = new Sql.DatabaseSync(DB_PATH, {open: false});
	const exists = await doesDatabaseExist();
	db.open();
	if (!exists) {
		await initializeDb();
	}
}

async function initializeDb() {
	const dbInitCode = await FS.readFile('api/database_init.sql').then(data => data.toString());
	db.exec(dbInitCode);
	log("Initialized successfully.")
}

async function doesDatabaseExist() {
	try {
		await FS.access(DB_PATH);
		return true;
	} catch {
		return false;
	}
}

export function addAccount(name: string) {
	const statement = db.prepare("INSERT INTO Account (name) VALUES (?)")
	statement.run(name);
}

export function removeAccount(id: string) {
	const statement = db.prepare("DELETE FROM Account WHERE id = ?")
	statement.run(id);
}

export function listAllAccounts() {
	const statement = db.prepare("SELECT * FROM Account");
	const results = statement.all();
	return results;
}

function log(...args: any[]) {
	console.log("[DB]", ...args);
}