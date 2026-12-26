interface Reply {
  data: { user?: { name: string; city?: string } };
}

const text = '{"data":{"user":{"name":"Test Buyer"}}}';
const reply: Reply = JSON.parse(text);

console.log(reply.data.user?.name);
console.log(reply.data.user?.city);           // undefined
console.log(reply.data.user?.city ?? "none"); // fallback
console.log(JSON.stringify(reply));
