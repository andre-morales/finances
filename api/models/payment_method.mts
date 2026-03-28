import { db } from '../database.mts';

export function listAll() {
	const statement = db.prepare("SELECT * FROM PaymentMethod");
	const results = statement.all();
	return results;
}