export function toKebabCase(text: string) {
	return toSeparatorCase(text, '-');
}

export function toSnakeCase(text: string) {
	return toSeparatorCase(text, '_');
}

export function toCamelCase(text: string) {
	let emit = '';
	let capitalizeNext = false;
	for (let char of text) {
		if (['-', '_'].includes(char)) {
			capitalizeNext = true;
			continue;
		}

		if (capitalizeNext) {
			char = char.toUpperCase();
			capitalizeNext = false;
		}

		emit += char;
	}
	return emit;
}

function toSeparatorCase(text: string, separator: string) {
	let emit = '';
	for (const char of text) {
		if (char.toUpperCase() == char) {
			emit += `${separator}${char.toLowerCase()}`;
		} else {
			emit += char;
		}
	}
	return emit;
}

expose('toSnakeCase', toSnakeCase);
expose('toKebabCase', toKebabCase);
expose('toCamelCase', toCamelCase);
