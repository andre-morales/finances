import {Controller, Controllers} from './controllers.mjs';

class Link extends Controller {
	private onClickHandler?: ((this: GlobalEventHandlers, ev: PointerEvent) => any) | null;

	public constructor(element: HTMLElement, key: string) {
		super(element, key);
	}

	public mount() {
		const elem = this.$element.get(0);	
		this.onClickHandler = elem.onclick;
		elem.onclick = null;

		elem.addEventListener('click', (ev: PointerEvent) => {
			if (this.$element.hasClass('Disabled')) return;

			this.emitAction(ev);
		});
	}

	private emitAction(event: PointerEvent) {
		if (this.onClickHandler) {
			const elem = this.$element.get()[0];
			this.onClickHandler.call(elem, event);
			return;
		}

		const firesActionName = this.$element.attr("fires-action");
		if (!firesActionName) return;

		this.emitDirectEvent(firesActionName);
	}
}

Controllers.register('Link', Link);
(window as any).Link = Link;