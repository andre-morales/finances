import {Controller, Controllers} from './controllers.mjs';

class AccountsPageController extends Controller {
	constructor(element: HTMLElement, id: string) {
		super(element, id);
	}

	mount() {}

	public discardEdits() {
		const $rows = this.$element.find('.AccountsTable tbody tr');
		for (const item of $rows.get()) {
			const $nameCell = $(item).find('td').eq(1);
			$nameCell.empty().text(item.dataset.name ?? '');
		}

		$('.AccountsTableOptions a').addClass('Disabled');
	}

	public async saveEdits() {
		console.log(this);
		const $rows = this.$element.find('.AccountsTable tbody tr');
		const promises = $rows.get().map((item) => {
			const $row = $(item);

			const $nameCell = $row.find('td').eq(1);
			const $nameCellInput = $nameCell.find('input');
			if ($nameCellInput.length != 1) return null;

			const id = $row.data('id');
			const name = $nameCellInput.val();
			return fetch('/accounts', {
				method: 'PATCH',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ id, name })
			});
		});

		await Promise.all(promises);
		window.location.reload();
	}

	static enableEdits(source: HTMLElement) {
		const $accountItem = $(source).parents('.AccountItem');
		const $nameCell = $accountItem.find('td:nth-child(2)');
		const value = $accountItem.data('name');

		$nameCell.empty().append(`<input type="text" name="name" value="${value}" />`);

		$('.AccountsTableOptions a.Disabled').removeClass('Disabled');
	}
}

(window as any).AccountsPageController = AccountsPageController;
Controllers.register('AccountsPage', AccountsPageController);