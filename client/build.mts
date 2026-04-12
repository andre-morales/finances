import ESBuild from 'esbuild';

const context = await ESBuild.context({
	entryPoints: [ 'client/src/entry.mts' ],
	bundle: true,
	outfile: 'public/packs/client.pack.js',
	
});

context.watch();