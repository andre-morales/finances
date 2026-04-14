import Express from 'express';
import * as Models from './models.mts';
import Accounts from './routers/accounts.mts';
import Categories from './routers/categories.mts';
import Expenses from './routers/expenses.mts';
import PaymentMethods from './routers/payment_methods.mts';
import Components from './routers/components.mts';
import Scripts from './routers/scripts.mts';

export function getRouter(): Express.Router {
	const router = Express.Router();
	router.get('/', (req, res) => {
		renderView(req, res, 'views/home');
	});

	router.use('/accounts', Accounts());
	router.use('/categories', Categories());
	router.use('/expenses', Expenses());
	router.use('/payment_methods', PaymentMethods());
	router.use('/components', Components());
	router.use('/scripts', Scripts());
	return router;
}

export function renderView(req: Express.Request, res: Express.Response, view: string, properties?: object) {
	res.render('views/body', { Models, view, ...properties });
}