class Link extends Controller {
	public constructor(element: HTMLElement, key: string) {
		super(element, key);
	}

	public mount() {
		const onClickHandler = this.element.onclick;
		this.element.onclick = null;
		this.element.addEventListener('click', (ev) => {
			if (!onClickHandler) return;
			if (this.element.classList.contains('Disabled')) return;

			onClickHandler.call(this.element, ev);
		});
	}
}

Controllers.register('Link', Link);