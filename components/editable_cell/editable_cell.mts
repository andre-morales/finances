export class EditableCell extends Controller {
	private editing = false;
	private currentValue = '';
	private $input?: $Element;
	private options: any;
	private type: string;

	constructor(element: HTMLElement, id: string) {
		super(element, id);
		this.type = this.$element.data('type') ?? 'text';
	}

	public setOptions(options: any): void {
		this.options = options;
	}

	public edit(): void {
		if (this.editing) return;

		this.editing = true;
		this.currentValue = this.$element.data('value');
		
		this.$input = this.createInput();
		this.$element.empty().append(this.$input);
	}

	public discard(): void {
		if (!this.editing) return;

		let value = this.currentValue;
		if (this.options) {
			value = this.options.find((opt: any) => opt.id == value).name;
		}
		this.$element.text(value);
		this.editing = false;
	}

	public save(): string | null | undefined {
		if (!this.editing || !this.$input) return undefined;

		const value = this.currentValue = this.$input.val();
		this.$element.data('value', value);
		this.$element.text(this.getText());
		this.editing = false;

		if (this.type == 'select' && value === '') {
			return null;
		}
		return value;
	}

	private getText(): string {
		const value = this.currentValue;
		if (!this.options) return value;

		const option = this.options.find((opt: any) => opt.id == value);
		return option?.name ?? '';
	}

	private createInput(): $Element { 
		let $input: $Element;
		const value = this.currentValue;
		if (this.type == 'select') {
			$input = $('<select>');
			const options = [{id: '', name: '(Nenhum)'}, ...this.options];
			for (const opt of options) {
				const selectedStr = opt.id == value ? 'selected' : '';
				$input.append(`<option ${selectedStr} value='${opt.id}'>${opt.name}</option>`);
			}
		} else if (this.type == 'date') {
			$input = $('<input type="date" />');
			$input.val(value);
		} else {
			$input = $('<input type="text" />');
			$input.val(value);		
		}

		return $input;
	}
}

Controllers.register('EditableCell', EditableCell);