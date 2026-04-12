import ESBuild from 'esbuild';
import {sassPlugin} from 'esbuild-sass-plugin'

const context = await ESBuild.context({
	entryPoints: [ 'components/entry.mts' ],
	outfile: 'public/packs/components.pack.js',
	bundle: true,
	plugins: [sassPlugin()],
});

context.watch();