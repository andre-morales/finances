export function patchJson(path: string, data: unknown) {
	return fetch(path, {
		method: 'PATCH',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(data)
	});
}

const IO = { patchJson };

expose('IO', IO);