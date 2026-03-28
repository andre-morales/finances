import Express from 'express';
import * as Database from './database.mts';

export function getRouter(): Express.Router {
	const router = Express.Router();
	router.get('/', (req, res) => {
		renderView(req, res, 'home');
	});

	router.get('/accounts', (req, res) => {
		renderView(req, res, 'accounts');
	});

	return router;
}

function renderView(req: Express.Request, res: Express.Response, view: string) {
	res.render('body', { Database, view });
}