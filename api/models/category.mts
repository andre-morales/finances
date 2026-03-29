import { db, updateSet } from '../database.mts';

export function add(name: string) {
	db.prepare("INSERT INTO Category (name) VALUES (?)").run(name);
}

export function patch(id: string, name: string) {
	const set = updateSet({	name });
	if (!set) return;

	db.prepare(
		`UPDATE Category SET ${set.setString} WHERE id = ?`
	).run(...set.values, id);
}

export function remove(id: string) {
	db.prepare("DELETE FROM Category WHERE id = ?").run(id);
}

export function listAll() {
	return db.prepare("SELECT * FROM Category").all();
}