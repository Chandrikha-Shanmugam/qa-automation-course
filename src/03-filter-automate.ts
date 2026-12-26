interface Candidate {
  id: string;
  decision: "automate" | "manual" | "drop";
}

const cases: Candidate[] = [
  { id: "TC-SRCH-001", decision: "automate" },
  { id: "TC-SRCH-005", decision: "manual" },
  { id: "TC-CART-001", decision: "automate" },
  { id: "TC-PROD-005", decision: "drop" },
];

const toAutomate = cases.filter((c) => c.decision === "automate");
console.log(toAutomate.map((c) => c.id));
