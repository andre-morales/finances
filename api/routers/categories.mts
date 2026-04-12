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
	.patch('/', (req, res) => {
		Models.Category.patch(req.body.id, req.body.name);
		res.status(200).end();
	})
	.get('/', (req, res) => {
		renderView(req, res, 'components/views/categories_view/categories');
	});
	return router;
}