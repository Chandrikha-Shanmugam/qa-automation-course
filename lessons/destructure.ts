const user = { name: "Test Buyer", role: "guest", visits: 2 };

const { name, role } = user;          // object
console.log(name, role);

const [first, second] = ["chrome", "firefox", "webkit"];
console.log(first, second);

const updated = { ...user, visits: 3 };   // copy and change
console.log(updated);
console.log(user.visits);
