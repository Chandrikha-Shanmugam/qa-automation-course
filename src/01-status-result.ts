// Exercise 1: pass only for status 200 with data.
export function testResult(
  statusCode: number,
  hasData: boolean,
): "pass" | "fail" {
  return statusCode === 200 && hasData ? "pass" : "fail";
}

console.log(testResult(200, true));
console.log(testResult(200, false));
console.log(testResult(500, true));
