const baseUrl = process.env.BASE_URL ?? "http://localhost:3000";
const token = process.env.API_TOKEN;

if (!token) {
  throw new Error("API_TOKEN is not set");
}

console.log("base url:", baseUrl);
console.log("token loaded, length", token.length);   // never print it
