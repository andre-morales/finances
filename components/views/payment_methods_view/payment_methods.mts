import './payment_methods.scss';

const cellDefs = {
	name: { id: 1, input: '<input type="text" />' },
	statementDay: { id: 2, input: '<input type="number" min=1 max=31 />' },
	dueDay: { id: 3, input: '<input type="number" min=1 max=31 />' },
}

class PaymentMethodsPageController extends Controller {
	constructor(element: HTMLElement, id: string) {
		super(element, id);
	}

	public enableEdits(event: PointerEvent) {
		const $item = $(event.target).parents('.PaymentMethodItem');

		for (const [field, def] of Object.entries(cellDefs)) {
			const $cell = $item.find(`td:nth-child(${def.id + 1})`);
			const currentValue = $item.get(0).dataset[field];
			const $formField = $(def.input)
				.attr('name', toSnakeCase(field))
				.val(currentValue);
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
			const values: any = {};
			for (const [field, def] of Object.entries(cellDefs)) {
				const value = $cells.eq(def.id).find('input').val();
				values[toSnakeCase(field)] = value;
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
			
			for (const [field, def] of Object.entries(cellDefs)) {
				$cells.eq(def.id).text(item.dataset[field]!);
			}
		}

		$('.PaymentMethodsTableOptions a').addClass('Disabled');
	}
}

Controllers.register('PaymentMethodsPage', PaymentMethodsPageController);
