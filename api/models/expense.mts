import { db, updateSet } from '../database.mts';

interface Fields {
	name: string;
	value: number;
	date: Date;
	category?: number;
	paymentMethod?: number;
	account?: number;
}

export function add({name, value, date, category, paymentMethod, account}: Fields) {
	db.prepare(
		"INSERT INTO Expense (name, value, date, category, paymentMethod, account) VALUES (?, ?, date(?), ?, ?, ?)"
	).run(
		name,
		value,
		date.toISOString(),
		category ? category : null,
		paymentMethod ? paymentMethod : null,
		account ? account : null
	);
}

export function patch(id: string, fields: Fields) {
	if (!id) throw new Error("Id is invalid.");

	const set = updateSet(fields);
	if (!set) return;

	db.prepare(
		`UPDATE Expense SET ${set.setString} WHERE id = ?`
	).run(...set.values, id);
}

export function remove(id: string) {
	db.prepare("DELETE FROM Expense WHERE id = ?").run(id);
}

export function listAll() {
	return db.prepare(`
		SELECT
			Expense.id,
			Expense.name,
			Expense.value,
			Expense.date,
			Category.id AS categoryId,
			Category.name AS categoryName,
			Account.id AS accountId,
			Account.name AS accountName,
			PaymentMethod.id AS paymentMethodId,
			PaymentMethod.name AS paymentMethodName,
			strftime('%Y-%m', date) AS month
		FROM Expense 
		LEFT JOIN Account ON account = Account.id
		LEFT JOIN Category ON category = Category.id
		LEFT JOIN PaymentMethod ON paymentMethod = PaymentMethod.id
		ORDER BY date DESC
	`).all();
}