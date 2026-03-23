async function navigate(page) {
	const req = await fetch(page)
	const html = await req.text();

	document.getElementById("main").innerHTML = html;
}

async function goAccounts() {
	await navigate("accounts.html");
}