import {MenuButton} from './menu_button.mjs';
import {Controllers} from './controllers.mjs';

export class Main {
	static init() {
		Main.initControllers();
		MenuButton.init();
	}

	static initControllers() {
		const elements = $('*[controller]').get();
		for (const element of elements) {
			const controllerId = element.getAttribute('controller');
			if (!controllerId) continue;

			const ctor = Controllers.create(controllerId, element);
			if (!ctor) continue;
		}
	}
}

expose('Main', Main);
