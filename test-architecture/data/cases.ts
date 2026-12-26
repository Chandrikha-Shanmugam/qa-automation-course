// the test-data column of the manual test cases, in one place
export const contactCases = {
  "TC-CONT-002": { message: "a".repeat(49), expected: "Message must be minimal 50 characters" },
};
export const filterCases = { "TC-FILT-001": { category: "Hammer", names: /hammer|mallet/i } };
export const sortCases = { "TC-SORT-001": { option: "Price (Low - High)", query: "price,asc" } };
