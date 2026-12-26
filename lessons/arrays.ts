const prices = [14.15, 3.55, 27.5];
prices.push(9.99);

console.log(prices.map((p) => p * 2));
console.log(prices.filter((p) => p < 10));
console.log(prices.find((p) => p > 20));
console.log(prices.some((p) => p > 25));
console.log(prices.every((p) => p > 0));
console.log(prices.includes(3.55));
