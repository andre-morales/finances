import './accounts.scss';
import { EditableCell } from '../../editable_cell/editable_cell.mjs';

class AccountsPageController extends Controller {
	static enableEdits(source: HTMLElement) {
		const $item = $(source).parents('.AccountItem');
		$item.find('td[controller]').forEach((cell) => {
			Controllers.getOfElement<EditableCell>(cell)!.edit();
		});

		$('.AccountsTableOptions a.Disabled').removeClass('Disabled');
	}
	
	public discardEdits() {
		this.$element.find('td[controller]').forEach((cell) => {
			Controllers.getOfElement<EditableCell>(cell)!.discard();
		});
		
		$('.AccountsTableOptions a').addClass('Disabled');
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

			IO.patchJson('/accounts', { id: item.dataset.id, ...values });
		});

		await Promise.all(promises);
		window.location.reload();
	}
}

expose('AccountsPageController', AccountsPageController,)
Controllers.register('AccountsPage', AccountsPageController);