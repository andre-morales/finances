import { db } from '../database.mts';

export function add(name: string) {
	db.prepare("INSERT INTO Category (name) VALUES (?)").run(name);
}

export function remove(id: string) {
	db.prepare("DELETE FROM Category WHERE id = ?").run(id);
}

export function listAll() {
	return db.prepare("SELECT * FROM Category").all();
}