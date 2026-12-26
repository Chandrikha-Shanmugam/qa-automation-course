const message = "  Invalid email or password  ";
const clean = message.trim();

console.log(clean.includes("email"));
console.log(clean.startsWith("Invalid"));
console.log(clean.toLowerCase());

const parts = "TC-LOGIN-001".split("-");
console.log(parts);
