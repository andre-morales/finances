import express from 'express';
import * as Database from './database.mts';

let app: express.Application;

async function main() {
	await Database.init();
	initExpress();
}

function initExpress() {
	app = express();

	app.use(express.static('client'));
	app.set('view engine', 'ejs');
	app.get('/', (req, res) => {
		res.render('main');
	});
	app.get('/view/:id', (req, res) => {
		res.render(req.params.id);
	});

	app.listen(3000, () => {
		console.log('Server is running on port 3000.');
	});
}

main();