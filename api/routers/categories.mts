import Express from 'express';
import * as Models from '##/models.mts';
import { renderView } from '##/router.mts';

export default function getRouter() {
	const router = Express.Router()
	.post('/', (req, res) => {
		switch (req.body.method) {
		case 'delete':
			Models.Category.remove(req.body.id)
			break;
		case 'add':
			Models.Category.add(req.body.name)
			break;
		}

		res.redirect('/categories');
	})
	.get('/', (req, res) => {
		renderView(req, res, 'categories');
	});
	return router;
}