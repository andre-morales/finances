import {Controllers} from './controllers.mjs';

export class Main {
	static init() {
		Controllers.initControllers();
	}
}

expose('Main', Main);
