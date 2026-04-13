import Express from 'express';
import {getRouter as mainRouter} from './router.mts';
import * as Database from './database.mts';
import Nunjucks from 'nunjucks';

const MONTHS = [
	'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
	'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
];

let app: Express.Application;

async function main() {
	await Database.init();
	initExpress();
}

function initExpress() {
	app = Express();
	app.set('view engine', 'njk');
	const env = Nunjucks.configure({
		express: app,
		autoescape: false,
		dev: true,
		noCache: true,
	});
	env.addFilter('json', (text) => JSON.parse(text));
	env.addFilter('month', (month) => MONTHS[month - 1])

	app.use(Express.urlencoded());
	app.use(Express.json());
	app.use('/res', Express.static('public'));
	app.use(mainRouter());

	app.listen(3000, () => {
		console.log('Server is running on port 3000.');
	});
}

main();