import Sql from 'node:sqlite';
import FS from 'node:fs/promises'

const DB_PATH = 'data/finances.db';

export let db: Sql.DatabaseSync;

export async function init() {
	log("Opening database...");

	db = new Sql.DatabaseSync(DB_PATH, {open: false});
	const exists = await doesDatabaseExist();
	db.open();
	if (!exists) {
		await initializeDb();
	}
}

export function openReadonly() {
	return new Sql.DatabaseSync(DB_PATH, { readOnly: true });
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

export function updateSet(map: object) {
	let setString = '';
	const values = [];
	const entries = Object.entries(map);
	for (let i = 0; i < entries.length; i++) {
		const [key, value] = entries[i];
		if (value === undefined) continue;
		if (value === '') continue;

		if (values.length > 0) {
			setString += ', ';
		}
		setString += `${key} = ?`;
		values.push(value);
	}

	if (values.length == 0) return false;

	return { setString, values };
}

function log(...args: any[]) {
	console.log("[DB]", ...args);
}
