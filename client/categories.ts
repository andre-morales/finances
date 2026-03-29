class Categories {
	static enableEdits(source: HTMLElement) {
		const $categoryItem = $(source).parents('.CategoryItem');
		const $nameCell = $categoryItem.find('td:nth-child(2)');
		const value = $categoryItem.data('name');

		$nameCell.empty().append(`<input type="text" name="name" value="${value}" />`);

		$('.CategoriesContainer a.Disabled').removeClass('Disabled');
	}

	static discardEdits(source: HTMLElement) {
		const $link = $(source);
		if ($link.hasClass('Disabled')) return;

		const $page = $link.parents('.CategoriesPage');
		const $rows = $page.find('.CategoriesTable tbody tr');
		for (const item of $rows.get()) {
			const $nameCell = $(item).find('td').eq(1);
			$nameCell.empty().text(item.dataset.name ?? '');
		}
	}

	static async saveEdits(source: HTMLElement) {
		const $link = $(source);
		if ($link.hasClass('Disabled')) return;

		const $page = $link.parents('.CategoriesPage');
		const $rows = $page.find('.CategoriesTable tbody tr');
		const promises = $rows.get().map((item) => {
			const $row = $(item);

			const $nameCell = $row.find('td').eq(1);
			const $nameCellInput = $nameCell.find('input');
			if ($nameCellInput.length != 1) return null;

			const id = $row.data('id');
			const name = $nameCellInput.val();
			return fetch('/categories', {
				method: 'PATCH',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ id, name })
			});
		});

		await Promise.all(promises);
		window.location.reload();
	}
}