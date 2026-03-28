async function navigate(page) {
	const req = await fetch(`/view/${page}`);
	const html = await req.text();

	document.getElementById("main").innerHTML = html;
}

async function goAccounts() {
	await navigate("accounts");
}