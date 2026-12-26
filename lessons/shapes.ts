type Priority = "High" | "Medium" | "Low";   // literal types
type Id = string | number;                   // union type

interface TestCase {
  id: Id;
  title: string;
  priority: Priority;
  defectId?: string;                         // optional
}

const tc: TestCase = {
  id: "TC-CART-001",
  title: "Add two items to the cart",
  priority: "High",
};

console.log(tc.id, tc.priority, tc.defectId);
