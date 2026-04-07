import { db } from '../database.mts';

export function add(name: string, day: Date, category?: number, paymentMethod?: number, account?: number) {
	db.prepare(
		"INSERT INTO Expense (name, date, category, paymentMethod, account) VALUES (?, date(?), ?, ?, ?)"
	).run(
		name,
		day.toISOString(),
		category ? category : null,
		paymentMethod ? paymentMethod : null,
		account ? account : null
	);
}

export function remove(id: string) {
	db.prepare("DELETE FROM Expense WHERE id = ?").run(id);
}

export function listAll() {
	return db.prepare(`
		SELECT
			Expense.id,
			Expense.name,
			Expense.date,
			Category.id AS categoryId,
			Category.name AS categoryName,
			Account.id AS accountId,
			Account.name AS accountName,
			PaymentMethod.id AS paymentMethodId,
			PaymentMethod.name AS paymentMethodName
		FROM Expense 
		LEFT JOIN Account ON account = Account.id
		LEFT JOIN Category ON category = Category.id
		LEFT JOIN PaymentMethod ON paymentMethod = PaymentMethod.id
	`).all();
}