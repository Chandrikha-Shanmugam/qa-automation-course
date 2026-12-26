const label = (id: string, note?: string): string =>
  note ? `${id} (${note})` : id;

const waitText = (seconds: number = 5): string =>
  `wait up to ${seconds} seconds`;

console.log(label("TC-SRCH-001"));
console.log(label("TC-SRCH-002", "negative"));
console.log(waitText());
console.log(waitText(10));
