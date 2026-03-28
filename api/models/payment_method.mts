import { db } from '../database.mts';

export function add(name: string, statement_day: number, due_day: number) {
	db.prepare(
		"INSERT INTO PaymentMethod (name, statement_day, due_day) VALUES (?, ?, ?)"
	).run(name, statement_day, due_day);
}

export function remove(id: string) {
	db.prepare("DELETE FROM PaymentMethod WHERE id = ?").run(id);
}

export function listAll() {
	return db.prepare("SELECT * FROM PaymentMethod").all();
}