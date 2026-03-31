import ESBuild from 'esbuild';
import {sassPlugin} from 'esbuild-sass-plugin'

ESBuild.build({
	entryPoints: [ 'components/entry.mts' ],
	outfile: 'public/packs/components.pack.js',
	bundle: true,
	plugins: [sassPlugin()],
});