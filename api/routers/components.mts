import Express from 'express';

export default function getRouter(): Express.Router {
	const router = Express.Router();
	router.get('/:component/:resource', (req, res) => {
		const { component, resource } = req.params;
		if (!/\.(css)$/.test(resource)) {
			res.status(404).end();
			return;
		}

		res.sendFile(`${component}/${resource}`, { root: 'components' });
	});
	return router;
};