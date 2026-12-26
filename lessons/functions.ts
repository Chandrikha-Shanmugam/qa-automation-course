function lineTotal(price: number, quantity: number): number {
  return price * quantity;
}

function logStep(step: string): void {
  console.log("STEP:", step);
}

logStep("add two items");
const total = lineTotal(14.15, 2);
console.log("total:", total.toFixed(2));
