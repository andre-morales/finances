import {Controller, Controllers} from './controllers.mjs';

class PaymentMethodsPageController extends Controller {
	constructor(element: HTMLElement, id: string) {
		super(element, id);
	}

	mount() {}

	public discardEdits() {
		const $rows = this.$element.find('.PaymentMethodsTable tbody tr');
		for (const item of $rows.get()) {
			const $cells = $(item).find('td');
			$cells.eq(1).empty().text(item.dataset.name ?? '');
			$cells.eq(2).empty().text(item.dataset.statementDay ?? '');
			$cells.eq(3).empty().text(item.dataset.dueDay ?? '');
		}

		$('.PaymentMethodsTableOptions a').addClass('Disabled');
	}

	public async saveEdits() {
		console.log(this);
		const $rows = this.$element.find('.PaymentMethodsTable tbody tr');
		const promises = $rows.get().map((item) => {
			const $row = $(item);

			const $cells = $row.find('td');

			const id = $row.data('id');
			const name = $cells.eq(1).find('input').val();
			const statement_day = $cells.eq(2).find('input').val();
			const due_day = $cells.eq(3).find('input').val();

			return fetch('/payment_methods', {
				method: 'PATCH',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ id, name, statement_day, due_day })
			});
		});

		await Promise.all(promises);
		window.location.reload();
	}

	static enableEdits(source: HTMLElement) {
		const $paymentMethodItem = $(source).parents('.PaymentMethodItem');
		const $nameCell = $paymentMethodItem.find('td:nth-child(2)');
		const name = $paymentMethodItem.data('name');
		$nameCell.empty().append(`<input type="text" name="name" value="${name}" />`);

		const $statementDayCell = $paymentMethodItem.find('td:nth-child(3)');
		const statementDay = $paymentMethodItem.data('statement-day');
		$statementDayCell.empty().append(`<input type="number" name="statement_day" value="${statementDay}" min=1 max=31 />`);

		const $dueDayCell = $paymentMethodItem.find('td:nth-child(4)');
		const dueDay = $paymentMethodItem.data('due-day');
		$dueDayCell.empty().append(`<input type="number" name="due_day" value="${dueDay}" min=1 max=31 />`);

		$('.PaymentMethodsTableOptions a.Disabled').removeClass('Disabled');
	}
}

expose('PaymentMethodsPageController', PaymentMethodsPageController);
Controllers.register('PaymentMethodsPage', PaymentMethodsPageController);