import './expenses.scss';
import { EditableCell } from '../../editable_cell/editable_cell.mjs';

interface DBObject {
	id: string;
	name: string;
}

class ExpensesPageController extends Controller<{
	accounts: DBObject[];
	paymentMethods: DBObject[];
	categories: DBObject[];
}> {
	onMount() {
		this.fieldOptions('category', this.data.categories);
		this.fieldOptions('account', this.data.accounts);
		this.fieldOptions('paymentMethod', this.data.paymentMethods);
	}

	private fieldOptions(field: string, options: DBObject[]) {
		this.$element.find(`td[data-field=${field}]`).forEach((el) => {
			Controllers.getOfElement<EditableCell>(el)!.setOptions(options);
		});
	}

	public enableEdits(event: PointerEvent) {
		const $item = $(event.target).parents('.ExpenseItem');
		$item.find('td[controller]').forEach((cell) => {
			Controllers.getOfElement<EditableCell>(cell)!.edit();
		});

		$('.TableOptions a.Disabled').removeClass('Disabled');
	}

	public discardEdits() {
		this.$element.find('td[controller]').forEach((cell) => {
			Controllers.getOfElement<EditableCell>(cell)!.discard();
		});
		
		$('.TableOptions a').addClass('Disabled');
	}

	public async saveEdits() {
		const $rows = this.$element.find('tbody tr');
		const promises = $rows.get().map((item) => {
			const $cells = $(item).find('td[controller]').get();

			const values = Object.fromEntries($cells.map((cell) => {
				const controller = Controllers.getOfElement<EditableCell>(cell)!;
				const value = controller.save();
				if (value === undefined) return [];

				return [cell.dataset.field, value];
			}).filter(v => v.length));

			IO.patchJson('/expenses', { id: item.dataset.id, ...values });
		});

		await Promise.all(promises);
		window.location.reload();
	}
}

Controllers.register('ExpensesPage', ExpensesPageController);