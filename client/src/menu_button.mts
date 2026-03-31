import {Controller, Controllers} from './controllers.mjs';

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

class ContextMenuController extends Controller {
	mount() {
		const $anchor = this.$element.find('.ContextMenuAnchor');
		$anchor.on('click', () => {
			MenuButton.click($anchor.get(0));
		});
	}
}
Controllers.register('ContextMenu', ContextMenuController);

expose('MenuButton', MenuButton);