import Express from 'express';
import * as Models from '##/models.mts';
import { renderView } from '##/router.mts';

export default function getRouter() {
	const router = Express.Router()
	.post('/', (req, res) => {
		switch (req.body.method) {
		case 'delete':
			Models.PaymentMethod.remove(req.body.id)
			break;
		case 'add':
			const {name, statement_day, due_day} = req.body;
			Models.PaymentMethod.add(name, statement_day, due_day);
			break;
		}

		res.redirect('/payment_methods');
	})
	.patch('/', (req, res) => {
		const {id, name, statement_day, due_day} = req.body;
		Models.PaymentMethod.patch(id, name, statement_day, due_day);
		res.status(200).end();
	})
	.get('/', (req, res) => {
		renderView(req, res, 'components/views/payment_methods_view/payment_methods');
	});
	return router;
}