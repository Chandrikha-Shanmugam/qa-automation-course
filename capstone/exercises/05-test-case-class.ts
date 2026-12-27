export class TestCase {
  constructor(
    private readonly id: string,
    private readonly name: string,
  ) {}

  title(): string {
    return `${this.id}: ${this.name}`;
  }
}

const smoke = new TestCase("TC-CART-001", "Add two items to the cart");
console.log(smoke.title());
