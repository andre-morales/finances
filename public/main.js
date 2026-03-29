"use strict"

var MenuButton = {
	$openMenu: null,

	init: () => {
		$(document).on('mousedown', (ev) => {
			if (!MenuButton.$openMenu) return;
			
			if (!MenuButton.$openMenu[0].contains(ev.target)) {
				MenuButton.closeMenu();
			}
		});
	},

	click: (element) => {
		const $menu = $(element).parent();
		MenuButton.$openMenu = $menu;

		const $list = $menu.find('.ContextMenuList');
		$list.addClass('Visible');
	},

	closeMenu: () => {
		MenuButton.$openMenu = null;
		$('.ContextMenuList.Visible').removeClass('Visible');
	}
};

function init() {
	MenuButton.init();
}

init();