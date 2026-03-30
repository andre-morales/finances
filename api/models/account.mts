import {db, updateSet} from '../database.mts';

export function add(name: string) {
	const statement = db.prepare("INSERT INTO Account (name) VALUES (?)")
	statement.run(name);
}

export function patch(id: string, name: string) {
	const set = updateSet({	name });
	if (!set) return;

	db.prepare(
		`UPDATE Account SET ${set.setString} WHERE id = ?`
	).run(...set.values, id);
}

export function remove(id: string) {
	const statement = db.prepare("DELETE FROM Account WHERE id = ?")
	statement.run(id);
}

export function listAll() {
	const statement = db.prepare("SELECT * FROM Account");
	const results = statement.all();
	return results;
}