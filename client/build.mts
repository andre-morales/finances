import ESBuild from 'esbuild';

ESBuild.build({
	entryPoints: [
		'client/src/exports.mts',
	],
	bundle: true,
	format: 'iife',
	platform: 'browser',
	outfile: 'public/js/client.pack.js'
});