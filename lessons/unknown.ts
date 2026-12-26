let loose: any = "200";
// any switches checking off: this compiles, then fails
// loose.notAMethod();

let body: unknown = JSON.parse('{"status":"PASS"}');
// body.status;   would not compile: check it first

if (typeof body === "object" && body !== null && "status" in body) {
  console.log("status:", body.status);
}
console.log(typeof loose);
