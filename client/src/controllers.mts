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

	public static initControllers() {
		const elements = $('*[controller]').get();
		for (const element of elements) {
			const controllerId = element.getAttribute('controller');
			if (!controllerId) continue;

			const ctor = Controllers.create(controllerId, element);
			if (!ctor) continue;
		}

		for (const instance of Object.values(this.instances)) {
			instance.mount();
		}
	}

	private static create(name: string, element: HTMLElement) {
		const ctor = this.registry[name];
		if (!ctor) {
			console.error(`Controller type ${name} is unknown.`);
			return null;
		}

		const key = '' + this.lastKey++;
		const instance = new ctor(element, key);

		element.setAttribute('ikey', key);
		this.instances[key] = instance;
	}

	public static register<T>(name: string, ctor: typeof Controller<T>) {
		this.registry[name] = ctor as typeof Controller;
	}

	public static getOfElement<ControllerType extends Controller>(element: HTMLElement): ControllerType | null {
		const $elem = $(element);
		const selfIkey = $elem.attr('ikey');
		if (selfIkey) {
			return this.getInstance(selfIkey) as ControllerType;
		}

		const $nearestController = $elem.closest('*[ikey]');
		if ($nearestController.length == 0) return null;

		const ikey = $nearestController.attr('ikey');
		if (!ikey) return null;

		return this.getInstance(ikey) as ControllerType;
	}

	private static getInstance(key: string): Controller {
		return this.instances[key];
	}
}

expose("Controller", Controller);
expose("Controllers", Controllers);