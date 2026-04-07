import './expenses.scss';

interface DBObject {
	id: string;
	name: string;
}

interface CellDefs {
	[key: string]: {
		id: number,
		input: string,
		options?: DBObject[]
	}
}

class ExpensesPageController extends Controller<{
	accounts: DBObject[];
	paymentMethods: DBObject[];
	categories: DBObject[];
}> {
	private cellDefs: CellDefs = {
		name: { id: 1, input: '<input type="text" />' },
		date: { id: 2, input: '<input type="date" />' },
		category: { id: 3, input: '<select>', options: this.data.categories },
		paymentMethod: { id: 4, input: '<select>', options: this.data.paymentMethods },
		account: { id: 5, input: '<select>', options: this.data.accounts },
	};

	constructor(element: HTMLElement, id: string) {
		super(element, id);
	}

	public enableEdits(event: PointerEvent) {
		const $item = $(event.target).parents('.ExpenseItem');

		for (const [field, def] of Object.entries(this.cellDefs)) {
			const $cell = $item.find(`td:nth-child(${def.id + 1})`);

			const $formField = this.createInput($item.get(0), field);
			$cell.empty().append($formField);
		}
		$('.CategoriesTableOptions a.Disabled').removeClass('Disabled');
	}

	public discardEdits() {
		
	}

	public async saveEdits() {
		
	}

	private createInput(item: HTMLElement, field: string) {
		const def = this.cellDefs[field];
		const currentValue = item.dataset[field];
		const $input = $(def.input);

		if (def.options) {
			const options = [{id: '', name: '(Nenhuma)'}, ...def.options];
			for (const opt of options) {
				const selectedStr = opt.id == currentValue ? 'selected' : '';
				$input.append(`<option ${selectedStr} value='${opt.id}'>${opt.name}</option>`);
			}
		} else {
			$input.val(currentValue);
		}

		$input.attr('name', toSnakeCase(field));

		return $input;
	}
}

expose('ExpensesPageController', ExpensesPageController);
Controllers.register('ExpensesPage', ExpensesPageController);