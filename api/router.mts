import Express from 'express';
import * as Models from './models.mts';
import Account from './routers/accounts.mts';
import PaymentMethod from './routers/payment_methods.mts';

export function getRouter(): Express.Router {
	const router = Express.Router();
	router.get('/', (req, res) => {
		renderView(req, res, 'home');
	});

	router.use('/accounts', Account());
	router.use('/payment_methods', PaymentMethod());
	return router;
}

export function renderView(req: Express.Request, res: Express.Response, view: string) {
	res.render('body', { Models, view });
}