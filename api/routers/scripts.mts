import Express from 'express';
import * as Models from '##/models.mts';
import { renderView } from '##/router.mts';
import * as DB from '##/database.mts';

export default function getRouter(): Express.Router {
	return Express.Router()
	.get('/', (req, res) => {
		renderView(req, res, 'components/views/scripts_view/scripts');
	})
	.post('/execute', (req, res) => {
		const db = DB.openReadonly();
		console.log(req.body.content);
		const result = db.prepare(req.body.content).all();
		res.json(result).end();
		db.close();
	})
	.post('/', (req, res) => {
		switch (req.body.method) {
			case 'delete':
				Models.Script.remove(req.body.id)
				break;
			case 'patch': {
				const {id, name, content} = req.body;
				Models.Script.patch(id, {name, content});
				break;
			}
			case 'add': {
				const {name, content} = req.body;
				if (!name || !content) {
					res.status(400).end();
					return;
				}

				Models.Script.add({name, content});
				break;
			}
		}

		res.redirect('/scripts');
	});
}
