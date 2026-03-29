class MenuButton {
	static $openMenu: $Element | null = null;

	static init() {
		document.addEventListener('mousedown', (ev) => {
			if (!MenuButton.$openMenu) return;
			
			if (!MenuButton.$openMenu[0].contains(ev.target as Node)) {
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

function init() {
	MenuButton.init();
}

function editCategory(source: HTMLElement) {
	const $categoryItem = $(source).parents('.CategoryItem');
	const $nameCell = $categoryItem.find('td:nth-child(2)');
	const value = $nameCell.text();

	$nameCell.empty().append(`<input type="text" name="name" value="${value}" />`);
}

init();