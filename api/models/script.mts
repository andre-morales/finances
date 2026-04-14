import { db, updateSet } from '../database.mts';

interface Fields {
	name: string;
	content: string;
}

export function add({name, content}: Fields) {
	db.prepare(
		"INSERT INTO Script (name, content) VALUES (?, ?)"
	).run(name, content);
}

export function patch(id: string, fields: Fields) {
	if (!id) throw new Error(`Invalid id "${id}"!`);

	const set = updateSet(fields);
	if (!set) return;

	db.prepare(
		`UPDATE Script SET ${set.setString} WHERE id = ?`
	).run(...set.values, id);
}

export function remove(id: string) {
	db.prepare("DELETE FROM Script WHERE id = ?").run(id);
}

export function listAll() {
	return db.prepare("SELECT * FROM Script").all();
}