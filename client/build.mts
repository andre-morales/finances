import ESBuild from 'esbuild';

ESBuild.build({
	entryPoints: [ 'client/src/entry.mts' ],
	bundle: true,
	outfile: 'public/packs/client.pack.js'
});