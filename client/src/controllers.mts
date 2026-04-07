export class Controller<Data = void> {
	public readonly key: string;
	public readonly $element: $Element;
	public readonly data: Data;

	public constructor(element: HTMLElement, key: string) {
		this.$element = $(element);
		this.key = key;

		const dataAttr = this.$element.attr('controller-data');
		this.data = (dataAttr) ? JSON.parse(dataAttr) : null;
	}

	public mount() {
		this.onMount();		
	}

	public onMount() {}

	public emitDirectEvent(handler: string, event?: unknown) {
		let currentElement = this.$element.parent().get(0);
		while (currentElement) {
			const controller = Controllers.getOfElement(currentElement);
			if (!controller) {
				console.error(`No controller found to handle ${handler}.`)
				return;
			}

			const fn: Function = (controller as any)[handler];
			if (fn) {
				fn.call(controller, event);
				return;
			}

			currentElement = controller.$element.parent().get(0);
		}
	}
}

export class Controllers {
	private static registry: { [key: string]: typeof Controller } = {};
	private static instances: { [key: string]: Controller } = {};
	private static lastKey = 0;

	public static register<T>(name: string, ctor: typeof Controller<T>) {
		this.registry[name] = ctor as typeof Controller;
	}

	public static create(name: string, element: HTMLElement) {
		const ctor = this.registry[name];
		if (!ctor) {
			console.error(`Controller type ${name} is unknown.`);
			return null;
		}

		const key = '' + this.lastKey++;
		const instance = new ctor(element, key);

		element.setAttribute('ikey', key);
		this.instances[key] = instance;

		instance.mount();
	}

	public static getInstance(key: string): Controller {
		return this.instances[key];
	}

	public static getOfElement(element: HTMLElement) {
		const $elem = $(element);
		const selfIkey = $elem.attr('ikey');
		if (selfIkey) {
			return this.getInstance(selfIkey);
		}

		const $nearestController = $elem.closest('*[ikey]');
		if ($nearestController.length == 0) return null;

		const ikey = $nearestController.attr('ikey');
		if (!ikey) return null;

		return this.getInstance(ikey);
	}
}

expose("Controller", Controller);
expose("Controllers", Controllers);