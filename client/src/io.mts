export function patchJson(path: string, data: unknown) {
	return fetch(path, {
		method: 'PATCH',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(data)
	});
}

export function postJson(path: string, data: unknown) {
	return fetch(path, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(data)
	});
}

const IO = { patchJson, postJson };

expose('IO', IO);