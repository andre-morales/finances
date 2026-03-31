import ESBuild from 'esbuild';

ESBuild.build({
	entryPoints: [ 'components/entry.mts' ],
	outfile: 'public/js/components.pack.js',
	bundle: true,
});