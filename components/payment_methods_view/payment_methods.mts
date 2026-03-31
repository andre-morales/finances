import './payment_methods.scss';

const dataCells = {
	1: {
		dataName: 'name',
		formName: 'name',
		input: '<input type="text" />'
	},
	2: {
		dataName: 'statementDay',
		formName: 'statement_day',
		input: '<input type="number" min=1 max=31 />'
	},
	3: {
		dataName: 'dueDay',
		formName: 'due_day',
		input: '<input type="number" min=1 max=31 />'
	},
}

class PaymentMethodsPageController extends Controller {
	constructor(element: HTMLElement, id: string) {
		super(element, id);
	}

	public enableEdits(event: PointerEvent) {
		const $item = $(event.target).parents('.PaymentMethodItem');

		for (const [idx, def] of Object.entries(dataCells)) {
			const $cell = $item.find(`td:nth-child(${Number(idx) + 1})`);
			const currentValue = $item.get(0).dataset[def.dataName];
			const $formField = $(def.input).attr('name', def.formName).val(currentValue);
			$cell.empty().append($formField);
		}

		$('.PaymentMethodsTableOptions a.Disabled').removeClass('Disabled');
	}

	public async saveEdits() {
		const $rows = this.$element.find('.PaymentMethodsTable tbody tr');
		const promises = $rows.get().map((item) => {
			const $row = $(item);
			const $cells = $row.find('td');

			const id = $row.data('id');
			const values = {};
			for (const [idx, def] of Object.entries(dataCells)) {
				const value = $cells.eq(Number(idx)).find('input').val();
				values[def.formName] = value;
			}

			return fetch('/payment_methods', {
				method: 'PATCH',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ id, ...values })
			});
		});

		await Promise.all(promises);
		window.location.reload();
	}

	public discardEdits() {
		const $rows = this.$element.find('.PaymentMethodsTable tbody tr');
		for (const item of $rows.get()) {
			const $cells = $(item).find('td');
			
			for (const [idx, def] of Object.entries(dataCells)) {
				$cells.eq(Number(idx)).empty().text(item.dataset[def.dataName]);
			}
		}

		$('.PaymentMethodsTableOptions a').addClass('Disabled');
	}
}

Controllers.register('PaymentMethodsPage', PaymentMethodsPageController);
