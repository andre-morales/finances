class Controller {
	public readonly key: string;
	public readonly element: HTMLElement;

	public constructor(element: HTMLElement, key: string) {
		this.element = element;
		this.key = key;
	}

	public mount() {}
}

class Controllers {
	private static registry: { [key: string]: typeof Controller } = {};
	private static instances: { [key: string]: Controller } = {};
	private static lastKey = 0;

	static register(name: string, ctor: any) {
		this.registry[name] = ctor;
	}

	static create(name: string, element: HTMLElement) {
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

	static getInstance(key: string): Controller {
		return this.instances[key];
	}
}
