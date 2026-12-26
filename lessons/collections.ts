const ids: string[] = ["TC-SRCH-001", "TC-CART-001"];

// tuple: fixed length, a type for each position
const response: [number, string] = [200, "OK"];

const product: { name: string; price: number } = {
  name: "Combination Pliers",
  price: 14.15,
};

console.log(ids.length, ids[0]);
console.log(response[0], response[1]);
console.log(product.name, product.price);
