export class MenuButton {
	static $openMenu: $Element | null = null;

	static init() {
		document.addEventListener('mousedown', (ev) => {
			if (!MenuButton.$openMenu) return;
			if (!MenuButton.$openMenu.get(0).contains(ev.target as Node)) {
				MenuButton.closeMenu();
			}
		});
		document.addEventListener('click', (ev) => {
			if (!MenuButton.$openMenu) return;
			if (!MenuButton.$openMenu.find('.ContextMenuAnchor').get(0).contains(ev.target as Node)) {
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

expose('MenuButton', MenuButton);