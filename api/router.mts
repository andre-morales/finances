import Express from 'express';
import * as Database from './database.mts';

export function getRouter(): Express.Router {
	const router = Express.Router();
	router.get('/', (req, res) => {
		renderView(req, res, 'home');
	});

	const accountsRouter = Express.Router()
	.post('/', (req, res) => {
		switch (req.body.method) {
		case 'delete':
			Database.removeAccount(req.body.id)
			break;
		case 'add':
			Database.addAccount(req.body.name)
			break;
		}

		res.redirect('/accounts');
	})
	.get('/', (req, res) => {
		renderView(req, res, 'accounts');
	});
	router.use('/accounts', accountsRouter);

	return router;
}

function renderView(req: Express.Request, res: Express.Response, view: string) {
	res.render('body', { Database, view });
}