import './context_menu.scss';

class ContextMenuController extends Controller {
	private static initialized = false;
	private static $openMenu: $Element | null = null;

	mount() {
		ContextMenuController.initialize();

		const $anchor = this.$element.find('.ContextMenuAnchor');
		$anchor.on('click', () => {
			ContextMenuController.click($anchor.get(0));
		});
	}

	private static initialize() {
		const Self = ContextMenuController;
		if (Self.initialized) return;
		Self.initialized = true;

		document.addEventListener('mousedown', (ev) => {
			if (!Self.$openMenu) return;
			if (!Self.$openMenu.get(0).contains(ev.target as Node)) {
				Self.closeMenu();
			}
		});
		document.addEventListener('click', (ev) => {
			if (!Self.$openMenu) return;
			if (!Self.$openMenu.find('.ContextMenuAnchor').get(0).contains(ev.target as Node)) {
				Self.closeMenu();
			}
		});
	}

	private static click(element: HTMLElement) {
		const $menu = $(element).parent();
		ContextMenuController.$openMenu = $menu;

		const $list = $menu.find('.ContextMenuList');
		$list.addClass('Visible');
	}

	private static closeMenu() {
		ContextMenuController.$openMenu = null;
		$('.ContextMenuList.Visible').removeClass('Visible');
	}
}

Controllers.register('ContextMenu', ContextMenuController);
