# Debug note: empty login on the faulty copy (DEF-007, TC-LOGIN-001)

- Method and address: POST https://api-with-bugs.practicesoftwaretesting.com/users/login
- Sent: {"email":"","password":""}
- Status: 401
- Response field: error = "Unauthorized"
- Console: "Failed to load resource: the server responded with a status of 401 ()" and "ERROR {message: Unauthorized}"
- Screen: "Invalid email or password"
- Expected: "Email is required" and "Password is required"
- Reading: the screen sends an empty form to the server and does not check the fields first.

Full capture: DEF-007-network-and-console.json. Screenshot: DEF-007-login-message.png.
