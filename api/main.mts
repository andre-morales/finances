import express from 'express';

let app: express.Application;

function main() {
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