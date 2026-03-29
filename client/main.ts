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

class MenuButton {
	static $openMenu: $Element | null = null;

	static init() {
		document.addEventListener('mousedown', (ev) => {
			if (!MenuButton.$openMenu) return;
			if (!MenuButton.$openMenu[0].contains(ev.target as Node)) {
				MenuButton.closeMenu();
			}
		});
		document.addEventListener('click', (ev) => {
			if (!MenuButton.$openMenu) return;
			if (!MenuButton.$openMenu.find('.ContextMenuAnchor')[0].contains(ev.target as Node)) {
				MenuButton.closeMenu();
			}
		});
	}

	static click(element: HTMLElement) {
		const $menu = $(element).parent();
		MenuButton.$openMenu = $menu;

		const $list = $menu.find('.ContextMenuList');
		$list.addClass('Visible');
	}

	static closeMenu() {
		MenuButton.$openMenu = null;
		$('.ContextMenuList.Visible').removeClass('Visible');
	}
};

class Main {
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

class Link extends Controller {
	public constructor(element: HTMLElement, key: string) {
		super(element, key);
	}

	public mount() {
		const onClickHandler = this.element.onclick;
		this.element.onclick = null;
		this.element.addEventListener('click', (ev) => {
			if (!onClickHandler) return;
			if (this.element.classList.contains('Disabled')) return;

			onClickHandler.call(this.element, ev);
		});
	}
}

Controllers.register('Link', Link);