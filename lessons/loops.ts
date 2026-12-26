const users = ["guest", "buyer", "admin"];

for (let i = 0; i < users.length; i++) {
  console.log(i, users[i]);
}

for (const user of users) {
  console.log("role:", user);
}

let tries = 0;
while (tries < 3) {
  tries++;
}
console.log("tries:", tries);
