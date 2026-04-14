import './scripts.scss';

class ScriptsPageController extends Controller<void> {
	onMount() {
		this.$element.find('tr').forEach((el: HTMLElement) => {
			el.addEventListener('click', () => {
				this.selectScript(el);
			});
		});

		this.$element.find('.ExecuteButton').forEach((el: HTMLElement) => {
			el.addEventListener('click', () => {
				this.execute(el);
			});
		});
	}

	private selectScript(row: HTMLElement) {
		const script = JSON.parse(row.dataset.item!);
		
		const $section = $('.SelectedScriptSection')
		$section.find('input[name=id]').val(script.id);
		$section.find('input[name=name]').val(script.name);
		$section.find('textarea').val(script.content);
		$section.addClass('Active');
	}

	private async execute(button: HTMLElement) {
		const $editor = $(button.closest('.ScriptEditor'));
		const content = $editor.find('textarea').val();
		const $results = $editor.find('.ScriptResults');

		const req = await IO.postJson('/scripts/execute', {content});
		if (req.status != 200) {
			$results.text(`Script falhou (${req.status}).`);
			return;
		}

		const res = await req.json();
		
		$results.empty();
		const $table = $('<table><thead></thead><tbody></tbody></table>').appendTo($results);
		const $head = $table.find('thead');
		const $body = $table.find('tbody');

		if (res.length == 0) return;

		const firstRow = res[0];
		for (const key in firstRow) {
			$head.append(`<th>${key}</th>`);
		}

		for (const row of res) {
			const $row = $('<tr></tr>');

			for (const key in row) {
				$row.append(`<td>${row[key]}</td>`);
			}

			$body.append($row);
		}
	}
}

Controllers.register('ScriptsPage', ScriptsPageController);