import Express from 'express';
import * as Models from '##/models.mts';
import { renderView } from '##/router.mts';

export default function getRouter() {
	const router = Express.Router()
	.post('/', (req, res) => {
		switch (req.body.method) {
		case 'delete':
			Models.Account.remove(req.body.id)
			break;
		case 'add':
			Models.Account.add(req.body.name)
			break;
		}

		res.redirect('/accounts');
	})
	.patch('/', (req, res) => {
		Models.Account.patch(req.body.id, req.body.name);
		res.status(200).end();
	})
	.get('/', (req, res) => {
		renderView(req, res, 'components/views/accounts_view/accounts');
	});
	return router;
}