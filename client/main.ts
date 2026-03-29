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

function init() {
	MenuButton.init();
}

function editCategory(source: HTMLElement) {
	const $categoryItem = $(source).parents('.CategoryItem');
	const $nameCell = $categoryItem.find('td:nth-child(2)');
	const value = $categoryItem.data('name');

	$nameCell.empty().append(`<input type="text" name="name" value="${value}" />`);

	$('.CategoriesContainer a.Disabled').removeClass('Disabled');
}

function discardEditCategories(source: HTMLElement) {
	const $link = $(source);
	if ($link.hasClass('Disabled')) return;

	const $page = $link.parents('.CategoriesPage');
	const $rows = $page.find('.CategoriesTable tbody tr');
	for (const item of $rows.get()) {
		const $nameCell = $(item).find('td').eq(1);
		$nameCell.empty().append(item.dataset.name);
	}
}

function saveCategories(source: HTMLElement) {
	const $link = $(source);
	if ($link.hasClass('Disabled')) return;

	const $page = $link.parents('.CategoriesPage');
	const $rows = $page.find('.CategoriesTable tbody tr');
	$rows.each((_, item) => {
		const $cells = $(item).find('td');
		
		const id = $cells.eq(0).text();

		const $nameCellInput = $cells.eq(1).find('input');
		if ($nameCellInput.length === 1) {
			const name = $nameCellInput.val();

			fetch('/categories', {
				method: 'PATCH',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify({
					id,
					name
				})
			}).then(() => {
				window.location.reload();
			});
			return false;
		}
		return true;
	});
}

init();