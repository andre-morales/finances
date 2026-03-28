import Express from 'express';
import * as Database from './database.mts';
import * as Models from './models.mts';

export function getRouter(): Express.Router {
	const router = Express.Router();
	router.get('/', (req, res) => {
		renderView(req, res, 'home');
	});

	const accountsRouter = Express.Router()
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
	.get('/', (req, res) => {
		renderView(req, res, 'accounts');
	});
	router.use('/accounts', accountsRouter);

	const paymentMethodsRouter = Express.Router();
	paymentMethodsRouter.get('/', (req, res) => {
		renderView(req, res, 'payment_methods');
	});
	router.use('/payment_methods', paymentMethodsRouter);

	return router;
}

function renderView(req: Express.Request, res: Express.Response, view: string) {
	res.render('body', { Models, view });
}