import express from 'express';

let app: express.Application;

function main() {
	app = express();

	app.use(express.static('client'));
	app.get('/', (req, res) => {
		res.sendFile('main.html', { root: 'client' });
	});

	app.listen(3000, () => {
		console.log('Server is running on port 3000.');
	});
}

main();