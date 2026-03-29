BEGIN TRANSACTION;

CREATE TABLE Account (
	id INTEGER PRIMARY KEY,
	name TEXT NOT NULL
);

CREATE TABLE Category (
	id INTEGER PRIMARY KEY,
	name TEXT NOT NULL
);

CREATE TABLE PaymentMethod (
	id INTEGER PRIMARY KEY,
	name TEXT NOT NULL,
	statement_day INTEGER,
	due_day INTEGER
);

CREATE TABLE Expense (
	id INTEGER PRIMARY KEY,
	name TEXT NOT NULL,
	date DATE,
	category INTEGER,
	paymentMethod INTEGER,
	account INTEGER,
	
	FOREIGN KEY(category) REFERENCES Category(id),
	FOREIGN KEY(paymentMethod) REFERENCES PaymentMethod(id),
	FOREIGN KEY(account) REFERENCES Account(id)
);

COMMIT TRANSACTION;
