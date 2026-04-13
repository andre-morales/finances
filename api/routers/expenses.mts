import Express from 'express';
import * as Models from '##/models.mts';
import { renderView } from '##/router.mts';

export default function getRouter() {
	const router = Express.Router()
	.post('/', (req, res) => {
		switch (req.body.method) {
		case 'delete':
			Models.Expense.remove(req.body.id)
			break;
		case 'add':
			const {name, value, date, category, paymentMethod, account} = req.body;
			if (!name || !date) {
				res.status(400).end();
				return;
			}

			Models.Expense.add({name, value, date: new Date(date), category, paymentMethod, account});
			break;
		}

		res.redirect('/expenses');
	}).patch('/', (req, res) => {
		const {id, name, value, date, category, paymentMethod, account} = req.body;
		Models.Expense.patch(id, {name, value, date, category, paymentMethod, account});
		res.status(200).end();
	})
	.get('/', (req, res) => {
		const expenses = Models.Expense.listAll();
		const groups = Object.groupBy(expenses, ex => ex.month as string);
		renderView(req, res, 'components/views/expenses_view/expenses', { groups });
	});
	return router;
}